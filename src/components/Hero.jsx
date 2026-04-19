import { useState } from 'react';
import { motion } from 'motion/react';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

export default function Hero({ onSignup }) {
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      onSignup?.();
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero__glow" />
      <div className="hero__dot hero__dot--1" />
      <div className="hero__dot hero__dot--2" />
      <div className="hero__dot hero__dot--3" />

      <div className="hero__content">

        <motion.h1 className="hero__title" {...fadeUp(0.12)}>
          A Simple Path to{' '}
          <span className="hero__title-accent">Customer Satisfaction</span>
        </motion.h1>

        <motion.p className="hero__subtitle" {...fadeUp(0.24)}>
          Offer customer support from a single platform, with a responsive landing page that
          adapts to all devices and an upgraded project management interface.
        </motion.p>

        <motion.form
          className={`hero__cta ${focused ? 'hero__cta--focused' : ''}`}
          onSubmit={handleSubmit}
          {...fadeUp(0.36)}
        >
          <input
            type="email"
            placeholder="Enter Your Email Here"
            className="hero__input"
            id="hero-email-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <motion.button
            type="submit"
            className="hero__cta-btn"
            id="hero-signup-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Sign Up
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
