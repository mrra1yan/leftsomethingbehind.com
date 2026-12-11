import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import { faqItems } from '../../data/content.js';
import { useReveal } from '../../hooks/useReveal.js';
import { gsap, prefersReducedMotion } from '../../lib/gsap.js';
import styles from './FaqSection.module.css';

/**
 * One accordion row. The answer's height is tweened with GSAP.
 * `hidden` is managed imperatively: it is set to false before opening and to true
 * only after the close tween finishes. That keeps closing content visible during
 * the animation, and collapsed content out of the accessibility tree afterwards.
 */
function FaqItem({ item, index, isOpen, onToggle }) {
  const answerRef = useRef(null);
  const prevOpen = useRef(isOpen);

  useLayoutEffect(() => {
    const el = answerRef.current;
    if (!el || prevOpen.current === isOpen) return undefined;
    prevOpen.current = isOpen;

    gsap.killTweensOf(el);

    if (prefersReducedMotion()) {
      el.hidden = !isOpen;
      return undefined;
    }

    if (isOpen) {
      el.hidden = false;
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' },
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          el.hidden = true;
          gsap.set(el, { clearProps: 'height,opacity' });
        },
      });
    }
    return undefined;
  }, [isOpen]);

  return (
    <div className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
      <dt>
        <button
          type="button"
          className={styles.question}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${index}`}
          id={`faq-btn-${index}`}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <ChevronDown
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
            aria-hidden="true"
            size={20}
          />
        </button>
      </dt>
      <dd
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-btn-${index}`}
        hidden
        ref={answerRef}
        className={styles.answer}
      >
        <p className={styles.answerText}>{item.answer}</p>
      </dd>
    </div>
  );
}

export default function FaqSection() {
  const { ref } = useReveal();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" ref={ref} className={`section ${styles.faq}`}>
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions we get a lot."
          description="Quick answers to the things people ask most before signing up."
          align="center"
        />

        <dl className={styles.list}>
          {faqItems.map((item, i) => (
            <FaqItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </dl>
      </div>
    </section>
  );
}
