import Link from 'next/link';
import { Container } from './Container';
import { Logo } from './Logo';
import { FOOTER_LINKS, BRAND } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <Container>
        {/* Top */}
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-body text-navy-200/80 text-pretty">
              {BRAND.slogan}
            </p>
            <p className="mt-3 max-w-sm text-body-sm text-navy-200/60">
              의료 컨설팅, 헬스케어 네트워크 그리고 디지털 헬스케어를
              하나의 전략으로 연결합니다.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_LINKS.map((column) => (
              <div key={column.title}>
                <h3 className="text-eyebrow uppercase text-teal-300">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-body-sm text-navy-100/80 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption uppercase text-navy-200/60">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="text-caption uppercase text-navy-200/60 hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-caption uppercase text-navy-200/60 hover:text-white transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/contact"
              className="text-caption uppercase text-navy-200/60 hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
