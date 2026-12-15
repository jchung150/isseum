/**
 * /llms.txt — AI 에이전트와 챗봇이 읽는 한 장짜리 안내문(llmstxt.org 형식의 마크다운).
 *
 * 새 문구를 쓰지 않는다. 사이트 설명 · 숫자 요약 · 대관 절차 · FAQ를 화면과 같은 데이터에서
 * 그대로 꺼내므로 요금이나 규정을 고치면 이 파일도 다음 빌드에서 따라온다. `##` 제목 몇 개만
 * 이 파일의 뼈대다.
 */
import type { APIRoute } from 'astro';
import { business, bookingUrl, geo, googleMapsUrl, instagram, kakaoChannelUrl, naverMapUrl, naverTalkUrl } from '../config/site';
import { content } from '../data';
import { LANGS, localePath, type Lang } from '../data/i18n';
import { faqAnswer, withLinks } from '../data/plain';

const site = 'https://www.isseum.com';
const url = (lang: Lang, path = '/') => new URL(localePath(lang, path), site).href;

const section = (lang: Lang): string => {
  const { common, home, rules, guide } = content[lang];
  return [
    `## ${lang === 'ko' ? '한국어' : 'English'}`,
    common.site.description,
    home.hero.lead,
    home.stats.map((s) => `- ${s.value} (${s.label})`).join('\n'),
    `### ${home.process.title}`,
    home.process.desc,
    home.process.steps.map((step, i) => `${i + 1}. ${step.title}: ${withLinks(step.body, step.links)}`).join('\n'),
    `### ${home.faq.title}`,
    home.faq.items.map((item) => `#### ${item.q}\n${faqAnswer(item)}`).join('\n\n'),
    `### Pages`,
    [
      `- [${common.site.name}](${url(lang)})`,
      `- [${rules.page.title}](${url(lang, '/rules')})`,
      `- [${guide.page.title}](${url(lang, '/guide')})`,
    ].join('\n'),
  ].join('\n\n');
};

export const GET: APIRoute = () => {
  const { common } = content.ko;
  const body = [
    `# ${common.site.name} ISSEUM`,
    `> ${common.site.tagline} · ${content.en.common.site.tagline}`,
    [
      `- Naver Booking: ${bookingUrl}`,
      `- Naver TalkTalk: ${naverTalkUrl}`,
      ...(kakaoChannelUrl ? [`- KakaoTalk: ${kakaoChannelUrl}`] : []),
      `- Phone: ${business.publicPhone}`,
      `- Email: ${business.email}`,
      `- Instagram: ${instagram.url} (${instagram.handle})`,
      `- Address: ${business.address} / ${content.en.common.footer.business.address.value}`,
      `- Map: ${naverMapUrl} (Naver) · ${googleMapsUrl} (Google) · ${geo.latitude}, ${geo.longitude}`,
    ].join('\n'),
    ...LANGS.map(section),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
