'use client';

import { useEffect, useState } from 'react';

interface ScrollPosition {
  scrollY: number;
  scrollDirection: 'up' | 'down' | null;
  isScrolled: boolean;
}

/**
 * Tracks window scroll position, direction, and a "scrolled past threshold" flag.
 * @param threshold - 스크롤된 것으로 판단할 픽셀 임계값 (default: 8)
 */
export function useScrollPosition(threshold: number = 8): ScrollPosition {
  const [state, setState] = useState<ScrollPosition>({
    scrollY: 0,
    scrollDirection: null,
    isScrolled: false,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentScrollY = window.scrollY;
      const direction =
        currentScrollY > lastScrollY ? 'down' : currentScrollY < lastScrollY ? 'up' : null;

      setState({
        scrollY: currentScrollY,
        scrollDirection: direction,
        isScrolled: currentScrollY > threshold,
      });

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}
