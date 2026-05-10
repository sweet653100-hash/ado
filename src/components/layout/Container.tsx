import { cn } from '@/lib/utils';
import type { HTMLAttributes, ElementType } from 'react';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /**
   * Container max-width preset.
   * - sm: 640px  (좁은 카피, 폼)
   * - md: 768px  (블로그 본문)
   * - lg: 1024px (일반 콘텐츠)
   * - xl: 1280px (넓은 그리드)
   * - full: 1440px (브랜드 max-width, 기본)
   */
  size?: ContainerSize;
  as?: ElementType;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm:   'max-w-screen-sm',
  md:   'max-w-screen-md',
  lg:   'max-w-screen-lg',
  xl:   'max-w-screen-xl',
  full: 'max-w-screen-2xl', // 1440px
};

export function Container({
  children,
  className,
  size = 'full',
  as: Component = 'div',
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-6 lg:px-8 xl:px-10 2xl:px-12',
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
