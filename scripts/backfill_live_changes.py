#!/usr/bin/env python3
"""data/live_changes.json 백필 — data/live_icn.json + data/live_preview.json 실제 커밋 이력을
시간순으로 순회해 최근 2일(어제+오늘, KST) + 예정편(D+1·D+2) 편명별 기종(sub)·AC(reg) 변경 기록을 채운다.

· scripts/sync_github.py 의 update_live_changes_doc(prev, flights, now, preview) 와 똑같은 규칙을
  커밋 스냅샷마다 적용한다(당일 live_icn + D+1/D+2 preview 를 함께 전달).
· 기준 시작: 2026-12-30 15:00 UTC = 2026-12-31 00:00 KST.
· 각 스냅샷의 시각은 커밋 시각(committer date, KST)을 쓴다.
· 마지막(최신) 스냅샷은 작업 트리의 data/live_icn.json·data/live_preview.json 이 더 새로우면
  현재 시각(KST)으로 한 번 더 적용한다.
· 기존 data/live_changes.json 이 있으면 그 기록 중복을 피해 병합한다(덮어쓰기로 기존 기록을 잃지 않음).
"""
import json
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import sync_github as sg  # noqa: E402

KST = timezone(timedelta(hours=9))
SINCE_UTC = "2026-12-30 15:00:00 +0000"


def git(*args, binary=False):
    out = subprocess.run(["git", "-C", ROOT] + list(args), stdout=subprocess.PIPE, check=True)
    return out.stdout if binary else out.stdout.decode("utf-8")


def git_show_json(sha, path):
    try:
        raw = subprocess.run(
            ["git", "-C", ROOT, "show", f"{sha}:{path}"],
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=True,
        ).stdout
        return json.loads(raw.decode("utf-8"))
    except Exception:
        return None


def _apply(doc, live_obj, preview_obj, now):
    flights = live_obj.get("flights") if isinstance(live_obj, dict) else None
    if not isinstance(flights, dict):
        flights = {}
    return sg.update_live_changes_doc(doc, flights, now, preview_obj if isinstance(preview_obj, dict) else None)


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    out_path = sg.CHANGES_PATH
    if "--out" in argv:
        out_path = argv[argv.index("--out") + 1]
    log = git(
        "log", "--reverse", "--since=" + SINCE_UTC, "--format=%H %ct",
        "--", "data/live_icn.json", "data/live_preview.json",
    )
    rows = []
    for line in log.splitlines():
        parts = line.strip().split()
        if len(parts) < 2:
            continue
        rows.append((parts[0], int(parts[1])))
    print(f"commits={len(rows)}")
    doc = {}
    snaps = 0
    for sha, ct in rows:
        now = datetime.fromtimestamp(ct, KST)
        live_obj = git_show_json(sha, "data/live_icn.json")
        pv_obj = git_show_json(sha, "data/live_preview.json")
        if live_obj is None and pv_obj is None:
            continue
        doc = _apply(doc, live_obj, pv_obj, now)
        snaps += 1
    # 작업 트리의 최신 live_icn·live_preview (커밋보다 새로울 수 있음)을 현재 시각(KST)으로 한 번 더 반영
    try:
        with open(sg.OUT_PATH, "r", encoding="utf-8") as f:
            cur_live = json.load(f)
        cur_pv = None
        if os.path.exists(sg.PREVIEW_PATH):
            with open(sg.PREVIEW_PATH, "r", encoding="utf-8") as f:
                cur_pv = json.load(f)
        if isinstance(cur_live, dict) and isinstance(cur_live.get("flights"), dict) and cur_live["flights"]:
            doc = _apply(doc, cur_live, cur_pv, datetime.now(KST))
            snaps += 1
    except Exception as exc:
        print("WARN current live_icn skipped:", exc, file=sys.stderr)

    # 기존 파일의 기록을 잃지 않게 병합(같은 (day, fid, kind, from, to) 는 한 번만)
    if os.path.abspath(out_path) == os.path.abspath(sg.CHANGES_PATH):
        try:
            with open(out_path, "r", encoding="utf-8") as f:
                old = json.load(f)
        except Exception:
            old = None
        if isinstance(old, dict) and isinstance(old.get("changes"), dict):
            chg = doc.get("changes") if isinstance(doc.get("changes"), dict) else {}

            def _key(x):
                return (
                    str(x.get("day") or ""), str(x.get("kind") or ""),
                    str(x.get("from_reg") or ""), str(x.get("to_reg") or ""),
                    str(x.get("from_sub") or ""), str(x.get("to_sub") or ""),
                )

            # 기존 파일에 이미 있던 전환은 그 기록(실제 sync 시각·필드)을 그대로 보존한다.
            for fid, arr in old["changes"].items():
                if not isinstance(arr, list):
                    continue
                cur = chg.get(str(fid)) if isinstance(chg.get(str(fid)), list) else []
                old_by_key = {}
                for x in arr:
                    if isinstance(x, dict):
                        old_by_key.setdefault(_key(x), x)
                seen = set()
                merged = []
                for x in cur:
                    if not isinstance(x, dict):
                        continue
                    k = _key(x)
                    if k in seen:
                        continue
                    seen.add(k)
                    merged.append(old_by_key.get(k, x))
                for k, x in old_by_key.items():
                    if k not in seen:
                        seen.add(k)
                        merged.append(x)
                if merged:
                    merged.sort(
                        key=lambda x: (str(x.get("day") or ""), str(x.get("t") or "")),
                        reverse=True,
                    )
                    chg[str(fid)] = merged[: sg.CHANGES_MAX_PER_FID]
            doc["changes"] = chg

    text = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
    tmp = f"{out_path}.tmp.{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(tmp, out_path)
    changes = doc.get("changes") or {}
    entries = sum(len(v) for v in changes.values() if isinstance(v, list))
    print(f"snapshots={snaps} days={doc.get('days')} last_days={sorted((doc.get('last') or {}).keys())} fids={len(changes)} entries={entries} bytes={len(text.encode('utf-8'))}")
    # 대표 예시 출력
    flat = []
    for fid, arr in changes.items():
        for c in arr:
            flat.append((c.get("day"), c.get("t"), fid, c))
    flat.sort(key=lambda x: (x[0] or "", x[1] or ""), reverse=True)
    for day, t, fid, c in flat[:20]:
        print(f"  {c.get('mmdd')} {t} {fid} {c.get('kind')}{' ['+str(c.get('src'))+']' if c.get('src') else ''} reg {c.get('from_reg')}->{c.get('to_reg')} sub {c.get('from_sub')}->{c.get('to_sub')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
