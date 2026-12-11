import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import { testimonials } from '../../data/content.js';
import { useReveal } from '../../hooks/useReveal.js';
import { gsap, prefersReducedMotion } from '../../lib/gsap.js';
import styles from './Testimonials.module.css';

const AUTO_INTERVAL = 5000;

export default function Testimonials() {
  const { ref } = useReveal();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const cardRef = useRef(null);

  // GSAP slide-in each time the active testimonial changes.
  useLayoutEffect(() => {
    if (!cardRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out', clearProps: 'opacity,transform' },
    );
  }, [index]);

  const total = testimonials.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Auto-advance. The interval restarts on every change, so manual navigation
  // also resets the timer. It pauses while hovered or focused (WCAG 2.2.2) and
  // never runs when the user prefers reduced motion.
  useEffect(() => {
    if (prefersReducedMotion() || isPaused) return undefined;

    const id = setInterval(() => setIndex((i) => (i + 1) % total), AUTO_INTERVAL);
    return () => clearInterval(id);
  }, [index, isPaused, total]);

  // Pause while focus is inside the carousel, and resume only when focus leaves it.
  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false);
  };

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`section ${styles.testimonials}`}
    >
      <div className="container">
        <SectionHeading
          eyebrow="Early feedback"
          title="People love getting their stuff back."
          align="center"
        />

        <div
          className={styles.carousel}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={handleBlur}
        >
          <div className={styles.card} key={index} ref={cardRef}>
            <div className={styles.stars} role="img" aria-label="Rated 5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={styles.star} size={16} aria-hidden="true" />
              ))}
            </div>

            <blockquote className={styles.quote}>
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>

            <div className={styles.author}>
              <span
                className={styles.avatar}
                style={{ background: t.avatarColor }}
                aria-hidden="true"
              >
                {t.name.charAt(0)}
              </span>
              <div>
                <p className={styles.name}>{t.name}</p>
                <p className={styles.role}>{t.role}</p>
              </div>
            </div>
          </div>

          {/* Prev / Next controls */}
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div className={styles.dots} role="group" aria-label="Choose a testimonial">
              {testimonials.map((person, i) => (
                <button
                  key={person.name}
                  type="button"
                  aria-label={`Show testimonial ${i + 1} of ${total}, ${person.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={next}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
