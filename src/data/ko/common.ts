/** 모든 한국어 페이지에 걸리는 문구. 모양은 types.ts의 Common. */

import { business, kakaoChannelUrl } from '../../config/site';
import { AREA } from '../facts';
import type { Common } from '../types';

export const common: Common = {
  site: {
    name: '이씀',
    description:
      `홍대입구역 인근 동교동에 위치한 약 ${AREA.pyeong}평 규모의 모임 공간. 워크숍, 북토크, 팝업스토어, 팬미팅 등 모든 형태의 행사를 지원합니다.`,
    tagline: '홍대 모임 공간 대관',
  },
  skipLink: '본문으로 건너뛰기',
  header: {
    homeLabel: '이씀 처음으로',
    navLabel: '주요 메뉴',
    menu: { space: '공간 안내', process: '대관 절차', faq: 'FAQ' },
    program: {
      label: '프로그램',
      soon: '준비 중',
      dialog: {
        title: '프로그램 페이지를 준비하고 있어요',
        body: '이씀에서 열리는 프로그램을 곧 이곳에서 소개해 드릴게요.',
        close: '확인',
      },
    },
    inquire: '대관 문의',
    langSwitch: { label: 'EN', aria: 'English page' },
  },
  notice: {
    region: '공지',
    // 연말 문구(2026-11-28). 1월에 평소 문구 '이씀에 오신 것을 환영합니다.'로 되돌릴 것.
    text: '한 해의 마무리, 이씀에서 함께하세요. 송년회 · 연말 파티 · 워크숍 대관 문의를 받고 있어요.',
    link: '대관 문의 →',
    close: '공지 닫기',
  },
  channels: {
    naverTalk: '네이버 톡톡',
    kakao: '카카오톡',
    newWindow: '(새 창)',
  },
  footer: {
    heading: { hand: '모든 형태의 이야기를,', rest: '이곳에서 자유롭게 펼쳐보세요' },
    cards: {
      naverTalk: { label: 'NAVER TALK', value: '네이버 톡톡 →' },
      kakao: { label: 'KAKAOTALK', value: '카카오톡 채널 →' },
      phone: 'PHONE',
      email: 'EMAIL',
    },
    instagram: 'INSTAGRAM',
    business: {
      company: { term: '상호', value: business.companyName },
      representative: { term: '대표', value: business.representative },
      address: { term: '주소', value: business.address },
      registration: { term: '사업자등록번호' },
    },
  },
};

/** 문장 안에서 채널을 부를 때. 카카오톡 채널을 끄면(null) 문구에서도 빠진다. */
export const channelPhrase = kakaoChannelUrl ? '네이버 톡톡이나 카카오톡으로' : '네이버 톡톡으로';
