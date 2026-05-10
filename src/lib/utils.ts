import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind classes intelligently
 * - clsx: 조건부 클래스 결합
 * - tailwind-merge: 충돌하는 Tailwind 클래스 해결
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
