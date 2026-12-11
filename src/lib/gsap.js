import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

// Register plugins once for the whole app.
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

/** True when the user has asked for reduced motion. Safe to call on the server. */
export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** True for mouse/trackpad users. Touch devices get native scrolling. */
export function hasFinePointer() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches
  );
}

export { gsap, ScrollTrigger, ScrollSmoother };
