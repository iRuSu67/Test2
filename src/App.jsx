import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import PillNav from './components/PillNav';
import Hero from './components/Hero';
import DashboardMockup from './components/DashboardMockup';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import DemoModal from './components/DemoModal';
import Toast from './components/Toast';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import BlobCursor from './components/BlobCursor';
import LightRays from './components/LightRays';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQs', href: '#faq' },
];

export default function App() {
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [demoModal, setDemoModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeSection, setActiveSection] = useState('#home');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const openLogin = () => setAuthModal({ open: true, mode: 'login' });
  const openSignup = () => setAuthModal({ open: true, mode: 'signup' });
  const closeAuth = () => setAuthModal({ open: false, mode: authModal.mode });
  const openDemo = () => setDemoModal(true);
  const closeDemo = () => setDemoModal(false);

  // Track active section for PillNav
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize Lenis for buttery smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
      autoRaf: true
    });
    
    // Mount to window for global access (e.g. BackToTop)
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  return (
    <>
      <BlobCursor
        blobType="circle"
        fillColor="#E8FF6B"
        trailCount={3}
        sizes={[45, 80, 55]}
        innerSizes={[12, 22, 15]}
        innerColor="rgba(255,255,255,0.6)"
        opacities={[0.45, 0.4, 0.4]}
        shadowColor="transparent"
        shadowBlur={0}
        shadowOffsetX={0}
        shadowOffsetY={0}
        filterStdDeviation={15}
        useFilter={true}
        fastDuration={0.1}
        slowDuration={0.5}
        zIndex={9}
      />
      <ScrollProgress />

      <PillNav
        items={NAV_ITEMS}
        activeHref={activeSection}
        baseColor="#111114"
        pillColor="rgba(255,255,255,0.06)"
        hoveredPillTextColor="#111"
        pillTextColor="rgba(255,255,255,0.8)"
        onLogin={openLogin}
        onSignup={openSignup}
      />

      <main>
        {/* LightRays behind hero */}
        <div style={{ position: 'relative' }}>
          <div className="light-rays-wrap">
            <LightRays
              raysOrigin="top-center"
              raysColor="#ffffff"
              raysSpeed={0.4}
              lightSpread={0.6}
              rayLength={2.5}
              followMouse={true}
              mouseInfluence={0.08}
              noiseAmount={0}
              distortion={0}
              pulsating={false}
              fadeDistance={1}
              saturation={0.6}
            />
          </div>
          <Hero onSignup={openSignup} />
          <DashboardMockup />
        </div>

        <Features />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <CTA onGetStarted={openSignup} onBookDemo={openDemo} />
      </main>

      <Footer onLogin={openLogin} onSignup={openSignup} />

      <AuthModal
        isOpen={authModal.open}
        mode={authModal.mode}
        onClose={closeAuth}
        onSwitchMode={(mode) => setAuthModal({ open: true, mode })}
        onSuccess={(msg) => { closeAuth(); showToast(msg); }}
      />
      <DemoModal
        isOpen={demoModal}
        onClose={closeDemo}
        onSuccess={(msg) => { closeDemo(); showToast(msg); }}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
      <BackToTop />
    </>
  );
}
