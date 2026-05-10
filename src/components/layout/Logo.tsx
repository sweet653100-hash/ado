import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

export function Logo({ className, variant = 'default' }: LogoProps) {
  const colorClass = variant === 'light' ? 'text-white' : 'text-navy-800';
  const accentClass = 'text-teal-500';

  return (
    <div className={cn('flex items-center gap-2.5', colorClass, className)}>
      {/* Symbol — 두 점이 연결되는 미니멀 마크 (Connected) */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="7" cy="14" r="3.5" fill="currentColor" />
        <circle
          cx="21"
          cy="14"
          r="3.5"
          className={accentClass}
          fill="currentColor"
        />
        <path
          d="M10.5 14H17.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {/* Wordmark */}
      <span className="text-[1.0625rem] font-semibold tracking-tight leading-none">
        AdO<span className="font-light"> Connected</span>
      </span>
    </div>
  );
}
