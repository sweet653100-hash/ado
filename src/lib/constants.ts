/**
 * AdO Connected — 브랜드 상수 (Single source of truth)
 * 사이트 전반에서 사용되는 정적 데이터를 모아 관리합니다.
 */

export const BRAND = {
  name: 'AdO Connected',
  shortName: 'AdO',
  slogan: 'Advancing Healthcare Through Connection & Insight',
  description:
    '의료 컨설팅과 디지털 헬스케어를 연결하는 프리미엄 헬스케어 전략 파트너.',
  email: 'contact@adoconnected.com',
  url: 'https://adoconnected.com',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAVIGATION: readonly NavItem[] = [
  { label: 'About',     href: '/about' },
  { label: 'Services',  href: '/services' },
  { label: 'Platform',  href: '/platform' },
  { label: 'Insights',  href: '/insights' },
  { label: 'Contact',   href: '/contact' },
] as const;

export interface FooterColumn {
  title: string;
  links: readonly NavItem[];
}

export const FOOTER_LINKS: readonly FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About',          href: '/about' },
      { label: 'Leadership',     href: '/about#leadership' },
      { label: 'Careers',        href: '/careers' },
      { label: 'Press',          href: '/press' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Medical Consulting',     href: '/services#consulting' },
      { label: 'Healthcare Network',     href: '/services#network' },
      { label: 'Exercise Protocols',     href: '/services#protocols' },
      { label: 'Digital Health',         href: '/platform' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Insights',     href: '/insights' },
      { label: 'Case Studies', href: '/insights/case-studies' },
      { label: 'White Papers', href: '/insights/papers' },
      { label: 'Contact',      href: '/contact' },
    ],
  },
] as const;
