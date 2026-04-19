import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import './Features.css';

const features = [
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
    title: 'Germ-Icon-Wrapper',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>,
    title: 'Easy To Customize',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>,
    title: 'Made With Tailwind CSS',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const statCount = useMotionValue(0);
  const roundedStatCount = useTransform(statCount, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      animate(statCount, 86, { duration: 2, ease: "easeOut", delay: 0.5 });
    }
  }, [isInView, statCount]);

  return (
    <section className="features" id="features" ref={ref}>
      <div className="features__layout">
        <div className="features__left">
          <motion.div
            className="features__badge"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6 }}
          >FEATURES</motion.div>

          <motion.h2
            className="features__heading"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            PlugCRM Helps You Build Beautiful <span className="features__heading-accent">Website</span>
          </motion.h2>

          <div className="features__list">
            {features.map((feat, i) => (
              <motion.div
                className="features__item"
                key={i}
                initial={{ opacity: 0, x: -20, filter: 'blur(6px)' }}
                animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                <div className="features__item-icon">
                  {feat.icon}
                </div>
                <div>
                  <div className="features__item-title">{feat.title}</div>
                  <div className="features__item-desc">{feat.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="features__right">
          <motion.p
            className="features__right-text"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Providing customer service in one platform, our responsive landing page works on all devices,
            with a fully redesigned project management experience.
          </motion.p>

          <motion.div
            className="features__mini-card"
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Header Section */}
            <div className="features__mini-header">
              <div className="features__mini-label">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e5e5e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
                <h2>Sales Target</h2>
              </div>
              <div className="features__mini-actions">
                <button className="features__mini-btn features__mini-btn--primary">All</button>
                <button className="features__mini-btn features__mini-btn--icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e5e5e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="12" cy="5" r="1" />
                    <circle cx="12" cy="19" r="1" />
                  </svg>
                </button>
                <button className="features__mini-btn features__mini-btn--icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e5e5e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="features__mini-content">
              {/* Left Side: Stats & Period */}
              <div className="features__mini-left">
                <motion.div initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.5 }}>
                  <h1 className="features__mini-value" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>% <motion.span>{roundedStatCount}</motion.span></h1>
                  <p className="features__mini-desc">Better Then Last Month</p>
                </motion.div>

                <div className="features__mini-period-box">
                  <div className="features__mini-period-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="features__mini-period-label">Periode</p>
                    <p className="features__mini-period-value">01 Jan - 02 Feb 2025</p>
                  </div>
                </div>
              </div>

              {/* Right Side: Chart Widget */}
              <div className="features__mini-chart-widget">
                <h3 className="features__mini-chart-title">Statistic Brand</h3>

                {/* Background Dashed Grid Lines */}
                <motion.div className="features__mini-grid-line" style={{ top: '35%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.4 }}></motion.div>
                <motion.div className="features__mini-grid-line" style={{ top: '60%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.5 }}></motion.div>
                <motion.div className="features__mini-grid-line" style={{ top: '85%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 0, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.6 }}></motion.div>

                {/* Chart Bars */}
                <div className="features__mini-bars">
                  {/* Pink Bar */}
                  <motion.div className="features__mini-bar features__mini-bar--pink" initial={{ height: 0 }} animate={isInView ? { height: '70px' } : {}} transition={{ duration: 0.8, delay: 0.5 }}></motion.div>

                  {/* Purple Bar with Tooltip */}
                  <motion.div className="features__mini-bar features__mini-bar--purple" style={{ position: 'relative' }} initial={{ height: 0 }} animate={isInView ? { height: '105px' } : {}} transition={{ duration: 0.8, delay: 0.6 }}>
                    {/* Amazon glowing dot marker on top */}
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }} 
                      animate={isInView ? { scale: 1, opacity: 1 } : {}} 
                      transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 20 }}
                      style={{
                        position: 'absolute',
                        top: '-3px',
                        left: '50%',
                        marginLeft: '-3px',
                        width: '6px',
                        height: '6px',
                        backgroundColor: '#fff',
                        borderRadius: '50%'
                      }}
                    />
                    <motion.span 
                      style={{ 
                        position: 'absolute', 
                        top: '-8px', 
                        left: '-42px', 
                        color: '#fff', 
                        fontWeight: '600', 
                        fontSize: '11px',
                        whiteSpace: 'nowrap'
                      }} 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={isInView ? { opacity: 1, x: 0 } : {}} 
                      transition={{ delay: 1.5, duration: 0.3 }}
                    >
                      Amazon
                    </motion.span>
                  </motion.div>

                  {/* Cyan Bar */}
                  <motion.div className="features__mini-bar features__mini-bar--cyan" initial={{ height: 0 }} animate={isInView ? { height: '85px' } : {}} transition={{ duration: 0.8, delay: 0.7 }}></motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
