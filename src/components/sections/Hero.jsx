import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '../ui/Button.jsx';
import HeroIllustration from '../illustrations/HeroIllustration.jsx';
import { gsap, prefersReducedMotion } from '../../lib/gsap.js';
import { useParallax } from '../../hooks/useParallax.js';
import styles from './Hero.module.css';

// Loaded only when the modal is first opened, so it stays out of the initial bundle.
const ReportModal = lazy(() => import('../ui/ReportModal.jsx'));

// Use CSS variable strings so these respond to dark mode
const AVATAR_COLORS = [
  'var(--color-accent-blue)',
  'var(--color-success)',
  'var(--color-primary)',
  'var(--color-warning)',
];

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef(null);
  const blobTLRef = useParallax(260);
  const blobBRRef = useParallax(-200);
  const visualRef = useParallax(90);

  // Entrance timeline: eyebrow, headline lines, then supporting copy and CTAs.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('[data-hero="eyebrow"]', { opacity: 0, y: 16, duration: 0.6 })
        .from('[data-hero="line"]', { opacity: 0, y: 48, duration: 1, stagger: 0.14 }, '-=0.3')
        .from('[data-hero="copy"]', { opacity: 0, y: 20, duration: 0.7, stagger: 0.1 }, '-=0.6')
        .from('[data-hero="visual"]', { opacity: 0, scale: 0.95, duration: 1.2 }, '-=0.9');
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="top" ref={sectionRef} className={`section ${styles.hero}`}>
        <div ref={blobTLRef} className={styles.blobTL} aria-hidden="true" />
        <div ref={blobBRRef} className={styles.blobBR} aria-hidden="true" />

        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <p className={styles.eyebrow} data-hero="eyebrow">
              The simple way to find what you left behind
            </p>
            <h1 className={styles.headline}>
              <span className={styles.line} data-hero="line">Lost Something?</span>
              <span className={`${styles.line} ${styles.lineAccent}`} data-hero="line">
                Let&rsquo;s Find It.
              </span>
            </h1>
            <p className={styles.subhead} data-hero="copy">
              Report what you lost or found, and our platform connects the right people — privately
              and securely.
            </p>
            <div className={styles.ctaRow} data-hero="copy">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Report an Item
              </Button>
              <Button href="#notify" variant="secondary">
                Get Early Access
              </Button>
            </div>
            <p className={styles.social} data-hero="copy">
              <span className={styles.avatars} aria-hidden="true">
                {AVATAR_COLORS.map((c, i) => (
                  <span key={i} className={styles.avatar} style={{ background: c }} />
                ))}
              </span>
              Join <strong>hundreds</strong> already on the early-access list
            </p>
          </div>

          <div ref={visualRef} className={styles.visual} data-hero="visual">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Portalled to <body>: a position:fixed overlay inside the transformed smooth-scroll content would be mispositioned. */}
      {modalOpen &&
        createPortal(
          <Suspense fallback={null}>
            <ReportModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
          </Suspense>,
          document.body,
        )}
    </>
  );
}
