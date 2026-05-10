import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  withLine?: boolean;
}

export function Eyebrow({
  children,
  className,
  withLine = true,
  ...props
}: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-eyebrow uppercase text-teal-700',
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
