# 그린바이오 과학 살롱 · VOL.01

그린바이오소재과학의 취미 작품 다섯 갈래, **서른다섯 편**을 한곳에서 보고 듣는 **무료 정적 웹진**입니다.

- 최종 업데이트: **2026-12-18 (KST)**
- 구성: `index.html` + `assets/` (CSS · JS · 웹폰트 · 미디어 · 이미지) + `robots.txt` · `404.html`
- 미리보기: `preview_desktop.png` · `preview_mobile.png` · `live_cf_salon*.png`

## 배포

- 저장소: <https://github.com/greenbioms/greenbioms-salon> (Public) — 회사 본체 사이트 `greenbioms/greenbioms-web`와 분리했습니다.
- 열람 주소(정본, Cloudflare Pages): <https://greenbioms-salon.pages.dev> — Framework preset None, Build command 없음, Build output `/`, Production branch `main`, `main` 푸시 시 자동 배포. **단일 정본 주소입니다.**
- GitHub Pages는 2026-12-18에 비활성화(Unpublish)했습니다. 예전 주소 `https://greenbioms.github.io/greenbioms-salon/`는 내려갔습니다.
- SEO: `index.html`의 `<link rel="canonical">`·`og:url`이 `https://greenbioms-salon.pages.dev/`를 가리키고, `robots.txt`(전체 허용)와 `404.html`(없는 경로에 HTTP 404로 응답)을 둡니다.
- 회사 본체 사이트 `greenbioms-web`(greenbioms.com 도메인·DNS)와는 분리되어 있습니다.
- `preview_*.png`·`live_*.png` 미리보기 스크린샷은 저장소에 올리지 않습니다(`.gitignore`).

## 여는 방법

이 폴더에서 정적 서버를 띄운 뒤 브라우저로 엽니다.

```bash
cd work/hobby-webzine
python3 -m http.server 8000
# → http://localhost:8000
```

`index.html`을 직접 열어도 화면은 나오지만, 브라우저에 따라 웹폰트·미디어 로딩이 제한될 수 있어 로컬 서버 사용을 권합니다.

## 수록 작품 (35편)

| # | 작품 | 형식 | 분량 |
|---|---|---|---|
| 01 | 밤 10시 과학 라디오 — 제1화 「리튬은 원래 어디서 왔을까」 | 오디오 + 에세이 + 사실 확인 13항목 | 2:24 |
| 01 | 밤 10시 과학 라디오 — 제2화 「코발트는 왜 '피의 광물'이 되었나」 | 오디오 + 낭독 대본 | 2:28 |
| 01 | 밤 10시 과학 라디오 — 제3화 「흑연에서 실리콘까지」 | 오디오 + 에세이 + 사실 확인 28항목 | 2:26 |
| 01 | 밤 10시 과학 라디오 — 제4화 「전해질이라는 다리」 | 오디오 + 에세이 + 사실 확인 19항목 | 2:30 |
| 01 | 밤 10시 과학 라디오 — 제5화 「니켈, 인도네시아의 붉은 흙」 | 오디오 + 에세이 + 사실 확인 23항목 | 2:23 |
| 01 | 밤 10시 과학 라디오 — 제6화 「스무 마이크로미터의 방패」 | 오디오 + 에세이 + 사실 확인 16항목 | 2:30 |
| 01 | 밤 10시 과학 라디오 — 제7화 「망간과 LFP — 철과 인산이 만든 반전」 | 오디오 + 에세이 + 사실 확인 20항목 | 2:31 |
| 01 | 밤 10시 과학 라디오 — 제8화 「여섯 마이크로미터의 붉은 길」 | 오디오 + 에세이 + 사실 확인 18항목 | 2:24 |
| 01 | 밤 10시 과학 라디오 — 제9화 「활물질을 붙잡는 보이지 않는 손」 | 오디오 + 에세이 + 사실 확인 21항목 | 2:28 |
| 01 | 밤 10시 과학 라디오 — 제10화 「전자가 달리는 고속도로」 | 오디오 + 에세이 + 사실 확인 21항목 | 2:29 |
| 02 | 4컷 연구실 — 제1화 「실험실 막내 리튬의 이중생활」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제2화 「선배 코발트의 은퇴 선언」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제3화 「신입 실리콘의 팽창 다이어트」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제4화 「니켈 선배의 체력 훈련」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제5화 「분리막의 문지기 생활」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제6화 「철수와 인산의 가성비 조합」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제7화 「전자의 고속도로」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제8화 「바인더 선배의 접착 비결」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 02 | 4컷 연구실 — 제9화 「도전재의 릴레이 달리기」 | 네 컷 만화 + 라이트박스 | 1080×1080 |
| 03 | 1분 과학 모션 쇼츠 — 제1화 「양극재가 뭐길래 — NCM vs LFP」 | 세로 영상 + 구간 이동 + YouTube | 0:42 |
| 03 | 1분 과학 모션 쇼츠 — 제2화 「전고체 배터리, 왜 '꿈의 배터리'라 부를까?」 | 세로 영상 + 구간 이동 + YouTube | 0:48 |
| 03 | 1분 과학 모션 쇼츠 — 제3화 「배터리 전구체·양극재 공정이 뭐길래」 | 세로 영상 + 구간 이동 + YouTube | 0:46 |
| 03 | 1분 과학 모션 쇼츠 — 제4화 「폐배터리 리사이클링」 | 세로 영상 + 구간 이동 + YouTube | 0:48 |
| 03 | 1분 과학 모션 쇼츠 — 제5화 「나트륨이온 배터리」 | 세로 영상 + 구간 이동 + YouTube | 0:48 |
| 03 | 1분 과학 모션 쇼츠 — 제6화 「LFP vs NCM — 내 차엔 어떤 배터리가?」 | 세로 영상 + 구간 이동 + YouTube | 0:43 |
| 03 | 1분 과학 모션 쇼츠 — 제7화 「GMP와 무균 — 제약 공장의 보이지 않는 기준」 | 세로 영상 + 구간 이동 + YouTube | 0:46 |
| 03 | 1분 과학 모션 쇼츠 — 제8화 「건식전극 공정 — 용매 없이 전극을 만드는 차세대 기술」 | 세로 영상 + 구간 이동 | 0:51 |
| 03 | 1분 과학 모션 쇼츠 — 제9화 「4680 원통형 배터리 — 왜 지름 46mm·높이 80mm일까」 | 세로 영상 + 구간 이동 | 0:52 |
| 04 | 작업실 사운드 1호 — 「밤 10시 작업실 로파이」 | 음악 | 1:00 |
| 04 | 작업실 사운드 2호 — 「겨울밤 연구실 로파이」 | 음악 | 1:00 |
| 04 | 작업실 사운드 3호 — 「새벽 1시 분석실 로파이」 | 음악 | 1:00 |
| 04 | 작업실 사운드 4호 — 「오후 커피브레이크 로파이」 | 음악 | 1:00 |
| 04 | 작업실 사운드 5호 — 「일요일 아침의 유리온실」 | 음악 | 1:00 |
| 04 | 작업실 사운드 6호 — 「연말 눈 오는 밤의 연구실 로파이」 | 음악 | 1:00 |
| 05 | 주말 호기심 노트 1호 — 2026-12-19~20 서울 | 큐레이션 노트 | 4곳 |

## 유튜브 게시 메모 (쇼츠 1~7화 카드에 연결)

1분 과학 쇼츠 1~7화는 YouTube `GreenBioMaterials` 채널(`@GreenBioMaterials-uq3sw`)에 전체 공개로도 게시되어 있습니다. 웹진 `index.html`의 각 쇼츠 카드(1~7화)에 **「YouTube에서 보기」** 링크(`target=_blank`, `rel=noopener noreferrer`)를 연결했습니다(2026-12-18). 8·9화는 아직 유튜브에 올리지 않아 링크 없이 웹진 영상만 연결되어 있습니다.

| 화 | 제목 | YouTube 공개 URL | 게시일 |
|---|---|---|---|
| 1 | 양극재가 뭐길래 — NCM vs LFP 1분 정리 | <https://youtube.com/shorts/xB6VBXit4Nk> | 2026-12-17 |
| 2 | 전고체 배터리, 왜 '꿈의 배터리'라 부를까? | <https://youtube.com/shorts/lJiTZzfqhpw> | 2026-12-18 |
| 3 | 배터리 전구체·양극재 공정이 뭐길래 | <https://youtube.com/shorts/pA0VyNffz4k> | 2026-12-18 |
| 4 | 폐배터리 리사이클링 — 블랙 매스가 다시 배터리가 되기까지 | <https://youtube.com/shorts/xwCrpkur10A> | 2026-12-18 |
| 5 | 나트륨이온 배터리 — 리튬 없이 달리는 배터리가 온다? | <https://youtube.com/shorts/YTeIVK-BP6Q> | 2026-12-18 |
| 6 | LFP vs NCM — 내 차엔 어떤 배터리가? | <https://youtube.com/shorts/Xv2bT0k8rs0> | 2026-12-18 |
| 7 | GMP와 무균 — 제약 공장의 보이지 않는 기준 | <https://youtube.com/shorts/2f4LOf4y_jg> | 2026-12-18 |

## 기능

- **오디오 플레이어 16개**(라디오 10 + 사운드 6): 재생·일시정지, 구간 이동, 현재/전체 시간. 한 번에 한 트랙만 재생되고, 영상이 재생되면 오디오는 멈춥니다.
- **비디오 9편**: 세로 화면 그대로 재생. 편마다 타임라인 버튼(0:00 / … )을 누르면 해당 장면부터 재생됩니다. 한 번에 한 편만 재생됩니다. 1~7화 카드에는 YouTube 「GreenBioMaterials」 공개 URL 링크가 있습니다.
- **4컷 만화 9화**: 이미지를 누르면 라이트박스로 크게 봅니다(작품별 이미지·설명 전환). `ESC` 또는 바깥을 눌러 닫습니다.
- **에세이·대본·제작 노트**: 접기/펼치기. 라디오 1·3·4·5·6·7·8·9·10화 에세이에는 사실 확인 표가 포함되어 있습니다.
- 모바일·태블릿 반응형, 스크롤 진행바, 현재 목차 표시.

## 원본과 수정

미디어 원본은 `work/hobby/`에 있습니다. 원본을 고치면 아래처럼 다시 복사한 뒤 새로고침하세요.

```bash
cp work/hobby/radio/ep01_밤10시_과학라디오_리튬의기원.mp3 work/hobby-webzine/assets/media/radio_ep01_lithium.mp3
cp work/hobby/radio/ep02_밤10시_과학라디오_코발트.mp3    work/hobby-webzine/assets/media/radio_ep02_cobalt.mp3
cp work/hobby/radio/ep03_밤10시_과학라디오_음극재.mp3    work/hobby-webzine/assets/media/radio_ep03_graphite.mp3
cp work/hobby/radio/ep04_밤10시_과학라디오_전해질.mp3    work/hobby-webzine/assets/media/radio_ep04_electrolyte.mp3
cp work/hobby/radio/ep05_밤10시_과학라디오_니켈.mp3      work/hobby-webzine/assets/media/radio_ep05_nickel.mp3
cp work/hobby/radio/ep06_밤10시_과학라디오_분리막.mp3    work/hobby-webzine/assets/media/radio_ep06_separator.mp3
cp work/hobby/radio/ep07_밤10시_과학라디오_LFP.mp3       work/hobby-webzine/assets/media/radio_ep07_lfp.mp3
cp work/hobby/radio/ep08_밤10시_과학라디오_집전체.mp3    work/hobby-webzine/assets/media/radio_ep08_collector.mp3
cp work/hobby/radio/ep09_밤10시_과학라디오_바인더.mp3    work/hobby-webzine/assets/media/radio_ep09_binder.mp3
cp work/hobby/radio/ep10_밤10시_과학라디오_도전재.mp3    work/hobby-webzine/assets/media/radio_ep10_conduct.mp3
cp work/hobby/shorts/ep01_양극재가_뭐길래.mp4            work/hobby-webzine/assets/media/shorts_ep01_cathode.mp4
cp work/hobby/shorts/ep02_전고체배터리_뭐길래.mp4        work/hobby-webzine/assets/media/shorts_ep02_solid.mp4
cp work/hobby/shorts/ep03_전구체_양극재공정.mp4          work/hobby-webzine/assets/media/shorts_ep03_precursor.mp4
cp work/hobby/shorts/ep04_폐배터리_리사이클링.mp4        work/hobby-webzine/assets/media/shorts_ep04_recycle.mp4
cp work/hobby/shorts/ep05_나트륨이온_배터리.mp4          work/hobby-webzine/assets/media/shorts_ep05_sodium.mp4
cp work/hobby/shorts/ep06_LFP_vs_NCM.mp4                 work/hobby-webzine/assets/media/shorts_ep06_lfp.mp4
cp work/hobby/shorts/ep07_GMP_무균실_정리.mp4            work/hobby-webzine/assets/media/shorts_ep07_gmp.mp4
cp work/hobby/shorts/ep08_건식전극_공정.mp4               work/hobby-webzine/assets/media/shorts_ep08_dry.mp4
cp work/hobby/shorts/ep09_4680_원통형배터리.mp4          work/hobby-webzine/assets/media/shorts_ep09_4680.mp4
cp work/hobby/music/ep01_밤10시_작업실_로파이.mp3        work/hobby-webzine/assets/media/music_ep01_lofi.mp3
cp work/hobby/music/ep02_겨울밤_연구실_로파이.mp3        work/hobby-webzine/assets/media/music_ep02_winter.mp3
cp work/hobby/music/ep03_새벽1시_분석실_로파이.mp3      work/hobby-webzine/assets/media/music_ep03_dawn.mp3
cp work/hobby/music/ep04_오후_커피브레이크_로파이.mp3    work/hobby-webzine/assets/media/music_ep04_coffee.mp3
cp work/hobby/music/ep05_일요일아침_유리온실_로파이.mp3  work/hobby-webzine/assets/media/music_ep05_greenhouse.mp3
cp work/hobby/music/ep06_연말_눈오는밤_로파이.mp3       work/hobby-webzine/assets/media/music_ep06_yearend.mp3
cp work/hobby/webtoon/ep01_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep01.png
cp work/hobby/webtoon/ep02_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep02.png
cp work/hobby/webtoon/ep03_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep03.png
cp work/hobby/webtoon/ep04_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep04.png
cp work/hobby/webtoon/ep05_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep05.png
cp work/hobby/webtoon/ep06_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep06.png
cp work/hobby/webtoon/ep07_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep07.png
cp work/hobby/webtoon/ep08_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep08.png
cp work/hobby/webtoon/ep09_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep09.png
```

- 라디오 7·8화 에세이 HTML 조각은 `build_v28.py`가, 9·10화 에세이 HTML 조각은 `build_v35.py`가 원고 마크다운에서 다시 만듭니다(`_ep07_essay.html` · `_ep08_essay.html` · `_ep09_essay.html` · `_ep10_essay.html`). 5·6화는 `build_essays.py`입니다.
- 21편까지의 작품 블록은 `build_v21.py`가, 22~28편 블록은 `build_v28.py`가, 29~35편 블록과 쇼츠 1~7화 YouTube 링크·통계 갱신은 `build_v35.py`가 같은 규격으로 만들어 `index.html`에 끼워 넣습니다(`_radio_more35.html` · `_toon_more35.html` · `_shorts_more35.html` · `_music_more35.html`).
- 웹폰트는 Pretendard 5종(400·500·600·700·800)을 이 페이지에 쓰인 글자만 골라 WOFF로 줄여 넣었습니다(`make_fonts.py`, 각 약 91KB, 2026-12-18 35편 기준 재생성). 새 문구에 글자가 빠져 보이면 전체 폰트로 바꾸거나 서브셋을 다시 만들면 됩니다.
- 쇼츠의 구간 이동은 Range 요청을 지원하는 서버(Cloudflare Pages·GitHub Pages·`npx serve` 등)에서는 바로 이동합니다. Python 기본 `http.server`처럼 Range를 지원하지 않는 환경에서는 영상을 한 번 내려받은 뒤 이동하므로 첫 구간 이동이 조금 늦을 수 있습니다.

## 검증

- `verify_local35.py` — Range를 지원하는 로컬 서버를 띄우고 실제 브라우저(Playwright Chromium)로 미디어 로딩·재생 전환·구간 이동·라이트박스·YouTube 링크·가로 넘침(1440/1024/834/768/390/360px)·콘솔 오류를 확인합니다. 35편 기준 64개 항목 전부 통과. (28편 기준은 `verify_local28.py`, 50개 항목)
- `verify_live35.py` — Cloudflare Pages 라이브(`https://greenbioms-salon.pages.dev`)에서 35편·유튜브 링크·미디어 재생·라이트박스를 확인하고 `live_cf_salon_35.png` · `live_cf_salon_35_mobile.png`를 저장합니다.
- `check_cf.sh` — 라이브(Cloudflare Pages) 자산 상태·Content-Type·Range 재확인용 스크립트.
- `shot_new_cards.py` — 새로 붙인 카드(라디오 7·8화, 4컷 6·7화, 쇼츠 6·7화, 사운드 5호)만 개별 캡처해 눈으로 확인하는 스크립트(35편 카드는 `_shot35_*.png`로 확인).

## 개인정보

개인정보·주소·사업자등록번호·대표자명·거래처 정보는 넣지 않았습니다. 페이지에는 회사 이름과 공개 홈페이지 링크만 있습니다.
