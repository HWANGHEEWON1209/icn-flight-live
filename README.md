# 인천공항 편명 조회 — GitHub Pages 독립 웹앱

피클(Pickle) 앱의 일일 한도와 무관하게 **24시간 5분마다 자동 갱신**되는
`인천공항 편명 조회` 독립 웹앱입니다. GitHub Pages(정적 호스팅) + GitHub Actions(예약 동기화)로 동작하며 비용은 0원(GitHub Free · 공개 저장소)입니다.

## 구조

```
index.html              화면(HTML+CSS) · 부트스트랩(data 4개 fetch → app.js 실행)
app.js                  앱 로직(8개 탭·5일 세그먼트·피크 그래프·촉박 경고·변경 로그 등) + 2분 자동 갱신
manifest.json           PWA 매니페스트(홈 화면에 추가 → standalone 앱처럼 실행)
icon-192.png, icon-512.png, icon-512-maskable.png
checklist_data.js, checklist_raw.js, galley_orig/*.webp   체크리스트·갤리 도면 에셋
data/live_icn.json      오늘 도착·출발 실시간(기체번호·연결편·주기장·변경로그 120건·dow_map·날씨)
data/live_preview.json  1일후·2일후 예정편
data/live_past.json     1일전·2일전 도착·출발
data/live_yj_wx.json    영종구 날씨(오늘~9일 뒤) — Open-Meteo
data/dow_map_cache.json 운항요일·정규시각 스캔 캐시(하루 1회 갱신)
data/cafe.json         구내식당 4곳(267·247·110·126번) 오늘·내일 식단(조·중·석·야식)
scripts/sync_github.py  동기화 스크립트(공공데이터포털 + Open-Meteo + 구내식당)
.github/workflows/sync.yml   5분마다 실행 → data/*.json 변경 시 자동 커밋·푸시
```

## 처음 배포할 때 (한 번만)

1. GitHub에 **공개(Public)** 저장소를 만듭니다(예: `icn-flight-live`).
   - GitHub Free에서는 **공개 저장소에서만 GitHub Pages가 무료**입니다.
   - 이 폴더의 파일을 그대로 올립니다(`main` 브랜치 루트). 같은 커밋을 `gh-pages` 브랜치에도 두면 **GitHub Pages가 `gh-pages` 브랜치 루트에서 자동으로 배포**됩니다.
2. 저장소 → **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `DATA_GO_KR_SERVICE_KEY`
   - Secret: 공공데이터포털(data.go.kr) **일반 인증키(Encoding 아님, Decoding 원문)** 값
   - 키는 코드·데이터·로그 어디에도 저장되지 않고 Actions 실행 시 환경변수로만 전달됩니다.
3. 저장소 → **Settings → Pages**
   - Source: `Deploy from a branch` / Branch: `gh-pages` / 폴더: `/ (root)` → Save (또는 `main` / `/ (root)`로 둬도 됨)
4. `.github/workflows/sync.yml` 이 저장소에 있어야 합니다. (GitHub App 연결로는 workflow 파일 푸시가 막히면 GitHub 웹에서 **Add file → Create new file** 로 `.github/workflows/sync.yml` 내용을 붙여넣어 커밋)
5. 저장소 → **Actions** 탭이 활성화돼 있는지 확인(공개 저장소는 기본 활성화).
   - `ICN flight live sync` 워크플로를 한 번 **Run workflow**로 수동 실행해 성공(초록) 확인.
6. 몇 분 뒤 `https://<아이디>.github.io/icn-flight-live/` 접속 →
   안드로이드 크롬/삼성 인터넷 메뉴에서 **홈 화면에 추가**하면 앱 아이콘으로 실행됩니다.

## 자동 갱신 방식

- GitHub Actions `schedule: cron '*/5 * * * *'` → `python scripts/sync_github.py`
  - 공공데이터포털 `statusOfAllFltDeOdp`(오늘 도착·출발, D-3~D+3 연결편·기체번호), `StatusOfPassengerWorldWeatherInfo`(상대 공항 날씨, 15분마다)
  - Open-Meteo(무료·무키): 인천공항 현재 날씨 + 영종구 날씨(오늘~D+9) + 대기질(모델 추정)
  - 구내식당 식단(무키): `icn-cafeteria.web.app`이 쓰는 공개 Cloudflare R2 주간 메뉴 JSON(`/json/menus/{weekId}.json`)에서 4곳(267·247·110·126번) 오늘·내일 식단만 뽑아 `data/cafe.json`에 저장
    - 오늘·내일 4곳 식단이 이미 다 차 있으면 **2시간에 한 번만** 재확인(그 사이 실행은 HTTP 0회)
    - 오늘/내일 메뉴가 아직 미게시면 실행(5분)마다 재시도 — 같은 날짜·같은 ETag면 `304`로 가볍게 확인
    - 식단 갱신이 실패해도 운항 데이터 갱신은 절대 깨지지 않게 `try/except`로 격리(기존 `data/cafe.json` 유지)
  - `data/*.json` 중 내용이 바뀐 파일만 커밋(`git add data/`) 후 `main`·`gh-pages` 두 브랜치에 푸시 → `gh-pages`를 서빙하는 GitHub Pages가 자동 재배포, `concurrency`로 중복 실행 방지
- **참고**: GitHub Actions의 예약(cron) 실행은 GitHub 스케줄러 특성상 실제로는 수 분(보통 1~10분) 지연될 수 있고, 트래픽이 몰릴 때는 간혹 건너뛰어질 수 있습니다. 이 경우 다음 주기에 자동으로 따라잡습니다.
- 페이지를 열어 두고 있으면 **120초마다** `data/*.json`을 조용히 다시 읽어 새 내용이면 보던 탭·스크롤 위치를 유지한 채 화면만 갱신합니다. 상단 `지금 새로고침`으로 즉시 확인할 수 있습니다.

## 데이터·개인정보

- `data/`에는 운항 정보와 날씨만 들어가며 **개인정보(이름·전화번호·주소·메모·즐겨찾기·이메일)는 없습니다.**
- 즐겨찾기·별·메모·테마·알림음 설정은 **그 기기의 브라우저 `localStorage`에만** 저장됩니다.
- 저장소가 공개이므로 `data/*.json`과 화면 소스는 누구나 볼 수 있습니다.

## 피클 미니앱과 다른 점

- 1분 도착 상태 API(`api/arr-live`)·adsb.lol 지상 GPS 배지(`api/adsb-ground`)·서버 위치 추적(`api/track`)은 피클 미니앱 백엔드 전용이라 이 독립 웹앱에는 없습니다. 위치 조회는 남은 시간 + **Flightradar24 링크**로 안내합니다.
- 관심편 채팅 알림은 없고(피클 예약 작업 전용), 브라우저 안에서의 즐겨찾기·알림음 테스트만 동작합니다.
- 구내식당 4곳 메뉴는 `data/cafe.json`으로 매일 자동 갱신됩니다(원본: https://icn-cafeteria.web.app/). `data/cafe.json`을 못 받으면 `index.html`에 들어 있는 12/30·12/31 스냅샷을 그대로 보여 줍니다.
- 날씨 출처는 Apple Weather가 아니라 **Open-Meteo**(대기질은 Open-Meteo Air Quality · CAMS 모델 기반 추정)이며 화면에 그대로 표기됩니다. 대기질 등급은 농도(µg/m³)를 환경부 기준으로 변환한 값입니다.

## 로컬 테스트

```bash
DATA_GO_KR_SERVICE_KEY="<키>" python3 scripts/sync_github.py
python3 scripts/sync_github.py --cafe-only          # 구내식당만(키 없이) — 2시간 이내·완전하면 스킵
python3 scripts/sync_github.py --cafe-only --force-cafe
python3 -m py_compile scripts/sync_github.py
```
