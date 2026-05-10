# AdO Connected — 공식 웹사이트

> **Advancing Healthcare Through Connection & Insight**

프리미엄 의료 컨설팅 + 디지털 헬스케어 + 웰니스 플랫폼 기업 **AdO Connected**의 공식 웹사이트.

---

## 🛠 기술 스택

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS (custom design tokens)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Utils:** clsx + tailwind-merge

## 🚀 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 타입 체크
npm run type-check
```

서버는 [http://localhost:3000](http://localhost:3000) 에서 실행됩니다.

---

## 📁 프로젝트 구조

```
ado-connected-site/
├── public/                    # 정적 자산 (이미지, OG, 파비콘)
│   └── images/
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # 루트 레이아웃 (Header/Footer/메타)
│   │   ├── page.tsx           # 홈 ('/')
│   │   └── globals.css        # 글로벌 스타일 + 디자인 토큰
│   │
│   ├── components/
│   │   ├── layout/            # 구조 컴포넌트
│   │   │   ├── Container.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Logo.tsx
│   │   │
│   │   ├── ui/                # 재사용 UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Section.tsx
│   │   │   └── Eyebrow.tsx
│   │   │
│   │   └── sections/          # 페이지별 섹션 (Hero, Features, etc.)
│   │       └── Hero.tsx
│   │
│   ├── lib/                   # 유틸리티 & 상수
│   │   ├── utils.ts           # cn() 헬퍼
│   │   └── constants.ts       # BRAND, NAVIGATION, FOOTER_LINKS
│   │
│   ├── hooks/                 # 커스텀 훅
│   │   └── useScrollPosition.ts
│   │
│   ├── types/                 # 공유 TypeScript 타입
│   │   └── index.ts
│   │
│   └── styles/                # 추가 스타일 (필요 시)
│
├── tailwind.config.ts         # 브랜드 디자인 토큰
├── tsconfig.json              # path alias (@/*)
└── next.config.mjs
```

---

## 🎨 디자인 시스템

### 컬러 팔레트

| Token              | Value     | 용도                          |
|--------------------|-----------|-------------------------------|
| `navy-800`         | `#0B1F3A` | **Primary Navy** (브랜드 메인) |
| `teal-500`         | `#17BEBB` | **Accent Teal** (포인트)       |
| `background`       | `#F8FAFC` | 페이지 배경                    |
| `text-dark`        | `#1F2937` | 본문 텍스트                    |

Navy / Teal은 50–950까지 전체 스케일이 정의되어 있습니다. (예: `bg-navy-50`, `text-teal-700`)

### Typography 스케일

- **Display:** `text-display-2xl` ~ `text-display-sm` (Hero, 큰 타이틀)
- **Heading:** `text-h1` ~ `text-h4`
- **Body:** `text-body-lg`, `text-body`, `text-body-sm`
- **Micro:** `text-label`, `text-caption`, `text-eyebrow`

폰트는 **Inter** (variable, `next/font` 최적화 로드).

### 컨테이너 시스템

```tsx
import { Container } from '@/components/layout/Container';

<Container size="full">  {/* 1440px (default) */}
<Container size="xl">    {/* 1280px */}
<Container size="lg">    {/* 1024px */}
<Container size="md">    {/* 768px - blog */}
<Container size="sm">    {/* 640px - 폼 */}
```

### Section spacing

```tsx
import { Section } from '@/components/ui/Section';

<Section spacing="md" background="default">
  ...
</Section>
```

---

## 🧩 새 페이지 추가하기

App Router 기반이므로 `src/app/[페이지]/page.tsx` 생성:

```tsx
// src/app/about/page.tsx
import { Container } from '@/components/layout/Container';

export default function AboutPage() {
  return (
    <Container>
      <h1>About</h1>
    </Container>
  );
}
```

## 🧩 새 섹션 추가하기

1. `src/components/sections/[SectionName].tsx` 생성
2. `src/components/sections/index.ts`에 export 추가
3. 페이지에서 import

---

## ✍️ 코드 컨벤션

- **Path alias:** `@/components/...`, `@/lib/...` 사용 (상대경로 지양)
- **Client component:** 인터랙션이 필요할 때만 `'use client'` 명시
- **className:** `cn()` 헬퍼로 결합 (Tailwind 충돌 자동 해결)
- **상수:** `src/lib/constants.ts`에 모아서 관리

---

## 🌐 브라우저 지원

최신 2개 버전의 Chrome, Safari, Firefox, Edge.

## 📄 License

© AdO Connected. All rights reserved.
