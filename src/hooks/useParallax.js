import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap.js';

/**
 * Scroll-scrubbed parallax for a decorative element.
 * The element drifts vertically relative to its parent section as it scrolls.
 * `distance` is the total travel in px across the section's visible range.
 */
export function useParallax(distance = 120) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const trigger = el.parentElement ?? el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [distance]);

  return ref;
}
