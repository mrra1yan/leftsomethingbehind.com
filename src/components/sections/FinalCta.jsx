import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import { useParallax } from '../../hooks/useParallax.js';
import styles from './FinalCta.module.css';

export default function FinalCta() {
  const { ref } = useReveal();
  const dotGridRef = useParallax(80);
  const glowRef = useParallax(-120);

  return (
    <section
      ref={ref}
      className={`section ${styles.finalCta}`}
    >
      {/* Decorative dot-grid pattern */}
      <div ref={dotGridRef} className={styles.dotGrid} aria-hidden="true" />
      {/* Radial glow */}
      <div ref={glowRef} className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <SectionHeading
          title="Don&rsquo;t let your lost item stay lost."
          description="Join the early access list and be among the first to use Left Something Behind when we launch."
          align="center"
          onDark
        />
        <div className={styles.actions}>
          <Button href="#notify" variant="onDark">
            Get Early Access
          </Button>
          <Button href="#how-it-works" variant="ghost" className={styles.ghostOnDark}>
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
