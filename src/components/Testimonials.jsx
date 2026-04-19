import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  { name: 'Sarah Johnson', role: 'CEO at TechFlow', text: '"Pluggo transformed how we handle customer relationships. The dashboard is intuitive and the analytics are incredibly powerful."', avatar: 'SJ', color: 'linear-gradient(135deg, #7C3AED, #a855f7)', rating: 5 },
  { name: 'Marcus Chen', role: 'Product Manager', text: '"Best CRM tool we\'ve ever used. The customization options are endless and the support team is always responsive."', avatar: 'MC', color: 'linear-gradient(135deg, #22C55E, #4ade80)', rating: 5 },
  { name: 'Emily Rodriguez', role: 'Founder at Nextra', text: '"The real-time analytics helped us increase our customer retention by 40%. Absolutely game-changing for our business."', avatar: 'ER', color: 'linear-gradient(135deg, #3b82f6, #38bdf8)', rating: 5 },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="testimonials" id="testimonials" ref={ref}>
      <motion.div
        className="testimonials__header"
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="testimonials__badge">TESTIMONIALS</div>
        <h2 className="testimonials__title">Loved by <span className="testimonials__title-accent">Teams</span> Worldwide</h2>
        <p className="testimonials__subtitle">See what our customers are saying about their experience with Pluggo.</p>
      </motion.div>

      <div className="testimonials__grid">
        {testimonials.map((t, i) => (
          <motion.div
            className="testimonials__card"
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.95, filter: 'blur(8px)' }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -6, borderColor: 'rgba(255,255,255,0.12)' }}
          >
            <div className="testimonials__stars">
              {Array.from({ length: t.rating }, (_, j) => <span key={j} className="testimonials__star">★</span>)}
            </div>
            <p className="testimonials__text">{t.text}</p>
            <div className="testimonials__author">
              <div className="testimonials__avatar" style={{ background: t.color }}>{t.avatar}</div>
              <div><div className="testimonials__name">{t.name}</div><div className="testimonials__role">{t.role}</div></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
