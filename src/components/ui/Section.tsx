import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  /**
   * Vertical spacing
   * - sm: section-sm (smaller)
   * - md: section (default)
   * - lg: section-y-lg (hero adjacent)
   */
  spacing?: 'sm' | 'md' | 'lg';
  /**
   * Background style
   */
  background?: 'default' | 'subtle' | 'navy' | 'transparent';
}

const spacingClasses = {
  sm: 'py-14 md:py-18 lg:py-22',
  md: 'py-20 md:py-24 lg:py-section-y-lg',
  lg: 'py-24 md:py-30 lg:py-section-y-lg',
};

const backgroundClasses = {
  default: 'bg-background',
  subtle: 'bg-background-subtle',
  navy: 'bg-navy-800 text-white',
  transparent: '',
};

export function Section({
  children,
  className,
  spacing = 'md',
  background = 'transparent',
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(spacingClasses[spacing], backgroundClasses[background], className)}
      {...props}
    >
      {children}
    </section>
  );
}
