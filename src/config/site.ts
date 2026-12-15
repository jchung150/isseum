
/*
 * 언어와 무관한 설정: 외부 링크, 사업자 정보, 키, 플래그. 화면에 보이는 문장은
 * src/data/(ko|en)/에 있다. 이름 · 설명 · 메뉴는 2026-11 리브랜딩 때 그리로 옮겼다.
 */

/**
 * 네이버 예약. Single source for every booking CTA on the site.
 *
 * Bookings moved here from the self-hosted /booking form so there is one
 * calendar. It is the booking page itself, not the place listing, so visitors
 * land on the calendar instead of having to find the 예약 tab.
 */
export const bookingUrl = 'https://booking.naver.com/booking/10/bizes/1734060';

/**
 * 네이버 톡톡. 예약 전 일정 문의를 받는 곳이고, 네이버 플레이스의 톡톡 버튼과 같은
 * 채널이다. 대화창으로 바로 연다 — 프로필 주소(`/profile/wxgdt7v`)는 채널 소개가
 * 먼저 열려 한 번 더 눌러야 한다.
 */
export const naverTalkUrl = 'https://talk.naver.com/ct/wxgdt7v';

/**
 * 카카오톡 채널 "이씀 복합문화공간". 톡톡처럼 대화창으로 바로 연다 — `/chat`을 떼면
 * 채널 소개(https://pf.kakao.com/_ZGxomX)가 먼저 열린다. null로 두면 대관 절차
 * 1단계와 푸터에서 카카오톡이 빠지고, 1단계 문구도 톡톡만 부른다.
 */
export const kakaoChannelUrl: string | null = 'https://pf.kakao.com/_ZGxomX/chat';

/**
 * 네이버 서치어드바이저 소유확인 토큰. Public by design — it ships in the HTML.
 *
 * HTML-tag verification rather than the file upload: Cloudflare's
 * `html_handling: "drop-trailing-slash"` 307s `/naverXXXX.html` to the
 * extensionless path, so the file method depends on Yeti following a redirect.
 */
export const naverSiteVerification = '0d865f9446089a0f3e0d0c314d6976e29c814b0a';

export const business = {
  companyName: '영준피엠씨(YOUNGJUN PMC)',
  representative: '정용철',
  address: '서울특별시 마포구 월드컵북로 22, 지하 1층',
  /** 운영 매니저 직통. 대관 중 비상 연락처(이용 안내)에만 쓴다. */
  phone: '010-6899-4417',
  /**
   * 네이버 스마트콜. 공개 연락처(푸터, 구조화 데이터)는 이 번호로 받는다 — 네이버
   * 플레이스에 걸린 번호와 같아야 검색에서 한 업체로 묶인다.
   */
  publicPhone: '0507-1452-4417',
  email: 'hello@isseum.com',
  registrationNumber: '105-04-11192',
} as const;

/** 네이버 지도 공유 링크. 구조화 데이터(BaseLayout의 hasMap)만 쓴다. */
export const naverMapUrl = 'https://naver.me/xRgs5iMX';

/**
 * 인스타그램. 문의 창구가 아니라 행사 사진을 계속 올리는 곳이라 푸터의 문의 카드가 아닌
 * 사업자 정보 줄 옆에 둔다(2026-12-15). 구조화 데이터 sameAs와 llms.txt도 읽는다.
 */
export const instagram = { url: 'https://www.instagram.com/isseum.space/', handle: '@isseum.space' } as const;

/** 구글 비즈니스 프로필(구글 지도) 공유 링크. 소유자가 준 것(2026-12-15). 구조화 데이터만 쓴다. */
export const googleMapsUrl = 'https://maps.app.goo.gl/WhNstZUUZJHhPkDv8';

/**
 * 좌표. 구글 프로필의 플러스 코드 8Q98HW49+PXX를 풀어 얻었다(2026-12-15). 에이전트가
 * "홍대입구역 근처"처럼 거리로 후보를 고를 때 쓴다.
 */
export const geo = { latitude: 37.556863, longitude: 126.919984 } as const;

/**
 * Umami 웹 분석(cloud.umami.is, EU 리전). 쿠키를 쓰지 않고 IP를 저장하지 않아서
 * 개인정보 고지를 새로 만들 필요가 없는 쪽을 골랐다(2026-11-28). 클릭 · 섹션 이벤트는
 * components/Analytics.astro가 보낸다.
 */
export const umami = {
  src: 'https://cloud.umami.is/script.js',
  websiteId: '49d7f067-2413-4d6f-9c91-c87450a3efe1',
  /** 이 호스트에서만 기록한다. localhost · 미리보기 방문이 통계에 섞이지 않게. */
  domain: 'www.isseum.com',
} as const;
