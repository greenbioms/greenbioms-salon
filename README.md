# 그린바이오 과학 살롱 · VOL.01 (200편)

그린바이오소재과학의 취미 작품 여덟 갈래, **이백 편**을 한곳에서 보고 듣는 **무료 정적 웹진**입니다.

- 최종 업데이트: **2026-12-21 (KST)**
- 구성: `index.html` + `assets/` (CSS · JS · 웹폰트 · 미디어 · 이미지 · 뉴스레터 HTML) + `robots.txt` · `404.html`
- 미리보기: `salon_200_desktop.png` · `salon_200_mobile.png` (라이브), `_local200_*.png` (로컬)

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

## 수록 작품 (200편)

| 갈래 | 편수 | 범위 |
|---|---|---|
| 🎙️ 밤 10시 과학 라디오 | 50화 | 제1화 리튬의 기원 ~ 제50화 50편의 밤 특집. 오디오 + 에세이 + 사실 확인 표 50개 (총 123분 04초) |
| 🎨 4컷 연구실 | 51화 | 제1화 실험실 막내 리튬의 이중생활 ~ 제51화 일탈·OOS·CAPA (1080×1080) |
| 🎬 1분 과학 모션 쇼츠 | 45편 | 제1화 양극재가 뭐길래 ~ 제45화 GMP 시험방법 밸리데이션 (1080×1920 · 0:45~0:54) |
| 🎵 작업실 사운드·징글 | 25곡 | 1호 밤 10시 작업실 ~ 25호 겨울밤 연말 연구실, 창문 너머 첫눈 (각 60초) |
| 🔭 주말 호기심 노트 | 3호 | 1호 2026-12-19~20 · 2호 12-26~27 · 3호 2026-12-31~2027-01-03 서울 (각 4곳 + 동선) |
| 📊 한눈에 비교 인포그래픽 | 22호 | 1호 NCM vs LFP 양극재 ~ 22호 전해액 리튬염 3총사 LiPF₆ vs LiFSI vs LiTFSI (1080×1350) |
| 📮 주간 과학·소재 뉴스레터 | 2권 | Vol.01 (2026-12-20) · Vol.02 (2026-12-27) — 3분 브리프 HTML |
| 🎞️ 시네마틱 루프 비주얼 | 2호 | 1호 겨울 오후 유리 실험실 · 2호 겨울 밤 연구실 (1280×720 · 60초 루프) |

## 유튜브 게시 메모

YouTube `GreenBioMaterials` 채널(`@GreenBioMaterials-uq3sw`)에 쇼츠 **1~11화**가 전체 공개되어 있고, 웹진의 해당 카드에 **「YouTube에서 보기」** 링크(`target=_blank`, `rel=noopener noreferrer`)를 연결했습니다. 1~7화는 2026-12-19 정비본 재업로드 때의 **새 링크**입니다.

| 화 | 제목 | YouTube 공개 URL |
|---|---|---|
| 1 | 양극재가 뭐길래 — NCM vs LFP | <https://youtube.com/shorts/HFvAxO-rxyk> |
| 2 | 전고체 배터리 | <https://youtube.com/shorts/L8n36T_SeJ4> |
| 3 | 배터리 전구체·양극재 공정 | <https://youtube.com/shorts/1nn49EAby3k> |
| 4 | 폐배터리 리사이클링 | <https://youtube.com/shorts/iU1fXZBkQUo> |
| 5 | 나트륨이온 배터리 | <https://youtube.com/shorts/ns3bHs2fsj4> |
| 6 | LFP vs NCM | <https://youtube.com/shorts/-DCUqRLi3cE> |
| 7 | GMP와 무균 | <https://youtube.com/shorts/eE_wQ8-CvLo> |
| 8 | 건식전극 공정 | <https://youtube.com/shorts/awYFw1Q18CE> |
| 9 | 4680 원통형 배터리 | <https://youtube.com/shorts/ekpk7Q_CQ7U> |
| 10 | 실리콘 음극재 | <https://youtube.com/shorts/6R7UdrIfxBc> |
| 11 | 전해질 첨가제 | <https://youtube.com/shorts/625V6E64bZc> |

## 기능

- **오디오 플레이어 75개**(라디오 50 + 사운드 25): 재생·일시정지, 구간 이동, 현재/전체 시간. 한 번에 한 트랙만 재생되고, 영상이 재생되면 오디오는 멈춥니다.
- **비디오 47편**(쇼츠 45 + 시네마틱 루프 2): 세로 화면 그대로 재생, 편마다 타임라인 버튼으로 해당 장면부터 재생. 루프는 16:9 · 60초 영상입니다.
- **4컷 만화 51화 · 인포그래픽 22호**: 이미지를 누르면 라이트박스로 크게 봅니다. `ESC` 또는 바깥을 눌러 닫습니다.
- **에세이·대본·제작 노트**: 접기/펼치기. 라디오 50화 전부에 사실 확인 표가 포함되어 있습니다.
- **주말 호기심 노트 3호 · 주간 뉴스레터 2권**: 노트 3호는 본문 전체를 HTML로 수록, 뉴스레터는 `assets/newsletter/vol01.html`·`vol02.html`로 연결됩니다.
- 모바일·태블릿 반응형, 스크롤 진행바, 현재 목차 표시, 상단 내비 8갈래.

## 원본과 수정

미디어 원본은 `work/hobby/`에 있습니다.

```bash
cd work/hobby-webzine
python3 sync_assets_v200.py   # work/hobby → assets/media·img·newsletter 복사 + 포스터 생성
python3 build_v200.py         # _index_v84_backup.html 기반으로 index.html 200편 재구성
```

- `sync_assets_v200.py` — 라디오 25~50 MP3, 사운드 13~25 MP3, 쇼츠 24~45 MP4+포스터, 4컷 24~51 PNG, 인포그래픽 1~22 PNG, 루프 1~2 MP4+포스터, 뉴스레터 2편 HTML을 복사합니다.
- `build_v200.py` — 84편 `index.html`(백업 `_index_v84_backup.html`)을 기반으로 신규 회차와 신규 섹션(06 인포그래픽 · 07 뉴스레터 · 08 시네마틱 루프)을 붙여 200편 `index.html`을 만듭니다. 제작 노트·타임라인 JSON·에세이 마크다운에서 제목·설명·구간을 추출하고, 유튜브 1~7화 새 링크를 연결합니다.
- 웹폰트는 Pretendard 5종(400·500·600·700·800) 서브셋입니다. 새 문구에 글자가 빠져 보이면 `make_fonts.py`로 다시 만들면 됩니다.
- 쇼츠의 구간 이동은 Range 요청을 지원하는 서버(Cloudflare Pages·`npx serve` 등)에서 바로 이동합니다.

## 검증

- `verify_local200.py` — Range를 지원하는 로컬 서버에서 Chromium(Playwright)으로 200편·미디어 122종 로딩·재생 전환·구간 이동·라이트박스(4컷 51·인포 22)·유튜브 링크 11건·사실 확인 표 50개·가로 넘침(1440/1024/834/768/390/360px)·콘솔 오류를 확인합니다. 44/44 통과.
- `verify_live200.py` — Cloudflare Pages 라이브(`https://greenbioms-salon.pages.dev`)에서 200편·유튜브 링크·미디어를 확인하고 `salon_200_desktop.png` · `salon_200_mobile.png`를 저장합니다.
- `check_cf.sh` — 라이브(Cloudflare Pages) 자산 상태·Content-Type·Range 재확인용 스크립트.

## 개인정보

대표자명·사업자등록번호·주소·전화번호는 넣지 않았습니다. 페이지에는 회사 이름·웹사이트·이메일만 있습니다. (주말 호기심 노트에 수록한 공연장·기관 대표 전화번호는 공개 안내용 기관 연락처입니다.) 온도 표기는 `°C`로 통일했습니다(`℃` 0건).
