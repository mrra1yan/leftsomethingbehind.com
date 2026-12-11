import { useLayoutEffect, useRef } from 'react';
import { ClipboardEdit, Search, MessageCircle } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import IconCircle from '../ui/IconCircle.jsx';
import { howItWorksSteps } from '../../data/content.js';
import { useReveal } from '../../hooks/useReveal.js';
import { gsap } from '../../lib/gsap.js';
import styles from './HowItWorks.module.css';

const ICONS = { ClipboardEdit, Search, MessageCircle };

export default function HowItWorks() {
  const { ref: revealRef } = useReveal();
  const sectionRef = useRef(null);

  // Desktop with motion allowed: pin the section and light up each step in turn as the user scrolls.
  // Mobile and reduced-motion users get the static stacked layout.
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = el.querySelectorAll('[data-step]');
      const connectors = el.querySelectorAll('[data-connector]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top+=90',
          end: '+=1000',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // Step cards rise in sequence, with each connector drawing in just before the next card.
      cards.forEach((card, i) => {
        tl.fromTo(card, { opacity: 0.15, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, i);
        if (connectors[i]) {
          tl.fromTo(connectors[i], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'none' }, i + 0.6);
        }
      });
    });

    return () => mm.revert();
  }, []);

  const setRefs = (node) => {
    sectionRef.current = node;
    revealRef.current = node;
  };

  return (
    <section id="how-it-works" ref={setRefs} className={`section ${styles.howItWorks}`}>
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="Lost it. Found it. Get connected."
          description="Three simple steps stand between you and your missing item."
          align="center"
        />

        <div className={styles.grid}>
          {howItWorksSteps.map((step, i) => (
            <div key={step.number} className={styles.cardWrap} data-step>
              {/* Connector line between cards (hidden on mobile) */}
              {i < howItWorksSteps.length - 1 && (
                <span className={styles.connector} aria-hidden="true" data-connector />
              )}

              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <IconCircle icon={ICONS[step.icon]} tone="primary" size="lg" />
                  <span className={styles.number}>{step.number}</span>
                </div>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardDescription}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
