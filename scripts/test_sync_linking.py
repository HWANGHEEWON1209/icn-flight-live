#!/usr/bin/env python3
"""sync_github.py 연결편(prev/next) 1:1 매칭 단위 테스트.

실행: python3 scripts/test_sync_linking.py   (또는 python3 -m unittest scripts/test_sync_linking.py)
- HL8073 실데이터 시나리오(RS382↔RS95, RS248↔RS381, RS96↔RS247)
- 전체 오늘 live_icn.json 재계산 시 같은 도착편→2개 출발편 prev / 같은 출발편→2개 도착편 next 중복 0건
- 기존 정상 연결편(KE94↔KE475, KE2180↔KE145) 보존
- 1:1 매칭 합성 케이스(한 도착편에 출발편 2개, 도착편 2개 뒤 출발편, 지연 역전, 날짜 경계 등)
"""
import importlib.util
import json
import os
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data")

_spec = importlib.util.spec_from_file_location("sync_github", os.path.join(HERE, "sync_github.py"))
sg = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sg)

TODAY = "20270102"


def A(f, s, e="", reg="HL0001", date=TODAY, ap="XXX", nm="공항", g="", st="", t="T2"):
    """도착편 item (fetch_all collect_all_arr / 캐시 by_reg 형태)."""
    hhmm = e or s
    it = {"f": f, "reg": reg, "date": date, "dt": f"{date}{hhmm}", "s": s, "e": e, "ap": ap, "nm": nm, "g": g, "st": st, "t": t}
    return it


def D(f, s, e="", reg="HL0001", date=TODAY, ap="XXX", nm="공항", g="", st="", t="T2"):
    """출발편 item (dep_by_reg 형태 — date는 이번 수정에서 추가, 없으면 dt 앞 8자리로 대체)."""
    hhmm = e or s
    it = {"f": f, "reg": reg, "date": date, "dt": f"{date}{hhmm}", "s": s, "e": e, "ap": ap, "nm": nm, "g": g, "st": st, "t": t}
    return it


def rec_today(f, d, s, e="", reg="HL0001", st="", g="", ap="XXX", nm="공항", t="T2"):
    """main()의 오늘 arr/dep 값(v 리스트 원소) 형태."""
    r = {"d": d, "f": f, "s": s, "e": e, "g": g, "t": t, "r": "", "ap": ap, "nm": nm, "reg": reg, "st": st, "_eff": f"{TODAY}{e or s}"}
    return r


def link_sig(x):
    if not isinstance(x, dict):
        return None
    return (x.get("f"), x.get("day"), x.get("s"), x.get("e"))


def build_from_items(arrs, deps, today=TODAY):
    """item 목록 → (all_arr_by_reg, dep_by_reg, arr, dep) 형태로 감싸 build_flights_with_links 실행."""
    all_arr, dep_by = {}, {}
    arr, dep = {}, {}
    for a in arrs:
        all_arr.setdefault(a.get("reg", "HL0001"), []).append(a)
        if a.get("date") == today:
            arr.setdefault(a["f"], []).append(rec_today(a["f"], "A", a["s"], a.get("e", ""), a.get("reg", "HL0001"), a.get("st", ""), a.get("g", "")))
    for d in deps:
        dep_by.setdefault(d.get("reg", "HL0001"), []).append(d)
        if d.get("date") == today:
            dep.setdefault(d["f"], []).append(rec_today(d["f"], "D", d["s"], d.get("e", ""), d.get("reg", "HL0001"), d.get("st", ""), d.get("g", "")))
    flights, pc, nc = sg.build_flights_with_links(arr, dep, all_arr, dep_by, today)
    return flights, pc, nc


class TestHL8073(unittest.TestCase):
    """2027-01-02 HL8073 실제 동선 — 도착편 지연(RS382 21:25)이 먼저 떠서 RS95(20:55)와 추정 시각이 역전된 상황."""

    def setUp(self):
        reg = "HL8073"
        self.arrs = [
            # 전일 도착편(같은 기체) — 후보에 섞여 있어도 오늘 짝을 가로채면 안 된다
            A("RS382", "2005", "2049", reg, "20270101"),
            A("RS248", "1405", "1435", reg, "20270101"),
            # 오늘
            A("RS96", "0715", "0832", reg, TODAY, st="288"),
            A("RS248", "1405", "1515", reg, TODAY, st="286"),
            A("RS382", "2005", "2125", reg, TODAY, st="287"),
        ]
        self.deps = [
            # 내일 출발편(같은 기체 HL8073으로 내려온 RS259) — 버그 때 RS382.next가 여기로 엇갈렸다
            D("RS259", "0920", "0920", reg, "20270103"),
            D("RS267", "1640", "1640", reg, "20270103"),
            # 오늘
            D("RS247", "0810", "0934", reg, TODAY, st="288"),
            D("RS381", "1520", "1640", reg, TODAY, st="286"),
            D("RS95", "2055", "2055", reg, TODAY, st="287"),
        ]
        self.fl, self.pc, self.nc = build_from_items(self.arrs, self.deps)

    def test_rs96_rs247(self):
        self.assertEqual(link_sig(self.fl["RS96"].get("next")), ("RS247", "01/02", "0810", "0934"))
        self.assertEqual(link_sig(self.fl["RS247"].get("prev")), ("RS96", None, "0715", "0832"))

    def test_rs248_rs381(self):
        self.assertEqual(link_sig(self.fl["RS248"].get("next")), ("RS381", "01/02", "1520", "1640"))
        self.assertEqual(link_sig(self.fl["RS381"].get("prev")), ("RS248", None, "1405", "1515"))

    def test_rs382_rs95_inverted_but_paired(self):
        # 핵심: 계획 시각(20:05 < 20:55)·주기장(287) 기준 원래 짝. RS248 중복 prev 금지.
        self.assertEqual(link_sig(self.fl["RS382"].get("next")), ("RS95", "01/02", "2055", "2055"))
        self.assertEqual(link_sig(self.fl["RS95"].get("prev")), ("RS382", None, "2005", "2125"))
        self.assertNotEqual(self.fl["RS95"]["prev"]["f"], "RS248")
        # 내일 출발편으로 엇갈리지 않는다
        self.assertNotEqual(self.fl["RS382"]["next"]["f"], "RS259")

    def test_no_duplicate_prev_next(self):
        prev_refs = [link_sig(v["prev"]) for v in self.fl.values() if v["d"] == "D" and v.get("prev")]
        next_refs = [link_sig(v["next"]) for v in self.fl.values() if v["d"] == "A" and v.get("next")]
        self.assertEqual(len(prev_refs), len(set(prev_refs)), f"중복 prev: {prev_refs}")
        self.assertEqual(len(next_refs), len(set(next_refs)), f"중복 next: {next_refs}")
        self.assertEqual(self.pc, 3)
        self.assertEqual(self.nc, 3)


class TestOneToOne(unittest.TestCase):
    def test_arrival_followed_by_two_departures_no_dup(self):
        arrs = [A("KE1", "0600", "0600")]
        deps = [D("KE2", "0730", "0730"), D("KE3", "0900", "0900")]
        fl, pc, nc = build_from_items(arrs, deps)
        self.assertEqual(fl["KE1"]["next"]["f"], "KE2")
        self.assertEqual(fl["KE2"]["prev"]["f"], "KE1")
        self.assertNotIn("prev", fl["KE3"])  # 두 번째 출발편에 같은 도착편 중복 연결 금지
        self.assertEqual((pc, nc), (1, 1))

    def test_two_arrivals_before_one_departure_latest_wins(self):
        arrs = [A("KE1", "0500", "0500"), A("KE2", "0700", "0700")]
        deps = [D("KE3", "0830", "0830")]
        fl, pc, nc = build_from_items(arrs, deps)
        self.assertEqual(fl["KE3"]["prev"]["f"], "KE2")  # 가장 최근 도착편 1개만
        self.assertEqual(fl["KE2"]["next"]["f"], "KE3")
        self.assertNotIn("next", fl["KE1"])
        self.assertEqual((pc, nc), (1, 1))

    def test_delay_inversion_same_pair(self):
        # 도착편만 지연 반영: 계획 20:05 < 출발 20:55, 추정 21:25 > 20:55
        arrs = [A("RS382", "2005", "2125", st="287")]
        deps = [D("RS95", "2055", "2055", st="287")]
        fl, _, _ = build_from_items(arrs, deps)
        self.assertEqual(fl["RS382"]["next"]["f"], "RS95")
        self.assertEqual(fl["RS95"]["prev"]["f"], "RS382")

    def test_scheduled_tie_arrival_first(self):
        arrs = [A("KE1", "1520", "1520")]
        deps = [D("KE2", "1520", "1520")]
        fl, _, _ = build_from_items(arrs, deps)
        self.assertEqual(fl["KE1"]["next"]["f"], "KE2")
        self.assertEqual(fl["KE2"]["prev"]["f"], "KE1")

    def test_next_day_departure_gets_day_label(self):
        arrs = [A("KE1", "2200", "2200")]
        deps = [D("KE2", "0010", "0010", date="20270103")]
        fl, _, _ = build_from_items(arrs, deps)
        self.assertEqual(link_sig(fl["KE1"]["next"]), ("KE2", "01/03", "0010", "0010"))

    def test_prev_from_yesterday_gets_day_label(self):
        arrs = [A("KE1", "2310", "2310", date="20270101")]
        deps = [D("KE2", "0040", "0040")]
        fl, _, _ = build_from_items(arrs, deps)
        self.assertEqual(link_sig(fl["KE2"]["prev"]), ("KE1", "01/01", "2310", "2310"))

    def test_missing_date_falls_back_to_dt(self):
        # 예전 캐시 파일처럼 date 필드가 없는 출발편 item — dt 앞 8자리로 날짜를 대신 쓴다
        d = {"f": "KE2", "dt": "202701020900", "s": "0900", "e": "0900", "ap": "XXX", "nm": "공항", "g": "", "st": "", "t": "T2", "reg": "HL0001"}
        a = A("KE1", "0700", "0700")
        fl, _, _ = sg.build_flights_with_links(
            {"KE1": [rec_today("KE1", "A", "0700", "0700")]},
            {"KE2": [rec_today("KE2", "D", "0900", "0900")]},
            {"HL0001": [a]}, {"HL0001": [d]}, TODAY,
        )
        self.assertEqual(fl["KE2"]["prev"]["f"], "KE1")

    def test_missing_s_falls_back_to_dt(self):
        a = {"f": "KE1", "date": TODAY, "dt": f"{TODAY}0705", "s": "", "e": "0705", "ap": "XXX", "nm": "공항", "g": "", "st": "", "t": "T2", "reg": "HL0001"}
        deps = [D("KE2", "0900", "0900")]
        fl, _, _ = build_from_items([a], deps)
        self.assertEqual(fl["KE2"]["prev"]["f"], "KE1")

    def test_different_reg_never_links(self):
        arrs = [A("KE1", "0700", "0700", reg="HL1111")]
        deps = [D("KE2", "0900", "0900", reg="HL2222")]
        fl, pc, nc = build_from_items(arrs, deps)
        self.assertNotIn("prev", fl["KE2"])
        self.assertNotIn("next", fl["KE1"])
        self.assertEqual((pc, nc), (0, 0))

    def test_alternating_chain_per_reg(self):
        arrs = [A("KE10", "0100", "0100"), A("KE12", "1000", "1000"), A("KE14", "1900", "1900")]
        deps = [D("KE11", "0300", "0300"), D("KE13", "1200", "1200"), D("KE15", "2100", "2100")]
        fl, pc, nc = build_from_items(arrs, deps)
        for a_f, d_f in (("KE10", "KE11"), ("KE12", "KE13"), ("KE14", "KE15")):
            self.assertEqual(fl[a_f]["next"]["f"], d_f)
            self.assertEqual(fl[d_f]["prev"]["f"], a_f)
        self.assertEqual((pc, nc), (3, 3))


# ── 실제 live 데이터 재계산 검증 ─────────────────────────────────────────────
def _load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


def _real_inputs(live, past, preview, today):
    """live_icn(오늘) + live_past(D-2·D-1 도착) + live_preview(D+1·D+2 출발)로 sync main()과 같은 입력을 복원."""
    flights = live["flights"]
    arr, dep, today_arr_by_reg = {}, {}, {}
    for fid, v in flights.items():
        hhmm = str(v.get("e") or v.get("s") or "").strip()
        rec = {k: val for k, val in v.items() if k not in ("next", "prev", "wx")}
        rec["_eff"] = f"{today}{hhmm}"
        if v.get("d") == "A":
            arr.setdefault(fid, []).append(rec)
            reg = v.get("reg")
            if reg and len(hhmm) == 4:
                today_arr_by_reg.setdefault(reg, []).append({
                    "f": v.get("f", fid), "date": today, "dt": rec["_eff"], "s": v.get("s", ""), "e": v.get("e", ""),
                    "ap": v.get("ap", ""), "nm": v.get("nm", ""), "g": v.get("g", ""), "st": v.get("st", ""), "t": v.get("t", ""),
                })
        else:
            dep.setdefault(fid, []).append(rec)
    all_arr = {}
    for day, lst in (past or {}).items():
        for it in lst if isinstance(lst, list) else []:
            if it.get("d") != "A":
                continue
            reg = str(it.get("reg") or "").strip().upper()
            hhmm = str(it.get("e") or it.get("s") or "").strip()
            if not reg or len(hhmm) != 4:
                continue
            all_arr.setdefault(reg, []).append({
                "f": it.get("f", ""), "date": day, "dt": f"{day}{hhmm}", "s": it.get("s", ""), "e": it.get("e", ""),
                "ap": it.get("ap", ""), "nm": it.get("nm", ""), "g": it.get("g", ""), "st": it.get("st", ""), "t": it.get("t", ""),
            })
    for reg, items in today_arr_by_reg.items():
        all_arr.setdefault(reg, []).extend(items)
    dep_by = {}
    for day, lst in (preview or {}).items():
        for it in lst if isinstance(lst, list) else []:
            if it.get("d") != "D":
                continue
            reg = str(it.get("reg") or "").strip().upper()
            hhmm = str(it.get("e") or it.get("s") or "").strip()
            if not reg or len(hhmm) != 4:
                continue
            dep_by.setdefault(reg, []).append({
                "f": it.get("f", ""), "date": day, "dt": f"{day}{hhmm}", "ap": it.get("ap", ""), "nm": it.get("nm", ""),
                "s": it.get("s", ""), "e": it.get("e", ""), "g": it.get("g", ""), "st": it.get("st", ""), "t": it.get("t", ""),
            })
    for fid, v in flights.items():
        if v.get("d") != "D":
            continue
        reg = v.get("reg")
        hhmm = str(v.get("e") or v.get("s") or "").strip()
        if reg and len(hhmm) == 4:
            dep_by.setdefault(reg, []).append({
                "f": v.get("f", fid), "date": today, "dt": f"{today}{hhmm}", "ap": v.get("ap", ""), "nm": v.get("nm", ""),
                "s": v.get("s", ""), "e": v.get("e", ""), "g": v.get("g", ""), "st": v.get("st", ""), "t": v.get("t", ""),
            })
    return arr, dep, all_arr, dep_by


class TestRealLiveData(unittest.TestCase):
    """커밋된 오늘 데이터를 새 매칭으로 다시 계산 — 중복 0건·정상 연결 보존."""

    @classmethod
    def setUpClass(cls):
        cls.live = _load("live_icn.json")
        cls.past = _load("live_past.json")
        cls.preview = _load("live_preview.json")
        md = str(cls.live.get("updated_at", "")).split(" ")[0].replace("/", "")
        cls.today = "2027" + md
        cls.today_md = md[:2] + "/" + md[2:4]
        cls.orig = cls.live["flights"]
        arr, dep, all_arr, dep_by = _real_inputs(cls.live, cls.past, cls.preview, cls.today)
        cls.fl, cls.pc, cls.nc = sg.build_flights_with_links(arr, dep, all_arr, dep_by, cls.today)

    def test_no_duplicate_prev(self):
        seen = {}
        dups = []
        for fid, v in self.fl.items():
            if v.get("d") != "D" or not isinstance(v.get("prev"), dict):
                continue
            p = v["prev"]
            key = (v.get("reg", ""), p.get("f"), p.get("day", self.today_md), p.get("s"), p.get("e"))
            if key in seen:
                dups.append((seen[key], fid, key))
            seen[key] = fid
        self.assertEqual(dups, [], f"중복 prev {len(dups)}건: {dups[:5]}")

    def test_no_duplicate_next(self):
        seen = {}
        dups = []
        for fid, v in self.fl.items():
            if v.get("d") != "A" or not isinstance(v.get("next"), dict):
                continue
            nx = v["next"]
            key = (v.get("reg", ""), nx.get("f"), nx.get("day"), nx.get("s"), nx.get("e"))
            if key in seen:
                dups.append((seen[key], fid, key))
            seen[key] = fid
        self.assertEqual(dups, [], f"중복 next {len(dups)}건: {dups[:5]}")

    def test_today_pairs_symmetric(self):
        """오늘끼리 이어진 짝은 A.next ↔ D.prev가 서로를 가리켜야 한다."""
        for fid, v in self.fl.items():
            if v.get("d") == "A" and isinstance(v.get("next"), dict) and v["next"].get("day") == self.today_md:
                t = self.fl.get(v["next"]["f"])
                self.assertIsNotNone(t, f"{fid}.next 대상 {v['next']['f']} 없음")
                self.assertEqual(t.get("d"), "D")
                self.assertIsNotNone(t.get("prev"), f"{v['next']['f']}.prev 없음")
                self.assertEqual((t["prev"]["f"], t["prev"]["s"], t["prev"]["e"]), (fid, v["s"], v.get("e", "")))
            if v.get("d") == "D" and isinstance(v.get("prev"), dict) and not v["prev"].get("day"):
                t = self.fl.get(v["prev"]["f"])
                self.assertIsNotNone(t, f"{fid}.prev 대상 {v['prev']['f']} 없음")
                self.assertEqual(t.get("d"), "A")
                self.assertIsNotNone(t.get("next"), f"{v['prev']['f']}.next 없음")
                self.assertEqual((t["next"]["f"], t["next"]["s"], t["next"]["e"]), (fid, v["s"], v.get("e", "")))

    def test_hl8073_if_today(self):
        if self.today != "20270102" or not all(f in self.fl for f in ("RS95", "RS382", "RS248", "RS381", "RS96", "RS247")):
            self.skipTest("HL8073 2027-01-02 데이터 아님")
        self.assertEqual(link_sig(self.fl["RS96"].get("next")), ("RS247", "01/02", "0810", "0934"))
        self.assertEqual(link_sig(self.fl["RS247"].get("prev")), ("RS96", None, "0715", "0832"))
        self.assertEqual(link_sig(self.fl["RS248"].get("next")), ("RS381", "01/02", "1520", "1640"))
        self.assertEqual(link_sig(self.fl["RS381"].get("prev")), ("RS248", None, "1405", "1515"))
        self.assertEqual(link_sig(self.fl["RS382"].get("next")), ("RS95", "01/02", "2055", "2055"))
        self.assertEqual(link_sig(self.fl["RS95"].get("prev")), ("RS382", None, "2005", "2125"))

    def test_keep_normal_links(self):
        for a_f, d_f in (("KE94", "KE475"), ("KE2180", "KE145")):
            if a_f not in self.fl or d_f not in self.fl:
                continue
            self.assertEqual(self.fl[a_f]["next"]["f"], d_f)
            self.assertEqual(self.fl[d_f]["prev"]["f"], a_f)


if __name__ == "__main__":
    unittest.main(verbosity=2)
