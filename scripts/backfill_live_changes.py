#!/usr/bin/env python3
"""data/live_changes.json 백필 — data/live_icn.json 실제 커밋 이력을 순회해
최근 2일(어제+오늘, KST) 편명별 기종(sub)·AC(reg) 변경 기록을 미리 채운다.

· scripts/sync_github.py 의 update_live_changes_doc() 와 똑같은 규칙을 커밋 스냅샷마다 적용한다.
· 기준 시작: 2026-12-30 15:00 UTC = 2026-12-31 00:00 KST.
· 각 스냅샷의 시각은 커밋 시각(committer date, KST)을 쓴다.
· 마지막(최신) 스냅샷은 작업 트리의 data/live_icn.json 이 더 새로우면 그것을 마지막으로 한 번 더 적용한다.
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


def main():
    log = git("log", "--reverse", "--since=" + SINCE_UTC, "--format=%H %ct", "--", "data/live_icn.json")
    rows = []
    for line in log.splitlines():
        parts = line.strip().split()
        if len(parts) < 2:
            continue
        sha, ct = parts[0], int(parts[1])
        rows.append((sha, ct))
    print(f"commits={len(rows)}")
    doc = {}
    seen_days = set()
    snaps = 0
    for sha, ct in rows:
        raw = git("show", f"{sha}:data/live_icn.json", binary=True)
        try:
            obj = json.loads(raw.decode("utf-8"))
        except Exception:
            continue
        flights = obj.get("flights") if isinstance(obj, dict) else None
        if not isinstance(flights, dict):
            continue
        now = datetime.fromtimestamp(ct, KST)
        doc = sg.update_live_changes_doc(doc, flights, now)
        seen_days.add(now.strftime("%Y%m%d"))
        snaps += 1
    # 작업 트리의 최신 data/live_icn.json (커밋보다 새로울 수 있음)을 현재 시각(KST)으로 한 번 더 반영
    try:
        with open(sg.OUT_PATH, "r", encoding="utf-8") as f:
            cur = json.load(f)
        flights = cur.get("flights") if isinstance(cur, dict) else None
        if isinstance(flights, dict) and flights:
            now = datetime.now(KST)
            doc = sg.update_live_changes_doc(doc, flights, now)
            snaps += 1
    except Exception as exc:
        print("WARN current live_icn skipped:", exc, file=sys.stderr)
    text = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
    with open(sg.CHANGES_PATH, "w", encoding="utf-8") as f:
        f.write(text)
    changes = doc.get("changes") or {}
    entries = sum(len(v) for v in changes.values() if isinstance(v, list))
    print(f"snapshots={snaps} days={doc.get('days')} fids={len(changes)} entries={entries} bytes={len(text.encode('utf-8'))}")
    # 대표 예시 출력
    flat = []
    for fid, arr in changes.items():
        for c in arr:
            flat.append((c.get("day"), c.get("t"), fid, c))
    flat.sort(key=lambda x: (x[0] or "", x[1] or ""), reverse=True)
    for day, t, fid, c in flat[:15]:
        print(f"  {c.get('mmdd')} {t} {fid} {c.get('kind')} reg {c.get('from_reg')}->{c.get('to_reg')} sub {c.get('from_sub')}->{c.get('to_sub')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
