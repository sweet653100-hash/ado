import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://adoconnected.com'),
  title: {
    default: 'AdO Connected — Advancing Healthcare Through Connection & Insight',
    template: '%s | AdO Connected',
  },
  description:
    'AdO Connected는 의료 컨설팅, 헬스케어 네트워크, 운동처방 프로토콜 그리고 디지털 헬스케어를 통합하는 프리미엄 헬스케어 전략 파트너입니다.',
  keywords: [
    'AdO Connected',
    '의료 컨설팅',
    '헬스케어 네트워크',
    '운동처방',
    '디지털 헬스케어',
    'Healthcare Consulting',
    'Digital Health',
    'Medical Strategy',
  ],
  authors: [{ name: 'AdO Connected' }],
  creator: 'AdO Connected',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    alternateLocale: 'en_US',
    url: 'https://adoconnected.com',
    siteName: 'AdO Connected',
    title: 'AdO Connected — Advancing Healthcare Through Connection & Insight',
    description:
      '의료 컨설팅과 디지털 헬스케어를 연결하는 프리미엄 헬스케어 전략 파트너.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AdO Connected',
    description: 'Advancing Healthcare Through Connection & Insight',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={inter.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
