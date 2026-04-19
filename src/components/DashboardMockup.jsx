import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import BorderGlow from './BorderGlow';
import logoPng from '../assets/logo.png';
import './DashboardMockup.css';

export default function DashboardMockup() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const statCount = useMotionValue(0);
  const roundedStatCount = useTransform(statCount, (latest) => Math.round(latest));
  const saveGoalAmount = useMotionValue(100);
  const formattedSaveGoal = useTransform(saveGoalAmount, (latest) => "$" + Math.round(latest).toLocaleString());

  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Overview', 'Activity', 'Timeline', 'Report'];

  const [activeSidebarPage, setActiveSidebarPage] = useState('home');

  useEffect(() => {
    if (isInView) {
      animate(statCount, 86, { duration: 2, ease: "easeOut", delay: 0.2 });
      animate(saveGoalAmount, 24120, { duration: 2.5, ease: "easeOut", delay: 0.8 });
    }
  }, [isInView, statCount, saveGoalAmount]);

  return (
    <section className="dashboard-section" ref={ref}>
      <motion.div
        className="dashboard-wrapper"
        initial={{ opacity: 0, y: 120, scale: 0.88 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <BorderGlow
          edgeSensitivity={25}
          glowColor="65 90 75"
          backgroundColor="rgba(13,13,13,0.95)"
          borderRadius={24}
          glowRadius={45}
          glowIntensity={1.3}
          coneSpread={28}
          colors={['#e2fa46', '#9d4edd', '#38bdf8']}
          fillOpacity={0.3}
        >
        <div className="dbv2-container">
          {/* Sidebar */}
          <aside className="dbv2-sidebar">
            <div className="dbv2-sidebar-logo" style={{ marginBottom: '16px', position: 'relative', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', inset: 0, background: '#e2fa46', borderRadius: '50%' }}></div>
              <img src={logoPng} alt="Pluggo Logo" style={{ position: 'absolute', width: '60px', height: '60px', objectFit: 'contain', zIndex: 2 }} />
            </div>
            
            <div className="dbv2-sidebar-nav">
              <div 
                className={`dbv2-sidebar-item ${activeSidebarPage === 'home' ? 'dbv2-sidebar-item--active' : ''}`}
                onClick={() => setActiveSidebarPage('home')}
                style={{ cursor: 'pointer' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeSidebarPage === 'home' ? "#000" : "#fff"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
              </div>
              <div 
                className={`dbv2-sidebar-item ${activeSidebarPage === 'mail' ? 'dbv2-sidebar-item--active' : ''}`}
                onClick={() => setActiveSidebarPage('mail')}
                style={{ cursor: 'pointer' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeSidebarPage === 'mail' ? "#000" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div 
                className={`dbv2-sidebar-item ${activeSidebarPage === 'grid' ? 'dbv2-sidebar-item--active' : ''}`}
                onClick={() => setActiveSidebarPage('grid')}
                style={{ cursor: 'pointer' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeSidebarPage === 'grid' ? "#000" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <div 
                className={`dbv2-sidebar-item ${activeSidebarPage === 'user' ? 'dbv2-sidebar-item--active' : ''}`}
                onClick={() => setActiveSidebarPage('user')}
                style={{ cursor: 'pointer' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeSidebarPage === 'user' ? "#000" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            {activeSidebarPage === 'home' && (
              <motion.main 
                key="home" 
                className="dbv2-main"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                {/* Header Section */}
                <header className="dbv2-header">
              <div className="dbv2-header-title-box">
                <h1 className="dbv2-title">Dashboard</h1>
                <p className="dbv2-subtitle">Growth Overview</p>
              </div>

              <div className="dbv2-header-right">
                <div className="dbv2-search">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input type="text" placeholder="Search everything..." />
                </div>

                <div className="dbv2-date">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  <span>Sat, 27 Jan</span>
                  <div className="dbv2-date-badge">7</div>
                </div>

                <button className="dbv2-icon-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </button>
              </div>
            </header>

            {/* Action Bar (Tabs & Filters) */}
            <div className="dbv2-action-bar">
              <div className="dbv2-tabs">
                {tabs.map((tab) => (
                  <button 
                    key={tab} 
                    className={`dbv2-tab ${activeTab === tab ? 'dbv2-tab--active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="dbv2-filters">
                <button className="dbv2-icon-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </button>
                <button className="dbv2-filter-btn">
                  Last Week
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <button className="dbv2-export-btn">
                  Export
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="19" x2="19" y2="5" />
                    <polyline points="9 5 19 5 19 15" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="dbv2-content-area" style={{ position: 'relative', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                {activeTab === 'Overview' && (
                  <motion.div 
                    key="Overview"
                    className="dbv2-widgets-grid"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                  >
              
              {/* Widget 1: Sales Target */}
              <div className="dbv2-widget">
                <motion.div className="dbv2-widget-header" initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 }}>
                  <div className="dbv2-widget-title-group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="6" />
                      <circle cx="12" cy="12" r="2" />
                    </svg>
                    <h2>Sales Target</h2>
                  </div>
                  <div className="dbv2-widget-actions">
                    <button className="dbv2-action-pill">All</button>
                    <button className="dbv2-action-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="12" cy="5" r="1" />
                        <circle cx="12" cy="19" r="1" />
                      </svg>
                    </button>
                    <button className="dbv2-action-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                      </svg>
                    </button>
                    <button className="dbv2-action-filter">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                      </svg>
                      Filter
                    </button>
                  </div>
                </motion.div>

                <div className="dbv2-sales-content">
                  <div className="dbv2-sales-left">
                    <motion.div className="dbv2-sales-stat" initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }}>
                      <h1 style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>% <motion.span>{roundedStatCount}</motion.span></h1>
                      <p>Better Then Last Month</p>
                    </motion.div>
                    <motion.div className="dbv2-sales-period" initial={{ opacity: 0, x: -15 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.5 }}>
                      <div className="dbv2-period-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </div>
                      <div className="dbv2-period-text">
                        <p className="dbv2-period-label">Periode</p>
                        <p className="dbv2-period-val">01 Jan - 02 Feb 2025</p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="dbv2-sales-chart">
                    <motion.div className="dbv2-chart-header" initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.6 }}>
                      <h3>Statistic Brand</h3>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </motion.div>

                    <motion.div className="dbv2-grid-line" style={{ top: '40%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.1 }}></motion.div>
                    <motion.div className="dbv2-grid-line" style={{ top: '65%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}></motion.div>
                    <motion.div className="dbv2-grid-line" style={{ top: '90%', originX: 0 }} initial={{ scaleX: 0, opacity: 0 }} animate={isInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}></motion.div>

                    <div className="dbv2-bars">
                      <motion.div className="dbv2-bar dbv2-bar--pink" initial={{ height: 0 }} animate={isInView ? { height: '50%' } : {}} transition={{ duration: 0.8, delay: 0.2 }}></motion.div>
                      <motion.div className="dbv2-bar dbv2-bar--purple" style={{ position: 'relative' }} initial={{ height: 0 }} animate={isInView ? { height: '75%' } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
                        {/* Amazon glowing dot marker on top */}
                        <motion.div 
                          className="amazon-dot-marker"
                          initial={{ scale: 0, opacity: 0 }} 
                          animate={isInView ? { scale: 1, opacity: 1 } : {}} 
                          transition={{ delay: 1.1, type: "spring", stiffness: 200, damping: 20 }}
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
                          transition={{ delay: 1.2, duration: 0.3 }}
                        >
                          Amazon
                        </motion.span>
                      </motion.div>
                      <motion.div className="dbv2-bar dbv2-bar--cyan" initial={{ height: 0 }} animate={isInView ? { height: '60%' } : {}} transition={{ duration: 0.8, delay: 0.4 }}></motion.div>
                      <motion.div className="dbv2-bar dbv2-bar--gold" initial={{ height: 0 }} animate={isInView ? { height: '70%' } : {}} transition={{ duration: 0.8, delay: 0.5 }}></motion.div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Widget 2: Recent Activity */}
              <div className="dbv2-widget">
                <div className="dbv2-widget-header">
                  <h2 className="dbv2-widget-title">Recent Activity</h2>
                  <button className="dbv2-action-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </button>
                </div>

                <div className="dbv2-activity-legend">
                  <div className="dbv2-legend-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                    <span>Incoming</span>
                  </div>
                  <div className="dbv2-legend-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <polyline points="19 12 12 19 5 12" />
                    </svg>
                    <span>Incoming</span>
                  </div>
                </div>

                <div className="dbv2-activity-list">
                  <motion.div className="dbv2-activity-block" initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4, type: 'spring' }}>
                    <h4>Outgoing Products</h4>
                    <div className="dbv2-activity-row">
                      <div className="dbv2-activity-info">
                        <div className="dbv2-activity-img">
                           <div className="dbv2-img-overlay"></div>
                           <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Jacket" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                          <p className="dbv2-activity-name">Stone Black Jacket</p>
                          <p className="dbv2-activity-meta">Qty : 10   5 Minuts Ago</p>
                        </div>
                      </div>
                      <div className="dbv2-activity-price">$200.00</div>
                    </div>
                  </motion.div>

                  <motion.div className="dbv2-activity-block dbv2-activity-block--faded" initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.6, type: 'spring' }}>
                    <h4>Incoming Products</h4>
                    <div className="dbv2-activity-row" style={{ borderBottom: 'none' }}>
                      <div className="dbv2-activity-info">
                        <div className="dbv2-activity-img">
                           <div className="dbv2-img-overlay"></div>
                           <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Jacket 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                          <p className="dbv2-activity-name">Stone Black Jacket</p>
                          <p className="dbv2-activity-meta">Qty : 10   5 Minuts Ago</p>
                        </div>
                      </div>
                      <div className="dbv2-activity-price">$140.00</div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Widget 3: My Saving Goals */}
              <div className="dbv2-widget dbv2-widget--saving">
                <div className="dbv2-widget-header relative z-10 border-none">
                  <h2 className="dbv2-widget-title">My Saving Goals</h2>
                  <button className="dbv2-action-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="19" cy="12" r="1" />
                      <circle cx="5" cy="12" r="1" />
                    </svg>
                  </button>
                </div>

                <div className="dbv2-saving-card">
                  <div className="dbv2-saving-head z-10">
                    <div>
                      <h3>Lancer Evo 10</h3>
                      <p>Yes Targeted • 87%</p>
                    </div>
                    <button>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="dbv2-saving-bg">
                    <svg width="100%" height="100%" viewBox="0 0 300 200" preserveAspectRatio="none">
                        <motion.path 
                              d="M -20,120 C 40,120 70,30 110,60 C 150,90 140,180 180,160 C 220,140 230,50 320,30" 
                              fill="none" stroke="white" strokeWidth="24" strokeLinecap="round" 
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
                              style={{ filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.2))' }} 
                        />
                    </svg>
                  </div>

                  <div className="dbv2-saving-chart z-10">
                    <motion.div className="dbv2-saving-line" style={{ left: '15%' }} initial={{ height: 0 }} animate={isInView ? { height: '100%' } : {}} transition={{ duration: 0.8, delay: 0.8 }}></motion.div>
                    <motion.div className="dbv2-saving-line" style={{ left: '55%' }} initial={{ height: 0 }} animate={isInView ? { height: '100%' } : {}} transition={{ duration: 0.8, delay: 1 }}></motion.div>
                    <motion.div className="dbv2-saving-line" style={{ left: '85%' }} initial={{ height: 0 }} animate={isInView ? { height: '100%' } : {}} transition={{ duration: 0.8, delay: 1.2 }}></motion.div>

                    <motion.div className="dbv2-saving-point" style={{ left: '15%', top: '40%' }} initial={{ scale: 0, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 1.3, type: "spring" }}>
                      <div className="dbv2-point-label">50%</div>
                      <div className="dbv2-point-dot"></div>
                    </motion.div>
                    
                    <motion.div className="dbv2-saving-point" style={{ left: '55%', top: '35%' }} initial={{ scale: 0, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 1.5, type: "spring" }}>
                      <div className="dbv2-point-label">20%</div>
                      <div className="dbv2-point-dot"></div>
                    </motion.div>

                    <motion.div className="dbv2-saving-point" style={{ left: '85%', top: '60%' }} initial={{ scale: 0, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 1.7, type: "spring" }}>
                      <div className="dbv2-point-label dbv2-point-label--active">17%</div>
                      <div className="dbv2-point-dot dbv2-point-dot--active"></div>
                    </motion.div>
                  </div>

                  <motion.div className="dbv2-saving-progress z-10" initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.8, duration: 0.4 }}>
                    <div className="dbv2-progress-bars">
                      <motion.div className="dbv2-pbar dbv2-pbar--done" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.9, duration: 0.4 }} style={{ originX: 0 }}></motion.div>
                      <motion.div className="dbv2-pbar dbv2-pbar--done" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2.1, duration: 0.4 }} style={{ originX: 0 }}></motion.div>
                      <motion.div className="dbv2-pbar dbv2-pbar--done" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2.3, duration: 0.4 }} style={{ originX: 0 }}></motion.div>
                      <motion.div className="dbv2-pbar dbv2-pbar--active" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2.5, duration: 0.6 }} style={{ originX: 0 }}></motion.div>
                    </div>
                    <div className="dbv2-progress-text">
                      <span className="dbv2-amount"><motion.span>{formattedSaveGoal}</motion.span></span>
                      <span className="dbv2-target">/ $30,000</span>
                    </div>
                  </motion.div>
                </div>
              </div>

                  </motion.div>
                )}

                {activeTab === 'Activity' && (
                  <motion.div 
                    key="Activity"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                    style={{ padding: '20px 0', color: '#888' }}
                  >
                    <h2 style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Activity Feed</h2>
                    <p style={{ marginBottom: '24px' }}>Real-time logs of system and member updates.</p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                       <div className="dbv2-widget" style={{ padding: '24px' }}>
                          <p style={{ color: '#fff', fontSize: '15px' }}>System successfully deployed new API edge endpoints into production.</p>
                          <p style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>2 hours ago • System</p>
                       </div>
                       <div className="dbv2-widget" style={{ padding: '24px' }}>
                          <p style={{ color: '#fff', fontSize: '15px' }}>User <span style={{ color: '#e2fa46' }}>@alex_dev</span> merged PR #204 into the master branch.</p>
                          <p style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>5 hours ago • GitHub Integration</p>
                       </div>
                       <div className="dbv2-widget" style={{ padding: '24px' }}>
                          <p style={{ color: '#fff', fontSize: '15px' }}>Weekly automated sales report generated and emailed to administration board.</p>
                          <p style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>Yesterday • Reporting Service</p>
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'Timeline' && (
                  <motion.div 
                    key="Timeline"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                    style={{ padding: '20px 0', color: '#888' }}
                  >
                    <h2 style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Project Timeline</h2>
                    <p style={{ marginBottom: '32px' }}>Upcoming milestones and completed sprint vectors.</p>
                    
                    <div style={{ borderLeft: '2px dashed #333', paddingLeft: '24px', marginLeft: '12px' }}>
                       <div style={{ position: 'relative', marginBottom: '40px' }}>
                          <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#e2fa46', border: '2px solid #000' }}></div>
                          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '6px' }}>Phase 1: Concept & Design <span style={{ fontSize: '11px', background: '#e2fa46', color: '#000', padding: '2px 8px', borderRadius: '12px', marginLeft: '8px', fontWeight: 'bold' }}>Complete</span></h4>
                          <p style={{ lineHeight: '1.6' }}>Initial wireframes and component architectural blocks finalized and dispatched to engineering.</p>
                       </div>
                       <div style={{ position: 'relative', marginBottom: '40px' }}>
                          <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#e2fa46', border: '4px solid #111', boxShadow: '0 0 0 1px #e2fa46' }}></div>
                          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '6px' }}>Phase 2: Integration <span style={{ fontSize: '11px', border: '1px solid #e2fa46', color: '#e2fa46', padding: '2px 8px', borderRadius: '12px', marginLeft: '8px' }}>In Progress</span></h4>
                          <p style={{ lineHeight: '1.6' }}>API routing, database schema hydration, and backend syncing currently in progress.</p>
                       </div>
                       <div style={{ position: 'relative', opacity: 0.5 }}>
                          <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#111', border: '2px solid #555' }}></div>
                          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '6px' }}>Phase 3: Launch</h4>
                          <p style={{ lineHeight: '1.6' }}>Scheduled pending final Quality Assurance phase.</p>
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'Report' && (
                  <motion.div 
                    key="Report"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                    style={{ padding: '20px 0', color: '#888' }}
                  >
                    <h2 style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Performance Report</h2>
                    <p style={{ marginBottom: '24px' }}>Bird's eye view of total business health.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                       <div className="dbv2-widget" style={{ padding: '32px' }}>
                          <h4 style={{ marginBottom: '16px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px' }}>Total Revenue YTD</h4>
                          <h1 style={{ color: '#fff', fontSize: '38px', margin: '8px 0' }}>$124,500</h1>
                          <p style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                             +14.5% vs last month
                          </p>
                       </div>
                       <div className="dbv2-widget" style={{ padding: '32px' }}>
                          <h4 style={{ marginBottom: '16px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px' }}>Active Users</h4>
                          <h1 style={{ color: '#fff', fontSize: '38px', margin: '8px 0' }}>8,432</h1>
                          <p style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '6px' }}>
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></svg>
                             -2.1% vs last month
                          </p>
                       </div>
                       <div className="dbv2-widget" style={{ padding: '32px', gridColumn: '1 / -1' }}>
                          <h4 style={{ marginBottom: '16px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px' }}>Server Uptime</h4>
                          <h1 style={{ color: '#fff', fontSize: '38px', margin: '8px 0' }}>99.98%</h1>
                          <p style={{ color: '#888' }}>Network stability holds exceptionally strong across all global datacenters.</p>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
              </motion.main>
            )}

            {activeSidebarPage === 'mail' && (
              <motion.main 
                key="mail" 
                className="dbv2-main"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ padding: '40px', color: '#fff' }}>
                  <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Messages</h1>
                  <p style={{ color: '#888', marginBottom: '32px' }}>Inbox and secure communications.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="dbv2-widget" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 'auto' }}>
                        <div>
                          <h4 style={{ color: '#fff', fontSize: '16px' }}>Marketing Team</h4>
                          <p style={{ color: '#888', fontSize: '14px', marginTop: '4px' }}>Draft concepts for Q3 campaign are ready for review.</p>
                        </div>
                        <span style={{ background: '#e2fa46', color: '#000', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>New</span>
                    </div>
                    <div className="dbv2-widget" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.7, height: 'auto' }}>
                        <div>
                          <h4 style={{ color: '#fff', fontSize: '16px' }}>System Admin</h4>
                          <p style={{ color: '#888', fontSize: '14px', marginTop: '4px' }}>Weekly server diagnostic completed. All systems optimal.</p>
                        </div>
                        <span style={{ color: '#666', fontSize: '12px' }}>Yesterday</span>
                    </div>
                  </div>
                </div>
              </motion.main>
            )}

            {activeSidebarPage === 'grid' && (
              <motion.main 
                key="grid" 
                className="dbv2-main"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ padding: '40px', color: '#fff' }}>
                  <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Integrations Apps</h1>
                  <p style={{ color: '#888', marginBottom: '32px' }}>Connected third-party services and module grid.</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div className="dbv2-widget" style={{ padding: '32px', textAlign: 'center', height: 'auto' }}>
                        <div style={{ width: '48px', height: '48px', background: '#333', borderRadius: '12px', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                        </div>
                        <h4 style={{ color: '#fff', marginBottom: '8px' }}>GitHub</h4>
                        <p style={{ fontSize: '13px', color: '#10b981' }}>Connected</p>
                    </div>
                    <div className="dbv2-widget" style={{ padding: '32px', textAlign: 'center', height: 'auto' }}>
                        <div style={{ width: '48px', height: '48px', background: '#333', borderRadius: '12px', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        </div>
                        <h4 style={{ color: '#fff', marginBottom: '8px' }}>AWS S3</h4>
                        <p style={{ fontSize: '13px', color: '#10b981' }}>Connected</p>
                    </div>
                    <div className="dbv2-widget" style={{ padding: '32px', textAlign: 'center', border: '1px dashed #333', background: 'transparent', height: 'auto' }}>
                        <div style={{ width: '48px', height: '48px', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </div>
                        <h4 style={{ color: '#666', marginBottom: '8px' }}>Add New</h4>
                        <p style={{ fontSize: '13px', color: '#444' }}>Browse Directory</p>
                    </div>
                  </div>
                </div>
              </motion.main>
            )}

            {activeSidebarPage === 'user' && (
              <motion.main 
                key="user" 
                className="dbv2-main"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ padding: '20px 40px', color: '#fff', boxSizing: 'border-box' }}>
                  <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>User Settings</h1>
                  <p style={{ color: '#888', marginBottom: '32px' }}>Manage your profile and preferences.</p>
                  
                  <div className="dbv2-widget" style={{ padding: '32px', maxWidth: '600px', boxSizing: 'border-box', overflow: 'hidden', height: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#333', overflow: 'hidden', flexShrink: 0 }}>
                          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                          <h3 style={{ color: '#fff', fontSize: '20px', marginBottom: '4px' }}>Alex Developer</h3>
                          <p style={{ color: '#888', fontSize: '14px' }}>Admin Account</p>
                          <button style={{ background: '#e2fa46', color: '#000', border: 'none', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginTop: '12px', cursor: 'pointer' }}>Change Avatar</button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
                        <div style={{ width: '100%' }}>
                          <label style={{ display: 'block', color: '#888', fontSize: '12px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
                          <div style={{ position: 'relative', width: '100%' }}>
                            <svg style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            <input type="email" value="alex@plugcrm.inc" disabled style={{ width: '100%', padding: '14px 16px 14px 44px', background: '#111', border: '1px solid #222', borderRadius: '8px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
                          </div>
                        </div>
                        <div style={{ width: '100%' }}>
                          <label style={{ display: 'block', color: '#888', fontSize: '12px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
                          <div style={{ position: 'relative', width: '100%' }}>
                            <svg style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            <input type="password" value="********" disabled style={{ width: '100%', padding: '14px 16px 14px 44px', background: '#111', border: '1px solid #222', borderRadius: '8px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
                          </div>
                        </div>
                    </div>
                  </div>
                </div>
              </motion.main>
            )}
          </AnimatePresence>
        </div>
        </BorderGlow>
      </motion.div>
      <div className="dashboard-reflection" />
    </section>
  );
}
