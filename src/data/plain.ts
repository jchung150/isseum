/**
 * 화면 문구를 기계가 읽는 평문으로 바꾸는 도우미. FAQ 구조화 데이터(Faq.astro)와
 * /llms.txt가 같은 함수를 써서, 화면 · JSON-LD · llms.txt의 답이 어긋나지 않게 한다.
 */

import type { FaqItem } from './types';

/** FAQ 한 항목의 답 전체: 문단 → 표(“라벨: 값”) → 목록 → 뒤 문단. */
export const faqAnswer = (item: FaqItem): string =>
  [
    ...item.a,
    ...(item.table?.rows.map((row) => `${row.label}: ${row.value}`) ?? []),
    ...(item.list?.length ? [item.list.join(', ')] : []),
    ...(item.after ?? []),
  ].join('\n');

/** 대관 절차처럼 `{name}` 자리에 링크가 들어가는 문장을 “텍스트(주소)”로 편다. */
export const withLinks = (body: string, links: Record<string, { text: string; href: string }> = {}): string =>
  body.replace(/\{(\w+)\}/g, (whole, key: string) => {
    const link = links[key];
    return link ? `${link.text}(${link.href})` : whole;
  });
