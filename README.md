# 그린바이오 과학 살롱 · VOL.01 (311편)

그린바이오소재과학의 취미 작품 여덟 갈래, **삼백열한 편**을 한곳에서 보고 듣는 **무료 정적 웹진**입니다.

- 최종 업데이트: **2026-12-24 (KST)**
- 구성: `index.html` + `assets/` (CSS · JS · 웹폰트 · 미디어 · 이미지 · 뉴스레터 HTML) + `robots.txt` · `404.html`
- 미리보기: `salon_311_desktop.png` · `salon_311_mobile.png` (라이브), `_local311_*.png` (로컬)
- 최적화: 모든 `<audio>` · `<video>` 태그를 **`preload="none"`**으로 통일했습니다(185개). 첫 화면에서는 미디어를 내려받지 않고, 재생 버튼을 누를 때 해당 파일만 불러옵니다.

## 배포

- 저장소: <https://github.com/greenbioms/greenbioms-salon> (Public) — 회사 본체 사이트 `greenbioms/greenbioms-web`와 분리했습니다.
- 열람 주소(정본, Cloudflare Pages): <https://greenbioms-salon.pages.dev> — Framework preset None, Build command 없음, Build output `/`, Production branch `main`, `main` 푸시 시 자동 배포. **단일 정본 주소입니다.**
- GitHub Pages는 2026-12-18에 비활성화(Unpublish)했습니다. 예전 주소 `https://greenbioms.github.io/greenbioms-salon/`는 내려갔습니다.
- SEO: `index.html`의 `<link rel="canonical">`·`og:url`이 `https://greenbioms-salon.pages.dev/`를 가리키고, `robots.txt`(전체 허용)와 `404.html`(없는 경로에 HTTP 404로 응답)을 둡니다.
- 회사 본체 사이트 `greenbioms-web`(greenbioms.com 도메인·DNS)와는 분리되어 있습니다.
- `preview_*.png`·`live_*.png` 미리보기 스크린샷은 저장소에 올리지 않습니다(`.gitignore`).

## 여는 방법

```bash
cd work/hobby-webzine
python3 -m http.server 8000
# → http://localhost:8000
```

## 수록 작품 (311편)

| 갈래 | 편수 | 범위 |
|---|---|---|
| 🎙️ 밤 10시 과학 라디오 | 72화 | 제1화 리튬의 기원 ~ 제72화 전고체 계면과 스택 압력. 오디오 + 에세이 + 사실 확인 표 72개 (총 178분 07초) |
| 🎨 4컷 연구실 | 75화 | 제1화 실험실 막내 리튬의 이중생활 ~ 제75화 GMP 라벨링·포장 관리 (1080×1080) |
| 🎬 1분 과학 모션 쇼츠 | 75편 | 제1화 양극재가 뭐길래 ~ 제75화 GMP 라벨링·포장 관리 (1080×1920 · 0:45~0:55) |
| 🎵 작업실 사운드·징글 | 36곡 | 1호 밤 10시 작업실 ~ 36호 크리스마스 밤 연구실 스탠드 (각 60초) |
| 🔭 주말 호기심 노트 | 3호 | 1호 2026-12-19~20 · 2호 12-26~27 · 3호 2026-12-31~2027-01-03 서울 (각 4곳 + 동선) |
| 📊 한눈에 비교 인포그래픽 | 46호 | 1호 NCM vs LFP 양극재 ~ 46호 GMP 청정실 가우닝 단계 (1080×1350) |
| 📮 주간 과학·소재 뉴스레터 | 2권 | Vol.01 (2026-12-20) · Vol.02 (2026-12-27) — 3분 브리프 HTML |
| 🎞️ 시네마틱 루프 비주얼 | 2호 | 1호 겨울 오후 유리 실험실 · 2호 겨울 밤 연구실 (1280×720 · 60초 루프) |

## 유튜브 게시 메모

YouTube `GreenBioMaterials` 채널(`@GreenBioMaterials-uq3sw`)에 쇼츠 **1~11화**가 전체 공개되어 있고, 1차 배치(2026-12-22 업로드)로 **제12·40화가 공개, 제13·14·21·26·35·50화가 예약**되어 있습니다(예약 시각은 KST). 웹진의 해당 카드에 **「YouTube에서 보기」** 링크(`target=_blank`, `rel=noopener noreferrer`)를 연결했습니다. 1~7화는 2026-12-19 정비본 재업로드 때의 **새 링크**입니다.

| 화 | 제목 | YouTube 공개 URL | 상태 |
|---|---|---|---|
| 1 | 양극재가 뭐길래 — NCM vs LFP | <https://youtube.com/shorts/HFvAxO-rxyk> | 공개 (수정본) |
| 2 | 전고체 배터리 | <https://youtube.com/shorts/L8n36T_SeJ4> | 공개 (수정본) |
| 3 | 배터리 전구체·양극재 공정 | <https://youtube.com/shorts/1nn49EAby3k> | 공개 (수정본) |
| 4 | 폐배터리 리사이클링 | <https://youtube.com/shorts/iU1fXZBkQUo> | 공개 (수정본) |
| 5 | 나트륨이온 배터리 | <https://youtube.com/shorts/ns3bHs2fsj4> | 공개 (수정본) |
| 6 | LFP vs NCM | <https://youtube.com/shorts/-DCUqRLi3cE> | 공개 (수정본) |
| 7 | GMP와 무균 | <https://youtube.com/shorts/eE_wQ8-CvLo> | 공개 (수정본) |
| 8 | 건식전극 공정 | <https://youtube.com/shorts/awYFw1Q18CE> | 공개 |
| 9 | 4680 원통형 배터리 | <https://youtube.com/shorts/ekpk7Q_CQ7U> | 공개 |
| 10 | 실리콘 음극재 | <https://youtube.com/shorts/6R7UdrIfxBc> | 공개 |
| 11 | 전해질 첨가제 | <https://youtube.com/shorts/625V6E64bZc> | 공개 |
| 12 | 제약용수 WFI | <https://youtube.com/shorts/XSowzj3YHAw> | 공개 (2026-12-22 10:00) |
| 40 | 배터리 보관 40%의 과학 | <https://youtube.com/shorts/hSOaxtRAFF0> | 공개 (2026-12-22 18:18) |
| 14 | GMP 멸균법 3총사 | <https://youtube.com/shorts/NItMUgo5e48> | 예약 (12-23 08:00) |
| 13 | 배터리 열폭주 3단계 | <https://youtube.com/shorts/Hku-8CTQj4k> | 예약 (12-23 18:00) |
| 35 | GMP 데이터 완전성 ALCOA+ | <https://youtube.com/shorts/-C0bm753vZ8> | 예약 (12-24 08:00) |
| 26 | 배터리 여권과 탄소발자국 | <https://youtube.com/shorts/8rgfMtk8cWI> | 예약 (12-24 18:00) |
| 21 | 아이솔레이터 | <https://youtube.com/shorts/RypjcuRcW7w> | 예약 (12-25 08:00) |
| 50 | 50편 특집 — 허용오차의 과학 | <https://youtube.com/shorts/n7N3KeqOwwI> | 예약 (12-25 18:00) |

## 기능

- **오디오 플레이어 108개**(라디오 72 + 사운드 36): 재생·일시정지, 구간 이동, 현재/전체 시간. 한 번에 한 트랙만 재생되고, 영상이 재생되면 오디오는 멈춥니다.
- **비디오 77편**(쇼츠 75 + 시네마틱 루프 2): 세로 화면 그대로 재생, 편마다 타임라인 버튼으로 해당 장면부터 재생. 루프는 16:9 · 60초 영상입니다.
- **4컷 만화 75화 · 인포그래픽 46호**: 이미지를 누르면 라이트박스로 크게 봅니다. `ESC` 또는 바깥을 눌러 닫습니다.
- **에세이·대본·제작 노트**: 접기/펼치기. 라디오 72화 전부에 사실 확인 표가 포함되어 있습니다.
- **주말 호기심 노트 3호 · 주간 뉴스레터 2권**: 노트 3호는 본문 전체를 HTML로 수록, 뉴스레터는 `assets/newsletter/vol01.html`·`vol02.html`로 연결됩니다.
- 모바일·태블릿 반응형, 스크롤 진행바, 현재 목차 표시, 상단 내비 8갈래.
- **`preload="none"` 최적화**: 모든 오디오·비디오(185개)가 재생 전까지 파일을 내려받지 않습니다.

## 원본과 수정

미디어 원본은 `work/hobby/`에 있습니다.

```bash
cd work/hobby-webzine
python3 sync_assets_v311.py   # work/hobby → assets/media·img 복사 + 쇼츠 포스터 2장 생성
python3 build_v311.py         # _index_v200_backup.html 기반으로 index.html 311편 재구성 + preload=none
python3 make_fonts.py         # 새 글자 포함 Pretendard 웹폰트 서브셋 5종 재생성
```

- `sync_assets_v311.py` — 300~311편 신규 자산(라디오 69~72 MP3, 사운드 35~36 MP3, 쇼츠 74~75 MP4+포스터, 4컷 74~75 PNG, 인포그래픽 45~46 PNG) 12개를 복사합니다. 201~299편 자산은 `sync_assets_v299.py`로 이미 반영되어 있습니다.
- `build_v311.py` — 200편 `index.html`(백업 `_index_v200_backup.html`)을 기반으로 51~72화 라디오, 52~75화 4컷, 46~75화 쇼츠, 26~36호 사운드, 23~46호 인포그래픽을 붙이고, 목차·히어로·챕터 문구와 유튜브 1차 배치 링크를 유지한 뒤 모든 `<audio>`·`<video>` 태그를 `preload="none"`으로 바꿔 311편 `index.html`을 만듭니다.
- 웹폰트는 Pretendard 5종(400·500·600·700·800) 서브셋입니다. 새 문구에 글자가 빠져 보이면 `make_fonts.py`로 다시 만들면 됩니다.
- 쇼츠의 구간 이동은 Range 요청을 지원하는 서버(Cloudflare Pages·`npx serve` 등)에서 바로 이동합니다.

## 검증

- `verify_local311.py` — Range를 지원하는 로컬 서버에서 Chromium(Playwright)으로 311편·`preload="none"` 185개·미디어 185종 메타데이터 로딩·재생 전환·구간 이동·라이트박스(4컷 75·인포 46)·유튜브 링크 19건·사실 확인 표 72개·가로 넘침(1440/1024/834/768/390/360px)·콘솔 오류를 확인합니다. 54/54 통과.
- `verify_live311.py` — Cloudflare Pages 라이브(`https://greenbioms-salon.pages.dev`)에서 311편·`preload="none"`·유튜브 링크·미디어를 확인하고 `salon_311_desktop.png` · `salon_311_mobile.png`를 저장합니다.
- `check_cf.sh` — 라이브(Cloudflare Pages) 자산 상태·Content-Type·Range 재확인용 스크립트.

## 개인정보

대표자명·사업자등록번호·주소·전화번호는 넣지 않았습니다. 페이지에는 회사 이름·웹사이트·이메일만 있습니다. (주말 호기심 노트에 수록한 공연장·기관 대표 전화번호는 공개 안내용 기관 연락처입니다.) 온도 표기는 `°C`로 통일했습니다(`℃` 0건).
