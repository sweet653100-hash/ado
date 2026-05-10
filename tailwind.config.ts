import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // Container 시스템 - 프리미엄 기업 사이트용 max-width
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem', // 20px - mobile
        sm: '1.5rem',       // 24px
        lg: '2rem',         // 32px
        xl: '2.5rem',       // 40px
        '2xl': '3rem',      // 48px
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px', // 프리미엄 사이트 max width
      },
    },
    extend: {
      // 브랜드 컬러 시스템
      colors: {
        // Primary - Deep Navy (메인 브랜드 컬러)
        navy: {
          50: '#F0F4FA',
          100: '#D9E2EF',
          200: '#B3C5DF',
          300: '#8DA8CF',
          400: '#5D7FB3',
          500: '#34538C',
          600: '#1E3A6B',
          700: '#142E54',
          800: '#0B1F3A',  // PRIMARY NAVY
          900: '#07142A',
          950: '#040B1A',
        },
        // Accent - Teal
        teal: {
          50: '#E6FBFA',
          100: '#C2F5F4',
          200: '#8AECEA',
          300: '#52E3DF',
          400: '#2BD2CE',
          500: '#17BEBB',  // ACCENT TEAL
          600: '#129B98',
          700: '#0E7775',
          800: '#0A5453',
          900: '#063231',
        },
        // Background tones
        background: {
          DEFAULT: '#F8FAFC',  // BACKGROUND
          subtle: '#F1F5F9',
          muted: '#E2E8F0',
        },
        // Text tones
        text: {
          primary: '#0B1F3A',     // navy.800 alias
          dark: '#1F2937',         // TEXT DARK
          body: '#4B5563',
          muted: '#6B7280',
          subtle: '#9CA3AF',
        },
        // Semantic 시스템 컬러 (브랜드 토큰)
        brand: {
          primary: '#0B1F3A',
          accent: '#17BEBB',
          surface: '#FFFFFF',
          background: '#F8FAFC',
        },
      },
      // Typography 시스템 - 프리미엄 기업 사이트
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          'Helvetica Neue',
          'Segoe UI',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          'sans-serif',
        ],
        display: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
      },
      fontSize: {
        // Display sizes (Hero, 큰 타이틀)
        'display-2xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '600' }],
        'display-xl':  ['3.75rem', { lineHeight: '1.1',  letterSpacing: '-0.025em', fontWeight: '600' }],
        'display-lg':  ['3rem',    { lineHeight: '1.15', letterSpacing: '-0.02em',  fontWeight: '600' }],
        'display-md':  ['2.25rem', { lineHeight: '1.2',  letterSpacing: '-0.02em',  fontWeight: '600' }],
        'display-sm':  ['1.875rem',{ lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '600' }],
        // Heading
        'h1': ['2.5rem',  { lineHeight: '1.2',  letterSpacing: '-0.02em',  fontWeight: '600' }],
        'h2': ['2rem',    { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '600' }],
        'h3': ['1.5rem',  { lineHeight: '1.3',  letterSpacing: '-0.01em',  fontWeight: '600' }],
        'h4': ['1.25rem', { lineHeight: '1.4',  letterSpacing: '-0.005em', fontWeight: '600' }],
        // Body
        'body-lg': ['1.125rem', { lineHeight: '1.65', fontWeight: '400' }],
        'body':    ['1rem',     { lineHeight: '1.65', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6',  fontWeight: '400' }],
        // Labels / micro
        'label':   ['0.875rem', { lineHeight: '1.4',  fontWeight: '500' }],
        'caption': ['0.75rem',  { lineHeight: '1.4',  fontWeight: '500', letterSpacing: '0.05em' }],
        'eyebrow': ['0.75rem',  { lineHeight: '1.4',  fontWeight: '600', letterSpacing: '0.12em' }],
      },
      // Spacing 시스템 확장
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '128': '32rem',
        'section-y': '6rem',     // 섹션 vertical padding
        'section-y-lg': '8rem',  // 큰 섹션 vertical padding
      },
      // Border radius - 미니멀, 살짝만
      borderRadius: {
        'xs': '0.25rem',
        'sm': '0.375rem',
        DEFAULT: '0.5rem',
        'md': '0.625rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      // 그림자 - subtle, premium
      boxShadow: {
        'subtle':   '0 1px 2px 0 rgba(11, 31, 58, 0.04)',
        'soft':     '0 2px 8px -2px rgba(11, 31, 58, 0.06), 0 1px 3px -1px rgba(11, 31, 58, 0.04)',
        'card':     '0 4px 16px -4px rgba(11, 31, 58, 0.08), 0 2px 6px -2px rgba(11, 31, 58, 0.04)',
        'elevated': '0 12px 32px -8px rgba(11, 31, 58, 0.12), 0 4px 12px -4px rgba(11, 31, 58, 0.06)',
        'navy':     '0 8px 24px -8px rgba(11, 31, 58, 0.25)',
      },
      // 애니메이션
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
      // Transition
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.32, 0.72, 0, 1)',
        'smooth':  'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
