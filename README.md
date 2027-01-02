# 그린바이오 과학 살롱 · VOL.01 (606편)

그린바이오소재과학의 취미 작품 여덟 갈래와 크리스마스 특별편 2종, **육백여섯 편**을 한곳에서 보고 듣는 **무료 정적 웹진**입니다.

- 최종 업데이트: **2027-01-03 (KST)**
- 구성: `index.html` + `assets/` (CSS · JS · 웹폰트 · 미디어 · 이미지 · 뉴스레터 HTML) + `robots.txt` · `404.html`
- 미리보기: `salon_606_desktop.png` · `salon_606_mobile.png` (라이브), `_local606_*.png` (로컬)
- 최적화: 모든 `<audio>` · `<video>` 태그를 **`preload="none"`**으로 통일했습니다(340개). 첫 화면에서는 미디어를 내려받지 않고, 재생 버튼을 누를 때 해당 파일만 불러옵니다.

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

## 수록 작품 (606편)

| 갈래 | 편수 | 범위 |
|---|---|---|
| 🎙️ 밤 10시 과학 라디오 | 145화 | 제1화 리튬의 기원 ~ 제145화 전극을 붙잡는 2%의 힘 — 바인더(PVDF vs CMC/SBR)의 접착 물리. 오디오 + 에세이 + 사실 확인 표 145개 (총 365분 48초) |
| 🎨 4컷 연구실 | 154화 | 제1화 실험실 막내 리튬의 이중생활 ~ 제154화 18.2 MΩ·cm의 역설: 초순수는 왜 공기 중에 두면 바로 떨어질까 (1080×1080) |
| 🎬 1분 과학 모션 쇼츠 | 138편 | 제1화 양극재가 뭐길래 ~ 제138화 18.2 MΩ·cm의 역설 — 초순수는 왜 공기 중에 두면 바로 떨어질까 (1080×1920 · 0:45~0:55) |
| 🎵 작업실 사운드·징글 | 54곡 | 1호 밤 10시 작업실 ~ 54호 연말의 초저온 냉동고 (각 60초) |
| 🔭 주말 호기심 노트 | 4호 | 1호 2026-12-19~20 · 2호 12-26~27 · 3호 2026-12-31~2027-01-03 · 4호 2027-01-02~03 서울 (각 4곳 + 동선) |
| 📊 한눈에 비교 인포그래픽 | 104호 | 1호 NCM vs LFP 양극재 ~ 104호 분말 유동성 3지표 (1080×1350) · 101·102호 1차 출처 정정본 |
| 📮 주간 과학·소재 뉴스레터 | 3권 | Vol.01 (2026-12-20) · Vol.02 (2026-12-27) · Vol.03 (2027-01-03) — 3분 브리프 HTML |
| 🎞️ 시네마틱 루프 비주얼 | 2호 | 1호 겨울 오후 유리 실험실 · 2호 겨울 밤 연구실 (1280×720 · 60초 루프) |
| 🎄 크리스마스 특별편 | 2종 | 쇼츠 「영하 10°C 크리스마스 — 배터리와 약품이 추위를 견디는 법」(0:53) · 카드 「영하 10°C 성탄절, 보이지 않는 곳에서 온도를 지키는 과학」(1080×1350) |

## 유튜브 게시 메모

YouTube `GreenBioMaterials` 채널(`@GreenBioMaterials-uq3sw`)에 쇼츠 **제1–11화**(1–7화는 2026-12-19 정비본 재업로드 새 링크)와 **1차 배치 8편(제12·13·14·21·26·35·40·50화)** 과 **2차 배치 8편(제15·22·23·24·25·27·29·32화)** 이 모두 공개되어 있습니다(총 27편 · 예약 0편). 크리스마스 특별편 쇼츠도 공개되어 있습니다(2027-01-03 KST oEmbed 실측, build_v606.py가 실측으로 구분). 웹진의 해당 카드에 **「YouTube에서 보기」/「YouTube 예약 공개」** 링크(`target=_blank`, `rel=noopener noreferrer`)를 연결했습니다.

| 화 | 제목 | YouTube URL | 상태 |
|---|---|---|---|
| 1–11 | 1분 과학 쇼츠 1~11화 (수정본) | <https://youtube.com/shorts/HFvAxO-rxyk> 외 10건 | 공개 |
| 12 | 제약용수 WFI | <https://youtube.com/shorts/XSowzj3YHAw> | 공개 (12-22 10:00) |
| 13 | 배터리 열폭주 3단계 | <https://youtube.com/shorts/Hku-8CTQj4k> | 공개 (12-23 18:00) |
| 14 | GMP 멸균법 3총사 | <https://youtube.com/shorts/NItMUgo5e48> | 공개 (12-23 08:00) |
| 21 | 아이솔레이터 | <https://youtube.com/shorts/RypjcuRcW7w> | 공개 (12-25 08:00) |
| 26 | 배터리 여권과 탄소발자국 | <https://youtube.com/shorts/8rgfMtk8cWI> | 공개 (12-24 18:00) |
| 35 | GMP 데이터 완전성 ALCOA+ | <https://youtube.com/shorts/-C0bm753vZ8> | 공개 (12-24 08:00) |
| 40 | 배터리 보관 40%의 과학 | <https://youtube.com/shorts/hSOaxtRAFF0> | 공개 (12-22 18:18) |
| 50 | 50편 특집 — 허용오차의 과학 | <https://youtube.com/shorts/n7N3KeqOwwI> | 공개 (12-25 18:00) |
| 22 | GMP 무균시험 14일 | <https://youtube.com/shorts/kaainZYzbnA> | 공개 (12-26 08:00) |
| 15 | 헤파필터 H13 vs H14 | <https://youtube.com/shorts/IYUCRGD-8Gg> | 공개 (12-26 18:00) |
| 23 | 엔도톡신(LAL) 시험 | <https://youtube.com/shorts/gBPeApPvO8s> | 공개 (12-27 08:00) |
| 24 | 단핵구 활성화 시험(MAT) | <https://youtube.com/shorts/WbeQTDlMN5U> | 공개 (12-27 18:00) |
| 27 | 동결건조(Lyophilization) | <https://youtube.com/shorts/yzGFvQNOnks> | 공개 (12-28 08:00) |
| 32 | 전구체 공침 | <https://youtube.com/shorts/7rMKcKA-rEM> | 공개 (12-28 18:00) |
| 29 | 배지충전시험(APS) | <https://youtube.com/shorts/MuCvRKVX5tA> | 공개 (12-29 08:00) |
| 25 | 고체전해질 삼국지 | <https://youtube.com/shorts/aml9G9GISAY> | 공개 (12-29 18:00) |
| 특별편 | 영하 10°C 크리스마스 — 배터리와 약품이 추위를 견디는 법 | <https://youtube.com/shorts/LxQSbaEXxXE> | 공개 (12-25 09:00) |

## 기능

- **오디오 플레이어 199개**(라디오 145 + 사운드 54): 재생·일시정지, 구간 이동, 현재/전체 시간. 한 번에 한 트랙만 재생되고, 영상이 재생되면 오디오는 멈춥니다.
- **비디오 141편**(쇼츠 139 + 시네마틱 루프 2): 세로 화면 그대로 재생, 편마다 타임라인 버튼으로 해당 장면부터 재생. 루프는 16:9 · 60초 영상입니다.
- **4컷 만화 154화 · 인포그래픽 104호 · 크리스마스 특별 카드 1장**: 이미지를 누르면 라이트박스로 크게 봅니다. `ESC` 또는 바깥을 눌러 닫습니다.
- **에세이·대본·제작 노트**: 접기/펼치기. 라디오 145화 전부에 사실 확인 표가 포함되어 있습니다.
- **주말 호기심 노트 4호 · 주간 뉴스레터 3권**: 노트 3호·4호는 본문 전체를 HTML로 수록, 뉴스레터는 `assets/newsletter/vol01.html`·`vol02.html`·`vol03.html`로 연결됩니다.
- 모바일·태블릿 반응형, 스크롤 진행바, 현재 목차 표시, 상단 내비 9갈래(특별편 포함).
- **`preload="none"` 최적화**: 모든 오디오·비디오(340개)가 재생 전까지 파일을 내려받지 않습니다.

## 원본과 수정

미디어 원본은 `work/hobby/`에 있습니다.

```bash
cd work/hobby-webzine
python3 sync_assets_v606.py   # work/hobby → assets 복사(라디오 144~145 · 4컷 152~154 · 쇼츠 136~138)
python3 build_v606.py         # _index_v200_backup.html 기반으로 index.html 606편 재구성(주말 노트 4호 포함) + preload=none
python3 make_fonts.py         # 새 글자 포함 Pretendard 웹폰트 서브셋 5종 재생성
```

- `sync_assets_v606.py` — 598편 이후 신규 자산 11개 복사(라디오 144~145 MP3 2 · 4컷 152~154 PNG 3 · 쇼츠 136~138 MP4 3 + 포스터 3). 그 이전 자산은 `sync_assets_v598.py`·`sync_assets_v589.py`까지로 이미 반영되어 있습니다.
- `build_v606.py` — 200편 `index.html`(백업 `_index_v200_backup.html`)을 기반으로 51~145화 라디오, 52~154화 4컷, 46~138화 쇼츠, 26~54호 사운드, 23~104호 인포그래픽, **주말 호기심 노트 4호(2027-01-02~03, MD → HTML)**, 뉴스레터 Vol.03, 크리스마스 특별편 섹션 09를 붙이고, 목차·히어로·챕터 문구와 유튜브 1·2차 배치 링크(oEmbed 실측으로 공개/예약 구분)를 붙인 뒤 모든 `<audio>`·`<video>` 태그를 `preload="none"`으로 바꿔 606편 `index.html`을 만듭니다.
- 웹폰트는 Pretendard 5종(400·500·600·700·800) 서브셋입니다. 새 문구에 글자가 빠져 보이면 `make_fonts.py`로 다시 만들면 됩니다.
- 쇼츠의 구간 이동은 Range 요청을 지원하는 서버(Cloudflare Pages·`npx serve` 등)에서 바로 이동합니다.

## 검증

- `verify_local606.py` — Range를 지원하는 로컬 서버에서 Chromium(Playwright)으로 606편·`preload="none"` 340개·미디어 340종 메타데이터 로딩·재생 전환·구간 이동·라이트박스(4컷 154·인포 104·특별 카드 1)·유튜브 링크 28건·사실 확인 표 145개·신규 라디오 144~145화 카드(표 34·31항목)·4컷 152~154화·쇼츠 136~138화 카드(제목·길이·포스터·YT 없음)·주말 노트 4호(제목·표 5개·네 곳·출처)·가로 넘침(1440/1024/834/768/390/360px)·콘솔 오류를 확인합니다. 144/144 통과(`_verify_local606.log`).
- `verify_live606.py` — Cloudflare Pages 라이브(`https://greenbioms-salon.pages.dev`)에서 606편·`preload="none"`·유튜브 링크·신규 라디오 144~145화 자산·4컷 152~154화·쇼츠 136~138화 자산·주말 노트 4호·미디어를 확인하고 `salon_606_desktop.png` · `salon_606_mobile.png`를 저장합니다(`_verify_live606.log`).
- `check_cf.sh` — 라이브(Cloudflare Pages) 자산 상태·Content-Type·Range 재확인용 스크립트.

## 개인정보

대표자명·사업자등록번호·주소·전화번호는 넣지 않았습니다. 페이지에는 회사 이름·웹사이트·이메일만 있습니다. (주말 호기심 노트에 수록한 공연장·기관 대표 전화번호는 공개 안내용 기관 연락처입니다.) 온도 표기는 `°C`로 통일했습니다(`℃` 0건).
