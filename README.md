# 그린바이오 과학 살롱 · VOL.01

그린바이오소재과학의 취미 작품 다섯 갈래, 여섯 편을 한곳에서 보고 듣는 **무료 정적 웹진**입니다.

- 최종 업데이트: **2026-12-17 (KST)**
- 구성: `index.html` + `assets/` (CSS · JS · 웹폰트 · 미디어 · 이미지)
- 미리보기: `live_salon.png` (라이브 1920px) · `live_salon_radio.png` · `live_salon_shorts.png` · `live_salon_lightbox.png` · `preview_desktop.png` · `preview_mobile.png`

## 배포

- 저장소: <https://github.com/greenbioms/greenbioms-salon> (Public) — 회사 본체 사이트 `greenbioms/greenbioms-web`와 분리했습니다.
- 열람 주소(GitHub Pages): <https://greenbioms.github.io/greenbioms-salon/>
- Cloudflare Pages(`*.pages.dev`) 연결은 Cloudflare 로그인(2단계 인증) 후에 추가할 수 있습니다. 정적 파일이라 Build command 없이 루트 `/`를 그대로 배포하면 됩니다.
- `preview_*.png`·`live_*.png` 미리보기 스크린샷은 저장소에 올리지 않습니다(`.gitignore`).

## 여는 방법

이 폴더에서 정적 서버를 띄운 뒤 브라우저로 엽니다.

```bash
cd work/hobby-webzine
python3 -m http.server 8000
# → http://localhost:8000
```

`index.html`을 직접 열어도 화면은 나오지만, 브라우저에 따라 웹폰트·미디어 로딩이 제한될 수 있어 로컬 서버 사용을 권합니다.

## 수록 작품

| # | 작품 | 형식 | 분량 |
|---|---|---|---|
| 01 | 밤 10시 과학 라디오 — 제1화 「리튬은 원래 어디서 왔을까」 | 오디오 + 에세이 + 사실 확인 13항목 | 2:24 |
| 01 | 밤 10시 과학 라디오 — 제2화 「코발트는 왜 '피의 광물'이 되었나」 | 오디오 + 낭독 대본 | 2:32 |
| 02 | 4컷 연구실 — 「실험실 막내 리튬의 이중생활」 | 네 컷 만화 | 1080×1080 |
| 03 | 1분 과학 모션 쇼츠 — 「양극재가 뭐길래 — NCM vs LFP」 | 세로 영상 | 0:42 |
| 04 | 작업실 사운드 · 「밤 10시 작업실 로파이」 | 음악 | 1:00 |
| 05 | 주말 호기심 노트 1호 — 2026-12-19~20 서울 | 큐레이션 노트 | 4곳 |

## 기능

- **오디오 플레이어**: 재생·일시정지, 구간 이동, 현재/전체 시간. 한 번에 한 트랙만 재생됩니다.
- **비디오**: 세로 화면 그대로 재생. 타임라인의 0:00 / 0:06 / 0:17 / 0:29를 누르면 해당 장면부터 재생됩니다.
- **4컷 만화**: 이미지를 누르면 라이트박스로 크게 봅니다. `ESC` 또는 바깥을 눌러 닫습니다.
- **에세이·대본·제작 노트**: 접기/펼치기. 에세이에는 사실 확인 표가 포함되어 있습니다.
- 모바일·태블릿 반응형, 스크롤 진행바, 현재 목차 표시.

## 원본과 수정

미디어 원본은 `work/hobby/`에 있습니다. 원본을 고치면 아래처럼 다시 복사한 뒤 새로고침하세요.

```bash
cp work/hobby/radio/ep01_밤10시_과학라디오_리튬의기원.mp3 work/hobby-webzine/assets/media/radio_ep01_lithium.mp3
cp work/hobby/radio/ep02_밤10시_과학라디오_코발트.mp3   work/hobby-webzine/assets/media/radio_ep02_cobalt.mp3
cp work/hobby/shorts/ep01_양극재가_뭐길래.mp4            work/hobby-webzine/assets/media/shorts_ep01_cathode.mp4
cp work/hobby/music/ep01_밤10시_작업실_로파이.mp3        work/hobby-webzine/assets/media/music_ep01_lofi.mp3
cp work/hobby/webtoon/ep01_4컷연구실.png                 work/hobby-webzine/assets/img/webtoon_ep01.png
```

- 웹폰트는 Pretendard 5종(400·500·600·700·800)을 이 페이지에 쓰인 글자만 골라 WOFF로 줄여 넣었습니다. 새 문구에 폰트가 빠져 보이면 `assets/fonts/`를 전체 폰트로 바꾸거나 서브셋을 다시 만들면 됩니다.
- 쇼츠의 구간 이동은 Range 요청을 지원하는 서버(Cloudflare Pages·GitHub Pages·`npx serve` 등)에서는 바로 이동합니다. Python 기본 `http.server`처럼 Range를 지원하지 않는 환경에서는 영상을 한 번 내려받은 뒤 이동하므로 첫 구간 이동이 조금 늦을 수 있습니다.

## 개인정보

개인정보·주소·사업자등록번호·대표자명·거래처 정보는 넣지 않았습니다. 페이지에는 회사 이름과 공개 홈페이지 링크만 있습니다.
