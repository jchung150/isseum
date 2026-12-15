# ISSEUM (이씀) — 모임 공간 웹사이트

서울 마포구 동교동, 홍대입구역 1번 출구 5분 거리의 약 90평 모임 공간
**이씀**의 대관 마케팅 사이트. 워크숍 · 북토크 · 팝업 · 팬미팅 · 쇼케이스 · 촬영 대관을 받는다.

- **한국어가 기본, 영어는 `/en` 아래.** 홈 · 대관 규정 · 이용 안내 · 404가 두 언어로 있고
  EN/KOR 버튼이 같은 페이지의 다른 언어판으로 간다. 라틴 문자는 한국어 페이지에서 장식용
  eyebrow 라벨에만 쓴다.
- **이미 라이브다.** `https://www.isseum.com`. 예약은 **네이버 예약**에서 받는다. 자체
  `/booking` 폼과 `/api/booking`은 2026-11에 삭제했다(`pre-rebrand` 태그에 남아 있음).

---

## 작업 규칙

코드에서 유추할 수 없는 합의 사항.

1. **요청받지 않으면 `git commit` / `git push` 하지 말 것.** `main`에 push하면 Cloudflare가
   **즉시 라이브 배포**한다. 수정 후 `npm run build`로 확인만 하고 멈출 것.
2. **CSS · 카피 · 레이아웃 변경은 스크린샷으로 확인할 것.** CDP `getComputedStyle`은 낡은
   값을 돌려준 적이 있어 믿지 않는다. 빌드는 편집이 끝난 뒤 한 번만.
3. **요금 · 정책처럼 소유자만 아는 값은 지어내지 말고 물어볼 것.**
4. **커밋 메시지는 한 줄.** 영어 명령형 제목만 쓰고 설명 본문은 붙이지 않는다. 이유가
   남아야 할 곳은 코드 주석과 이 파일이지 git log가 아니다. 커밋한 뒤에는 어떤 메시지를
   썼는지 답변에 보여줄 것.

---

## 스택

Astro 7 (`output: 'static'`, 어댑터 없음) · TypeScript 6 strict · 순수 CSS ·
Cloudflare Workers(정적 에셋만).
**Tailwind 없음, UI 라이브러리 없음, React/Vue/Svelte 없음.** 인터랙션은 `.astro` 안의 바닐라
`<script>`뿐이다. 이미지는 `astro:assets`(sharp) → WebP. 폰트는 Pretendard + Gaegu 300(손글씨)
+ Space Grotesk(라틴 라벨), CDN. Node 24.x.

```bash
npm ci           # npm install 아님 — CI가 lock을 그대로 쓴다
npm run dev      # localhost:4321, 데몬으로 뜬다. 종료는 `npx astro dev stop`
npm run build    # astro check && astro build → 0 errors/warnings/hints 유지
```

정적 HTML을 고수하는 이유는 **네이버**다. Yeti는 클라이언트 렌더링보다 정적 마크업을 훨씬 잘
읽고, 이 사이트의 방문자는 한국어로 검색한다.

---

## 저장소 구조

```
astro.config.mjs   사이트 URL, 정적 출력, 사이트맵, en/404.html을 만드는 빌드 훅
wrangler.jsonc     배포 설정 (정적 에셋 + 커스텀 도메인, Worker 스크립트 없음)
brand/             사이트가 근거로 삼는 셋만 추적: decisions.md · typography.md · og/(공유 이미지 원본)
src/
  config/site.ts   외부 링크(네이버 예약 · 톡톡 · 카카오톡), 사업자 정보
  data/            ★ 사용자에게 보이는 모든 문자열
    facts.ts         언어와 무관한 숫자: 요금 · 인원 · 시간 · 환불 등급 · 개정일
    media.ts         홈 사진 / guide-media.ts 이용 안내 사진
    types.ts         언어별 모듈의 모양(Common · Home · Rules · NotFound)
    guide-tree.ts    이용 안내 트리 타입과 flatten
    ko/  en/         common · home · rules · guide · notFound. 같은 이름 = 같은 타입
    index.ts         content[lang]
  styles/tokens.css  ★ 모든 디자인 값
  styles/base.css    전역 스타일, 포커스 링, 브랜드 프리미티브(.wrap .pill .hand .items …)
  components/      Header · Footer · Emblem, home/(홈 섹션), sub/(규정 · 안내 · 404)
  layouts/BaseLayout.astro   lang · hreflang · JSON-LD
  pages/           index · rules · guide/(목차 + 트리에서 생성) · 404
    en/            같은 페이지의 영어판
```

**이 저장소는 개발 전용이다.** 마케팅·브랜드 작업물(시안 · 인스타그램 · 포스터 · 광고 분석 · 스킬)은
2026-12-14에 전부 공유 드라이브 `이씀스페이스(공유중)/300_마케팅`으로 옮겼다. 그 폴더가 따로 열어 쓰는
마케팅 프로젝트이고 자체 `CLAUDE.md`가 있다. 여기서 마케팅 일이 생기면 그쪽에서 하고, 이 저장소에는
마케팅 파일을 만들지 않는다. `.gitignore`의 `marketing/` · `ops/` · `.claude/skills/` 항목은 실수로
다시 생겨도 올라가지 않게 남겨 둔다. 2026-08의 원본 디자인 export(`design/`)는 지웠다. 리브랜딩 전
모습이라 필요하면 git 히스토리에서 꺼낸다.

---

## 지켜야 할 규칙 넷

### 1. 카피는 전부 `src/data/`에 있다

제목 · 버튼 라벨 · `aria-label` · 페이지 `title`까지, 사람이 읽는 문자열은 `.astro`에 쓰지 않는다.
컴포넌트는 `content[lang]`(src/data/index.ts)으로만 문구를 읽는다.

- **문장은 `ko/`와 `en/`에, 숫자는 `facts.ts`에.** 요금 · 인원 · 시간 · 환불 비율 · 개정일은
  facts.ts 한 곳에만 있고 두 언어의 문장이 그 값을 끼워 넣는다. 숫자를 문장에 다시 적지 말 것.
- **두 언어는 같은 타입이다**(types.ts, guide-tree.ts). 한쪽에만 문구를 더하면 `astro check`가
  다른 쪽이 빠졌다고 알린다. 이용 안내는 트리라 타입으로 못 잡으므로, 두 언어의 slug가
  어긋나면 `/en/guide` 라우트가 빌드를 실패시킨다.
- **어느 모듈이 소유하는가**: 렌더하는 페이지가 아니라 그 대상을 소유한 모듈. 대관 규정과
  환불 등급과 벽면 부착 문장(`wallMounting`)은 `rules.ts`가 갖고, 홈 FAQ와 이용 안내가 읽는다.
  규정 항목 번호(12개)는 저장하지 않고 배열 순서에서 계산한다.
- **영어판은 번역이다.** 한국어에 없는 사실이나 규칙을 영어에만 더하지 않는다.
- **상수 하나, 리터럴 둘 금지.** 한쪽이 만들고 다른 쪽이 소비하는 문자열은 같은 export를
  읽는다. 리터럴을 두 번 적었다가 조용한 버그가 난 전력이 있다.
- **예외는 아이콘 글리프**(`✕ ← → ↑ ↗`, 항상 `aria-hidden`)뿐이다.

### 2. 스타일은 전부 `tokens.css`를 거친다

값이 없으면 이름을 붙여 추가한 뒤 그 이름을 쓴다. 리터럴 hex나 매직 픽셀 금지.

2026-11 리브랜딩으로 바뀌었다(결정 기록은 `brand/decisions.md`, 서체는 `brand/typography.md`).

1. **코발트가 목소리, 라임은 표시.** `--cobalt` #2E2A7A(인디고, 2026-11-22에 코발트에서 바꿈 — 변수 이름은 그대로), `--lime` #EAFDA1, 바탕 `--page`.
   그림자는 쓰지 않는다(공지 띠 닫기 버튼의 페이드만 예외).
2. **모서리는 둥글게.** 사진 `--radius-photo`, 카드 `--radius-card`, 버튼 `--radius-pill`.
   번호 상자와 엠블럼은 로고 키트(ㅇ ㅣ / ㅁ)라 각지다.
3. **두 목소리 제목.** 손글씨 한 줄(`.hand`, Gaegu 300) 위에 굵은 고딕(Pretendard 900).
   손글씨는 제목 한 줄에만 쓴다.
4. **자간이 구조를 지탱한다.** 한국어 제목은 아주 좁게, 영어는 덜 좁게(`--track-*-en`),
   라틴 라벨은 넓게.
5. **유동 타입.** 디스플레이 크기는 `clamp()`. 브레이크포인트별 `font-size` 덮어쓰기 금지.

**읽는 폭은 역할마다 하나씩만 쓴다.** 본문·목록·주석·캡션은 `--measure-body`(36자),
리드는 `--measure-hero-lead`(42자), 디스플레이 제목은 `--measure-display`(24자).
`--measure-column`(62자)은 읽는 폭이 아니라 **사진이 들어가는 단 폭**이다 — 본문에 쓰면 한 줄이
62자가 되어 눈이 다음 줄 첫머리를 찾지 못한다. 이름이 `--measure-lead`였을 때 실제로 그렇게
쓰여서 같은 본문이 섹션마다 18~79자로 흩어진 적이 있다.

**브레이크포인트는 `640px` · `900px` · `1100px` 셋뿐이다.** 실제로 구조를 바꾸는 건
900px(데스크톱 nav ⇄ 모바일 탭 바)뿐. 네 번째를 만들기 전에 `repeat(auto-fit, minmax(…))`를
먼저 볼 것.

### 3. 접근성 최저선

- **모든 인터랙티브 요소에 보이는 `:focus-visible`.** 링크는 전역적으로 밑줄이 없어서 포커스
  링이 키보드 사용자의 유일한 단서다.
- **`<a>`를 `pointer-events: none`으로 막지 말 것.** `aria-disabled` + 클릭 핸들러를 쓰고, JS가
  꺼져도 동작하도록 활성 상태로 렌더한다.
- **`prefers-reduced-motion` 존중.** 이 설정에서 히어로는 자동으로 넘어가지 않는다. macOS에서
  멈춰 보이면 버그로 단정하기 전에 시스템 설정을 확인할 것.

### 4. 이미지는 `src/assets/`, 그 외 정적 파일은 `public/`

`src/assets/`는 WebP 변환·리사이즈·해싱을 거친다(원본 긴 변 약 2000px 권장). 자동 발견은
없다 — 사진은 `media.ts`(홈)나 `guide-media.ts`(이용 안내)에서 **명시적으로 import**해야 하며,
파일만 넣는 것으로는 아무 일도 일어나지 않는다.

**영상은 커밋하지 말 것.** Astro가 처리하지 않고 모든 클론을 영구히 무겁게 한다. 외부에
호스팅하고 URL만 저장할 것.

---

## 대관 요금

요금 숫자는 `src/data/facts.ts`의 `RATES`에만 있다. 홈 FAQ 표(두 언어)와 JSON-LD
`priceRange`가 이 값을 읽는다.

부가세 포함 · 시간당 · 최소 3시간 · **전체 대관만**(부분 대관 없음):

| | 시간당 |
|---|---|
| 주중(월–목) | 150,000원 |
| 주말(금–일)·공휴일 | 170,000원 |

2026-11부터 오픈 기념 특가였던 금액이 정가다. 예전 정상가(280,000 · 340,000원)와 "특가"
표기는 내렸다.

- **할인을 다시 걸어도 할인율(%)은 화면에 쓰지 않는다.** "50% 할인"이라고 적으면 할인이
  끝날 때 정상가 복귀가 인상으로 읽힌다. 소유자 결정.
- 결제는 네이버 예약에서 한다. 사이트는 합계를 계산하지 않는다.

---

## 이용 안내

`/guide`는 대관한 사람에게 건네는 매뉴얼이다. 목차 한 장과 15개 섹션, 그리고 한 단계 더
들어가는 `/guide/parking/manual`(수동 출차 조작)로 이루어진다.

**페이지는 `guide.ts`의 트리에서 생성된다.** 라우트 파일은 `[...slug].astro` 하나뿐이고
`getStaticPaths`가 트리를 평탄화한다. 섹션을 더하는 일은 라우팅이 아니라 데이터다. 깊이에
제한이 없고, URL은 평평하게 유지한다(`/guide/<slug>`) — 현장에서 급히 찾는 문서라 단계를 더
들어가게 만들면 손해다. 조상이 모두 링크된 빵부스러기가 되돌아가는 길이다.

목차는 네 그룹으로 묶는데 분류가 아니라 **시점**이다: 도착 및 출입 → 공간 이용 → 퇴실 → 안전.

**사진은 `src/assets/guide/<slug>/NN.jpg`에 두고 `guide-media.ts`에서 한 번만 import한다.** 번호는 **문서에 나오는 순서**이지 촬영 순서가 아니다 — 올라온 파일이 카메라
번호 그대로여서 그냥 썼다면 평면도가 섹션 첫 사진이 될 뻔한 적이 있다. 사진이 아직 없는 자리는
`src` 없이 `alt`만 두면 해칭과 "사진 준비 중" 캡션으로 렌더되어 빠진 게 페이지에서 보인다.

**비밀번호는 싣지 않는다.** 노션 원문에는 와이파이 ID/PW와 음향실 PC의 PIN이 평문으로 있었지만
`/guide`는 공개·색인되는 페이지라 둘 다 "공간 내부 안내문과 안내 문자에서 확인"으로 바꿨다.
현관 비밀번호를 이용 1시간 전 문자로만 보내는 대관 규정과 같은 원칙이다.

**사이트 안에서 `/guide`로 들어가는 링크는 없다.** `/rules`도 2026-11에 푸터 링크를 내려 같은 상태다. 푸터의 주요 안내 목록을 내리면서 끊겼고,
의도된 상태다 — 사이트맵에는 남아 있어 URL을 건네거나 검색으로 닿는다.

벽면 부착 규정처럼 대관 규정과 겹치는 문장은 각 언어 `rules.ts`의 `wallMounting`을 함께 읽는다.
같은 말을 두 번 적었다가 세 곳이 제각각이 된 적이 있다.

---

## 예약

예약은 **네이버 예약**(`config/site.ts`의 `bookingUrl`)에서 받는다. 홈 대관 절차 2단계의
문장 속 링크가 그곳으로 간다(버튼이 아니라 링크 — 소유자 결정, 문의가 먼저다).

자체 `/booking` 폼, `/api/booking`, Turnstile, Email Routing 발송, Apps Script 시트 연동은
2026-11에 삭제했다. 필요하면 `pre-rebrand` 태그에서 꺼낼 것. Cloudflare에 남은 시크릿
(`TURNSTILE_SECRET` · `SHEET_WEBHOOK_URL` · `SHEET_SECRET`)과 Apps Script 배포는 소유자가
대시보드에서 정리한다.

---

## 배포

`main`에 push하면 Cloudflare Workers Builds가 빌드·배포한다(약 1분). **§작업 규칙 1 — 요청받지
않았으면 push하지 않는다.**

설정은 전부 `wrangler.jsonc`와 `astro.config.mjs`에 있다. 건드릴 때 알아야 할 것:

- **Worker 스크립트가 없다.** 어댑터 없이 정적 빌드(`./dist`)를 에셋으로만 올린다. 서버에서
  돌아야 하는 기능을 다시 넣으려면 `@astrojs/cloudflare`와 `main`을 되살려야 한다.
- **`not_found_handling: "404-page"`는 경로에서 가장 가까운 `404.html`을 준다.** 그래서
  `/en/` 아래 없는 주소는 `en/404.html`을 받는다. Astro는 루트 404만 파일로 내보내므로
  `astro.config.mjs`의 `localized404` 훅이 `en/404/index.html`을 `en/404.html`로 옮긴다.
- **로컬 `.wrangler/deploy/config.json`이 남아 있으면 `wrangler deploy`가 옛 `dist/client`를
  찾다 실패한다.** 어댑터 시절의 산출물이다(gitignore됨). CI는 새로 클론하므로 상관없다.
- **커스텀 도메인은 `routes`에 선언한다.** 대시보드에서 붙이는 시도는 DNS 레코드를 쓰지 않고
  조용히 실패한 전력이 있다.
- **의존성을 추가했으면 push 전에 `npm ci --dry-run --os=linux --cpu=x64`.** macOS에서 그냥
  `npm ci`는 검증이 안 된다. 실패하면 `rm -rf node_modules package-lock.json && npm install`
  (sharp의 `@emnapi/*` 때문에 두 번 물렸다).
- 설정 검증은 `npx wrangler deploy --dry-run`.

배포 확인: 대시보드의 빌드 성공은 증거가 아니다. `curl`로 라이브 HTML의 `/_astro/*.css` 해시를
로컬 `dist/`와 비교하고, `/en`과 없는 주소 `/en/x`가 각각 영어 홈과 영어 404를 주는지 볼 것.

---

## 함정

실제로 물렸던 것들:

- **dev 서버가 켜진 채 `npm run build`하면 dev 서버가 깨진다**(둘이 `node_modules/.vite`를
  공유). 복구: `npx astro dev stop && rm -rf node_modules/.vite .astro && npm run dev`.
- **Astro의 scoped CSS는 JS로 만든 요소에 닿지 않는다.** 스코핑이 `[data-astro-cid-…]`를
  붙이는데 `createElement` 노드에는 그 속성이 없다. JS가 만드는 노드는 `<style is:global>`에.
- **`<dialog>`에 `display:`를 주면 `close()` 후에도 보인다.** 작성자 `display`가 UA의
  `dialog:not([open])` 규칙을 이긴다. 짝이 되는 `:not([open]) { display: none }`이 필요하다.
- **앵커는 `scroll-margin-top: var(--header-h)`로 헤더 아래에 맞춘다.** `--header-h`는
  `Header.astro`가 런타임에 측정한다(모바일 헤더는 메뉴 줄이 따로 있어 더 높다).
- **잘못된 클래스 이름은 빌드를 실패시키지 않는다.** 레이아웃 변경은 컴파일이 아니라 렌더로
  확인할 것.
- **`src/assets/` 파일 이름을 바꾸면 import가 깨진다.** 자동 발견이 없다.
- **TypeScript는 `^6`에 고정.** `@astrojs/check`의 peer가 `^5 || ^6`이라 TS 7을 넣으면
  `npm install`이 깨진다.
- dev 서버는 데몬이다. `astro.config.mjs`를 바꾸면 재시작해야 한다(핫 리로드 안 됨).
- **휴대폰 사진은 EXIF 회전이 걸려 있다.** 갤럭시는 `Orientation=6`을 쓰면서 픽셀은 가로로
  저장한다. Finder와 미리보기는 세워서 보여주지만 **sharp는 원본 픽셀을 그대로 내보내** 웹에서만
  누워 보인다. `sharp(f).rotate()`로 회전을 픽셀에 구워 넣고 태그를 지울 것. 지금까지 10장이
  이 상태로 들어왔다.
- **dev 서버가 특정 크기 변형만 회전 전 바이트로 캐시한 적이 있다.** `node_modules/.astro`를
  지우고 재시작해도 재현됐고, **빌드 산출물은 정상이었다.** 사진이 누워 보이면 `dist/`의 해당
  `_astro/*.webp`를 직접 열어 확인할 것 — dev만의 문제일 수 있다.
- **한글은 라틴 베이스라인보다 아래로 내려와 그려진다**(같은 40px에서 2.8px 측정). 그래서
  `align-items: baseline`으로 숫자와 한글을 맞춰도 작은 숫자가 떠 보인다. CSS 정렬로는 못
  고치는 글꼴 메트릭 차이이고, 픽셀 보정값을 박는 것은 글꼴이나 크기가 바뀌면 다시 어긋나므로
  **의도적으로 손대지 않았다.**

---

## 남은 일

차단 요소:

1. **카카오톡 · 페이스북의 공유 미리보기 캐시.** 2026-11에 공유 이미지를 새 브랜드로 바꿨다
   (`brand/og/og.html` → `public/og-image(-en).jpg`). 배포 후 카카오 공유 디버거와 페이스북
   공유 디버거에서 캐시를 지워야 새 이미지가 뜬다.
2. **구글 색인이 아직 0건이다.** `site:isseum.com`이 빈 결과다. 기술적 문제는 없다 —
   Googlebot은 200과 본문 전체를 받고, `robots.txt` · canonical · 사이트맵 모두 정상이며
   apex는 www로 301된다. 구글이 사이트의 존재를 모를 뿐이다. 2026-09-29에 GSC 도메인 속성
   등록과 사이트맵(`/sitemap-index.xml`) 제출을 마쳤다. 남은 것:
   - **구글 비즈니스 프로필** — 2026-10-02 기준 등록 진행 중이며 **영상 인증**을 요구받았다
     (외부·내부를 끊지 않고 촬영, 운영자임을 보이는 장면 포함). 승인되면 지도에서 홈페이지로
     링크가 붙어 색인도 같이 빨라진다.

   네이버 서치어드바이저는 소유확인 완료. 네이버 플레이스의 홈페이지 필드에는 사이트
   주소가 들어가 있다(2026-10-13 확인). 인스타그램(@isseum.space)은 2026-12-15에 푸터의
   사업자 정보 옆과 구조화 데이터 `sameAs`에 링크했다(`config/site.ts`의 `instagram`).

미정 값 — 지어내지 말고 물어볼 것:

3. **이용 시간 초과 요금.** FAQ와 요금 안내 양쪽이 "30분 단위 추가 요금"이라고 약속하는데
   금액이 없다. 사이트가 제기하고 답하지 않는 유일한 질문이다.
4. **청소 보증금.** 노션의 퇴실 체크리스트는 "정리 상태 확인 후 청소 보증금이 환불됩니다"라고
   적지만 사이트 어디에도 보증금 근거가 없다(규정에도, 요금에도). 그래서 옮기지 않았다. 실제로
   받는다면 금액과 환불 조건을 규정·요금에 명시해야 하고, 받지 않는다면 노션 원본을 고쳐야 한다.

5. **영어판의 소유자 확인 사항.** 영어 규정 첫머리의 "번역본이며 한국어판이 우선한다" 문장,
   이용 안내의 주차기 버튼 영어 풀이(추정 포함). 대표자 영문 표기와 영문 주소는 확인됨.

해두면 좋은 것:

6. **분석은 Umami(cloud.umami.is, EU 리전, 2026-11-28).** 쿠키가 없어 개인정보 고지를
   건드리지 않는다 — GA로 바꾸면 처리위탁처가 늘어 PIPA 고지를 고쳐야 한다. 이벤트는
   `components/Analytics.astro` 하나가 클릭 위임으로 보낸다(`contact` 채널·위치, `section-view`,
   `faq-open`, `photo-open`, `inquire-button`, `program-click`). `www.isseum.com`에서만 기록한다.
   톡톡·카카오톡 문의 뒤의 실제 예약률은 사이트 밖이라 잴 수 없고 소유자가 손으로 센다.
   **AI 크롤러는 전부 허용한다(2026-12-15, 소유자 결정).** 숨길 게 없는 홍보 사이트라 AI가 이씀을 알수록
   이득이다. 차단은 Cloudflare 대시보드에 있었다: AI Crawl Control의 **Bot Preference Sync**(robots.txt
   앞에 차단 목록과 `ai-train=no`를 붙인다)와 Security의 **AI bot access**(403). 둘 다 껐다. AI가 읽는
   요약은 `/llms.txt`(`src/pages/llms.txt.ts`)와 홈 FAQ의 `FAQPage` JSON-LD이고, 둘 다 화면과 같은
   데이터에서 만든다(`src/data/plain.ts`).
7. **폰트 자체 호스팅·서브셋팅** (현재 CDN, 한국어 웹폰트는 무겁다).
8. **`src/assets/`가 84 MB다.** 사진을 받을 때마다 긴 변 2000px으로 줄이고 있지만(원본은
    4000px으로 들어온다) 계속 커진다. git은 지운 뒤에도 과거 버전을 들고 있으므로, **커밋
    전에** 줄일 것.
