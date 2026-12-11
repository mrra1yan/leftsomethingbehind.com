import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap.js';

/**
 * Scroll-triggered entrance animation powered by GSAP ScrollTrigger.
 *
 * Animates the element itself, or its `[data-reveal]` children with a stagger
 * when present. Returns `isVisible`, which flips true when the reveal starts,
 * so dependent UI (such as counters) can key off it.
 * Under reduced motion the content renders in its final state immediately.
 */
export function useReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      setIsVisible(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const kids = el.querySelectorAll('[data-reveal]');
      const hasKids = kids.length > 0;
      gsap.from(hasKids ? kids : el, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        stagger: hasKids ? 0.12 : 0,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => setIsVisible(true),
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return { ref, isVisible };
}
