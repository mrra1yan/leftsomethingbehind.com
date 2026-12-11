import { useLayoutEffect, useRef } from 'react';
import { marqueeItems } from '../../data/content.js';
import { gsap, prefersReducedMotion } from '../../lib/gsap.js';
import styles from './Marquee.module.css';

/** Endless horizontal ticker of item types. Pauses on hover; static under reduced motion. */
export default function Marquee() {
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !trackRef.current) return undefined;
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    });
    const el = trackRef.current;
    const pause = () => tween.pause();
    const play = () => tween.play();
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', play);
    return () => {
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', play);
      tween.kill();
    };
  }, []);

  // Items are duplicated so the -50% loop is seamless.
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track} ref={trackRef}>
        {loop.map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.dot}>✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}
