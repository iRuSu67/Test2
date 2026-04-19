import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import './HowItWorks.css';

const steps = [
  { title: 'Create Your Account', desc: 'Sign up in seconds and get instant access to a powerful CRM dashboard tailored to your business needs.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M16 3.13a4 4 0 010 7.75"/></svg> },
  { title: 'Customize Your Dashboard', desc: 'Drag and drop widgets, choose your preferred metrics, and build the perfect workspace for your team.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg> },
  { title: 'Track & Grow', desc: 'Monitor real-time analytics, manage customer relationships, and scale your business with data-driven insights.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="how-it-works" id="how-it-works" ref={ref}>
      <motion.div
        className="how-it-works__header"
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="how-it-works__badge">HOW IT WORKS</div>
        <h2 className="how-it-works__title">Three Steps to <span className="how-it-works__title-accent">Success</span></h2>
        <p className="how-it-works__subtitle">Get up and running in minutes with our streamlined onboarding process.</p>
      </motion.div>

      <div className="how-it-works__steps">
        {steps.map((step, i) => (
          <motion.div
            className="how-it-works__step"
            key={i}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="how-it-works__step-icon">
              {step.icon}
            </div>
            <h3 className="how-it-works__step-title">{step.title}</h3>
            <p className="how-it-works__step-desc">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
