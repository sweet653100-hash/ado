'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { BRAND } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.7,
      ease: [0.32, 0.72, 0, 1] as const,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[calc(var(--header-height)+3rem)] pb-20 lg:pt-[calc(var(--header-height-lg)+5rem)] lg:pb-30">
      {/* Subtle background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,31,58,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,31,58,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* Subtle teal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-teal-500/8 blur-3xl"
      />

      <Container>
        <div className="max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <Eyebrow normal>{BRAND.name}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-6 text-display-lg md:text-display-xl lg:text-display-2xl text-balance text-navy-800"
          >
            Advancing Healthcare Through{' '}
            <span className="text-gradient-teal">Connection</span> &amp; Insight
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-7 max-w-2xl text-body-lg text-text-body text-pretty md:text-xl"
          >
            AdO Connected는 의료 컨설팅과 헬스케어 네트워크, 웰니스 프로토콜,
            디지털 헬스케어 솔루션을 하나의 통합 전략으로 연결하여
            의료 산업의 새로운 성장 방향을 제시합니다.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-navy-800 px-6 py-3.5 text-label text-white shadow-soft transition-all hover:bg-navy-900 hover:shadow-navy"
            >
              파트너십 문의
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3.5 text-label text-navy-800 transition-colors hover:text-teal-700"
            >
              서비스 알아보기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Trust strip / metric row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-20 grid grid-cols-2 gap-y-8 border-t border-navy-100 pt-10 md:mt-24 md:grid-cols-4"
        >
          {[
            { value: '20+', label: 'Healthcare Partners' },
            { value: '10+', label: 'Years of Insight' },
            { value: '50+', label: 'Clinical Protocols' },
            { value: '24/7', label: 'Strategic Support' },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-display-sm font-semibold text-navy-800 tracking-tight">
                {item.value}
              </p>
              <p className="mt-2 text-body-sm text-text-muted">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
