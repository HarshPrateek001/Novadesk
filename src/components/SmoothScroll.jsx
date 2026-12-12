import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
      prevent: (node) => {
        let el = node;
        while (el && el !== document.body && el !== document.documentElement) {
          if (el.hasAttribute?.('data-lenis-prevent')) return true;
          const tag = el.tagName;
          if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
          const style = window.getComputedStyle(el);
          const overflowY = style.overflowY;
          if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2) {
            return true;
          }
          el = el.parentElement;
        }
        return false;
      },
    });

    window.__novadeskLenis = lenis;

    return () => {
      if (window.__novadeskLenis === lenis) {
        delete window.__novadeskLenis;
      }
      lenis.destroy();
    };
  }, []);

  return null;
}
