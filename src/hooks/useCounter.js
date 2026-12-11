import { useEffect, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap.js';

/**
 * Tweens from 0 to `target` over `duration` ms once `isActive` becomes true.
 * Jumps straight to the target when reduced motion is on.
 */
export function useCounter(target, duration = 1400, isActive = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return undefined;

    if (prefersReducedMotion()) {
      setCount(target);
      return undefined;
    }

    const state = { value: 0 };
    const tween = gsap.to(state, {
      value: target,
      duration: duration / 1000,
      ease: 'power3.out',
      onUpdate: () => setCount(Math.round(state.value)),
    });
    return () => tween.kill();
  }, [isActive, target, duration]);

  return count;
}
