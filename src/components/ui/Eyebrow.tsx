import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  withLine?: boolean;
  /**
   * true이면 대문자 변환 효과를 끔 (코드 표기 그대로 표시)
   */
  normal?: boolean;
}

export function Eyebrow({
  children,
  className,
  withLine = true,
  normal = false,
  ...props
}: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-eyebrow text-teal-700',
        normal ? 'normal-case tracking-wide' : 'uppercase',
        className
      )}
      {...props}
    >
      {withLine && (
        <span className="inline-block h-px w-6 bg-teal-500" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}