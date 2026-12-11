import { useLayoutEffect, useRef } from 'react';
import { ScrollSmoother, ScrollTrigger, hasFinePointer, prefersReducedMotion } from '../../lib/gsap.js';

/**
 * Wraps the page in ScrollSmoother for inertia scrolling.
 * Only enabled for mouse/trackpad users without reduced motion. Everyone else
 * gets native scrolling. Must sit inside a React tree that does not put
 * position:fixed elements inside the transformed content.
 */
export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return undefined;

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,
      effects: true,
      smoothTouch: false,
      ignoreMobileResize: true,
    });

    // Late-loading fonts and images can shift layout; recalculate once they settle.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      smoother.kill();
    };
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef}>
        {children}
      </div>
    </div>
  );
}
