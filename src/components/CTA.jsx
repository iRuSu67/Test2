import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import './CTA.css';

export default function CTA({ onGetStarted, onBookDemo }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="cta-section" ref={ref}>
      <motion.div
        className="cta-card"
        initial={{ opacity: 0, y: 50, scale: 0.95, filter: 'blur(12px)' }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="cta-card__glow" />
        <div className="cta-card__content">
          <h2 className="cta-card__title">
            Ready to <span className="cta-card__title-accent">Supercharge</span> Your Business?
          </h2>
          <p className="cta-card__subtitle">
            Join thousands of teams who trust Pluggo to manage their customer relationships.
            Start your free trial today — no credit card required.
          </p>
          <div className="cta-card__actions">
            <motion.button
              className="cta-card__btn cta-card__btn--primary"
              onClick={onGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.button>
            <motion.button
              className="cta-card__btn cta-card__btn--secondary"
              onClick={onBookDemo}
              whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.97 }}
            >
              Book a Demo
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
