/**
 * useWindowSize — Reactive window dimensions hook
 * Returns live { width, height } that updates on resize.
 * Replaces all static window.innerWidth calls which only
 * read once at render-time and never react to changes.
 */

import { useState, useEffect } from 'react';

export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    let rafId;
    function onResize() {
      // Use requestAnimationFrame to batch rapid resize events
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setSize({ width: window.innerWidth, height: window.innerHeight });
      });
    }
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return size;
}

/** Convenience boolean helpers */
export function useIsMobile() {
  return useWindowSize().width < 640;
}

export function useIsTablet() {
  const { width } = useWindowSize();
  return width >= 640 && width < 1024;
}

export function useIsDesktop() {
  return useWindowSize().width >= 1024;
}
