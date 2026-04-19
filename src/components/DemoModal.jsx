import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './DemoModal.css';

export default function DemoModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.company.trim()) e.company = 'Required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setForm({ name: '', email: '', company: '', message: '' });
    setErrors({});
    onSuccess?.('Demo request sent! We\'ll be in touch within 24 hours. 📧');
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="demo-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="demo-modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="demo-modal__close" onClick={onClose} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>

            <div className="demo-modal__header">
              <div className="demo-modal__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                </svg>
              </div>
              <h2 className="demo-modal__title">Book a Demo</h2>
              <p className="demo-modal__subtitle">See Pluggo in action with a personalized walkthrough from our team.</p>
            </div>

            <form className="demo-modal__form" onSubmit={handleSubmit}>
              <div className="demo-modal__row">
                <div className="demo-modal__field">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={errors.name ? 'demo-modal__input--error' : ''} />
                  {errors.name && <span className="demo-modal__error">{errors.name}</span>}
                </div>
                <div className="demo-modal__field">
                  <label>Work Email</label>
                  <input type="email" placeholder="you@company.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className={errors.email ? 'demo-modal__input--error' : ''} />
                  {errors.email && <span className="demo-modal__error">{errors.email}</span>}
                </div>
              </div>
              <div className="demo-modal__field">
                <label>Company Name</label>
                <input type="text" placeholder="Acme Inc." value={form.company} onChange={(e) => handleChange('company', e.target.value)} className={errors.company ? 'demo-modal__input--error' : ''} />
                {errors.company && <span className="demo-modal__error">{errors.company}</span>}
              </div>
              <div className="demo-modal__field">
                <label>Message <span style={{color:'rgba(255,255,255,0.25)'}}>(optional)</span></label>
                <textarea placeholder="Tell us about your needs..." value={form.message} onChange={(e) => handleChange('message', e.target.value)} rows="3" />
              </div>

              <motion.button
                type="submit"
                className="demo-modal__submit"
                disabled={loading}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                {loading ? <div className="demo-modal__spinner" /> : 'Request a Demo'}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
