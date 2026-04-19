import { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useRef } from 'react';
import './FAQ.css';

const faqs = [
  { q: 'How does Pluggo help manage customer relationships?', a: 'Pluggo provides a unified CRM dashboard where you can track customer interactions, manage sales pipelines, and analyze performance metrics — all in one place. Our intuitive interface makes it easy to build lasting customer relationships.' },
  { q: 'Is there a free trial available?', a: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can upgrade to a premium plan at any time during or after your trial.' },
  { q: 'Can I customize the dashboard layout?', a: 'Absolutely. Pluggo is fully customizable — drag and drop widgets, modify color themes, set up custom reports, and create personalized views for each team member.' },
  { q: 'Does Pluggo integrate with other tools?', a: 'Pluggo integrates with 50+ popular tools including Slack, Stripe, Google Workspace, Zapier, Mailchimp, and more. We also offer a robust API for custom integrations.' },
  { q: 'What kind of support do you offer?', a: 'We provide 24/7 customer support via live chat, email, and scheduled calls. Premium plans also include a dedicated account manager and priority support queue.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="faq" id="faq" ref={ref}>
      <motion.div
        className="faq__header"
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="faq__badge">FAQs</div>
        <h2 className="faq__title">Frequently Asked <span className="faq__title-accent">Questions</span></h2>
        <p className="faq__subtitle">Everything you need to know about Pluggo. Can't find an answer? Contact our support team.</p>
      </motion.div>

      <div className="faq__list">
        {faqs.map((faq, i) => (
          <motion.div
            className={`faq__item ${openIndex === i ? 'faq__item--open' : ''}`}
            key={i}
            initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.5, delay: 0.08 + i * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <button className="faq__question" onClick={() => setOpenIndex(openIndex === i ? null : i)} aria-expanded={openIndex === i}>
              <span>{faq.q}</span>
              <motion.span
                className="faq__toggle"
                animate={{ rotate: openIndex === i ? 45 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  className="faq__answer faq__answer--animated"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <p>{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
