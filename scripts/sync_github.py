#!/usr/bin/env python3
"""GitHub Actions 독립 웹앱용 동기화 스크립트 (인천공항 편명 조회 · GitHub Pages).

· 공공데이터포털(statusOfAllFltDeOdp 등)에서 오늘·전날·다음날·모레·어제·그제 운항 데이터를 받아
  data/live_icn.json · data/live_preview.json · data/live_past.json 을 갱신한다.
· 영종구 날씨/인천공항 날씨는 무료·무키 Open-Meteo API로 받아 data/live_yj_wx.json 에 저장한다.
· DATA_GO_KR_SERVICE_KEY 는 오직 환경변수(os.environ)로만 읽고 절대 출력·저장하지 않는다.
"""
import hashlib
import json
import os
import re
import time
import sys
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone

import requests

try:
    import fcntl
except ImportError:  # pragma: no cover - POSIX가 아닌 환경
    fcntl = None

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
CACHE_DIR = os.path.join(ROOT, "cache")
STATE_KEY = "live_icn"
OUT_PATH = os.path.join(DATA_DIR, "live_icn.json")
DOW_CACHE_PATH = os.path.join(DATA_DIR, "dow_map_cache.json")
DOW_CACHE_TTL_SECONDS = 20 * 3600       # 20시간 이상 오래됐거나 날짜가 바뀌면 7일 스캔 재실행
DOW_SCAN_OFFSETS = (-3, -2, -1, 0, 1, 2, 3)  # data.go.kr 제공 7일 범위(요일 7개가 정확히 1번씩)
DOW_WEEKDAYS = "월화수목금토일"
DOW_SCAN_ROWS = 2000                   # 2000건/페이지 허용 확인(12/30) → 7일×2방향=14콜로 1일 스캔
CACHE_TTL_SECONDS = 25 * 60            # 운영계정(100,000건/일) 기준 D-3~D+3 캐시 25분 TTL
PREVIEW_PATH = os.path.join(DATA_DIR, "live_preview.json")   # 1일후(D+1)·2일후(D+2) 예정편 요약
PAST_PATH = os.path.join(DATA_DIR, "live_past.json")         # 1일전(D-1)·2일전(D-2) 도착·출발 요약
CHANGES_PATH = os.path.join(DATA_DIR, "live_changes.json")   # 최근 2일(어제+오늘) 편명별 기종(sub)·AC(reg) 변경 기록
CHANGES_KEEP_DAYS = 2
CHANGES_MAX_PER_FID = 30
CACHE_FLIGHTS_V = 3                    # compact flights 스키마 버전(v3: 국제선 I + 국내선 D 포함 — 이전 캐시 무효화)
CHANGE_KEYS = ("g", "st", "e", "r", "c", "x")  # 변경 로그 대상 필드
CHANGE_MAX = 120
_CACHED_FLIGHTS = {}                   # date_str -> 간결 예정편 목록(TTL 캐시에서 읽거나 새로 받을 때 채움)
_CACHE_JOB_FAILED = {}                 # label -> 오류문자열 (이번 실행에서 실패해 빈 값이 된 캐시 잡)
TERM = {"P01": "T1", "P02": "탑승동", "P03": "T2"}

COND_KO = {
    "Clear": "맑음",
    "MostlyClear": "대체로 맑음",
    "PartlyCloudy": "구름 조금",
    "MostlyCloudy": "구름 많음",
    "Cloudy": "흐림",
    "Foggy": "안개",
    "Haze": "연무",
    "Breezy": "바람",
    "Windy": "강풍",
    "Drizzle": "이슬비",
    "Rain": "비",
    "HeavyRain": "강한 비",
    "Sleet": "진눈깨비",
    "FreezingDrizzle": "어는 비",
    "FreezingRain": "어는 비",
    "Snow": "눈",
    "HeavySnow": "폭설",
    "Flurries": "눈발",
    "BlowingSnow": "눈보라",
    "Thunderstorms": "뇌우",
    "WintryMix": "진눈깨비",
    "Wintry Mix": "진눈깨비",
    "RainShowers": "소나기",
    "Rain Showers": "소나기",
    "ScatteredShowers": "소나기",
    "Scattered Showers": "소나기",
    "IsolatedThunderstorms": "뇌우",
    "Isolated Thunderstorms": "뇌우",
    "ScatteredThunderstorms": "뇌우",
    "Scattered Thunderstorms": "뇌우",
}
COND_KO_NORM = {re.sub(r"[^a-z]", "", k.lower()): v for k, v in COND_KO.items()}

# 공용 파일 잠금 (로컬 테스트 시 동시 실행 대비 — cache/ 는 커밋하지 않는다)
LIVE_LOCK_PATH = os.path.join(CACHE_DIR, ".live_icn.lock")

RETRY_DELAYS = (1.0, 2.5, 5.0)  # 5xx/타임아웃/연결오류/깨진 JSON 시 지수 백오프 재시도(최대 3회, 2026-12-30 상향)
# data.go.kr 오늘 도착·출발 호출용 (connect timeout, read timeout) — 느린 응답·일시 타임아웃에 견디게 여유를 둔다
# (2026-12-30 실측: connect 10s는 GitHub 러너에서 ConnectTimeout을 오히려 늘림 → 기존 20s 이상으로 유지)
DATA_GO_KR_TIMEOUT = (20, 40)
DATA_GO_KR_MAX_RETRIES = 3
# 2026-12-31: 오늘 도착·출발 2콜을 캐시 잡(10개)보다 먼저 별도 2-worker 실행기로 완료한다.
# (기존에는 10워커가 캐시 잡으로 다 차 있어 오늘 2콜이 42초 늦게 시작 → 재시도 여유도 잃었음)
# 둘 다 실패하면 18초 대기 후 최대 2회 더 시도한다(워크플로 timeout 10분 내).
TODAY_FETCH_WORKERS = 2
TODAY_FETCH_ATTEMPTS = 3          # 최초 1회 + 추가 재시도 최대 2회
TODAY_RETRY_DELAY_SECONDS = 18    # 15~20초
TODAY_RETRY_BUDGET_SECONDS = 300  # 이 시간을 넘기면 추가 재시도 생략(10분 timeout 보호)
# 캐시 잡 동시 연결 수: 10 → 5 (data.go.kr 동시 버스트 완화)
CACHE_JOB_WORKERS = 5
# 2026-12-31: data.go.kr 일시 ConnectionError로 캐시 잡 한쪽(예: 내일 출발 dep_p1)이 비면
# 그 날짜·방향이 0건인 live_preview/live_past가 정상을 덮어썼다(내일 1/1 출발 0건 → 늦은 도착편 next 전부 소실).
# 실패한 캐시 잡은 같은 실행 안에서 최대 2라운드 재시도하고, 그래도 비면 직전 파일의 정상 항목을 보존한다.
CACHE_RETRY_ROUNDS = 2
CACHE_RETRY_DELAY_SECONDS = 5
CACHE_RETRY_BUDGET_SECONDS = 420
_SECRET_KEY = ""
_HTTP_STATS = {"calls": 0, "quota": {}}  # 응답 헤더 X-RateLimit-Limit/Remaining 실측용(한도별 최신 잔여량)


class UpstreamError(Exception):
    """상위 API 오류 — 상태코드/결과코드만 담고 URL·쿼리스트링(serviceKey)은 절대 포함하지 않는다."""


def _register_service_key(key: str) -> None:
    global _SECRET_KEY
    _SECRET_KEY = urllib.parse.unquote((key or "").strip())


def _strip_url_query(m):
    u = m.group(0)
    base, sep, _q = u.partition("?")
    return base + ("?***" if sep else "")


def safe_err(exc, limit: int = 200) -> str:
    """예외를 로그에 남겨도 안전한 문자열로 정제한다.
    URL 쿼리스트링, serviceKey=..., 등록된 키 원문(URL 인코딩 포함)을 모두 마스킹한다."""
    name = type(exc).__name__
    text = str(exc or "")
    text = re.sub(r"https?://[^\s'\"<>]+", _strip_url_query, text)
    text = re.sub(r"(?i)(serviceKey|ServiceKey)\s*[=:]\s*[^&\s'\",}]+", lambda m: m.group(1) + "=***", text)
    key = _SECRET_KEY or os.environ.get("DATA_GO_KR_SERVICE_KEY", "").strip()
    if key:
        variants = {key, urllib.parse.quote(key, safe=""), urllib.parse.quote_plus(key)}
        for v in variants:
            if v and len(v) >= 4:
                text = text.replace(v, "***")
    text = re.sub(r"\s+", " ", text).strip()
    return f"{name}: {text[:limit]}"


@contextmanager
def file_lock(lock_path: str, timeout: float = 30.0):
    """fcntl.flock 공용 파일 잠금(배타). 같은 lock 파일을 쓰는 스크립트끼리 직렬화한다."""
    os.makedirs(os.path.dirname(lock_path) or ".", exist_ok=True)
    fh = open(lock_path, "a+")
    if fcntl is not None:
        deadline = time.time() + timeout
        while True:
            try:
                fcntl.flock(fh.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except BlockingIOError:
                if time.time() >= deadline:
                    fh.close()
                    raise TimeoutError(f"lock timeout: {os.path.basename(lock_path)}")
                time.sleep(0.1)
    try:
        yield
    finally:
        try:
            if fcntl is not None:
                fcntl.flock(fh.fileno(), fcntl.LOCK_UN)
        finally:
            fh.close()


def write_text_atomic(path: str, text: str) -> None:
    """tmp + flush + fsync + os.replace 원자적 파일 쓰기 (동시 읽기 시 반쪽 JSON 방지)."""
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    tmp = f"{path}.tmp.{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def http_get_json(url: str, params: dict, timeout=20, max_retries: int = 2, what: str = "api"):
    """GET → JSON. 429는 재시도 없이 즉시 중단, 5xx/타임아웃/연결오류(ConnectTimeout 등)/깨진 JSON은
    지수 백오프(RETRY_DELAYS)로 재시도한다. timeout은 숫자 또는 (connect, read) 튜플.
    어떤 실패도 URL·서비스키가 담기지 않은 UpstreamError로만 올린다."""
    last_exc = None
    for attempt in range(max_retries + 1):
        if attempt > 0:
            time.sleep(RETRY_DELAYS[min(attempt - 1, len(RETRY_DELAYS) - 1)])
        try:
            r = requests.get(url, params=params, timeout=timeout)
            try:
                _HTTP_STATS["calls"] += 1
                _lim = r.headers.get("X-RateLimit-Limit")
                _rem = r.headers.get("X-RateLimit-Remaining")
                if _lim is not None:
                    _HTTP_STATS["quota"][str(_lim)] = _rem
            except Exception:
                pass
            code = getattr(r, "status_code", 200)
            try:
                code = int(code or 0)
            except Exception:
                code = 200
            if code == 429:
                raise UpstreamError(f"HTTP 429 ({what})")
            if code >= 500:
                last_exc = UpstreamError(f"HTTP {code} ({what})")
                continue
            if code != 200:
                raise UpstreamError(f"HTTP {code} ({what})")
            try:
                return r.json()
            except Exception as exc:
                # 응답이 중간에 끊긴 경우 등 — 일시 오류일 수 있어 재시도한다
                last_exc = UpstreamError(f"invalid JSON ({what}): {type(exc).__name__}")
                continue
        except UpstreamError:
            raise
        except requests.exceptions.RequestException as exc:
            # requests 예외 문자열에는 요청 URL(serviceKey 포함)이 들어가므로 원문을 보관하지 않는다.
            last_exc = UpstreamError(f"{type(exc).__name__} ({what})")
            continue
    raise last_exc or UpstreamError(f"request failed ({what})")


def cond_to_ko(cond) -> str:
    """기상 condition(예: 'Mostly Clear', 'Partly Cloudy', 'Clear')을 한글 표기로 변환.
    공백·대소문자 차이를 정규화해 조회하고, 모르는 값은 원문을 그대로 돌려준다."""
    s = str(cond or "").strip()
    if not s:
        return ""
    key = re.sub(r"[^a-z]", "", s.lower())
    return COND_KO_NORM.get(key, s)


def fetch_icn_weather(now_dt):
    """인천공항(ICN) 현재 날씨 — Open-Meteo(무료·무키). 기존 liveData.weather 스키마 유지."""
    try:
        d = http_get_json(
            OPEN_METEO_FORECAST,
            params={
                "latitude": 37.4602,
                "longitude": 126.4407,
                "timezone": "Asia/Seoul",
                "current": "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code",
                "hourly": "weather_code,wind_speed_10m",
                "forecast_hours": 7,
                "wind_speed_unit": "kmh",
            },
            timeout=15,
            max_retries=1,
            what="open-meteo-icn",
        )
        cur = d.get("current") or {}
        if not cur:
            return None
        cond, ko, _ic = wmo_info(cur.get("weather_code"))
        snow_until = ""
        max_wind = cur.get("wind_speed_10m") or 0
        h = d.get("hourly") or {}
        ht = h.get("time") or []
        hc = h.get("weather_code") or []
        hw = h.get("wind_speed_10m") or []
        for i in range(min(len(ht), 7)):
            code = hc[i] if i < len(hc) else None
            en = wmo_info(code)[0]
            if any(k in en for k in ("Snow", "Sleet", "Flurr", "Freezing")):
                ts = str(ht[i] or "")
                if len(ts) >= 16:
                    snow_until = ts[11:16]
            wk = hw[i] if i < len(hw) and hw[i] is not None else 0
            if wk and wk > max_wind:
                max_wind = wk
        wd = deg_to_compass(cur.get("wind_direction_10m"))
        def _r(v):
            return round(v) if v is not None else None
        return {
            "cond": cond,
            "cond_ko": ko,
            "temp_c": _r(cur.get("temperature_2m")),
            "feels_c": _r(cur.get("apparent_temperature")),
            "wind_kmh": _r(cur.get("wind_speed_10m")),
            "wind_dir": wd,
            "hum": _r(cur.get("relative_humidity_2m")),
            "snow_until": snow_until,
            "max_wind": _r(max_wind) or 0,
            "updated_at": now_dt.strftime("%H:%M"),
            "attr_url": OPEN_METEO_ATTR_URL,
        }
    except Exception as exc:
        print(f"WARN icn weather skipped: {safe_err(exc, 120)}", file=sys.stderr)
        return None


# ── 영종구(영종2동) 날씨 위젯: Open-Meteo(무료·무키) + Open-Meteo Air Quality → data/live_yj_wx.json ──
YJ_WX_PATH = os.path.join(DATA_DIR, "live_yj_wx.json")
YJ_WX_STATE_KEY = "live_yj_wx"
YJ_LAT = 37.4926
YJ_LON = 126.5579                            # 인천광역시 영종구 영종2동
YJ_WX_PLACE = "영종구 영종2동"
YJ_WX_MAX_FORWARD_DAYS = 9                   # 오늘 포함 최대 10일(Open-Meteo forecast_days 상한 내)
OPEN_METEO_FORECAST = "https://api.open-meteo.com/v1/forecast"
OPEN_METEO_AIR = "https://air-quality-api.open-meteo.com/v1/air-quality"
OPEN_METEO_ATTR_URL = "https://open-meteo.com/"
YJ_WX_ATTR = "[Open-Meteo](https://open-meteo.com/)"
YJ_WX_AQ_ATTR = "[Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api)"
WIND_DIR_KO = {
    "N": "북", "NNE": "북북동", "NE": "북동", "ENE": "동북동",
    "E": "동", "ESE": "동남동", "SE": "남동", "SSE": "남남동",
    "S": "남", "SSW": "남남서", "SW": "남서", "WSW": "서남서",
    "W": "서", "WNW": "서북서", "NW": "북서", "NNW": "북북서",
}
WIND_DIRS_16 = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"]

# WMO weather code → (영문 condition(기존 cond_to_ko/아이콘 규칙 호환), 한글, 위젯 아이콘 코드)
WMO_CODES = {
    0: ("Clear", "맑음", "clear"),
    1: ("MostlyClear", "대체로 맑음", "mostly-clear"),
    2: ("PartlyCloudy", "구름 조금", "partly-cloudy"),
    3: ("Cloudy", "흐림", "cloudy"),
    45: ("Foggy", "안개", "fog"), 48: ("Foggy", "안개", "fog"),
    51: ("Drizzle", "이슬비", "drizzle"), 53: ("Drizzle", "이슬비", "drizzle"), 55: ("Drizzle", "이슬비", "drizzle"),
    56: ("FreezingDrizzle", "어는 비", "sleet"), 57: ("FreezingDrizzle", "어는 비", "sleet"),
    61: ("Rain", "비", "rain"), 63: ("Rain", "비", "rain"), 65: ("HeavyRain", "강한 비", "rain"),
    66: ("FreezingRain", "어는 비", "sleet"), 67: ("FreezingRain", "어는 비", "sleet"),
    71: ("Snow", "눈", "snow"), 73: ("Snow", "눈", "snow"), 75: ("HeavySnow", "폭설", "snow"), 77: ("Flurries", "눈발", "snow"),
    80: ("RainShowers", "소나기", "shower"), 81: ("RainShowers", "소나기", "shower"), 82: ("HeavyRain", "강한 비", "shower"),
    85: ("Snow", "눈", "snow"), 86: ("HeavySnow", "폭설", "snow"),
    95: ("Thunderstorms", "뇌우", "thunder"), 96: ("Thunderstorms", "뇌우", "thunder"), 99: ("Thunderstorms", "뇌우", "thunder"),
}


def wmo_info(code):
    try:
        return WMO_CODES[int(code)]
    except Exception:
        return ("Cloudy", "흐림", "cloudy")


def deg_to_compass(deg):
    try:
        v = float(deg)
    except Exception:
        return ""
    return WIND_DIRS_16[int((v % 360) / 22.5 + 0.5) % 16]


def pm_grade(pol, v):
    """농도(µg/m³) → 한국 환경부 기준 등급(좋음/보통/나쁨/매우나쁨)."""
    try:
        x = float(v)
    except Exception:
        return ""
    if pol == "pm10":
        return "좋음" if x <= 30 else ("보통" if x <= 80 else ("나쁨" if x <= 150 else "매우나쁨"))
    return "좋음" if x <= 15 else ("보통" if x <= 35 else ("나쁨" if x <= 75 else "매우나쁨"))


def cond_to_icon(cond) -> str:
    """condition 문자열 → 위젯 SVG 아이콘 코드(기존 규칙 유지)."""
    key = re.sub(r"[^a-z]", "", str(cond or "").lower())
    if not key:
        return "cloudy"
    if "thunder" in key or "tstorm" in key:
        return "thunder"
    if "sleet" in key or "wintry" in key or "mix" in key:
        return "sleet"
    if "snow" in key or "flurr" in key:
        return "snow"
    if "shower" in key:
        return "shower"
    if "freezingrain" in key or "rain" in key:
        return "rain"
    if "drizzle" in key:
        return "drizzle"
    if key in ("foggy", "fog", "haze", "smoky", "smoke"):
        return "fog"
    if key in ("windy", "breezy"):
        return "wind"
    if key == "clear":
        return "clear"
    if key == "mostlyclear":
        return "mostly-clear"
    if key == "partlycloudy":
        return "partly-cloudy"
    if key == "mostlycloudy":
        return "mostly-cloudy"
    if key == "cloudy":
        return "cloudy"
    return "cloudy"


def _wx_ms(kmh):
    """km/h → m/s(소수 1자리). 값이 없으면 None."""
    if kmh is None or kmh == "":
        return None
    try:
        return round(float(kmh) / 3.6, 1)
    except (TypeError, ValueError):
        return None


def _yj_aq_grades_from_openmeteo(now):
    """Open-Meteo Air Quality(모델 추정) → 현재 등급 + 날짜별 평균 등급. 실패하면 빈 dict."""
    try:
        d = http_get_json(
            OPEN_METEO_AIR,
            params={
                "latitude": YJ_LAT,
                "longitude": YJ_LON,
                "timezone": "Asia/Seoul",
                "current": "pm10,pm2_5",
                "hourly": "pm10,pm2_5",
                "forecast_days": 5,
            },
            timeout=15,
            max_retries=1,
            what="open-meteo-air",
        )
    except Exception as exc:
        print(f"WARN open-meteo air skipped: {safe_err(exc, 100)}", file=sys.stderr)
        return {}
    out = {"now": {}, "days": {}, "at": ""}
    cur = d.get("current") or {}
    if cur.get("pm10") is not None:
        out["now"]["pm10"] = pm_grade("pm10", cur.get("pm10"))
    if cur.get("pm2_5") is not None:
        out["now"]["pm25"] = pm_grade("pm25", cur.get("pm2_5"))
    ct = str(cur.get("time") or "")
    if len(ct) >= 16:
        out["at"] = ct[11:16]
    h = d.get("hourly") or {}
    times = h.get("time") or []
    acc = {}
    for i, ts in enumerate(times):
        if not isinstance(ts, str) or len(ts) < 13:
            continue
        ds = ts[:10]
        for pol, arr_name in (("pm10", "pm10"), ("pm25", "pm2_5")):
            arr = h.get(arr_name) or []
            if i < len(arr) and arr[i] is not None:
                acc.setdefault(ds, {}).setdefault(pol, []).append(arr[i])
    for ds, obj in acc.items():
        g = {}
        if obj.get("pm10"):
            g["pm10"] = pm_grade("pm10", sum(obj["pm10"]) / len(obj["pm10"]))
        if obj.get("pm25"):
            g["pm25"] = pm_grade("pm25", sum(obj["pm25"]) / len(obj["pm25"]))
        out["days"][ds] = g
    return out


def fetch_openmeteo_yj(now):
    """영종구 날씨 1콜: 현재 + 오늘~D+9 시간별/일별 예보 + 오늘 aq → build_yj_wx_payload 입력 형태로 반환."""
    d = http_get_json(
        OPEN_METEO_FORECAST,
        params={
            "latitude": YJ_LAT,
            "longitude": YJ_LON,
            "timezone": "Asia/Seoul",
            "forecast_days": 1 + YJ_WX_MAX_FORWARD_DAYS,
            "current": "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code",
            "hourly": "temperature_2m,weather_code,precipitation_probability,wind_speed_10m",
            "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max,wind_speed_10m_max",
            "wind_speed_unit": "kmh",
        },
        timeout=20,
        max_retries=1,
        what="open-meteo-yj",
    )
    cur = d.get("current") or {}
    hly = d.get("hourly") or {}
    daily = d.get("daily") or {}
    times = hly.get("time") or []
    n_t = len(times)
    h_t = hly.get("temperature_2m") or [None] * n_t
    h_c = hly.get("weather_code") or [None] * n_t
    h_p = hly.get("precipitation_probability") or [None] * n_t
    h_w = hly.get("wind_speed_10m") or [None] * n_t
    by_day = {}
    for i, ts in enumerate(times):
        if not isinstance(ts, str) or len(ts) < 13:
            continue
        ds = ts[:10]
        try:
            hh = int(ts[11:13])
        except ValueError:
            continue
        e = {"h": hh, "ic": wmo_info(h_c[i] if i < len(h_c) else None)[2]}
        tv = h_t[i] if i < len(h_t) else None
        if tv is not None:
            e["t"] = round(tv)
        pv = h_p[i] if i < len(h_p) else None
        if pv is not None:
            e["pop"] = round(pv)
        w = _wx_ms(h_w[i] if i < len(h_w) else None)
        if w is not None:
            e["w"] = w
        by_day.setdefault(ds, []).append(e)

    aq = _yj_aq_grades_from_openmeteo(now)
    dtimes = daily.get("time") or []
    n_d = len(dtimes)
    d_code = daily.get("weather_code") or [None] * n_d
    d_max = daily.get("temperature_2m_max") or [None] * n_d
    d_min = daily.get("temperature_2m_min") or [None] * n_d
    d_pop = daily.get("precipitation_probability_max") or [None] * n_d
    d_sr = daily.get("sunrise") or [None] * n_d
    d_ss = daily.get("sunset") or [None] * n_d
    d_uv = daily.get("uv_index_max") or [None] * n_d
    d_w = daily.get("wind_speed_10m_max") or [None] * n_d
    days = []
    for i, ds in enumerate(dtimes):
        _en, ko, ic = wmo_info(d_code[i] if i < n_d else None)
        try:
            dow = DOW_WEEKDAYS[datetime.strptime(ds, "%Y-%m-%d").weekday()]
        except Exception:
            dow = ""
        day = {"date": ds, "dow": dow, "cond": ko, "ic": ic}
        if i < n_d and d_min[i] is not None:
            day["lo"] = round(d_min[i])
        if i < n_d and d_max[i] is not None:
            day["hi"] = round(d_max[i])
        if i < n_d and d_pop[i] is not None:
            day["pop"] = round(d_pop[i])
        sr = d_sr[i] if i < n_d else None
        ss = d_ss[i] if i < n_d else None
        if sr and len(str(sr)) >= 16:
            day["sr"] = str(sr)[11:16]
        if ss and len(str(ss)) >= 16:
            day["ss"] = str(ss)[11:16]
        if i < n_d and d_uv[i] is not None:
            day["uv"] = round(d_uv[i])
        w = _wx_ms(d_w[i] if i < n_d else None)
        if w is not None:
            day["w"] = w
        g = (aq.get("days") or {}).get(ds) or {}
        if g.get("pm10"):
            day["pm10"] = g["pm10"]
        if g.get("pm25"):
            day["pm25"] = g["pm25"]
        hs = by_day.get(ds) or []
        if not hs:
            continue
        day["h"] = hs
        days.append(day)
    if not days:
        raise UpstreamError("open-meteo empty days")
    today_iso = now.strftime("%Y-%m-%d")
    d0 = None
    for x in days:
        if x.get("date") == today_iso:
            d0 = x
            break
    if d0 is None:
        d0 = days[0]
    _en, ko, ic = wmo_info(cur.get("weather_code"))
    nowo = {"time": str(cur.get("time") or "")[:16], "cond": ko, "ic": ic}
    if cur.get("temperature_2m") is not None:
        nowo["t"] = round(cur["temperature_2m"])
    if cur.get("apparent_temperature") is not None:
        nowo["f"] = round(cur["apparent_temperature"])
    if cur.get("relative_humidity_2m") is not None:
        nowo["hu"] = round(cur["relative_humidity_2m"])
    w = _wx_ms(cur.get("wind_speed_10m"))
    if w is not None:
        nowo["w"] = w
    wd = deg_to_compass(cur.get("wind_direction_10m"))
    if wd:
        nowo["wd"] = wd
        nowo["wd_ko"] = WIND_DIR_KO.get(wd, wd)
    if d0.get("sr"):
        nowo["sr"] = d0["sr"]
    if d0.get("ss"):
        nowo["ss"] = d0["ss"]
    if d0.get("uv") is not None:
        nowo["uv"] = d0["uv"]
    aqn = aq.get("now") or {}
    if aqn.get("pm10"):
        nowo["pm10"] = aqn["pm10"]
    if aqn.get("pm25"):
        nowo["pm25"] = aqn["pm25"]
    nowo["aq"] = "영종(Open-Meteo 모델 추정)"
    if aq.get("at"):
        nowo["aq_at"] = aq["at"]
    return {
        "attr": YJ_WX_ATTR,
        "aq_attr": YJ_WX_AQ_ATTR,
        "day0": d0,
        "now": nowo,
        "days": days,
    }


def build_yj_wx_payload(yj_today, yj_future_days, now, prev_payload=None):
    """live_yj_wx 페이로드(compact). 오늘 호출 실패면 직전 캐시 유지, 미래 캐시가 비면 직전 미래 날짜 보충."""
    prev_days = []
    if isinstance(prev_payload, dict) and isinstance(prev_payload.get("d"), list):
        prev_days = [x for x in prev_payload["d"] if isinstance(x, dict) and x.get("date") and x.get("h")]
    if not yj_today or not yj_today.get("day0") or not yj_today.get("now") or not yj_today["day0"].get("h"):
        if prev_days:
            return json.dumps(prev_payload, ensure_ascii=False, separators=(",", ":")), f"{len(prev_days)}d:stale"
        return None, "missing"
    today_iso = yj_today["day0"]["date"]
    merged = {}
    for x in prev_days:
        if x["date"] > today_iso:
            merged[x["date"]] = x  # 오래된 예보라도 날짜가 맞으면 실패 시 보충용
    for x in (yj_future_days or []):
        if isinstance(x, dict) and x.get("date") and x.get("h") and x["date"] > today_iso:
            merged[x["date"]] = x
    merged[today_iso] = yj_today["day0"]
    days = [merged[k] for k in sorted(merged)][: 1 + YJ_WX_MAX_FORWARD_DAYS]
    payload = {
        "v": 1,
        "updated_at": now.strftime("%m/%d %H:%M"),
        "place": YJ_WX_PLACE,
        "tz": "Asia/Seoul",
        "attr": yj_today.get("attr") or YJ_WX_ATTR,
        "aq_attr": yj_today.get("aq_attr") or YJ_WX_AQ_ATTR,
        "now": yj_today["now"],
        "d": days,
    }
    return json.dumps(payload, ensure_ascii=False, separators=(",", ":")), f"{len(days)}d"


WORLD_WX_BASE = "https://apis.data.go.kr/B551177/StatusOfPassengerWorldWeatherInfo"
WORLD_WX_PAGE_ROWS = 2000
WORLD_WX_MAX_PAGES = 1  # 별도 1,000건/일 한도(응답 헤더 X-RateLimit-Limit=1000) 보호: 엔드포인트당 1콜(총 2콜)
WORLD_WX_MIN_INTERVAL_SECONDS = 15 * 60  # 5분 주기에서도 상대 공항 날씨는 15분마다만 갱신(2콜×최대96회=192건/일)


def _wx_num(v):
    """기상 API 값(문자열/None/'NA')을 숫자 문자열로 정규화. 숫자가 아니면 ''."""
    s = ("" if v is None else str(v)).strip()
    if not s or s.upper() == "NA":
        return ""
    try:
        float(s)
    except Exception:
        return ""
    return s


def _wx_hhmm_min(v):
    s = str(v or "").strip()
    if len(s) == 4 and s.isdigit():
        return int(s[:2]) * 60 + int(s[2:])
    return None


def _wx_recency(item, now_min):
    """관측/예정 시각이 지금으로부터 얼마나 지났는지(분, 0~1439). 작을수록 최신."""
    tmin = _wx_hhmm_min(item.get("estimatedDateTime"))
    if tmin is None:
        tmin = _wx_hhmm_min(item.get("scheduleDateTime"))
    if tmin is None:
        return 1440
    return (now_min - tmin) % 1440


def _wx_from_item(item):
    """API 항목 → compact wx 객체. 기온이 없으면 None(값이 전혀 없으면 생략)."""
    if not item:
        return None
    t = _wx_num(item.get("temp"))
    if not t:
        return None
    wx = {"t": t}
    st = _wx_num(item.get("senstemp"))
    if st:
        wx["st"] = st
    w = _wx_num(item.get("wind"))
    if w:
        wx["w"] = w
    h = _wx_num(item.get("himidity"))
    if h:
        wx["h"] = h
    m = re.search(r"icon0*(\d+)\s*$", str(item.get("wimage") or "").strip())
    if m:
        wx["ic"] = f"{int(m.group(1)):02d}"
    return wx


def fetch_world_weather(service_key: str) -> dict:
    """상대 공항 기상(도착편 출발지/출발편 도착지)을 각 1~2페이지(총 2~4콜) 조회.

    실패하면 예외를 올려 호출한 쪽(main)이 운항 갱신을 계속하도록 한다.
    """
    out = {}
    for endpoint, side in (
        ("getPassengerArrivalsWorldWeather", "arr"),
        ("getPassengerDeparturesWorldWeather", "dep"),
    ):
        items = []
        total = 0
        for page in range(1, WORLD_WX_MAX_PAGES + 1):
            d = http_get_json(
                f"{WORLD_WX_BASE}/{endpoint}",
                params={
                    "serviceKey": service_key,
                    "pageNo": page,
                    "numOfRows": WORLD_WX_PAGE_ROWS,
                    "lang": "K",
                    "type": "json",
                },
                timeout=20,
                max_retries=3,  # 2026-12-30: 상대 공항 날씨 일시 오류 대비 재시도 강화(지수 백오프 RETRY_DELAYS)
                what=endpoint,
            )
            hdr = d.get("response", {}).get("header", {})
            if hdr.get("resultCode") != "00":
                raise UpstreamError(
                    f"{endpoint} resultCode={hdr.get('resultCode')} msg={str(hdr.get('resultMsg') or '')[:80]}"
                )
            body = d.get("response", {}).get("body", {}) or {}
            its = body.get("items") or []
            if isinstance(its, dict):
                its = [its]
            total = int(body.get("totalCount") or 0)
            items.extend(its)
            if page * WORLD_WX_PAGE_ROWS >= total or not its:
                break
        out[side] = items
    return out


def build_world_weather_index(wx_raw: dict, now_dt) -> dict:
    """① flightId 정확 매칭(도착/출발 분리) ② airportCode별 최신 유효 값 폴백 인덱스."""
    now_min = now_dt.hour * 60 + now_dt.minute
    idx = {
        "arr": {"by_fid": {}, "by_ap": {}},
        "dep": {"by_fid": {}, "by_ap": {}},
        "by_ap_all": {},
    }
    for side in ("arr", "dep"):
        for it in (wx_raw.get(side) or []):
            fid = norm_fid(it.get("flightId"))
            ap = str(it.get("airportCode") or "").strip().upper()
            wx = _wx_from_item(it)
            rec_key = _wx_recency(it, now_min)
            if fid:
                cur = idx[side]["by_fid"].get(fid)
                if cur is None:
                    idx[side]["by_fid"][fid] = (wx, rec_key, ap)
                else:
                    cur_wx, cur_key, cur_ap = cur
                    # 같은 flightId 중복 시: 유효 값 우선, 둘 다 유효하면 더 최신 관측
                    if (wx and not cur_wx) or (bool(wx) == bool(cur_wx) and rec_key < cur_key):
                        idx[side]["by_fid"][fid] = (wx, rec_key, ap)
            if wx and ap:
                for pool in (idx[side]["by_ap"], idx["by_ap_all"]):
                    cur = pool.get(ap)
                    if cur is None or rec_key < cur[0]:
                        pool[ap] = (rec_key, wx)
    return idx


def apply_world_weather(flights: dict, idx: dict) -> dict:
    """각 편에 wx 부착. flightId 정확 매칭 우선 → 없으면 airportCode 최신 유효 값 폴백."""
    stats = {
        "arr": {"total": 0, "fid": 0, "ap": 0, "none": 0},
        "dep": {"total": 0, "fid": 0, "ap": 0, "none": 0},
    }
    for fid, rec in flights.items():
        side = "arr" if rec.get("d") == "A" else "dep"
        st = stats[side]
        st["total"] += 1
        ap = str(rec.get("ap") or "").strip().upper()
        wx = None
        hit = idx[side]["by_fid"].get(norm_fid(rec.get("f") or fid))
        if hit and hit[0] and (not hit[2] or not ap or hit[2] == ap):
            wx = hit[0]
            st["fid"] += 1
        else:
            fb = idx[side]["by_ap"].get(ap) if ap else None
            if not fb:
                fb = idx["by_ap_all"].get(ap) if ap else None
            if fb:
                wx = fb[1]
                st["ap"] += 1
            else:
                st["none"] += 1
        rec.pop("wx", None)
        if wx:
            rec["wx"] = wx
    return stats


TARGET_AIRLINES = {
    "KE": "대한항공",
    "CZ": "중국남방항공",
    "AM": "아에로멕시코",
    "BX": "에어부산",
    "RS": "에어서울",
    "AI": "에어인디아",
    "UL": "스리랑카",
    "HU": "하이난",
    "EY": "에티하드",
    "ZA": "스카이 앙코르",   # 스카이 앙코르 항공(Sky Angkor) — 인천 KTI(프놈펜/떼조) ZA215 도착·ZA216 출발
    "VS": "버진",            # 버진 애틀랜틱(Virgin Atlantic) — 인천 LHR VS208 도착·VS209 출발
}


def norm_fid(fid: str) -> str:
    m = re.match(r"^([A-Z]+)0*(\d+)$", (fid or "").strip().upper())
    return f"{m.group(1)}{m.group(2)}" if m else (fid or "").strip().upper()


def hhmm_from_dt(dt_str: str) -> str:
    s = (dt_str or "").strip()
    if len(s) >= 12 and s[-4:].isdigit():
        return s[-4:]
    return s


def match_airline_code(fid: str, air_name: str) -> str:
    for code, expected in TARGET_AIRLINES.items():
        if fid.startswith(code) and fid[len(code):].isdigit():
            # Verify airline name if present so we don't accidentally match wrong codeshare
            if air_name and expected not in air_name:
                if code == "CZ" and "남방" in air_name:
                    return code
                if code == "AM" and ("멕시코" in air_name or "MEXICO" in air_name.upper()):
                    return code
                if code == "AI" and ("인디아" in air_name or "INDIA" in air_name.upper()):
                    return code
                if code == "UL" and ("스리랑카" in air_name or "SRILANKAN" in air_name.upper()):
                    return code
                if code == "HU" and ("하이난" in air_name or "HAINAN" in air_name.upper()):
                    return code
                if code == "EY" and ("에티하드" in air_name or "ETIHAD" in air_name.upper()):
                    return code
                if code == "ZA" and ("앙코르" in air_name or "ANGKOR" in air_name.upper()):
                    return code
                if code == "VS" and ("버진" in air_name or "VIRGIN" in air_name.upper()):
                    return code
                continue
            return code
    return ""


def norm_dt12(dt_str: str) -> str:
    s = (dt_str or "").strip()
    return s[:12] if len(s) >= 12 and s[:12].isdigit() else ""


def fetch_all(service_key: str, endpoint: str, is_arr: bool, target_date: str, collect_all_arr: bool = False, retries: int = DATA_GO_KR_MAX_RETRIES):
    url = f"https://apis.data.go.kr/B551177/statusOfAllFltDeOdp/{endpoint}"
    out = {}
    arr_by_reg = {}
    page = 1
    num_rows = 2000  # 2000건/페이지 허용 확인(12/30): 당일 도착·출발 각 1콜(2콜)로 축소
    while True:
        # HTTP 200이어도 data.go.kr 내부 오류(resultCode 99 등 일시 장애)가 올 수 있어 백오프로 재시도한다
        _rc_max = min(3, retries + 1)
        for _rc_try in range(_rc_max):
            d = http_get_json(
                url,
                params={
                    "serviceKey": service_key,
                    "pageNo": page,
                    "numOfRows": num_rows,
                    "searchDate": target_date,
                    "searchFrom": "0000",
                    "searchTo": "2400",
                    "type": "json",
                },
                timeout=DATA_GO_KR_TIMEOUT,
                max_retries=retries,
                what=endpoint,
            )
            hdr = d.get("response", {}).get("header", {})
            rc_code = str(hdr.get("resultCode") or "")
            if rc_code == "00":
                break
            if rc_code == "99" and _rc_try < _rc_max - 1:
                time.sleep(RETRY_DELAYS[min(_rc_try, len(RETRY_DELAYS) - 1)])
                continue
            raise UpstreamError(
                f"{endpoint} resultCode={hdr.get('resultCode')} msg={str(hdr.get('resultMsg') or '')[:80]}"
            )
        body = d.get("response", {}).get("body", {})
        items = body.get("items", []) or []
        total = int(body.get("totalCount") or 0)
        for x in items:
            # 2027-01-01: 국제선(I) + 국내선(D) 출도착 모두 수집(예: KE1404 부산→인천 T2)
            if (x.get("typeOfFlight") or "") not in ("I", "D"):
                continue
            if (x.get("codeshare") or "").strip() == "Slave":
                continue
            tid = (x.get("terminalId") or "").strip()
            if tid and not tid.startswith("P"):
                continue  # skip cargo terminals C01/C02/C03
            fid = norm_fid(x.get("flightId"))
            reg = (x.get("aircraftRegNo") or "").strip().upper()
            sched_dt = norm_dt12(x.get("scheduleDatetime"))
            est_dt = norm_dt12(x.get("estimatedDatetime"))
            eff_dt = est_dt or sched_dt

            if is_arr and collect_all_arr and reg and eff_dt:
                arr_by_reg.setdefault(reg, []).append({
                    "f": fid,
                    "dt": eff_dt,
                    "date": target_date,
                    "s": hhmm_from_dt(sched_dt),
                    "e": hhmm_from_dt(est_dt),
                    "ap": (x.get("airportCode") or "").strip(),
                    "nm": (x.get("airport") or "").strip(),
                    "g": (x.get("gateNumber") or "").strip(),
                    "st": (x.get("fstandPosition") or "").strip(),
                    "t": TERM.get(tid, tid),
                })

            air = (x.get("airline") or "").strip()
            code = match_airline_code(fid, air)
            if not code:
                continue
            rec = {
                "d": "A" if is_arr else "D",
                "f": fid,
                "s": hhmm_from_dt(x.get("scheduleDatetime")),
                "e": hhmm_from_dt(x.get("estimatedDatetime")),
                "g": (x.get("gateNumber") or "").strip(),
                "t": TERM.get(tid, tid),
                "r": (x.get("remark") or "").strip(),
                "ap": (x.get("airportCode") or "").strip(),
                "nm": (x.get("airport") or "").strip(),
                "_eff": eff_dt,
            }
            sub = (x.get("aircraftSubtype") or "").strip().upper()
            st = (x.get("fstandPosition") or "").strip()
            if reg:
                rec["reg"] = reg
            if sub:
                rec["sub"] = sub
            if st:
                rec["st"] = st
            if is_arr:
                c = (x.get("carousel") or "").strip()
                ex = (x.get("exitNumber") or "").strip()
                if c:
                    rec["c"] = c
                if ex:
                    rec["x"] = ex
            else:
                ck = (x.get("chkinRange") or "").strip()
                if ck and ck != "-":
                    rec["ck"] = ck
            out.setdefault(fid, []).append(rec)
        if page * num_rows >= total or not items:
            break
        page += 1
        if page > 5:
            break
    if collect_all_arr:
        return out, arr_by_reg
    return out


def _compact_flights_for_cache(out: dict) -> list:
    """캐시 파일에 함께 저장할 간결한 예정편 목록(미리보기용) — fid별 대표 1건, 빈 필드는 생략."""
    lst = []
    for _fid, recs in out.items():
        if not recs:
            continue
        rec = recs[0] if len(recs) == 1 else sorted(recs, key=lambda i: i["s"])[0]
        it = {}
        for k in ("d", "f", "s", "e", "r", "ap", "nm", "g", "t", "reg", "sub", "st", "c"):
            v = str(rec.get(k, "") or "").strip()
            if v:
                it[k] = v
        lst.append(it)
    lst.sort(key=lambda i: (i.get("s", ""), i.get("f", "")))
    return lst


def load_cached_by_reg(service_key: str, date_str: str, is_arr: bool) -> dict:
    kind = "arr" if is_arr else "dep"
    path = os.path.join(CACHE_DIR, f"{kind}_cache_{date_str}.json")
    try:
        if os.path.exists(path):
            # 운영계정(100,000건/일) 전환: D-3~D+3 도착/출발 캐시 모두 25분 TTL — 5분 주기에서 25~30분마다 갱신
            max_age = CACHE_TTL_SECONDS
            if (time.time() - os.path.getmtime(path)) < max_age:
                with open(path, "r", encoding="utf-8") as f:
                    cached = json.load(f)
                if (
                    cached.get("date") == date_str
                    and isinstance(cached.get("by_reg"), dict)
                    and len(cached.get("by_reg")) > 0
                    and cached.get("flights_v") == CACHE_FLIGHTS_V
                    and isinstance(cached.get("flights"), list)
                    and len(cached.get("flights")) > 0
                ):
                    _CACHED_FLIGHTS[(date_str, bool(is_arr))] = cached["flights"]
                    return cached["by_reg"]
                # 0건 캐시는 완성된 캐시로 인정하지 않는다 — TTL 안이어도 다시 받아온다.
    except Exception:
        pass
    endpoint = "getFltArrivalsDeOdp" if is_arr else "getFltDeparturesDeOdp"
    out, by_reg = fetch_all(service_key, endpoint, is_arr, date_str, collect_all_arr=True, retries=1)
    if not is_arr:
        by_reg = {}
        for _, recs in out.items():
            for rec in recs:
                reg = rec.get("reg")
                eff = rec.get("_eff", "")
                if reg and eff:
                    by_reg.setdefault(reg, []).append({
                        "f": rec["f"],
                        "date": date_str,
                        "dt": eff,
                        "ap": rec["ap"],
                        "nm": rec["nm"],
                        "s": rec["s"],
                        "e": rec["e"],
                        "g": rec.get("g", ""),
                        "st": rec.get("st", ""),
                        "t": rec.get("t", ""),
                    })
    flist = _compact_flights_for_cache(out)
    if not flist and not by_reg:
        # 0건 응답(일시 장애 등)은 캐시 파일로 저장하지 않는다 — 다음 실행에서 다시 받아오게
        raise UpstreamError(f"empty result ({endpoint} {date_str})")
    _CACHED_FLIGHTS[(date_str, bool(is_arr))] = flist
    write_text_atomic(
        path,
        json.dumps(
            {"date": date_str, "by_reg": by_reg, "flights": flist, "flights_v": CACHE_FLIGHTS_V},
            ensure_ascii=False,
            separators=(",", ":"),
        ),
    )
    return by_reg


def read_cached_by_reg_file(date_str: str, is_arr: bool):
    """디스크의 기존 캐시 파일만 읽는다(나이 무관). 없거나 손상됐으면 None."""
    kind = "arr" if is_arr else "dep"
    path = os.path.join(CACHE_DIR, f"{kind}_cache_{date_str}.json")
    try:
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                cached = json.load(f)
            if cached.get("date") == date_str and isinstance(cached.get("by_reg"), dict):
                fl = cached.get("flights") if isinstance(cached.get("flights"), list) else []
                if not fl and not cached.get("by_reg"):
                    return None  # 0건 캐시 파일은 없는 것으로 본다
                if fl:
                    _CACHED_FLIGHTS[(date_str, bool(is_arr))] = fl
                return cached["by_reg"]
    except Exception:
        pass
    return None


def load_cached_by_reg_safe(service_key: str, date_str: str, is_arr: bool, label: str) -> dict:
    """D-3~D-1/D+1~D+3 캐시 로드 — 실패해도 예외를 올리지 않아 오늘 도착/출발 저장·푸시를 막지 않는다.
    실패 시 정제된 경고만 남기고, 기존 캐시 파일이 있으면 나이와 무관하게 그대로 사용한다.
    실패해서 빈 값으로 남으면 _CACHE_JOB_FAILED[label]에 기록해 main()이 같은 실행에서 재시도한다."""
    try:
        res = load_cached_by_reg(service_key, date_str, is_arr)
        _CACHE_JOB_FAILED.pop(label, None)
        return res
    except Exception as exc:
        err = safe_err(exc, 120)
        print(f"WARN cache {label} {date_str} skipped: {err}", file=sys.stderr)
        old = read_cached_by_reg_file(date_str, is_arr)
        if isinstance(old, dict) and old:
            _CACHE_JOB_FAILED.pop(label, None)
            return old
        _CACHE_JOB_FAILED[label] = err
        return {}


def load_yest_arr_by_reg(service_key: str, yest: str) -> dict:
    return load_cached_by_reg(service_key, yest, True)


def _safe_future_result(fut, label: str):
    """오늘 도착/출발 fetch 결과를 (값, 오류문자열) 로 돌려준다 — 한쪽이 실패해도 예외로 전체를 깨지 않는다."""
    try:
        return fut.result(), ""
    except Exception as exc:
        msg = safe_err(exc, 160)
        print(f"WARN today {label} failed: {msg}", file=sys.stderr)
        return None, msg


def _prev_side_fallback(prev_doc: dict, is_arr: bool, today: str):
    """직전 data/live_icn.json의 flights에서 오늘 도착(arr) 또는 출발(dep) 목록을 fetch_all과 같은 형태로 복원한다.
    직전 데이터가 오늘 것이 아니거나(날짜 MM/DD 불일치) 없으면 ({}, {}) — 어제 편을 오늘 편으로 둔갑시키지 않는다."""
    doc = prev_doc if isinstance(prev_doc, dict) else {}
    prev_md = str(doc.get("updated_at") or "").split(" ")[0]
    if prev_md != f"{today[4:6]}/{today[6:8]}":
        return {}, {}
    want = "A" if is_arr else "D"
    flights = doc.get("flights") or {}
    if not isinstance(flights, dict):
        return {}, {}
    out = {}
    by_reg = {}
    for fid, rec in flights.items():
        if not isinstance(rec, dict) or rec.get("d") != want:
            continue
        r = {k: v for k, v in rec.items() if k not in ("next", "prev", "wx")}
        hhmm = str(r.get("e") or r.get("s") or "").strip()
        if len(hhmm) != 4 or not hhmm.isdigit():
            continue
        eff = f"{today}{hhmm}"
        r["_eff"] = eff
        r.setdefault("f", fid)
        out[str(r.get("f") or fid)] = [r]
        if is_arr:
            reg = str(r.get("reg") or "").strip().upper()
            if reg:
                by_reg.setdefault(reg, []).append({
                    "f": r.get("f", fid),
                    "dt": eff,
                    "date": today,
                    "s": r.get("s", ""),
                    "e": r.get("e", ""),
                    "ap": r.get("ap", ""),
                    "nm": r.get("nm", ""),
                    "g": r.get("g", ""),
                    "st": r.get("st", ""),
                    "t": r.get("t", ""),
                })
    return out, by_reg


def _write_if_changed(path: str, text: str) -> bool:
    """내용이 달라졌을 때만 원자적으로 저장한다(불필요한 커밋·mtime 변경 방지)."""
    try:
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                if f.read() == text:
                    return False
    except Exception:
        pass
    write_text_atomic(path, text)
    return True


def _preview_day_items(preview):
    """live_preview 문서 { 'YYYYMMDD': [편 요약, ...] } 에서 날짜 키만 정리한다."""
    out = {}
    if not isinstance(preview, dict):
        return out
    for day, lst in preview.items():
        day = str(day or "")
        if len(day) == 8 and day.isdigit() and isinstance(lst, list):
            out[day] = lst
    return out


def update_live_changes_doc(prev: dict, flights: dict, now, preview: dict = None) -> dict:
    """최근 2일(어제+오늘, KST) + 예정편(D+1·D+2) 편명별 (reg·sub) 변경 기록 문서를 만든다.
    · last[day][fid] = 그 날 마지막으로 관측한 {"reg", "sub"} (비교 기준값).
    · 오늘(today_key) 맵이 비어 있는 날의 첫 실행이면 비교 없이 기준값만 심는다(자정 넘어온 값 오탐 방지).
    · 이전 값·현재 값 모두 비어 있지 않고 서로 다를 때만 기록(kind: reg / sub / both).
    · flights = 오늘 data/live_icn.json 의 flights, preview = data/live_preview.json 문서(D+1·D+2).
      예정편의 reg·sub 변경도 같은 날짜 키(last[day]) 기준으로 비교해 기록한다(2027-01-02 추가 — 전날 예정편에서
      바뀐 AC·기종이 당일 첫 실행에서 누락되던 문제 수정).
    · days=[어제, 오늘] 은 그대로 두고(프론트 모달 라벨 호환), last·changes 보관은 어제~모레(today+2)까지로 한다.
    """
    today = now.strftime("%Y%m%d")
    yday = (now - timedelta(days=1)).strftime("%Y%m%d")
    tmr = (now + timedelta(days=1)).strftime("%Y%m%d")
    dat = (now + timedelta(days=2)).strftime("%Y%m%d")
    days = [yday, today]
    pv = _preview_day_items(preview)
    keep_days = {yday, today, tmr, dat} | set(pv.keys())
    last = {}
    if isinstance(prev, dict) and isinstance(prev.get("last"), dict):
        for d, m in prev["last"].items():
            d = str(d or "")
            if d not in keep_days or not isinstance(m, dict):
                continue
            out_m = {}
            for fid, v in m.items():
                if not isinstance(v, dict):
                    continue
                reg = str(v.get("reg") or "").strip()
                sub = str(v.get("sub") or "").strip()
                if reg or sub:
                    out_m[str(fid)] = {"reg": reg, "sub": sub}
            last[d] = out_m
    changes = {}
    if isinstance(prev, dict) and isinstance(prev.get("changes"), dict):
        for fid, arr in prev["changes"].items():
            if not isinstance(arr, list):
                continue
            keep = [c for c in arr if isinstance(c, dict) and str(c.get("day") or "") in keep_days]
            if keep:
                changes[str(fid)] = keep[:CHANGES_MAX_PER_FID]
    at = now.strftime("%H:%M")
    obs_mmdd = now.strftime("%m/%d")  # 표시 시각은 변경을 관측한 시점(예정편이면 운항일의 전날일 수 있음)

    def _has_dup(fid, entry) -> bool:
        """같은 (day, field/from/to) 기록이 이미 있으면 중복으로 본다."""
        plist = changes.get(fid) if isinstance(changes.get(fid), list) else []
        for ex in plist:
            if not isinstance(ex, dict):
                continue
            if (
                str(ex.get("day") or "") == entry["day"]
                and str(ex.get("kind") or "") == entry["kind"]
                and str(ex.get("from_reg") or "") == entry["from_reg"]
                and str(ex.get("to_reg") or "") == entry["to_reg"]
                and str(ex.get("from_sub") or "") == entry["from_sub"]
                and str(ex.get("to_sub") or "") == entry["to_sub"]
            ):
                return True
        return False

    def _compare_map(fid, cur_reg, cur_sub, day_map, first_run, day, src=None):
        if not cur_reg and not cur_sub:
            return
        old = day_map.get(fid) if isinstance(day_map.get(fid), dict) else {}
        old_reg = str(old.get("reg") or "").strip()
        old_sub = str(old.get("sub") or "").strip()
        reg_chg = bool((not first_run) and old_reg and cur_reg and old_reg != cur_reg)
        sub_chg = bool((not first_run) and old_sub and cur_sub and old_sub != cur_sub)
        if reg_chg or sub_chg:
            kind = "both" if (reg_chg and sub_chg) else ("reg" if reg_chg else "sub")
            entry = {
                "day": day,
                "mmdd": obs_mmdd,
                "t": at,
                "kind": kind,
                "from_reg": old_reg,
                "to_reg": cur_reg,
                "from_sub": old_sub,
                "to_sub": cur_sub,
            }
            if src:
                entry["src"] = src
            if not _has_dup(fid, entry):
                plist = changes.get(fid) if isinstance(changes.get(fid), list) else []
                changes[fid] = ([entry] + plist)[:CHANGES_MAX_PER_FID]
        nr = cur_reg or old_reg
        ns = cur_sub or old_sub
        if old.get("reg") != nr or old.get("sub") != ns:
            day_map[fid] = {"reg": nr, "sub": ns}

    # ① 오늘(data/live_icn.json) — 기존 규칙 그대로
    today_map = last.get(today)
    today_map = dict(today_map) if isinstance(today_map, dict) else {}
    first_today_run = not today_map
    for fid, rec in (flights or {}).items():
        if not isinstance(rec, dict):
            continue
        fid = str(fid)
        cur_reg = str(rec.get("reg") or "").strip()
        cur_sub = str(rec.get("sub") or "").strip()
        _compare_map(fid, cur_reg, cur_sub, today_map, first_today_run, today)
    if today_map or not first_today_run:
        last[today] = today_map

    # ② 예정편(data/live_preview.json, D+1·D+2) — 날짜별로 같은 비교 규칙 적용
    for day in sorted(pv.keys()):
        if day == today:
            continue  # 당일은 live_icn 이 기준값을 관리한다
        pmap = last.get(day)
        pmap = dict(pmap) if isinstance(pmap, dict) else {}
        first_day_run = not pmap
        for rec in pv[day]:
            if not isinstance(rec, dict):
                continue
            fid = norm_fid(str(rec.get("f") or ""))
            if not fid:
                continue
            cur_reg = str(rec.get("reg") or "").strip()
            cur_sub = str(rec.get("sub") or "").strip()
            _compare_map(fid, cur_reg, cur_sub, pmap, first_day_run, day, src="preview")
        if pmap or not first_day_run:
            last[day] = pmap

    return {
        "updated_at": now.strftime("%m/%d %H:%M"),
        "days": days,
        "last": last,
        "changes": changes,
    }


def build_live_changes_json(now, flights: dict, preview: dict = None):
    """기존 data/live_changes.json을 읽어(없거나 손상됐으면 초기화) 최신 flights(오늘)·preview(D+1·D+2)로 갱신한 JSON 문자열을 만든다.
    어떤 오류도 밖으로 내보내지 않는다(운항 수집·저장을 절대 막지 않음)."""
    try:
        prev = _read_json_file(CHANGES_PATH) or {}
        doc = update_live_changes_doc(prev, flights, now, preview)
        return json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
    except Exception as exc:
        print(f"WARN live_changes skipped: {safe_err(exc, 140)}", file=sys.stderr)
        return None


def publish_sync_payload(raw_json: str, now, preview_json=None, past_json=None, yj_wx_json=None, chg_json=None) -> dict:
    """GitHub Pages용 퍼블리시: data/*.json 중 내용이 바뀐 파일만 원자적으로 기록한다.
    (커밋·푸시는 .github/workflows/sync.yml 이 담당)"""
    with file_lock(LIVE_LOCK_PATH):
        res = {"live": _write_if_changed(OUT_PATH, raw_json)}
        res["preview"] = _write_if_changed(PREVIEW_PATH, preview_json) if preview_json is not None else False
        res["past"] = _write_if_changed(PAST_PATH, past_json) if past_json is not None else False
        res["yjwx"] = _write_if_changed(YJ_WX_PATH, yj_wx_json) if yj_wx_json is not None else False
        if chg_json is not None:
            try:
                res["chg"] = _write_if_changed(CHANGES_PATH, chg_json)
            except Exception as exc:
                res["chg"] = False
                print(f"WARN live_changes write failed: {safe_err(exc, 140)}", file=sys.stderr)
    return res


def _dow_fetch_day(service_key: str, day: str, endpoint: str) -> dict:
    """7일 운항요일 스캔용: 하루치 도착/출발 전체(statusOfAllFltDeOdp, numOfRows=2000)에서
    TARGET_AIRLINES(대한항공 KE + 외항사 CZ/AM/BX/RS/AI/UL/HU/EY) 편명(fid) → [예정 HHMM, ...] 만 뽑는다.
    실패·누락은 예외로 올려 하루라도 실패하면 캐시를 갱신하지 않는다."""
    url = f"https://apis.data.go.kr/B551177/statusOfAllFltDeOdp/{endpoint}"
    out = {}
    seen_raw = 0
    total = 0
    page = 1
    while True:
        d = http_get_json(
            url,
            params={
                "serviceKey": service_key,
                "pageNo": page,
                "numOfRows": DOW_SCAN_ROWS,
                "searchDate": day,
                "searchFrom": "0000",
                "searchTo": "2400",
                "type": "json",
            },
            timeout=DATA_GO_KR_TIMEOUT,
            max_retries=2,
            what=endpoint,
        )
        hdr = d.get("response", {}).get("header", {})
        if hdr.get("resultCode") != "00":
            raise UpstreamError(
                f"{endpoint} {day} resultCode={hdr.get('resultCode')} msg={str(hdr.get('resultMsg') or '')[:60]}"
            )
        body = d.get("response", {}).get("body", {}) or {}
        items = body.get("items") or []
        total = int(body.get("totalCount") or 0)
        seen_raw += len(items)
        for x in items:
            # 국제선(I) + 국내선(D) 모두 포함해 운항요일 스캔
            if (x.get("typeOfFlight") or "") not in ("I", "D"):
                continue
            if (x.get("codeshare") or "").strip() == "Slave":
                continue
            tid = (x.get("terminalId") or "").strip()
            if tid and not tid.startswith("P"):
                continue
            fid = norm_fid(x.get("flightId"))
            air = (x.get("airline") or "").strip()
            if not match_airline_code(fid, air):
                continue  # TARGET_AIRLINES(대한항공 + 앱이 다루는 외항사)만 — dow_map payload 절약
            out.setdefault(fid, []).append(hhmm_from_dt(x.get("scheduleDatetime")))
        if page * DOW_SCAN_ROWS >= total or not items:
            break
        page += 1
        if page > 3:
            break
    if seen_raw < total:
        raise UpstreamError(f"{endpoint} {day} incomplete {seen_raw}/{total}")
    return out


def scan_dow_map(service_key: str, now) -> dict:
    """D-3~D+3(7일, 각 요일이 정확히 1번씩) 도착/출발을 병렬 14콜로 읽어 TARGET_AIRLINES(대한항공 + 외항사)
    편명별 실제 운항요일(days, 예: '화목토')·대표 예정시각(t, '0900')·방향(A/D)을 계산한다."""
    tasks = []
    for off in DOW_SCAN_OFFSETS:
        dt = now + timedelta(days=off)
        day = dt.strftime("%Y%m%d")
        wd = DOW_WEEKDAYS[dt.weekday()]
        tasks.append((off, wd, True, "getFltArrivalsDeOdp", day))
        tasks.append((off, wd, False, "getFltDeparturesDeOdp", day))
    results = {}
    with ThreadPoolExecutor(max_workers=7) as pool:
        futs = {pool.submit(_dow_fetch_day, service_key, t[4], t[3]): t for t in tasks}
        for fut in as_completed(futs):
            t = futs[fut]
            results[(t[0], t[2])] = fut.result()  # 예외는 그대로 올라감
    acc = {}
    for off, wd, is_arr, endpoint, day in tasks:
        key_dir = "A" if is_arr else "D"
        for fid, times in results[(off, is_arr)].items():
            rec = times[0] if len(times) == 1 else sorted(times)[0]
            e = acc.setdefault(fid, {})
            de = e.get(key_dir)
            if de is None:
                de = e[key_dir] = {"wd": set(), "cnt": {}, "last_off": -99, "last_s": ""}
            de["wd"].add(wd)
            de["cnt"][rec] = de["cnt"].get(rec, 0) + 1
            if off >= de["last_off"]:
                de["last_off"], de["last_s"] = off, rec
    dow_map = {}
    for fid in sorted(acc):
        built = {}
        for key_dir, de in acc[fid].items():
            # 스키마(dow_map_schema.md): days는 월→일 순 운항요일 문자열(예 '화목토' → 앱이 '화·목·토'로 표기), t는 HHMM
            days = "".join(c for c in DOW_WEEKDAYS if c in de["wd"])
            best_t = max(de["cnt"].items(), key=lambda kv: (kv[1], kv[0] == de["last_s"]))[0]
            built[key_dir] = {"days": days, "t": best_t}
        if len(built) == 1:
            only = next(iter(built.values()))
            dow_map[fid] = {"days": only["days"], "t": only["t"]}
        else:
            dow_map[fid] = built  # 방향별로 다를 때: {"A": {...}, "D": {...}}
    return dow_map


def load_dow_cache():
    try:
        if os.path.exists(DOW_CACHE_PATH):
            with open(DOW_CACHE_PATH, "r", encoding="utf-8") as f:
                c = json.load(f)
            if isinstance(c, dict) and isinstance(c.get("dow_map"), dict) and c["dow_map"]:
                return c
    except Exception:
        pass
    return None


def load_or_refresh_dow_map(service_key: str, now, force: bool = False):
    """dow_map 캐시(data/dow_map_cache.json): 날짜가 바뀌었거나 20시간 이상 오래됐을 때만
    7일 스캔(14콜)으로 재계산한다(force=True면 캐시가 최신이어도 즉시 재계산).
    실패(503/타임아웃 등) 시 직전 캐시 dow_map을 그대로 유지해 전체 sync를 깨뜨리지 않는다."""
    cache = load_dow_cache()
    reason = ""
    if force:
        reason = "forced"
    elif cache is None:
        reason = "missing"
    else:
        try:
            ts = float(cache.get("computed_ts"))
        except Exception:
            ts = 0.0
        age = time.time() - ts if ts > 0 else 1e12
        if age >= DOW_CACHE_TTL_SECONDS:
            reason = f"age={age / 3600:.1f}h"
        elif str(cache.get("date") or "") != now.strftime("%Y-%m-%d"):
            reason = f"date={cache.get('date') or '?'}"
    if not reason:
        return cache["dow_map"], "cached"
    try:
        dow_map = scan_dow_map(service_key, now)
        if not dow_map:
            raise UpstreamError("dow map empty")
        cache = {
            "computed_at": now.isoformat(timespec="seconds"),
            "computed_ts": time.time(),
            "date": now.strftime("%Y-%m-%d"),
            "window": [DOW_SCAN_OFFSETS[0], DOW_SCAN_OFFSETS[-1]],
            "count": len(dow_map),
            "dow_map": dow_map,
        }
        write_text_atomic(DOW_CACHE_PATH, json.dumps(cache, ensure_ascii=False, separators=(",", ":")))
        return dow_map, f"refreshed({reason})"
    except Exception as exc:
        print(f"WARN dow_map refresh skipped: {safe_err(exc, 140)}", file=sys.stderr)
        if cache is not None:
            return cache["dow_map"], "stale_cache"
        return {}, "unavailable"


def _parse_mdhm(s: str, now):
    """'MM/DD HH:MM'(KST) 문자열을 연도 보정해 datetime으로. 실패하면 None."""
    try:
        md, hm = str(s or "").strip().split(" ")
        mm, dd = [int(x) for x in md.split("/")]
        hh, mi = [int(x) for x in hm.split(":")]
        dt = now.replace(month=mm, day=dd, hour=hh, minute=mi, second=0, microsecond=0)
        if (dt - now).total_seconds() > 86400:
            dt = dt.replace(year=dt.year - 1)
        return dt
    except Exception:
        return None


def build_change_log(prev_doc: dict, flights: dict, now) -> list:
    """직전 data/live_icn.json 과 비교해 g·st·e·r·c·x 변경을 모은다(latest first, 최대 120건 누적).
    날짜(KST MM/DD)가 바뀐 첫 실행이면 초기화하고 비교하지 않는다."""
    today_md = now.strftime("%m/%d")
    if not isinstance(prev_doc, dict):
        return []
    prev_at = str(prev_doc.get("updated_at") or "")
    if prev_at[:5] != today_md:
        return []
    prev_flights = prev_doc.get("flights")
    if not isinstance(prev_flights, dict) or not prev_flights:
        return []
    prev_list = prev_doc.get("changes")
    if not isinstance(prev_list, list):
        prev_list = []
    at = now.strftime("%H:%M")
    new = []
    for fid in sorted(flights):
        cur = flights[fid]
        old = prev_flights.get(fid)
        if not isinstance(cur, dict) or not isinstance(old, dict):
            continue
        direction = str(cur.get("d") or old.get("d") or "")
        for k in CHANGE_KEYS:
            nv = str(cur.get(k) or "").strip()
            ov = str(old.get(k) or "").strip()
            if nv == ov or not nv:
                continue
            new.append({"at": at, "f": fid, "d": direction, "k": k, "old": ov or "-", "new": nv})
    return (new + [x for x in prev_list if isinstance(x, dict)])[:CHANGE_MAX]


def _read_json_file(path: str):
    """있으면 JSON으로 읽고, 없거나 손상됐으면 None."""
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return None


def _prev_side_items(prev_doc, day: str, is_arr: bool) -> list:
    """직전 live_preview/live_past 문서에서 특정 날짜·방향(d=A/D) 항목만 꺼낸다(한쪽 0건일 때 정상 데이터 보존용)."""
    if not isinstance(prev_doc, dict):
        return []
    lst = prev_doc.get(day)
    if not isinstance(lst, list):
        return []
    want = "A" if is_arr else "D"
    return [x for x in lst if isinstance(x, dict) and x.get("d") == want]


def _dep_by_reg_from_items(items: list, day: str) -> dict:
    """직전 preview의 출발편 요약 목록 → 연결편(next) 계산용 by_reg 사전. dt = 날짜 + (변경/예정 시각)."""
    by_reg = {}
    for rec in items:
        if not isinstance(rec, dict):
            continue
        reg = str(rec.get("reg") or "").strip().upper()
        hhmm = str(rec.get("e") or rec.get("s") or "").strip()
        if not reg or len(hhmm) != 4 or not hhmm.isdigit():
            continue
        by_reg.setdefault(reg, []).append({
            "f": rec.get("f", ""),
            "date": day,
            "dt": f"{day}{hhmm}",
            "ap": rec.get("ap", ""),
            "nm": rec.get("nm", ""),
            "s": rec.get("s", ""),
            "e": rec.get("e", ""),
            "g": rec.get("g", ""),
            "st": rec.get("st", ""),
            "t": rec.get("t", ""),
        })
    return by_reg


def _build_day_window(now, offsets, prev_doc):
    """offset 날짜들의 도착·출발 예정편을 모은다.
    어떤 날짜든 도착(A)·출발(D) 중 한쪽이라도 0건이면 그 날짜를 '완성'으로 보지 않는다.
    · 이번 실행에서 받은 쪽은 그대로 쓰고,
    · 빠진 쪽은 직전 파일(live_preview/live_past)의 같은 날짜·방향 정상 항목으로 보존하며,
    · 보존할 것도 없으면 missing으로 기록한다(0건 캐시를 완성으로 오인하지 않게)."""
    out = {}
    kept = []
    missing = []
    for off in offsets:
        day = (now + timedelta(days=off)).strftime("%Y%m%d")
        items = []
        for is_arr in (True, False):
            side = "A" if is_arr else "D"
            cached = _CACHED_FLIGHTS.get((day, is_arr))
            fresh = cached if isinstance(cached, list) and cached else []
            if fresh:
                items.extend(fresh)
                continue
            old = _prev_side_items(prev_doc, day, is_arr)
            if old:
                items.extend(old)
                kept.append(f"{day}:{side}")
            else:
                missing.append(f"{day}:{side}")
        if items:
            items.sort(key=lambda i: (i.get("s", ""), i.get("d", ""), i.get("f", "")))
            out[day] = items
    return out, kept, missing


def build_preview(now, prev_doc=None):
    """1일후(D+1)·2일후(D+2) 예정편 요약 { 'YYYYMMDD': [ {d,f,s,e,r,ap,nm,g,t,reg,sub,st,(c)}, ... ] }.
    D+1/D+2 도착·출발 TTL 캐시(25분)에서 만들고, 한쪽 방향이 비면 직전 live_preview의 정상 항목을 보존한다.
    returns (out, kept, missing)"""
    return _build_day_window(now, (1, 2), prev_doc)


def build_past(now, prev_doc=None):
    """2일전(D-2)·1일전(D-1) 도착·출발 요약 { 'YYYYMMDD': [ {d,f,s,e,r,ap,nm,g,t,reg,sub,st,(c)}, ... ] }.
    D-2/D-1 도착·출발 TTL 캐시(25분)에서 만들고, 한쪽 방향이 비면 직전 live_past의 정상 항목을 보존한다.
    returns (out, kept, missing)"""
    return _build_day_window(now, (-2, -1), prev_doc)


# ── 구내식당 4곳 오늘·내일 식단 자동 갱신: icn-cafeteria.web.app 공개 R2 JSON → data/cafe.json ──
# 브라우저 없이 Python HTTP만으로 받는다(키·로그인 불필요, 개인정보 없음).
# 원본 사이트가 쓰는 Cloudflare R2 공개 버킷의 주간 메뉴 JSON(/json/menus/{weekId}.json)을 읽고,
# 날짜(요일) → days[dayIdx](월=0 … 일=6)에서 4곳(267·247·110·126번)의 오늘·내일 식단만 뽑는다.
CAFE_PATH = os.path.join(DATA_DIR, "cafe.json")
CAFE_LOCK_PATH = os.path.join(CACHE_DIR, ".cafe.lock")
CAFE_R2_BASE = "https://pub-01aa688774124e25b4c2a5d95ae8224a.r2.dev"
CAFE_RECHECK_SECONDS = 2 * 3600        # 오늘·내일 4곳이 다 찬 상태에서도 2시간마다 한 번만 재확인
CAFE_HTTP_TIMEOUT = 25
CAFE_UA = "icn-flight-live-sync/1.0 (GitHub Pages cafeteria menu sync)"
CAFE_ORDER = ("cj-02", "dw-02", "am-03", "cj-03")
CAFE_META = {
    "cj-02": {"name": "T2 AS 동편", "num": "267번", "provider": "씨제이"},
    "dw-02": {"name": "T2 AS 서편", "num": "247번", "provider": "동원"},
    "am-03": {"name": "T1 탑승동 동편", "num": "110번", "provider": "아모제"},
    "cj-03": {"name": "탑승동서편점", "num": "126번", "provider": "씨제이"},
}
# 배식 시간 — icn-cafeteria.web.app 앱의 식당별 시간표(Me)와 동일
CAFE_MEAL_HOURS = {
    "cj-02": {"조식": ("07:00", "09:30"), "중식": ("11:00", "14:30"), "석식": ("16:00", "19:30")},
    "dw-02": {"조식": ("06:45", "09:00"), "중식": ("11:00", "14:30"), "석식": ("16:00", "19:30"), "야식": ("22:30", "01:30")},
    "am-03": {"조식": ("06:30", "09:00"), "중식": ("10:30", "14:00"), "석식": ("16:30", "19:30")},
    "cj-03": {"조식": ("07:00", "09:30"), "중식": ("11:00", "14:00"), "석식": ("16:00", "19:30")},
}
CAFE_MEAL_ORDER = ("조식", "중식", "석식", "야식")


def cafe_week_id(d) -> str:
    """원본 사이트와 같은 월요일 시작 주간 ID: YYYY-MMDD(월)-MMDD(일) (예: 2026-1228-0103)."""
    monday = d - timedelta(days=d.weekday())
    sunday = monday + timedelta(days=6)
    return f"{monday.year}-{monday.strftime('%m%d')}-{sunday.strftime('%m%d')}"


def _cafe_fetch(url: str, etag: str = None) -> dict:
    """가벼운 GET(조건부 ETag 지원). 실패는 예외 대신 상태값으로 돌려준다."""
    headers = {"User-Agent": CAFE_UA, "Accept": "application/json"}
    if etag:
        headers["If-None-Match"] = etag
    try:
        r = requests.get(url, headers=headers, timeout=CAFE_HTTP_TIMEOUT)
    except requests.exceptions.RequestException as exc:
        return {"status": "error", "error": type(exc).__name__}
    code = int(getattr(r, "status_code", 0) or 0)
    if code == 304:
        return {"status": "not_modified", "etag": etag or ""}
    if code == 404:
        return {"status": "missing", "error": "HTTP 404"}
    if code != 200:
        return {"status": "error", "error": f"HTTP {code}"}
    try:
        return {"status": "ok", "json": r.json(), "etag": r.headers.get("ETag") or ""}
    except Exception as exc:
        return {"status": "error", "error": f"invalid JSON: {type(exc).__name__}"}


def _cafe_day_meals(cafe_id: str, cafe_doc, day_idx: int) -> list:
    """식당 1곳의 하루치 식단: [{time, hours, corners:[{name, items:[...]}]}] (조·중·석·야식 순)."""
    cats = cafe_doc.get("categories") if isinstance(cafe_doc, dict) else None
    if not isinstance(cats, list):
        return []

    def _key(c):
        t = str(c.get("time") or "").strip() if isinstance(c, dict) else ""
        return (CAFE_MEAL_ORDER.index(t) if t in CAFE_MEAL_ORDER else len(CAFE_MEAL_ORDER), t)

    meals = []
    for cat in sorted([c for c in cats if isinstance(c, dict)], key=_key):
        time_lbl = str(cat.get("time") or "").strip()
        if not time_lbl:
            continue
        corners = []
        for co in (cat.get("corners") or []):
            if not isinstance(co, dict):
                continue
            days = co.get("days")
            if not isinstance(days, list) or day_idx >= len(days):
                continue
            dd = days[day_idx] if isinstance(days[day_idx], dict) else {}
            items = []
            for it in (dd.get("items") or []):
                s = str(it or "").strip()
                if s:
                    items.append(s)
            if items:
                corners.append({"name": str(co.get("cornerName") or "").strip() or time_lbl, "items": items})
        if corners:
            hrs = (CAFE_MEAL_HOURS.get(cafe_id) or {}).get(time_lbl)
            meals.append({
                "time": time_lbl,
                "hours": f"{hrs[0]}~{hrs[1]}" if hrs else "",
                "corners": corners,
            })
    return meals


def _build_cafe_doc(raw_weeks: dict, today_d, tomorrow_d, etags: dict, now, existing=None, reused_weeks=None) -> dict:
    today_iso = today_d.isoformat()
    tomorrow_iso = tomorrow_d.isoformat()
    reused_weeks = reused_weeks or set()
    old_cafes = (existing.get("cafes") if isinstance(existing, dict) and isinstance(existing.get("cafes"), dict) else {})
    cafes = {}
    for cid in CAFE_ORDER:
        meta = CAFE_META[cid]
        days = {}
        for d in (today_d, tomorrow_d):
            iso = d.isoformat()
            wk = cafe_week_id(d)
            if wk in reused_weeks:
                old_days = (old_cafes.get(cid) or {}).get("days") if isinstance(old_cafes.get(cid), dict) else None
                old_meals = old_days.get(iso) if isinstance(old_days, dict) else None
                days[iso] = old_meals if isinstance(old_meals, list) else []
                continue
            src = raw_weeks.get(wk) or {}
            cafeterias = src.get("cafeterias") if isinstance(src, dict) else None
            src_caf = cafeterias.get(cid) if isinstance(cafeterias, dict) else None
            days[iso] = _cafe_day_meals(cid, src_caf, d.weekday())
        cafes[cid] = {"name": meta["name"], "num": meta["num"], "provider": meta["provider"], "days": days}
    complete = all(
        bool(cafes[cid]["days"].get(today_iso)) and bool(cafes[cid]["days"].get(tomorrow_iso))
        for cid in CAFE_ORDER
    )
    return {
        "updated_at": now.strftime("%m/%d %H:%M"),
        "fetched_at": now.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "today": today_iso,
        "tomorrow": tomorrow_iso,
        "source": "icn-cafeteria.web.app",
        "source_etags": dict(etags),
        "complete": bool(complete),
        "cafes": cafes,
    }


def sync_cafeteria(now, force: bool = False) -> dict:
    """구내식당 4곳 오늘·내일 식단을 data/cafe.json에 갱신한다(실패해도 절대 예외를 올리지 않음).
    · 이미 오늘·내일 4곳 식단이 다 있고 마지막 확인이 2시간 이내면 HTTP 없이 스킵.
    · 오늘/내일 메뉴가 덜 찼으면(새벽 02:00 이후 미게시 등) 실행마다 재시도 — 같은 날짜·같은 ETag면 304로 가볍게.
    · 실패 시 기존 data/cafe.json을 그대로 둔다(운항 데이터 갱신과 완전히 격리)."""
    try:
        today_d = now.date()
        tomorrow_d = today_d + timedelta(days=1)
        today_iso = today_d.isoformat()
        tomorrow_iso = tomorrow_d.isoformat()

        existing = None
        try:
            if os.path.exists(CAFE_PATH):
                with open(CAFE_PATH, "r", encoding="utf-8") as f:
                    existing = json.load(f)
                if not isinstance(existing, dict):
                    existing = None
        except Exception:
            existing = None

        def _is_complete(doc) -> bool:
            if not isinstance(doc, dict):
                return False
            if doc.get("today") != today_iso or doc.get("tomorrow") != tomorrow_iso:
                return False
            cafes = doc.get("cafes") if isinstance(doc.get("cafes"), dict) else {}
            for cid in CAFE_ORDER:
                days = (cafes.get(cid) or {}).get("days") if isinstance(cafes.get(cid), dict) else None
                if not isinstance(days, dict):
                    return False
                if not isinstance(days.get(today_iso), list) or not days.get(today_iso):
                    return False
                if not isinstance(days.get(tomorrow_iso), list) or not days.get(tomorrow_iso):
                    return False
            return True

        if not force and _is_complete(existing):
            age = None
            try:
                fa = str(existing.get("fetched_at") or "")
                if fa:
                    fdt = datetime.strptime(fa, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
                    age = (now.astimezone(timezone.utc) - fdt).total_seconds()
            except Exception:
                age = None
            if age is not None and 0 <= age < CAFE_RECHECK_SECONDS:
                return {"state": f"skip(fresh complete {int(age // 60)}m)", "written": False}

        same_dates = bool(existing and existing.get("today") == today_iso and existing.get("tomorrow") == tomorrow_iso)
        prev_etags = existing.get("source_etags") if (same_dates and isinstance(existing.get("source_etags"), dict)) else {}
        needed_weeks = []
        for d in (today_d, tomorrow_d):
            wk = cafe_week_id(d)
            if wk not in needed_weeks:
                needed_weeks.append(wk)

        raw_weeks = {}
        etags = {}
        notes = []
        reused_weeks = set()
        if same_dates and prev_etags and not force:
            # 먼저 ETag 조건부 GET으로 변경 여부만 확인(대부분 304 → 원문 다운로드 없음)
            for wk in needed_weeks:
                et = prev_etags.get(wk)
                if not et:
                    continue
                res = _cafe_fetch(f"{CAFE_R2_BASE}/json/menus/{wk}.json", etag=et)
                if res["status"] == "not_modified":
                    notes.append(f"{wk}:304")
                    reused_weeks.add(wk)
                elif res["status"] == "ok":
                    raw_weeks[wk] = res["json"]
                    if res.get("etag"):
                        etags[wk] = res["etag"]
                    notes.append(f"{wk}:ok")
                else:
                    notes.append(f"{wk}:{res.get('error', 'err')}")
            if reused_weeks and not raw_weeks and all(cafe_week_id(d) in reused_weeks for d in (today_d, tomorrow_d)):
                # 바뀐 것 없음: 확인 시각만 갱신해 2시간 게이트를 연장
                doc2 = dict(existing)
                doc2["updated_at"] = now.strftime("%m/%d %H:%M")
                doc2["fetched_at"] = now.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
                try:
                    with file_lock(CAFE_LOCK_PATH):
                        _write_if_changed(CAFE_PATH, json.dumps(doc2, ensure_ascii=False, separators=(",", ":")))
                except Exception:
                    pass
                return {"state": f"unchanged({','.join(notes)})", "written": False}

        # 조건부로 확인하지 않았거나 일부만 바뀐 주차는 원문을 받는다(304로 재사용하는 주차는 건너뜀)
        for wk in needed_weeks:
            if wk in raw_weeks or wk in reused_weeks:
                continue
            res = _cafe_fetch(f"{CAFE_R2_BASE}/json/menus/{wk}.json")
            if res["status"] == "ok":
                raw_weeks[wk] = res["json"]
                if res.get("etag"):
                    etags[wk] = res["etag"]
                notes.append(f"{wk}:ok")
            elif res["status"] == "missing":
                notes.append(f"{wk}:not_posted")
            else:
                notes.append(f"{wk}:{res.get('error', 'err')}")

        # 네트워크 오류로 아무 주차도 못 받았으면 기존 파일 유지
        if not raw_weeks and not reused_weeks:
            return {"state": f"error(keep prev; {','.join(notes)})", "written": False}

        good_etags = {wk: et for wk, et in etags.items() if wk in raw_weeks}
        for wk in reused_weeks:
            if prev_etags.get(wk):
                good_etags[wk] = prev_etags[wk]
        doc = _build_cafe_doc(raw_weeks, today_d, tomorrow_d, good_etags, now, existing=existing, reused_weeks=reused_weeks)
        text = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
        with file_lock(CAFE_LOCK_PATH):
            changed = _write_if_changed(CAFE_PATH, text)
        days_ok = sum(
            1 for cid in CAFE_ORDER for d in (today_iso, tomorrow_iso)
            if doc["cafes"][cid]["days"].get(d)
        )
        return {
            "state": f"{'updated' if changed else 'same'}({','.join(notes)} days={days_ok}/{len(CAFE_ORDER) * 2} complete={doc['complete']})",
            "written": changed,
        }
    except Exception as exc:
        return {"state": f"error(keep prev; {safe_err(exc, 140)})", "written": False}


# ── 연결편(prev/next) 1:1 매칭 ───────────────────────────────────────────────
# 2027-01-02 수정: 기존에는 오늘 도착편의 next와 오늘 출발편의 prev를 각각 따로(추정 시각 dt의 최소/최대)
# 골랐다. 그래서 도착편 지연만 먼저 반영돼 추정 시각이 잠시 역전되면(RS382 21:25 ↔ RS95 20:55),
# 이미 다른 출발편(RS381)과 짝지어진 도착편(RS248)이 후속 출발편(RS95)의 prev로 중복 연결되고
# RS382의 next는 내일 출발편(RS259)으로 엇갈렸다.
# 이제 같은 reg(기체) 안에서 도착(A)·출발(D)을 '계획 시각(date+s)' 순으로 세우고, 각 출발편은
# 바로 앞의 아직 짝이 없는 도착편 1개와만 짝짓는다(stack). → 도착편 1개·출발편 1개는 1:1로만 연결된다.
#   · 정상: RS248(14:05)→RS381(15:20), RS382(20:05)→RS95(20:55) — 추정 시각 역전과 무관하게 계획 순서
#   · 같은 reg에서 출발편이 도착편보다 연달아 2개 오면 앞의 1개만 짝지어지고 뒤의 1개는 prev 없음(중복 0)
#   · 계획 시각이 같으면 도착을 먼저 둔다(내려서 바로 출발하는 경우)
#   · 계획 시각(s)이 비어 있으면 dt(추정 시각)로 대체한다.
def _link_date(it: dict) -> str:
    d = str(it.get("date") or "").strip()
    if len(d) == 8 and d.isdigit():
        return d
    dt = str(it.get("dt") or "")
    return dt[:8] if len(dt) >= 8 and dt[:8].isdigit() else ""


def _link_sched_key(it: dict, date_str: str) -> str:
    """계획 시각 키: YYYYMMDD + 예정 HHMM(s). s가 없으면 dt(추정) 시각으로 대체."""
    hhmm = str(it.get("s") or "").strip()
    if len(hhmm) != 4 or not hhmm.isdigit():
        dt = str(it.get("dt") or "")
        hhmm = dt[8:12] if len(dt) >= 12 else ""
    if not date_str or len(hhmm) != 4:
        return ""
    return f"{date_str}{hhmm}"


def match_prev_next(all_arr_by_reg: dict, dep_by_reg: dict, today: str):
    """오늘 편의 연결편(prev/next)을 같은 reg 안에서 1:1로 배정한다.
    returns (next_of_arr, prev_of_dep):
      next_of_arr[(fid, s)] = 오늘 도착편 뒤에 이어지는 출발편 item (오늘 도착편만)
      prev_of_dep[(fid, s)] = 오늘 출발편 앞에 도착하는 도착편 item (오늘 출발편만)
    """
    next_of_arr = {}
    prev_of_dep = {}
    for reg in set(all_arr_by_reg) | set(dep_by_reg):
        events = []
        for a in all_arr_by_reg.get(reg, []) or []:
            if not isinstance(a, dict):
                continue
            ad = _link_date(a)
            sk = _link_sched_key(a, ad)
            if sk:
                events.append((sk, 0, "A", ad, a))
        for dp in dep_by_reg.get(reg, []) or []:
            if not isinstance(dp, dict):
                continue
            dd = _link_date(dp)
            sk = _link_sched_key(dp, dd)
            if sk:
                events.append((sk, 1, "D", dd, dp))
        events.sort(key=lambda e: (e[0], e[1]))
        waiting = []
        for _sk, _ord, typ, date_str, it in events:
            if typ == "A":
                waiting.append(it)
            elif waiting:
                a = waiting.pop()
                if _link_date(a) == today:
                    next_of_arr.setdefault((a.get("f", ""), a.get("s", "")), it)
                if date_str == today:
                    prev_of_dep.setdefault((it.get("f", ""), it.get("s", "")), a)
    return next_of_arr, prev_of_dep


def build_flights_with_links(arr: dict, dep: dict, all_arr_by_reg: dict, dep_by_reg: dict, today: str):
    """오늘 도착(arr)·출발(dep) 레코드에 연결편(prev/next)을 붙여 flights 사전을 만든다.
    연결은 match_prev_next의 1:1 매칭 결과만 사용한다(중복 연결 0).
    returns (flights, prev_count, next_count)
    """
    next_of_arr, prev_of_dep = match_prev_next(all_arr_by_reg, dep_by_reg, today)
    flights = {}
    next_count = 0
    for k, v in arr.items():
        rec = dict(v[0] if len(v) == 1 else sorted(v, key=lambda i: i["s"])[0])
        rec.pop("_eff", "")
        best = next_of_arr.get((rec.get("f", k), rec.get("s", "")))
        if best is not None:
            nx = {
                "f": best["f"],
                "ap": best["ap"],
                "nm": best["nm"],
                "s": best["s"],
                "e": best["e"],
            }
            if best.get("g"):
                nx["g"] = best["g"]
            if best.get("st") and best["st"] != best.get("g"):
                nx["st"] = best["st"]
            if best.get("t"):
                nx["t"] = best["t"]
            if best.get("dt") and len(best["dt"]) >= 8:
                d_str = best["dt"]
                nx["day"] = f"{d_str[4:6]}/{d_str[6:8]}"
            rec["next"] = nx
            next_count += 1
        flights[k] = rec
    prev_count = 0
    for k, v in dep.items():
        rec = dict(v[0] if len(v) == 1 else sorted(v, key=lambda i: i["s"])[0])
        rec.pop("_eff", "")
        best = prev_of_dep.get((rec.get("f", k), rec.get("s", "")))
        if best is not None:
            p = {
                "f": best["f"],
                "ap": best["ap"],
                "nm": best["nm"],
                "s": best["s"],
                "e": best["e"],
            }
            if best.get("g"):
                p["g"] = best["g"]
            if best.get("st") and best["st"] != best.get("g"):
                p["st"] = best["st"]
            if best.get("t"):
                p["t"] = best["t"]
            bdate = _link_date(best)
            if bdate and bdate != today:
                p["day"] = f"{bdate[4:6]}/{bdate[6:8]}"
            rec["prev"] = p
            prev_count += 1
        flights[k] = rec
    return flights, prev_count, next_count


def main() -> int:
    if "--cafe-only" in sys.argv[1:]:
        # 로컬 단독 테스트·수동 갱신용(운항 API 키 없이 구내식당만)
        kst = timezone(timedelta(hours=9))
        res = sync_cafeteria(datetime.now(kst), force=("--force-cafe" in sys.argv[1:]))
        print(f"CAFE_ONLY {res['state']}")
        return 0
    key = urllib.parse.unquote(os.environ.get("DATA_GO_KR_SERVICE_KEY", "").strip())
    if not key:
        print("ERROR: DATA_GO_KR_SERVICE_KEY is not set in environment", file=sys.stderr)
        return 2
    _register_service_key(key)
    t_start = time.time()

    kst = timezone(timedelta(hours=9))
    now = datetime.now(kst)
    today = now.strftime("%Y%m%d")
    d_minus_1 = (now - timedelta(days=1)).strftime("%Y%m%d")
    d_minus_2 = (now - timedelta(days=2)).strftime("%Y%m%d")
    d_minus_3 = (now - timedelta(days=3)).strftime("%Y%m%d")
    d_plus_1 = (now + timedelta(days=1)).strftime("%Y%m%d")
    d_plus_2 = (now + timedelta(days=2)).strftime("%Y%m%d")
    d_plus_3 = (now + timedelta(days=3)).strftime("%Y%m%d")

    # 영종구 날씨(Open-Meteo — 공공데이터포털 한도와 무관)를 운항 API 호출들과 병렬로 먼저 시작한다.
    yj_wx_exec = ThreadPoolExecutor(max_workers=1)

    def _fetch_yj_safe():
        try:
            return fetch_openmeteo_yj(now)
        except Exception as exc:
            print(f"WARN yj_wx skipped: {safe_err(exc, 120)}", file=sys.stderr)
            return None

    fut_yj = yj_wx_exec.submit(_fetch_yj_safe)

    # D-3~D-1/D+1~D+3 캐시 실패(일시 오류·한도)는 경고만 남기고 오늘 데이터 저장을 계속한다
    # GitHub Actions 러너는 cache/ 가 비어 있어 매 실행 새로 받는다(12콜/실행 → 하루 약 3,500콜, 10만건 한도 내).
    cache_jobs = (
        ("arr_m3", d_minus_3, True), ("arr_m2", d_minus_2, True), ("arr_m1", d_minus_1, True),
        ("arr_p1", d_plus_1, True), ("arr_p2", d_plus_2, True),
        ("dep_m2", d_minus_2, False), ("dep_m1", d_minus_1, False),
        ("dep_p1", d_plus_1, False), ("dep_p2", d_plus_2, False), ("dep_p3", d_plus_3, False),
    )
    # 직전 data/live_icn.json — 한쪽 API 실패 시 같은 방향 데이터 보존·날씨/변경로그 비교에 쓴다
    prev_flights = {}
    prev_wx_at = ""
    prev_weather = None
    prev_doc = {}
    if os.path.exists(OUT_PATH):
        try:
            with open(OUT_PATH, "r", encoding="utf-8") as f:
                prev_doc = json.load(f) or {}
            prev_flights = prev_doc.get("flights") or {}
            prev_wx_at = str(prev_doc.get("wx_updated_at") or "")
            if isinstance(prev_doc.get("weather"), dict):
                prev_weather = prev_doc.get("weather")
        except Exception:
            prev_flights = {}
            prev_doc = {}
    # 직전 live_preview/live_past — 한쪽 방향 캐시 잡이 비었을 때 그 날짜·방향의 정상 항목을 보존하는 데 쓴다.
    prev_preview_doc = _read_json_file(PREVIEW_PATH)
    prev_past_doc = _read_json_file(PAST_PATH)

    # 2026-12-31: 오늘 도착·출발 2콜 최우선 실행 — 캐시 잡 10개보다 먼저 별도 2-worker 실행기에서 완료한다.
    # 둘 다 실패하면 18초 대기 후 최대 2회 더 시도한다. 캐시 잡은 오늘 데이터 확보 뒤에만 시작한다.
    def _today_round():
        with ThreadPoolExecutor(max_workers=TODAY_FETCH_WORKERS) as tpool:
            fut_arr = tpool.submit(fetch_all, key, "getFltArrivalsDeOdp", True, today, True)
            fut_dep = tpool.submit(fetch_all, key, "getFltDeparturesDeOdp", False, today)
            a_res, a_err = _safe_future_result(fut_arr, "arrivals")
            d_res, d_err = _safe_future_result(fut_dep, "departures")
        return a_res, a_err, d_res, d_err

    arr_res = dep_res = None
    arr_err = dep_err = ""
    for _attempt in range(1, TODAY_FETCH_ATTEMPTS + 1):
        arr_res, arr_err, dep_res, dep_err = _today_round()
        if arr_res is not None or dep_res is not None:
            break
        if _attempt >= TODAY_FETCH_ATTEMPTS:
            break
        elapsed_now = time.time() - t_start
        if elapsed_now >= TODAY_RETRY_BUDGET_SECONDS:
            print(f"WARN today retry skipped: elapsed {elapsed_now:.1f}s >= {TODAY_RETRY_BUDGET_SECONDS}s", file=sys.stderr)
            break
        print(
            f"WARN today arr/dep both failed (attempt {_attempt}/{TODAY_FETCH_ATTEMPTS}) — retry in {TODAY_RETRY_DELAY_SECONDS}s",
            file=sys.stderr,
        )
        time.sleep(TODAY_RETRY_DELAY_SECONDS)

    # 2026-12-30 견고화: 양쪽 다 실패하면 기존 data/live_icn.json을 그대로 두고 실패(앱의 '갱신 지연' 표시가 뜨게).
    # 한쪽만 실패하면 성공한 쪽은 새 데이터, 실패한 쪽은 직전 live_icn.json의 같은 방향 데이터로 보존해 전체 실패를 줄인다.
    if arr_res is None and dep_res is None:
        raise UpstreamError(f"today arrivals/departures both failed ({arr_err} / {dep_err})")

    # 캐시 잡(D-3~D-1/D+1~D+3 10개): 오늘 데이터 확보 뒤 동시 연결 5개로 완만하게 실행
    _CACHE_JOB_FAILED.clear()
    cache_res = {}
    with ThreadPoolExecutor(max_workers=CACHE_JOB_WORKERS) as pool:
        futs = {pool.submit(load_cached_by_reg_safe, key, d, is_arr, label): label for label, d, is_arr in cache_jobs}
        for fut in as_completed(futs):
            cache_res[futs[fut]] = fut.result()
    # 2026-12-31: 일시 ConnectionError로 빈 캐시 잡(예: dep_p1 20270101 출발)은 같은 실행에서 최대 2라운드 재시도한다.
    cache_retry_notes = []
    for _rnd in range(1, CACHE_RETRY_ROUNDS + 1):
        todo = [(label, d, is_arr) for label, d, is_arr in cache_jobs if label in _CACHE_JOB_FAILED]
        if not todo:
            break
        elapsed_now = time.time() - t_start
        if elapsed_now >= CACHE_RETRY_BUDGET_SECONDS:
            print(f"WARN cache retry skipped: elapsed {elapsed_now:.1f}s >= {CACHE_RETRY_BUDGET_SECONDS}s", file=sys.stderr)
            break
        print(f"WARN cache retry round {_rnd}/{CACHE_RETRY_ROUNDS}: {','.join(label for label, _, _ in todo)} in {CACHE_RETRY_DELAY_SECONDS}s", file=sys.stderr)
        time.sleep(CACHE_RETRY_DELAY_SECONDS)
        with ThreadPoolExecutor(max_workers=min(len(todo), 2)) as pool2:
            futs2 = {pool2.submit(load_cached_by_reg_safe, key, d, is_arr, label): label for label, d, is_arr in todo}
            for fut in as_completed(futs2):
                cache_res[futs2[fut]] = fut.result()
        cache_retry_notes.append(f"r{_rnd}:{len(todo)}")
    if _CACHE_JOB_FAILED:
        print(f"WARN cache jobs still failed after retries: {','.join(sorted(_CACHE_JOB_FAILED))}", file=sys.stderr)
    partial_sides = []
    if arr_res is not None:
        arr, today_arr_by_reg = arr_res
    else:
        arr, today_arr_by_reg = _prev_side_fallback(prev_doc, True, today)
        partial_sides.append("arr")
        print(f"WARN today arrivals fell back to previous data ({len(arr)} flights): {arr_err}", file=sys.stderr)
    if dep_res is not None:
        dep = dep_res
    else:
        dep, _ = _prev_side_fallback(prev_doc, False, today)
        partial_sides.append("dep")
        print(f"WARN today departures fell back to previous data ({len(dep)} flights): {dep_err}", file=sys.stderr)
    arr_m3 = cache_res.get("arr_m3") or {}
    arr_m2 = cache_res.get("arr_m2") or {}
    arr_m1 = cache_res.get("arr_m1") or {}
    dep_p1 = cache_res.get("dep_p1") or {}
    dep_p2 = cache_res.get("dep_p2") or {}
    dep_p3 = cache_res.get("dep_p3") or {}
    # 내일 출발(dep_p1)이 비었으면 직전 live_preview의 내일 출발편으로 연결편(next) 계산을 보존한다.
    dep_p1_kept = ""
    if not dep_p1:
        fb_dep_p1 = _dep_by_reg_from_items(_prev_side_items(prev_preview_doc, d_plus_1, False), d_plus_1)
        if fb_dep_p1:
            dep_p1 = fb_dep_p1
            dep_p1_kept = f"kept_prev_preview:{d_plus_1}:D({len(fb_dep_p1)}reg)"

    # Merge D-3 + D-2 + D-1 + D arrivals keyed by aircraft registration
    all_arr_by_reg = {}
    for src in (arr_m3, arr_m2, arr_m1, today_arr_by_reg):
        for reg, items in src.items():
            all_arr_by_reg.setdefault(reg, []).extend(items)

    # Build departure lookup by reg for D + D+1 + D+2 + D+3 linking
    dep_by_reg = {}
    for src, src_day in ((dep_p1, d_plus_1), (dep_p2, d_plus_2), (dep_p3, d_plus_3)):
        for reg, items in src.items():
            for it in items:
                # 계획 시각(date+s) 매칭용 날짜 — 예전 캐시 파일처럼 date가 없으면 받은 날짜로 채운다
                if isinstance(it, dict) and not it.get("date"):
                    it["date"] = src_day
            dep_by_reg.setdefault(reg, []).extend(items)
    for k, v in dep.items():
        for rec in v:
            reg = rec.get("reg")
            eff = rec.get("_eff", "")
            if reg and eff:
                dep_by_reg.setdefault(reg, []).append({
                    "f": rec["f"],
                    "date": today,
                    "dt": eff,
                    "ap": rec["ap"],
                    "nm": rec["nm"],
                    "s": rec["s"],
                    "e": rec["e"],
                    "g": rec.get("g", ""),
                    "st": rec.get("st", ""),
                    "t": rec.get("t", ""),
                })

    # 오늘 도착·출발편의 연결편(prev/next) — 같은 reg 안에서 계획 시각 순 1:1 매칭(중복 연결 0)
    flights, prev_count, next_count = build_flights_with_links(arr, dep, all_arr_by_reg, dep_by_reg, today)

    with_reg = sum(1 for v in flights.values() if v.get("reg"))
    counts = {}
    for k in flights:
        p = k[:2]
        counts[p] = counts.get(p, 0) + 1

    # 상대 공항 날씨(StatusOfPassengerWorldWeatherInfo) — 실패해도 운항 갱신은 절대 실패하지 않게 감싸고
    # 5분 주기에서도 별도 1,000건/일 한도 보호를 위해 15분마다만 갱신(그 사이엔 직전 wx 유지)
    wx_at = ""
    wx_summary = ""
    prev_wx_dt = _parse_mdhm(prev_wx_at, now) if prev_wx_at else None
    wx_age = (now - prev_wx_dt).total_seconds() if prev_wx_dt is not None else None
    if wx_age is not None and 0 <= wx_age < WORLD_WX_MIN_INTERVAL_SECONDS:
        for fid, rec in flights.items():
            p = prev_flights.get(fid) or {}
            if isinstance(p, dict) and p.get("wx"):
                rec["wx"] = p["wx"]
        wx_at = prev_wx_at
        wx_summary = f" wx=reused({int(wx_age // 60)}m)"
    else:
        try:
            wx_raw = fetch_world_weather(key)
            wx_idx = build_world_weather_index(wx_raw, now)
            wx_stats = apply_world_weather(flights, wx_idx)
            wx_matched = sum(wx_stats[s]["fid"] + wx_stats[s]["ap"] for s in ("arr", "dep"))
            if wx_matched <= 0:
                raise RuntimeError("world weather returned no usable values")
            wx_at = now.strftime("%m/%d %H:%M")
            wx_summary = (
                f" arr_wx={wx_stats['arr']['fid'] + wx_stats['arr']['ap']}/{wx_stats['arr']['total']}"
                f" dep_wx={wx_stats['dep']['fid'] + wx_stats['dep']['ap']}/{wx_stats['dep']['total']}"
                f" wx_fid={wx_stats['arr']['fid'] + wx_stats['dep']['fid']} wx_ap={wx_stats['arr']['ap'] + wx_stats['dep']['ap']}"
            )
        except Exception as exc:
            # 날씨 API 오류 시: 이전에 붙어 있던 wx는 유지하고 운항 데이터는 정상 저장
            for fid, rec in flights.items():
                p = prev_flights.get(fid) or {}
                if isinstance(p, dict) and p.get("wx"):
                    rec["wx"] = p["wx"]
            wx_at = prev_wx_at
            wx_summary = f" wx_error={safe_err(exc, 120)}"

    weather_info = fetch_icn_weather(now)
    if not weather_info and prev_weather:
        weather_info = dict(prev_weather)
        weather_info["cond_ko"] = cond_to_ko(weather_info.get("cond"))

    # 영종구 날씨: 병렬로 시작해 둔 Open-Meteo 결과 수집 → compact payload(live_yj_wx) 생성
    try:
        yj_all = fut_yj.result(timeout=60)
    except Exception as exc:
        yj_all = None
        print(f"WARN yj_wx result skipped: {safe_err(exc, 120)}", file=sys.stderr)
    try:
        yj_wx_exec.shutdown(wait=False)
    except Exception:
        pass
    prev_yj_wx = None
    try:
        if os.path.exists(YJ_WX_PATH):
            with open(YJ_WX_PATH, "r", encoding="utf-8") as f:
                prev_yj_wx = json.load(f)
    except Exception:
        prev_yj_wx = None
    yj_wx_json = None
    yj_wx_state = "empty"
    if yj_all:
        today_iso_yj = now.strftime("%Y-%m-%d")
        fut_days = [x for x in (yj_all.get("days") or []) if x.get("date") and x["date"] > today_iso_yj]
        yj_wx_payload_json, yj_wx_days_label = build_yj_wx_payload(yj_all, fut_days, now, prev_yj_wx)
        if yj_wx_payload_json:
            yj_wx_json = yj_wx_payload_json
            yj_wx_state = f"ready({yj_wx_days_label})"
    if yj_wx_json is None and prev_yj_wx:
        yj_wx_state = "stale(prev kept)"

    # 운항요일·예정시각 자동 갱신(dow_map): 1일 1회(또는 날짜 변경/20시간 경과) 7일 스캔(14콜), 실패 시 직전 캐시 유지
    dow_map, dow_state = load_or_refresh_dow_map(key, now, force=("--force-dow" in sys.argv[1:]))
    # 변경 로그(changes): 직전 data/live_icn.json 대비 g·st·e·r·c·x 변경, 최신순 최대 120건, 날짜 바뀌면 초기화
    changes = build_change_log(prev_doc, flights, now)
    payload = {
        "updated_at": now.strftime("%m/%d %H:%M"),
        "full_sync_at": now.strftime("%m/%d %H:%M"),
        "arr_count": len(arr),
        "dep_count": len(dep),
        "reg_count": with_reg,
        "prev_count": prev_count,
        "next_count": next_count,
        "counts": counts,
        "weather": weather_info,
        "changes": changes,
    }
    if partial_sides:
        payload["partial"] = partial_sides
    if wx_at:
        payload["wx_updated_at"] = wx_at
    if dow_map:
        payload["dow_map"] = dow_map
    payload["flights"] = flights
    raw_json = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))

    preview_obj, preview_kept, preview_missing = build_preview(now, prev_preview_doc)
    preview_json = None
    preview_state = "empty"
    if preview_obj:
        preview_json = json.dumps(preview_obj, ensure_ascii=False, separators=(",", ":"))
        preview_state = f"size({len(preview_json)}c)"
        if preview_kept:
            preview_state += f" kept[{','.join(preview_kept)}]"
        if preview_missing:
            preview_state += f" MISSING[{','.join(preview_missing)}]"
    past_obj, past_kept, past_missing = build_past(now, prev_past_doc)
    past_json = None
    past_state = "empty"
    if past_obj:
        past_json = json.dumps(past_obj, ensure_ascii=False, separators=(",", ":"))
        past_state = f"size({len(past_json)}c)"
        if past_kept:
            past_state += f" kept[{','.join(past_kept)}]"
        if past_missing:
            past_state += f" MISSING[{','.join(past_missing)}]"
    if preview_kept or preview_missing or past_kept or past_missing:
        print(
            f"WARN preview/past incomplete sides: pv_kept={preview_kept} pv_missing={preview_missing} "
            f"past_kept={past_kept} past_missing={past_missing}",
            file=sys.stderr,
        )

    # 최근 2일 + 예정편(D+1·D+2) 편명별 기종(sub)·AC(reg) 변경 기록(data/live_changes.json) — 실패해도 본 갱신은 절대 막지 않는다
    chg_json = build_live_changes_json(now, flights, preview_obj)
    pub = publish_sync_payload(raw_json, now, preview_json, past_json, yj_wx_json, chg_json)
    chg_summary = "-"
    if chg_json:
        try:
            _cj = json.loads(chg_json)
            _cfids = list((_cj.get("changes") or {}).keys())
            _cent = sum(len(v) for v in (_cj.get("changes") or {}).values() if isinstance(v, list))
            chg_summary = f"fids={len(_cfids)} entries={_cent}"
        except Exception:
            chg_summary = "parsed_error"

    # 구내식당 4곳 오늘·내일 식단(data/cafe.json) — 실패해도 운항 갱신은 절대 깨지지 않게 격리
    try:
        cafe_res = sync_cafeteria(now, force=("--force-cafe" in sys.argv[1:]))
        cafe_state = cafe_res.get("state", "unknown")
    except Exception as exc:
        cafe_state = f"error({safe_err(exc, 120)})"


    def _quota_num(v):
        try:
            return float(v)
        except Exception:
            return 0.0
    rl_txt = ",".join(
        f"{v}/{k}"
        for k, v in sorted(_HTTP_STATS["quota"].items(), key=lambda kv: -_quota_num(kv[0]))
    )
    print(
        f"SYNC_OK updated_at={payload['updated_at']} arr={len(arr)} dep={len(dep)} with_reg={with_reg} prev_linked={prev_count} next_linked={next_count} counts={counts}{wx_summary} dow={len(dow_map)}:{dow_state} chg={len(changes)} pv={preview_state}({sum(len(v) for v in preview_obj.values())}편) past={past_state}({sum(len(v) for v in past_obj.values())}편) yjwx={yj_wx_state} cafe={cafe_state} partial={','.join(partial_sides) or '-'}{(' retry=' + ','.join(cache_retry_notes)) if cache_retry_notes else ''}{(' ' + dep_p1_kept) if dep_p1_kept else ''}{(' cache_failed=' + ','.join(sorted(_CACHE_JOB_FAILED))) if _CACHE_JOB_FAILED else ''} written={[k for k, v in pub.items() if v]} calls={_HTTP_STATS['calls']} rl={rl_txt} elapsed={time.time() - t_start:.1f}s bytes={len(raw_json.encode('utf-8'))}"
    )
    return 0


if __name__ == "__main__":
    try:
        _rc = main()
    except SystemExit:
        raise
    except Exception as _exc:  # 트레이스백에 URL·serviceKey가 찍히지 않도록 정제된 오류만 출력
        print(f"SYNC_ERROR {safe_err(_exc, 300)}", file=sys.stderr)
        _rc = 1
    raise SystemExit(_rc)
