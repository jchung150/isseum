/**
 * English home. A translation of ko/home.ts, written for visitors from abroad:
 * same facts (read from facts.ts), same order, same shape (types.ts → Home).
 */

import { bookingUrl, kakaoChannelUrl, naverTalkUrl } from '../../config/site';
import {
  AREA,
  CLOSE_HOUR,
  LONG_TERM_DAYS,
  MANUAL_LEAD_HOURS,
  MAX_GUESTS,
  MIN_HOURS,
  OPEN_HOUR,
  OVERTIME_STEP_MINUTES,
  PARKING_SPACES,
  PROJECT_ROOM_MAX,
  RATES,
  REFUND_TIERS,
} from '../facts';
import { grouped } from '../i18n';
import type { Home } from '../types';
import { askAnywhere, channelPhrase } from './phrases';

/** 요금 이름. FAQ 요금표와 구조화 데이터(BaseLayout의 makesOffer)가 함께 읽는다. */
export const rateLabel = {
  weekday: 'Weekdays (Mon–Thu)',
  weekend: 'Weekends (Fri–Sun) & public holidays',
} as const;

/** 8 → '8 AM', 22 → '10 PM'. */
const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`;

export const home: Home = {
  title: 'Home',
  hero: {
    eyebrow: 'GATHERING SPACE IN SEOUL',
    hand: 'A place where',
    rest: 'stories bloom',
    lead: `ISSEUM is a flexible multipurpose venue of about ${AREA.sqm}㎡, a short walk from Hongik Univ. Station. From workshops where ideas are shared and book talks that bring authors and readers together, to pop-up stores and fan meetings where brands meet their fans: bring every kind of story here and tell it your way.`,
    primary: 'Send an inquiry',
    secondary: 'Book on Naver',
    photosLabel: 'Seminars and workshops held at ISSEUM',
  },
  stats: [
    { value: `${AREA.sqm}㎡`, label: 'Floor area' },
    { value: `Up to ${MAX_GUESTS}`, label: 'Guests at once' },
    { value: '4 areas', label: 'Main hall · Project room · Powder room · Bar' },
    { value: `${clock(OPEN_HOUR)}–${clock(CLOSE_HOUR)}`, label: 'Rental hours' },
  ],
  space: {
    title: 'The space',
    desc: 'Talks, workshops, screenings and pop-ups. Tables and chairs move freely to suit your event. Browse the photos to see the setups.',
    prev: '← Prev',
    next: 'Next →',
    prevLabel: 'Previous 3 photos',
    nextLabel: 'Next 3 photos',
    viewer: { label: 'Photo viewer', open: 'view larger', close: 'Close', prev: 'Previous photo', next: 'Next photo' },
    alts: {
      hallWorkshop: 'Main hall set with tables, chairs and a lectern',
      hallWide: 'Wide view of the main hall with its stage and large TV',
      hallTheater: 'Main hall with chairs in theater rows',
      hallLounge: 'Main hall arranged as a lounge with sofas and armchairs',
      roomMeeting: 'Project room with an oval meeting table, sofa and wall-mounted TV',
      roomAngle: 'Another view of the project room',
      powder: 'Powder room with a lit vanity mirror and chairs',
      bar: 'Open bar area with a wooden counter and sink',
      control: 'Sound booth with audio equipment',
    },
  },
  process: {
    title: 'How to book',
    desc: 'Check the date with us first, then book. If you book without asking and the date clashes with another rental, we refund you in full.',
    steps: [
      {
        title: 'Ask about dates',
        body: `Message us ${kakaoChannelUrl ? 'on {naverTalk} or {kakao}' : 'on {naverTalk}'} with your preferred date and time, number of guests and type of event. We will let you know whether it is available.`,
        links: {
          naverTalk: { text: 'Naver TalkTalk', href: naverTalkUrl },
          ...(kakaoChannelUrl ? { kakao: { text: 'KakaoTalk', href: kakaoChannelUrl } } : {}),
        },
      },
      {
        title: 'Book and pay',
        body: 'Once we confirm, book and pay for the same date and time on {booking}.',
        links: { booking: { text: 'Naver Booking', href: bookingUrl } },
      },
      {
        title: 'Get the guide',
        body: `${MANUAL_LEAD_HOURS} hour before your booking starts, we text you the door code, how to check in and out, and how to use the equipment.`,
      },
      {
        title: 'Check in and enjoy',
        body: 'When your event is over, put the space back the way you found it and check out.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    desc: `Anything else? Ask us ${channelPhrase}.`,
    items: [
      {
        q: 'How much does it cost?',
        a: [
          `Rates are per hour for the whole venue and include VAT. The minimum booking is ${MIN_HOURS} hours.`,
        ],
        table: {
          caption: 'Hourly rates by day of the week',
          rows: RATES.map((rate) => ({ label: rateLabel[rate.id], value: `₩${grouped(rate.price)} per hour` })),
        },
        after: [
          'Every booking includes the main hall, project room, powder room, bar and all equipment. We do not rent individual rooms on their own.',
          'Once we have confirmed your date, please pay through Naver Booking. If you book without asking first and the date clashes with another rental, we refund you in full.',
        ],
      },
      {
        q: 'What is the minimum booking?',
        a: [
          `The minimum is ${MIN_HOURS} hours, any time between ${clock(OPEN_HOUR)} and ${clock(CLOSE_HOUR)}.`,
          `Your booked time includes setting up and clearing away. If you stay past it, an extra charge applies in ${OVERTIME_STEP_MINUTES}-minute blocks.`,
        ],
      },
      {
        q: 'How many people can it hold?',
        a: [
          `The main hall seats up to ${MAX_GUESTS}. The project room seats up to ${PROJECT_ROOM_MAX}. Please tell us in advance if more people will come than you booked for.`,
        ],
      },
      {
        q: 'Can I get a refund if I cancel?',
        a: ['Refunds depend on when you cancel.'],
        table: {
          caption: 'Refund by cancellation date',
          rows: REFUND_TIERS.map((tier, i, all) => ({
            label:
              i === 0
                ? `${tier.daysBefore}+ days before`
                : i === all.length - 1
                  ? `${tier.daysBefore} days before to the day itself`
                  : `${tier.daysBefore} days before`,
            value: tier.percent > 0 ? `${tier.percent}% refund` : 'No refund',
          })),
        },
      },
      {
        id: 'equipment',
        q: 'What equipment is included?',
        a: [
          `Everything below comes with the rental at no extra cost. Instructions are in the guide we send ${MANUAL_LEAD_HOURS} hour before your booking.`,
        ],
        list: [
          'JBL 6-channel surround sound system',
          'Shure wireless microphones',
          '100-inch Samsung smart TV',
          'Mobile TV',
          'Standard chairs',
          'Movable multipurpose tables',
          '3-seater sofa & lounge armchairs',
          'Movable lectern',
          'Floor lamps',
          'High-speed Wi-Fi',
        ],
      },
      {
        q: 'Can I hold a photo or video shoot?',
        a: [
          'Yes, of course!',
          'Tell us the date, what you plan to shoot, how many people are coming and how much equipment and set you will bring. We will check whether the shoot needs extra cleanup or professional cleaning and let you know.',
          `Feel free to reach us via ${askAnywhere}.`,
        ],
      },
      {
        q: 'Can I book for a longer period?',
        a: [
          `For ${LONG_TERM_DAYS} or more consecutive days, we arrange terms around your schedule and purpose. Please contact us first via ${askAnywhere}.`,
        ],
      },
      {
        q: 'Can I bring food?',
        a: [
          'Packaged snacks, simple delivery food and finger food are welcome, and you can eat in the space.',
          'To keep the space pleasant, please avoid food that needs cooking on site and soups or other liquid dishes.\nAfter eating, please tidy up around you and put leftover food and rubbish in the designated places.',
        ],
      },
      {
        q: 'Is there parking?',
        a: [
          `The building's mechanical car park holds up to ${PARKING_SPACES} cars.`,
          'Because of its size limits, some SUVs and other large vehicles may not fit. Please point your guests to paid car parks nearby.',
          'For large event items or filming gear, you can load and unload at the designated spot in front of the building.',
        ],
      },
      {
        q: 'It is underground. Is it stuffy?',
        a: [
          'Although the space is underground, an advanced HVAC system carefully manages indoor air quality, temperature and humidity.',
          'The main hall and project room each run on their own independent HVAC system, so the space stays comfortable even through large events and long meetings.',
        ],
      },
      {
        q: 'Is there an elevator and wheelchair access?',
        a: [
          'The main entrance is step-free for wheelchairs, and an elevator goes down to the basement floor.',
          'There is one accessible parking space next to the mechanical car park on the ground floor, and an accessible all-gender restroom on the ground floor of the building.',
        ],
      },
      {
        q: 'Can I bring my pet?',
        a: ['Pets are allowed by prior arrangement. Guide dogs are always welcome.'],
      },
    ],
  },
};
