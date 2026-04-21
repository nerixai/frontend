import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ReactLenis, useLenis } from '@studio-freight/react-lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import './index.css';
import PrivacyPolicy from './PrivacyPolicy';
import TermsAndConditions from './TermsAndConditions';
import Access from './Access';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { 
  MessageSquare, 
  Search, 
  Shield, 
  Car, 
  AlertTriangle, 
  CheckCircle,
  Send,
  Bot,
  ArrowRight,
  TrafficCone,
  CloudRain,
  Check,
  Clock
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

declare global {
  interface Window {
    grecaptcha?: {
      ready?: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

/* ── Road & Traffic imagery ───────────────── */
const heroFloaters = [
  { src: '/Hero%20pic%201.png', w: 220, h: 150, top: '8%',  left: '5%',  speed: 0.30 },
  { src: '/Hero%20pic%202.png', w: 160, h: 120, top: '25%', left: '45%', speed: -0.20 },
  { src: '/Hero%20pic%203.png', w: 260, h: 170, top: '45%', left: '8%',  speed: 0.25 },
  { src: '/Hero%20pic%204.png', w: 180, h: 130, top: '18%', left: '22%', speed: -0.18 },
  { src: '/Hero%20pic%205.png', w: 200, h: 140, top: '68%', left: '38%', speed: 0.22 },
  { src: '/Hero%20pic%206.png', w: 170, h: 120, top: '72%', left: '5%',  speed: -0.28 },
];



const whatImgs = [
  '/About Section P1.png',
  '/About Section P2.png',
  '/About Section P3.png',
];

const brandLogos = [
  { name: 'NVIDIA', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg' },
  { name: 'Bosch', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/bosch.svg' },
  { name: 'Qualcomm', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qualcomm.svg' },
  { name: 'Mapbox', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mapbox.svg' },
  { name: 'Intel', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/intel.svg' },
  { name: 'Waze', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/waze.svg' }
];

function ScrollToTop() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useLayoutEffect(() => {
    // Immediate reset
    window.scrollTo(0, 0);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }

    // Force refresh ScrollTrigger to prevent layout artifacts from the previous page
    ScrollTrigger.refresh();

    // Small delay to ensure the DOM has updated and then reset again
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, lenis]);
  return null;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const liveMapRef   = useRef<HTMLElement>(null);
  const sbRef        = useRef<HTMLElement>(null);
  const aiRef        = useRef<HTMLElement>(null);
  const pricingRef   = useRef<HTMLElement>(null);
  const footerRef    = useRef<HTMLElement>(null);
  const contactRef   = useRef<HTMLElement>(null);

  const [showCookies, setShowCookies] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: "GREETINGS. NERIXA CORE IS ONLINE. HOW CAN I ASSIST YOUR JOURNEY?" }
  ]);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      const navHeight = 90; // fixed navbar height offset
      const top = ref.current.getBoundingClientRect().top + window.scrollY - navHeight;
      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: top, autoKill: true },
        ease: 'power3.inOut'
      });
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const input = chatInput.toLowerCase();
    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput('');

    if (input === 'access') {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: "Access command recognized. Redirecting to intelligence platform..." }]);
        setTimeout(() => {
          navigate('/access');
        }, 1500);
      }, 500);
      return;
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "QUERY RECEIVED. PROCESSING NEURAL LINK..." }]);
    }, 600);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = useNavigate();

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
        <ScrollToTop />
        <Navbar 
          scrolled={scrolled} 
          scrollToSection={scrollToSection} 
          refs={{ liveMapRef, sbRef, aiRef, pricingRef, contactRef }}
        />
        <Routes>
          <Route path="/" element={
            <Home 
              scrollToSection={scrollToSection}
              refs={{ liveMapRef, sbRef, aiRef, pricingRef, footerRef, contactRef }}
            />
          } />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/access" element={<Access />} />
        </Routes>
        <Footer ref={footerRef} />

        {/* ─── COOKIE CONSENT ────────────────────────── */}
        {showCookies && (
          <div className="cookie-consent">
            <div className="cookie-text">
              <b>Privacy Protocol:</b> Nerixa use cookies to optimize road intelligence delivery and security monitoring. 
              By continuing, you agree to our <u>Data Governance Policy</u>.
            </div>
            <div className="cookie-btns">
              <button className="cookie-btn decline" onClick={() => setShowCookies(false)}>Decline</button>
              <button className="cookie-btn accept" onClick={() => setShowCookies(false)}>Accept Protocol</button>
            </div>
          </div>
        )}

        <div className="ai-chat-launcher" onClick={() => setChatOpen(!chatOpen)}>
          <MessageSquare size={24} />
        </div>

        {chatOpen && (
          <div className="ai-chat-window">
            <div className="chat-header">
              <div className="chat-header-info">
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Bot size={18} />
                  NERIXA CORE
                </h4>
                <div className="chat-status"><span className="chat-status-dot" />Neural Link Active</div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
            </div>
            <div className="chat-messages">
              {messages.map((m, i) => (
                <div key={i} className={`message ${m.role}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="chat-input-area">
              <input 
                className="chat-input" 
                placeholder="Query Nerixa Core..." 
                value={chatInput} 
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter') handleSendMessage(); }}
              />
              <button className="chat-send" onClick={handleSendMessage}>
                <Send size={16} />
                SEND
              </button>
            </div>
          </div>
        )}
      </ReactLenis>
  );
}

function Home({ 
  scrollToSection, 
  refs: { liveMapRef, sbRef, aiRef, pricingRef, footerRef, contactRef } 
}: { 
  scrollToSection: (ref: React.RefObject<HTMLElement | null>) => void,
  refs: {
    liveMapRef: React.RefObject<HTMLElement | null>;
    sbRef: React.RefObject<HTMLElement | null>;
    aiRef: React.RefObject<HTMLElement | null>;
    pricingRef: React.RefObject<HTMLElement | null>;
    footerRef: React.RefObject<HTMLElement | null>;
    contactRef: React.RefObject<HTMLElement | null>;
  }
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const heroRef      = useRef<HTMLElement>(null);
  const floatersRef  = useRef<HTMLDivElement>(null);
  const brandsRef    = useRef<HTMLDivElement>(null);
  const whatRef      = useRef<HTMLElement>(null);
  const dbRef        = useRef<HTMLElement>(null);
  // Remove duplicate refs here as they are now coming from props
  const geRef        = useRef<HTMLElement>(null);
  const moodRef      = useRef<HTMLElement>(null);
  const wfRef        = useRef<HTMLElement>(null);
  const scRef        = useRef<HTMLElement>(null);
  
  const horizontalWrapperRef = useRef<HTMLElement>(null);
  const horizontalTrackRef   = useRef<HTMLDivElement>(null);
  const testRef      = useRef<HTMLElement>(null);
  const captchaBadgeHostRef = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const captchaSiteKey = '6Le8ksIsAAAAAIAJmhxe-EBHLV18WWfO9NMQlXvA';


  useLayoutEffect(() => {
    // Cleanup existing triggers on every pathname change while Home is mounted
    ScrollTrigger.getAll().forEach(t => t.kill());
    
    const timer = setTimeout(() => {
      if (location.hash) {
        const id = location.hash.substring(1);
        const element = document.getElementById(id);
        if (element) {
          gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: element, autoKill: true },
            ease: 'power3.inOut'
          });
        }
      }
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      // Absolute cleanup when Home unmounts
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [location.pathname]);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const trapValue = String(formData.get('website') || '').trim();

    if (trapValue) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      if (!window.grecaptcha) {
        throw new Error('reCAPTCHA is not loaded');
      }

      const token = await window.grecaptcha.execute(captchaSiteKey, { action: 'contact' });
      formData.set('g-recaptcha-response', token);

      const response = await fetch("https://formspree.io/f/xdaygnro", {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const scheduleReady = () => {
      if (window.grecaptcha?.ready) {
        window.grecaptcha.ready(() => setSubmitStatus('idle'));
      } else {
        requestAnimationFrame(() => setSubmitStatus('idle'));
      }
    };

    if (window.grecaptcha) {
      scheduleReady();
      return;
    }

    const scriptId = 'google-recaptcha-script';
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener('load', scheduleReady, { once: true });
      return () => existingScript.removeEventListener('load', scheduleReady);
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://www.google.com/recaptcha/api.js?render=${captchaSiteKey}`;
    script.async = true;
    script.defer = true;
    script.onload = scheduleReady;
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [captchaSiteKey]);

  useEffect(() => {
    const moveBadge = () => {
      const host = captchaBadgeHostRef.current;
      const badge = document.querySelector('.grecaptcha-badge') as HTMLElement | null;
      if (!host || !badge || badge.parentElement === host) {
        return;
      }
      host.appendChild(badge);
      badge.classList.add('captcha-badge-inline');
    };

    moveBadge();

    const observer = new MutationObserver(moveBadge);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let buf = '';
    const onKey = (e: KeyboardEvent) => {
      buf = (buf + e.key.toLowerCase()).slice(-10);
      if (buf.endsWith('access')) {
        navigate('/access');
        buf = '';
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);


  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── Hero floater parallax ── */
      if (heroRef.current) {
        gsap.utils.toArray<HTMLElement>('.floater').forEach((el, i) => {
          const spd = heroFloaters[i]?.speed ?? 0.2;
          gsap.to(el, {
            y: () => window.innerHeight * spd * 3,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          });
        });
      }

      gsap.from('.hero-logo-big', { scale: 0.85, opacity: 0, duration: 1.2, ease: 'expo.out' });
      gsap.from('.hero-right', { x: 60, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.2 });

      if (brandsRef.current) {
        gsap.from(brandsRef.current, {
          opacity: 0, y: 40,
          scrollTrigger: { trigger: brandsRef.current, start: 'top 85%' },
          duration: 0.8,
        });
      }

      if (whatRef.current) {
        gsap.from('.what-phrase', {
          opacity: 0, y: 60,
          scrollTrigger: { trigger: whatRef.current, start: 'top 70%' },
          duration: 1, ease: 'expo.out',
        });
        gsap.utils.toArray<HTMLElement>('.wi').forEach((el, i) => {
          gsap.from(el, {
            opacity: 0, y: 50, scale: 0.95,
            scrollTrigger: { trigger: el, start: 'top 85%' },
            duration: 0.7, delay: i * 0.12, ease: 'expo.out',
          });
        });
      }

      /* ── Horizontal Scroll Pinning ── */
      const isDesktopHorizontal = window.matchMedia('(min-width: 1025px)').matches;
      if (isDesktopHorizontal && horizontalWrapperRef.current && horizontalTrackRef.current) {
        let sections = gsap.utils.toArray<HTMLElement>('.horizontal-slide');
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: horizontalWrapperRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + horizontalTrackRef.current!.offsetWidth,
            id: 'hc'
          }
        });
      }

      if (dbRef.current) {
        gsap.from('.database-title', {
          x: -100, opacity: 0,
          scrollTrigger: { trigger: dbRef.current, start: 'top 80%', containerAnimation: horizontalWrapperRef.current ? gsap.getById('hc') : undefined },
          duration: 1, ease: 'expo.out',
        });
        gsap.utils.toArray<HTMLElement>('.bubble').forEach((el, i) => {
          gsap.from(el, {
            opacity: 0, scale: 0.7,
            rotation: gsap.utils.random(-20, 20),
            scrollTrigger: { trigger: dbRef.current, start: 'top 60%' },
            duration: 0.6, delay: i * 0.1, ease: 'back.out(1.5)',
          });
          gsap.to(el, {
            y: gsap.utils.random(-20, 20),
            rotation: gsap.utils.random(-10, 10),
            duration: gsap.utils.random(2, 4),
            yoyo: true, repeat: -1, ease: 'sine.inOut',
            delay: i * 0.3,
          });
        });
      }

      if (sbRef.current) {
        gsap.from('.sb-title', {
          scale: 1.05, opacity: 0,
          scrollTrigger: { trigger: sbRef.current, start: 'left 75%', containerAnimation: gsap.getById('hc') },
          duration: 1, ease: 'expo.out',
        });
        gsap.from('.app-mockup', {
          x: 80, opacity: 0,
          scrollTrigger: { trigger: sbRef.current, start: 'left 65%', containerAnimation: gsap.getById('hc') },
          duration: 1, ease: 'expo.out',
        });
      }

      if (aiRef.current) {
        gsap.from('.ai-nexus-text', {
          x: -80, opacity: 0,
          scrollTrigger: { trigger: aiRef.current, start: 'left 70%', containerAnimation: horizontalWrapperRef.current ? gsap.getById('hc') : undefined },
          duration: 1, ease: 'expo.out',
        });
        gsap.from('.nexus-core-sphere', {
          scale: 0.5, opacity: 0,
          scrollTrigger: { trigger: aiRef.current, start: 'left 60%', containerAnimation: horizontalWrapperRef.current ? gsap.getById('hc') : undefined },
          duration: 1.2, ease: 'back.out(1.5)',
        });
        gsap.utils.toArray<HTMLElement>('.nexus-data-card').forEach((el, i) => {
          gsap.from(el, {
            y: 40, opacity: 0,
            scrollTrigger: { trigger: aiRef.current, start: 'left 50%', containerAnimation: horizontalWrapperRef.current ? gsap.getById('hc') : undefined },
            duration: 0.8, delay: i * 0.3 + 0.4, ease: 'back.out(2)',
          });
        });
      }

      if (geRef.current) {
        gsap.from('.ge-title', {
          y: 50, opacity: 0,
          scrollTrigger: { trigger: geRef.current, start: 'top 75%' },
          duration: 1, ease: 'expo.out',
        });
        gsap.utils.toArray<HTMLElement>('.ui-window').forEach((el, i) => {
          gsap.from(el, {
            y: 80, opacity: 0,
            scrollTrigger: { trigger: geRef.current, start: 'top 65%' },
            duration: 0.8, delay: i * 0.2, ease: 'expo.out',
          });
        });
      }

      if (moodRef.current) {
        gsap.utils.toArray<HTMLElement>('.mood-shape').forEach((el) => {
          gsap.to(el, {
            y: gsap.utils.random(-60, 60),
            x: gsap.utils.random(-30, 30),
            rotation: gsap.utils.random(-15, 15),
            ease: 'none',
            scrollTrigger: {
              trigger: moodRef.current,
              start: 'top bottom', end: 'bottom top', scrub: true,
            },
          });
        });
      }

      if (wfRef.current) {
        gsap.from('.wf-title', {
          x: -80, opacity: 0,
          scrollTrigger: { trigger: wfRef.current, start: 'top 70%' },
          duration: 1, ease: 'expo.out',
        });
      }

      if (scRef.current) {
        gsap.from('.sc-title', {
          y: 50, opacity: 0,
          scrollTrigger: { trigger: scRef.current, start: 'top 75%' },
          duration: 1, ease: 'expo.out',
        });
      }
      if (footerRef.current) {
        gsap.from('.footer-giant-outline', {
          y: 120, opacity: 0,
          scrollTrigger: { trigger: footerRef.current, start: 'top 80%' },
          duration: 1.2, ease: 'expo.out',
        });
      }



      if (liveMapRef.current) {
        gsap.from('.lm-header-left', {
          x: -60, opacity: 0,
          scrollTrigger: { trigger: liveMapRef.current, start: 'top 75%' },
          duration: 1, ease: 'expo.out',
        });
        gsap.utils.toArray<HTMLElement>('.lm-counter').forEach((el, i) => {
          gsap.from(el, {
            y: 30, opacity: 0,
            scrollTrigger: { trigger: liveMapRef.current, start: 'top 65%' },
            duration: 0.6, delay: i * 0.1, ease: 'back.out(1.4)',
          });
        });
        gsap.utils.toArray<HTMLElement>('.lm-feed-item').forEach((el, i) => {
          gsap.from(el, {
            x: -20, opacity: 0,
            scrollTrigger: { trigger: liveMapRef.current, start: 'top 55%' },
            duration: 0.5, delay: i * 0.12, ease: 'expo.out',
          });
        });
        gsap.from('.map-card', {
          scale: 0.8, opacity: 0, stagger: 0.15,
          scrollTrigger: { trigger: liveMapRef.current, start: 'top 60%' },
          duration: 0.7, ease: 'back.out(1.4)',
        });
        gsap.utils.toArray<HTMLElement>('.map-pin').forEach((el, i) => {
          gsap.from(el, {
            scale: 0, opacity: 0,
            scrollTrigger: { trigger: liveMapRef.current, start: 'top 65%' },
            duration: 0.5, delay: i * 0.08, ease: 'back.out(2)',
          });
        });
      }

      if (pricingRef.current) {
        gsap.from('.pricing-anim', {
          y: 60, opacity: 0, stagger: 0.15,
          scrollTrigger: { trigger: pricingRef.current, start: 'top 75%' },
          duration: 1, ease: 'expo.out',
        });
      }
      if (testRef.current) {
        gsap.from('.test-anim', {
          y: 40, opacity: 0, stagger: 0.2,
          scrollTrigger: { trigger: testRef.current, start: 'top 75%' },
          duration: 0.8, ease: 'expo.out',
        });
      }
      if (contactRef.current) {
        gsap.from('.contact-anim', {
          scale: 0.95, opacity: 0, stagger: 0.2,
          scrollTrigger: { trigger: contactRef.current, start: 'top 75%' },
          duration: 1, ease: 'expo.out',
        });
      }

    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="grid-bg" />

      {/* ─── 1. HERO ───────────────────────────── */}
      <section className="hero" ref={heroRef}>
        {/* Left: Big logo + floating images contained here */}
        <div className="hero-left">
          <div className="hero-logo-big">Nerixa</div>
          <div className="hero-floaters" ref={floatersRef}>
            {heroFloaters.map((f, i) => (
              <div key={i} className="floater"
                style={{ width: f.w, height: f.h, top: f.top, left: f.left }}>
                <img src={f.src} alt="" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Text content — clean and fully isolated */}
        <div className="hero-right">
          <div className="hero-badge">NerixaAI — Smart Road & Traffic Intelligence Platform</div>
          <h1 className="hero-tagline">
            Smarter Roads.<br />Safer Journeys.<br />Zero Surprises.
          </h1>
          <div className="hero-tagline-accent">
            <div className="hero-tagline-accent-bar" />
            <div className="hero-tagline-accent-dot" />
            <div className="hero-tagline-accent-dot" />
          </div>
          <p className="hero-subtext">
            AI-powered road intelligence for real-time alerts, predictive analytics, hands-free interaction, and safer navigation at scale.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">1.5M+</span>
              <span className="hero-stat-label">Road Events</span>
            </div>
            <div className="hero-stat-div" />
            <div className="hero-stat">
              <span className="hero-stat-num">98%</span>
              <span className="hero-stat-label">Accuracy</span>
            </div>
            <div className="hero-stat-div" />
            <div className="hero-stat">
              <span className="hero-stat-num">&lt;2s</span>
              <span className="hero-stat-label">Alert Latency</span>
            </div>
          </div>
          <div className="hero-ctas">
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection(contactRef); }} className="hero-cta">
              <div className="hero-cta-thumb">
                <img src="/Hero pic 7.png" alt="" />
              </div>
              JOIN THE WAITLIST
            </a>
          </div>
        </div>
      </section>

      {/* ─── 2. BRANDS ─────────────────────────── */}
      <section className="brands" ref={brandsRef}>
        <p className="brands-label">Powering road intelligence with world-class technology</p>
        <div className="brands-track">
          <div className="brands-inner">
            {[...brandLogos, ...brandLogos].map((b, i) => (
              <span key={i} className="brand-item">
                <img src={b.url} alt={b.name} />
              </span>
            ))}
          </div>
          <div className="brands-inner" aria-hidden>
            {[...brandLogos, ...brandLogos].map((b, i) => (
              <span key={i} className="brand-item">
                <img src={b.url} alt={b.name} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVE MAP PREVIEW ──────────────────────── */}
      <section id="live-feed" className="live-map-section" ref={liveMapRef}>

        {/* BAND 1 — Header */}
        <div className="lm-header">
          <div className="lm-header-left">
            <div className="lm-badge"><span className="lm-badge-dot" />Live Intelligence Feed</div>
            <h2 className="lm-title">Every incident.<br />Every road.<br /><em>Right now.</em></h2>
          </div>
          <div className="lm-header-right">
            <div className="lm-bigstat">
              <span className="lm-bigstat-num blue">1,547</span>
              <span className="lm-bigstat-label">Active Alerts</span>
            </div>
            <div className="lm-divider" />
            <div className="lm-bigstat">
              <span className="lm-bigstat-num orange">342</span>
              <span className="lm-bigstat-label">Police Zones</span>
            </div>
            <div className="lm-divider" />
            <div className="lm-bigstat">
              <span className="lm-bigstat-num red">89</span>
              <span className="lm-bigstat-label">Accidents</span>
            </div>
            <div className="lm-divider" />
            <div className="lm-bigstat">
              <span className="lm-bigstat-num green">4,201</span>
              <span className="lm-bigstat-label">Clear Routes</span>
            </div>
          </div>
        </div>

        {/* BAND 2 — Animated City Map */}
        <div className="lm-canvas-wrap">

          {/* City block SVG — watercolor light map style */}
          <svg className="lm-city-svg" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            {/* Water body */}
            <polygon points="0,380 180,340 260,390 320,360 380,420 280,480 0,480" fill="#daf0fa" opacity="0.7"/>
            {/* Parks */}
            <rect x="560" y="60" width="120" height="90" rx="6" fill="#d4edda" opacity="0.8"/>
            <rect x="1100" y="300" width="100" height="80" rx="6" fill="#d4edda" opacity="0.8"/>
            <rect x="800" y="420" width="80" height="60" rx="4" fill="#d4edda" opacity="0.8"/>
            {/* City blocks — varying sizes & gray shades */}
            <rect x="40"  y="60"  width="140" height="80"  rx="5" fill="#ececec"/>
            <rect x="200" y="60"  width="90"  height="80"  rx="5" fill="#e8e8e8"/>
            <rect x="310" y="60"  width="220" height="80"  rx="5" fill="#efefef"/>
            <rect x="700" y="60"  width="100" height="90"  rx="5" fill="#e6e6e6"/>
            <rect x="820" y="60"  width="240" height="90"  rx="5" fill="#ebebeb"/>
            <rect x="1080" y="60" width="140" height="90"  rx="5" fill="#e4e4e4"/>
            <rect x="1240" y="60" width="120" height="90"  rx="5" fill="#eeeeee"/>
            <rect x="40"  y="180" width="200" height="100" rx="5" fill="#e5e5e5"/>
            <rect x="260" y="180" width="80"  height="100" rx="5" fill="#eeeeee"/>
            <rect x="360" y="180" width="170" height="100" rx="5" fill="#e9e9e9"/>
            <rect x="550" y="180" width="100" height="100" rx="5" fill="#e7e7e7"/>
            <rect x="680" y="180" width="200" height="100" rx="5" fill="#ececec"/>
            <rect x="900" y="180" width="160" height="100" rx="5" fill="#e5e5e5"/>
            <rect x="1080" y="180" width="110" height="100" rx="5" fill="#eeeeee"/>
            <rect x="1210" y="180" width="150" height="100" rx="5" fill="#e8e8e8"/>
            <rect x="400"  y="310" width="130" height="90"  rx="5" fill="#e9e9e9"/>
            <rect x="550"  y="310" width="230" height="90"  rx="5" fill="#ebebeb"/>
            <rect x="800"  y="310" width="120" height="90"  rx="5" fill="#e6e6e6"/>
            <rect x="940"  y="310" width="140" height="90"  rx="5" fill="#eeeeee"/>
            <rect x="1100" y="310" width="90"  height="90"  rx="5" fill="#e5e5e5"/>
            <rect x="1210" y="310" width="150" height="90"  rx="5" fill="#ebebeb"/>
            <rect x="400"  y="430" width="370" height="80"  rx="5" fill="#e8e8e8"/>
            <rect x="900"  y="430" width="220" height="80"  rx="5" fill="#eeeeee"/>
            <rect x="1140" y="430" width="220" height="80"  rx="5" fill="#e5e5e5"/>
            {/* Major roads — white on light bg */}
            <line x1="0"    y1="160" x2="1400" y2="160" stroke="#fff" strokeWidth="10"/>
            <line x1="0"    y1="300" x2="1400" y2="300" stroke="#fff" strokeWidth="10"/>
            <line x1="0"    y1="420" x2="1400" y2="420" stroke="#fff" strokeWidth="8"/>
            <line x1="340"  y1="0"   x2="340"  y2="600" stroke="#fff" strokeWidth="10"/>
            <line x1="660"  y1="0"   x2="660"  y2="600" stroke="#fff" strokeWidth="10"/>
            <line x1="900"  y1="0"   x2="900"  y2="600" stroke="#fff" strokeWidth="10"/>
            <line x1="1200" y1="0"   x2="1200" y2="600" stroke="#fff" strokeWidth="8"/>
            {/* Minor roads */}
            <line x1="0"    y1="520" x2="1400" y2="520"  stroke="#fff" strokeWidth="5"/>
            <line x1="150"  y1="0"   x2="150"  y2="600"  stroke="#fff" strokeWidth="5"/>
            <line x1="500"  y1="0"   x2="500"  y2="600"  stroke="#fff" strokeWidth="5"/>
            <line x1="790"  y1="0"   x2="790"  y2="600"  stroke="#fff" strokeWidth="5"/>
            <line x1="1070" y1="0"   x2="1070" y2="600"  stroke="#fff" strokeWidth="5"/>
            {/* Road center lines */}
            <line x1="0"    y1="160" x2="1400" y2="160" stroke="rgba(200,200,200,0.4)" strokeWidth="1" strokeDasharray="18 18"/>
            <line x1="0"    y1="300" x2="1400" y2="300" stroke="rgba(200,200,200,0.4)" strokeWidth="1" strokeDasharray="18 18"/>
            <line x1="660"  y1="0"   x2="660"  y2="600" stroke="rgba(200,200,200,0.4)" strokeWidth="1" strokeDasharray="18 18"/>
            <line x1="900"  y1="0"   x2="900"  y2="600" stroke="rgba(200,200,200,0.4)" strokeWidth="1" strokeDasharray="18 18"/>
            {/* Animated traffic flow */}
            <line x1="0" y1="160" x2="1400" y2="160" stroke="rgba(232,127,44,0.25)" strokeWidth="3" strokeDasharray="24 36" style={{animation:'trafficFlow 3s linear infinite'}}/>
            <line x1="660" y1="0" x2="660" y2="600" stroke="rgba(0,194,255,0.2)" strokeWidth="3" strokeDasharray="24 36" style={{animation:'trafficFlow 4s linear infinite reverse'}}/>
          </svg>

          {/* Radar / sonar sweep overlay */}
          <div className="lm-radar">
            <div className="lm-radar-circle" />
            <div className="lm-radar-circle c2" />
            <div className="lm-radar-circle c3" />
            <div className="lm-radar-sweep" />
            <div className="lm-radar-cross-h" />
            <div className="lm-radar-cross-v" />
          </div>

          {/* Incident pins */}
          <div className="map-pin police"  style={{top:'26%', left:'24%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/><div className="map-pin-ring r3"/></div>
          <div className="map-pin police"  style={{top:'60%', left:'68%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/></div>
          <div className="map-pin traffic" style={{top:'50%', left:'40%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/><div className="map-pin-ring r3"/></div>
          <div className="map-pin traffic" style={{top:'22%', left:'58%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/></div>
          <div className="map-pin hazard"  style={{top:'70%', left:'30%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/><div className="map-pin-ring r3"/></div>
          <div className="map-pin hazard"  style={{top:'35%', left:'80%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/></div>
          <div className="map-pin clear"   style={{top:'55%', left:'52%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/></div>
          <div className="map-pin clear"   style={{top:'18%', left:'44%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/></div>
          <div className="map-pin traffic" style={{top:'42%', left:'88%'}}><div className="map-pin-core"/><div className="map-pin-ring r1"/><div className="map-pin-ring r2"/></div>

          {/* Floating glassmorphism alert cards */}
          <div className="map-card pop-1" style={{top:'14%', left:'18%'}}>
            <div className="map-card-label blue"><div className="map-card-dot"/>Police</div>
            <div className="map-card-title">NH-48 Checkpoint</div>
            <div className="map-card-sub">1 min ago · 94 verifications</div>
            <div className="map-card-arrow"/>
          </div>
          <div className="map-card pop-2" style={{top:'38%', left:'42%'}}>
            <div className="map-card-label orange"><div className="map-card-dot"/>Traffic</div>
            <div className="map-card-title">Ring Road — 4.1km Slow</div>
            <div className="map-card-sub">AI predicted · Est. delay 18 min</div>
            <div className="map-card-arrow"/>
          </div>
          <div className="map-card pop-3" style={{top:'60%', left:'16%'}}>
            <div className="map-card-label red"><div className="map-card-dot"/>Hazard</div>
            <div className="map-card-title">Pothole · Lane 3</div>
            <div className="map-card-sub">Airport Expressway · 7 reports</div>
            <div className="map-card-arrow"/>
          </div>
          <div className="map-card pop-4" style={{top:'10%', left:'62%'}}>
            <div className="map-card-label green"><div className="map-card-dot"/>Clear</div>
            <div className="map-card-title">Alternate via MG Road</div>
            <div className="map-card-sub">AI recommended · Save 14 min</div>
            <div className="map-card-arrow"/>
          </div>

          {/* Top-left live pill */}
          <div className="map-live-bar">
            <div className="map-live-indicator"><span className="map-live-dot"/>Live</div>
            <div className="map-live-sep"/>
            <div className="map-live-stat"><b>1,547</b> alerts</div>
            <div className="map-live-sep"/>
            <div className="map-live-stat">Updated <b>2s</b> ago</div>
          </div>

          {/* Zoom controls */}
          <div className="map-controls">
            <button className="map-ctrl-btn">+</button>
            <button className="map-ctrl-btn">−</button>
            <button className="map-ctrl-btn" style={{fontSize:'0.75rem'}}>⟳</button>
          </div>
        </div>

        {/* BAND 3 — Scrolling incident ticker */}
        <div className="lm-ticker">
          <div className="lm-ticker-label">
            <span className="lm-badge-dot" style={{background:'#00c2ff'}}/>
            Live Feed
          </div>
          <div className="lm-ticker-track">
            {[...Array(2)].map((_, ri) => (
              <div key={ri} className="lm-ticker-inner">
                <div className="lm-ticker-item"><span className="lm-ticker-chip police"><Shield size={12} /> Police</span><span className="lm-ticker-text">NH-48, Gurugram</span><span className="lm-ticker-meta">1m ago · 94 verified</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip traffic"><Car size={12} /> Traffic</span><span className="lm-ticker-text">Ring Road · 4.1km slow</span><span className="lm-ticker-meta">2m ago · AI alert</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip hazard"><AlertTriangle size={12} /> Hazard</span><span className="lm-ticker-text">Airport Expressway · Lane 3</span><span className="lm-ticker-meta">4m ago · 7 reports</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip clear"><CheckCircle size={12} /> Clear</span><span className="lm-ticker-text">MG Road · All lanes open</span><span className="lm-ticker-meta">5m ago · verified</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip police"><Shield size={12} /> Police</span><span className="lm-ticker-text">Outer Ring Rd, Marathahalli</span><span className="lm-ticker-meta">7m ago · 61 verified</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip traffic"><Car size={12} /> Traffic</span><span className="lm-ticker-text">Silk Board Junction · heavy</span><span className="lm-ticker-meta">9m ago · AI predicted</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip hazard"><AlertTriangle size={12} /> Hazard</span><span className="lm-ticker-text">Bannerghatta Rd · Waterlogging</span><span className="lm-ticker-meta">11m ago · 12 reports</span></div>
                <div className="lm-ticker-item"><span className="lm-ticker-chip clear"><CheckCircle size={12} /> Clear</span><span className="lm-ticker-text">Hosur Rd · Incident resolved</span><span className="lm-ticker-meta">13m ago · verified</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. WHAT IS NERIXA ─────────────────── */}
      <section className="what-is-nerixa" ref={whatRef}>
        <p className="what-label">What is Nerixa</p>
        <p className="what-phrase">
          A dynamic <span className="dot-icon" /> intelligence layer for connected roads.<br />
          Built{' '}
          <span className="arrow-icon">
            <span /><span />
          </span>{' '}
          on live signals, distributed data, and AI-driven foresight.
        </p>
        <div className="what-image-grid">
          {whatImgs.map((src, i) => (
            <div key={i} className="wi">
              <img src={src} alt="" />
            </div>
          ))}
        </div>
        <p className="showing-tag">Monitoring 11,286+ active road zones globally</p>
      </section>

      {/* ─── HORIZONTAL SCROLL WRAPPER ───────────── */}
      <section className="horizontal-features-wrapper" ref={horizontalWrapperRef}>
        <div className="horizontal-features-track" ref={horizontalTrackRef}>
          
          {/* ─── 4. DATABASE / LIVE COVERAGE ────────── */}
          <section className="database horizontal-slide" ref={dbRef}>
            {/* Vertical sidebar label */}
            <div className="db-sidebar-label">DATABASE</div>

            {/* Left: headline + sub + search */}
            <div className="db-left">
              {/* Decorative top accent */}
              <div className="db-accent-line" />
              <span className="db-overline">Live Coverage Network</span>
              <h2 className="database-title">Know every<br />road ahead</h2>
              <p className="database-sub">
                Nerixa taps into a live, ever-growing network of road events,
                verified by drivers and enhanced by AI — so you always
                know what's coming before you get there.
              </p>
              {/* Stats row */}
              <div className="db-mini-stats">
                <div className="db-ms-item"><b>1.5M+</b><span>Alerts fired</span></div>
                <div className="db-ms-div" />
                <div className="db-ms-item"><b>98K</b><span>Checkpoints</span></div>
                <div className="db-ms-div" />
                <div className="db-ms-item"><b>400K+</b><span>Reports</span></div>
              </div>
              <div 
                className="db-search-bar"
                onClick={() => window.open('https://app.nerixaai.com/', '_blank')}
                style={{ cursor: 'pointer' }}
              >
                <span className="db-search-icon"><Search size={18} /></span>
                <input 
                  className="db-search-input" 
                  type="text" 
                  placeholder="Search a zone, city or road..." 
                  readOnly 
                  style={{ cursor: 'pointer' }}
                />
                <button className="db-search-btn">SEARCH ⌘/</button>
              </div>
            </div>

            {/* Right: visual */}
            <div className="db-right">
              {/* Hex glow rings */}
              <div className="db-hex-ring r1" />
              <div className="db-hex-ring r2" />

              {/* Green hexagon */}
              <div className="db-hex">
                <div className="db-hex-inner" />
              </div>

              {/* Floating stat bubbles */}
              <div className="bubble orange db-pill" style={{top:'15%', left:'5%'}}>1.5M alerts</div>
              <div className="bubble black db-pill" style={{top:'5%', right:'6%'}}>98K checkpoints</div>
              <div className="bubble black db-pill" style={{top:'44%', right:'2%'}}>400K reports</div>
              <div className="bubble black db-pill" style={{bottom:'28%', right:'14%'}}>5.8K zones</div>

              {/* Pin dots */}
              <div className="db-eye-dot" style={{top:'11%', left:'42%'}} />
              <div className="db-eye-dot" style={{bottom:'40%', left:'28%'}} />
              <div className="db-eye-dot" style={{top:'50%', right:'32%'}} />
            </div>
          </section>

          {/* ─── 5. DETECT INSTANTLY ────────────────── */}
          <section id="platform" className="search-beautifully horizontal-slide" ref={sbRef}>
            {/* Left: Text */}
            <div className="sb-text-panel">
              <span className="stp-badge">The Platform</span>
              <h2 className="sb-title">Detect<br />Instantly.<br />Navigate<br />Smartly.</h2>
              <p className="sb-sub">For drivers who refuse to be caught off guard. Nerixa sees every threat before you do.</p>
              <div className="stp-pills">
                <div className="stp-pill"><span className="stp-pill-dot cyan" /><span>Sub-second detection</span></div>
                <div className="stp-pill"><span className="stp-pill-dot orange" /><span>Smart rerouting</span></div>
                <div className="stp-pill"><span className="stp-pill-dot green" /><span>Live hazard feed</span></div>
              </div>
            </div>

            {/* Right: Phone mockup on gradient */}
            <div className="sb-visual">
              {/* Gradient mesh orbs */}
              <div className="sbv-orb sbv-orb-1" />
              <div className="sbv-orb sbv-orb-2" />
              <div className="sbv-orb sbv-orb-3" />

              {/* Phone frame */}
              <div className="sbv-phone">
                <div className="sbv-phone-notch" />
                <div className="sbv-phone-screen">
                  {/* Map image fills screen */}
                  <img
                    src="/THE PLATFORM live p1.png"
                    alt="Map"
                    className="sbv-map-img"
                  />
                  {/* Route overlay gradient */}
                  <div className="sbv-map-overlay" />
                  {/* Top bar */}
                  <div className="sbv-top-bar">
                    <span className="sbv-logo">Nerixa</span>
                    <span className="sbv-live"><span className="sbv-live-dot" />LIVE</span>
                  </div>
                  {/* Route card */}
                  <div className="sbv-route-card">
                    <div className="sbv-route-from">
                      <span className="sbvr-dot cyan-dot" />
                      Airport Terminal 3
                    </div>
                    <div className="sbv-route-line" />
                    <div className="sbv-route-to">
                      <span className="sbvr-dot green-dot" />
                      Downtown Business Hub
                    </div>
                    <div className="sbv-eta"><Clock size={12} style={{ marginRight: '4px' }} /> 18 min · Saved <b>9 min</b></div>
                  </div>
                </div>
              </div>

              {/* Floating alert cards */}
              <div className="sbv-card sbv-card-1">
                <span className="sbvc-icon"><Shield size={18} /></span>
                <div className="sbvc-text">
                  <b>Police Checkpoint</b>
                  <span>km 14.2 · CONFIRMED</span>
                </div>
                <span className="sbvc-badge orange">AVOID</span>
              </div>

              <div className="sbv-card sbv-card-2">
                <span className="sbvc-icon"><AlertTriangle size={18} /></span>
                <div className="sbvc-text">
                  <b>Road Hazard</b>
                  <span>km 22.1 · Debris</span>
                </div>
                <span className="sbvc-badge red">HIGH</span>
              </div>
            </div>
          </section>

          {/* ─── 6. AI INTELLIGENCE ─────────── */}
          <section id="ai-model" className="ai-tools horizontal-slide" ref={aiRef}>
            {/* Dark left panel */}
            <div className="ai-dark-panel">
              <div className="ai-terminal-header">
                <span className="at-dot r" /><span className="at-dot y" /><span className="at-dot g" />
                <span className="at-title">nerixa_ai / neural_core_v3</span>
              </div>
              <div className="ai-terminal-body">
                <div className="atb-line"><span className="atb-key">STATUS</span><span className="atb-val green">● ACTIVE</span></div>
                <div className="atb-line"><span className="atb-key">MODEL</span><span className="atb-val dim">NerixaBrain-7B</span></div>
                <div className="atb-line"><span className="atb-key">THREATS</span><span className="atb-val orange">12 FLAGGED</span></div>
                <div className="atb-line"><span className="atb-key">LATENCY</span><span className="atb-val blue">48ms</span></div>
                <div className="atb-line"><span className="atb-key">ACCURACY</span><span className="atb-val green">98.6%</span></div>
                <div className="atb-divider" />
                <div className="atb-stream">
                  {['Checkpoint · km 14.2 · HIGH','Flood risk · km 19.7 · MED','Speed trap · km 22.1 · CONFIRMED','Debris · km 28.4 · LOW','Road work · km 31.0 · CLEARED'].map((line, i) => (
                    <div key={i} className="atb-stream-line" style={{ animationDelay: `${i * 0.4}s` }}>
                      <span className="atb-cursor">›</span> {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right content */}
            <div className="ai-content-panel">
              {/* Background orbs */}
              <div className="acp-orb acp-orb-1" />
              <div className="acp-orb acp-orb-2" />
              <div className="acp-orb acp-orb-3" />
              <div className="ai-cp-tag">AI Intelligence</div>
              <h2 className="ai-title">Predict.<br />Protect.<br />Proceed.</h2>
              <p className="ai-sub">AI that reads the road before you do.</p>

              <div className="ai-stat-row">
                <div className="ai-stat-block">
                  <div className="asb-num">2M<span>+</span></div>
                  <div className="asb-label">Parameters / sec</div>
                </div>
                <div className="ai-stat-block">
                  <div className="asb-num">48<span>ms</span></div>
                  <div className="asb-label">Alert Latency</div>
                </div>
                <div className="ai-stat-block">
                  <div className="asb-num">98<span>%</span></div>
                  <div className="asb-label">Accuracy Score</div>
                </div>
              </div>

              <div className="ai-threat-feed">
                <div className="atf-header">
                  <span className="atf-blink" />
                  Live Threat Feed
                </div>
                <div className="atf-item red-border">
                  <div className="atf-icon"><CloudRain size={20} /></div>
                  <div className="atf-text"><b>Flash Flood Risk</b><br /><span>km 19.7 — Probability 85%</span></div>
                  <div className="atf-badge red">HIGH</div>
                </div>
                <div className="atf-item orange-border">
                  <div className="atf-icon"><Shield size={20} /></div>
                  <div className="atf-text"><b>Police Checkpoint</b><br /><span>km 14.2 — Confirmed 94%</span></div>
                  <div className="atf-badge orange">MED</div>
                </div>
              </div>
            </div>
          </section>



        </div>
      </section>

      {/* ─── 7 + 8. REAL-TIME ALERTS & SAFETY INTELLIGENCE ── */}
      <section className="alerts-section" ref={geRef}>
        {/* Background grid */}
        <div className="als-bg-grid" />

        {/* Header */}
        <div className="als-header">
          <div className="als-header-left">
            <span className="als-badge"><span className="als-badge-dot" />Live System</span>
            <h2 className="als-title">Real-Time<br />Alerts</h2>
            <p className="als-sub">Instant notifications for every road event — before you reach it, not after.</p>
          </div>
          <div className="als-header-stats">
            <div className="als-stat"><span className="als-stat-n">1,284</span><span className="als-stat-l">Active Incidents</span></div>
            <div className="als-stat-div" />
            <div className="als-stat"><span className="als-stat-n" style={{color:'#3ecc5f'}}>48ms</span><span className="als-stat-l">Alert Latency</span></div>
            <div className="als-stat-div" />
            <div className="als-stat"><span className="als-stat-n" style={{color:'#e87f2c'}}>98.6%</span><span className="als-stat-l">Accuracy</span></div>
          </div>
        </div>

        {/* Three-column content grid */}
        <div className="als-grid">

          {/* Col 1: Live feed */}
          <div className="als-panel">
            <div className="als-panel-header">
              <span className="als-panel-title">Active Incidents</span>
              <span className="als-live-pip"><span />LIVE</span>
            </div>
            <div className="als-feed">
              {[
                { icon:<Shield size={18} />, title:'Police Checkpoint', loc:'km 14.2', severity:'HIGH',   color:'#ef4444' },
                { icon:<AlertTriangle size={18} />, title:'Road Hazard',       loc:'km 22.1', severity:'MED',    color:'#e87f2c' },
                { icon:<TrafficCone size={18} />, title:'Roadblock',         loc:'km 31.0', severity:'ACTIVE', color:'#f59e0b' },
                { icon:<CloudRain size={18} />, title:'Weather Warning',   loc:'km 19.7', severity:'LOW',    color:'#00c2ff' },
                { icon:<Car size={18} />, title:'Heavy Traffic',     loc:'km 8.3',  severity:'MED',    color:'#e87f2c' },
              ].map((item, i) => (
                <div key={i} className="als-feed-item" style={{'--accent': item.color} as React.CSSProperties}>
                  <span className="als-feed-icon">{item.icon}</span>
                  <div className="als-feed-text">
                    <b>{item.title}</b>
                    <span>{item.loc} · Reported now</span>
                  </div>
                  <span className="als-feed-badge" style={{background: item.color}}>{item.severity}</span>
                </div>
              ))}
            </div>
            <button 
              className="als-report-btn"
              onClick={() => window.open('https://app.nerixaai.com/', '_blank')}
            >
              Report Incident ✦
            </button>
          </div>

          {/* Col 2: Alert types */}
          <div className="als-panel">
            <div className="als-panel-header">
              <span className="als-panel-title">Alert Type</span>
            </div>
            <div className="als-type-grid">
              {[
                { icon:<Shield size={20} />, label:'Police',     color:'#ef4444' },
                { icon:<TrafficCone size={20} />, label:'Roadblock',  color:'#f59e0b' },
                { icon:<AlertTriangle size={20} />, label:'Hazard',     color:'#e87f2c' },
                { icon:<Car size={20} />, label:'Traffic',    color:'#00c2ff' },
                { icon:<CloudRain size={20} />, label:'Conditions', color:'#a180ff' },
              ].map((t, i) => (
                <div key={i} className="als-type-card" style={{'--tc': t.color} as React.CSSProperties}>
                  <span className="als-type-icon">{t.icon}</span>
                  <span className="als-type-label">{t.label}</span>
                </div>
              ))}
            </div>

            {/* Mini map card */}
            <div className="als-map-card">
              <img
                src="/About Section P2.png"
                alt="Hazard Map"
                className="als-map-img"
              />
              <div className="als-map-overlay">
                <div className="als-map-pin p1" /><div className="als-map-pin p2" /><div className="als-map-pin p3" />
              </div>
            </div>
          </div>

          {/* Col 3: Safety Intelligence */}
          <div className="als-panel als-panel-dark">
            <div className="als-panel-header">
              <span className="als-panel-title light">Safety Intelligence</span>
            </div>

            <div className="als-risk-badge">RISK ZONES</div>
            <h3 className="als-risk-title">Map every<br />danger zone</h3>
            <p className="als-risk-sub">See every verified risk area on your route — updated live from 400K+ community sensors.</p>

            <div className="als-risk-stats">
              <div className="als-rs-item">
                <div className="als-rs-bar"><div className="als-rs-fill" style={{width:'82%', background:'#ef4444'}} /></div>
                <div className="als-rs-meta"><span>High-risk corridors</span><b>82%</b></div>
              </div>
              <div className="als-rs-item">
                <div className="als-rs-bar"><div className="als-rs-fill" style={{width:'61%', background:'#e87f2c'}} /></div>
                <div className="als-rs-meta"><span>Checkpoint density</span><b>61%</b></div>
              </div>
              <div className="als-rs-item">
                <div className="als-rs-bar"><div className="als-rs-fill" style={{width:'94%', background:'#3ecc5f'}} /></div>
                <div className="als-rs-meta"><span>Community coverage</span><b>94%</b></div>
              </div>
            </div>

            <a href="https://app.nerixaai.com/" className="als-map-link" target="_blank" rel="noopener noreferrer">
              View live hazard map <ArrowRight size={14} style={{ marginLeft: '4px' }} />
            </a>
          </div>

        </div>
      </section>

      {/* ─── 9. SMART ROUTING (Orange) ───────────── */}
      <section className="workflow" ref={wfRef}>
        <div className="wf-left">
          <p className="wf-label">Navigation</p>
          <h2 className="wf-title">Route<br />Smarter.<br />Arrive Safe.</h2>
          <p className="wf-sub">AI-optimized routes that adapt in real time to traffic, incidents, and hazards on your path.</p>
        </div>
        <div className="wf-right">
          <div className="big-circle" style={{ width: 'min(80%,460px)' }}>
            <div className="circle-img">
              <img src="/About Section P1.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 11. PRICING ─────────────────────────── */}
      <section id="pricing" className="pricing" ref={pricingRef}>
        <div className="pricing-header">
          <p className="pricing-label">Access Levels</p>
          <h2 className="pricing-title">Secure Your Node</h2>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card pricing-anim">
            <div className="pricing-badge">Basic</div>
            <h3 className="pricing-tier">Civilian</h3>
            <p className="pricing-price">Free</p>
            <ul className="pricing-features">
              <li><Check size={14} /> Live Traffic Feed</li>
              <li><Check size={14} /> Community Heatmaps</li>
              <li><Check size={14} /> Standard Routing</li>
            </ul>
            <a href="https://app.nerixaai.com/" target="_blank" rel="noopener noreferrer" className="pricing-btn">Select Node</a>
          </div>
          <div className="pricing-card pro pricing-anim">
            <div className="pricing-badge">Pro</div>
            <h3 className="pricing-tier">Fleet Operator</h3>
            <p className="pricing-price">$49<span>/mo</span></p>
            <ul className="pricing-features">
              <li><Check size={14} /> Predictive Hazards</li>
              <li><Check size={14} /> Secure Comms Hub</li>
              <li><Check size={14} /> Advanced Sonar Scans</li>
              <li><Check size={14} /> Priority Support</li>
            </ul>
            <a href="https://buy.stripe.com/test_28EfZbfeX6tX3BR8yL0gw00" target="_blank" rel="noopener noreferrer" className="pricing-btn primary">Initialize</a>
          </div>
          <div className="pricing-card pricing-anim">
            <div className="pricing-badge">Enterprise</div>
            <h3 className="pricing-tier">Command Global</h3>
            <p className="pricing-price">Custom</p>
            <ul className="pricing-features">
              <li><Check size={14} /> Global Node Access</li>
              <li><Check size={14} /> Dedicated Neural Net</li>
              <li><Check size={14} /> Custom Integrations</li>
              <li><Check size={14} /> 24/7 Intel Team</li>
            </ul>
            <button className="pricing-btn" onClick={() => scrollToSection(contactRef)}>Contact Sales</button>
          </div>
        </div>
      </section>

      {/* ─── 12. TESTIMONIALS ────────────────────── */}
      <section className="testimonials" ref={testRef}>
        <div className="test-header">
           <div className="test-scan-line" />
           <p className="test-label">Decrypted Audio Logs · Field Reports</p>
           <h2 className="test-title">Operative Feedback</h2>
        </div>
        <div className="test-track">
          {[
            { tag: "VERIFIED SYS", quote: "The predictive routing saved our fleet multiple times. The neural hazard detection operates with terrifying precision.", name: "Elena Rostova" },
            { tag: "AI LOG", quote: "It completely transformed how we view road logistics. Zero blind spots. Absolute road dominance.", name: "Marcus Vance" },
            { tag: "ENCRYPTED", quote: "A critical layer of infrastructure. Once you sync with the network, driving blind feels primitive.", name: "Dr. Aris Thorne" }
          ].map((item, i) => (
             <div key={i} className={`test-card test-anim c${i}`}>
                <div className="card-topline">
                   <div className="card-dots"><span/><span/><span/></div>
                   <div className="card-tag">{item.tag}</div>
                </div>
                <div className="test-quote">"{item.quote}"</div>
                <div className="test-footer">
                   <div className="test-name">{item.name}</div>
                   <div className="test-verified"><CheckCircle size={14} /></div>
                </div>
             </div>
          ))}
        </div>
      </section>

      {/* ─── 13. CONTACT ─────────────────────────── */}
      <section id="contact" className="contact-sec" ref={contactRef}>
        <div className="contact-grid">
          <div className="contact-info contact-anim">
            <p className="contact-label">Secure Channel</p>
            <h2 className="contact-title">Establish<br />Connection</h2>
            <p className="contact-sub">Direct access to the Nerixa intelligence hub. Enter your credentials and frequency below.</p>
            
            <div className="contact-nodes">
              <div className="c-node">
                <span className="c-dot online" />
                <div>
                  <h4>Primary HQ</h4>
                  <p>108 Polk St, San Francisco, CA 94102</p>
                  <p>+1 415-622-4842 · help@nerixaai.com</p>
                </div>
              </div>
            </div>

            <div className="contact-tech-box">
               <div className="tech-line" />
               <div className="tech-line" />
               <div className="tech-line" />
               <span className="tech-label">ENCRYPTION: RSA-2048</span>
            </div>
          </div>

          <div className="contact-box contact-anim">
             <div className="form-header">
               <span className="blink-dot" /> TRANSMISSION TERMINAL
             </div>
             
             {submitStatus === 'success' ? (
               <div className="success-message" style={{ padding: '2rem', textAlign: 'center', color: '#3ecc5f' }}>
                 <div style={{ marginBottom: '1rem' }}><CheckCircle size={40} /></div>
                 <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>TRANSMISSION RECEIVED</h4>
                 <p style={{ color: '#888', fontSize: '0.9rem' }}>Your operative data has been securely logged. Awaiting further commands.</p>
                 <button 
                   onClick={() => setSubmitStatus('idle')} 
                   style={{ marginTop: '1.5rem', background: 'transparent', border: '1px solid #333', color: '#fff', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
                 >
                   NEW TRANSMISSION
                 </button>
               </div>
             ) : (
               <form className="contact-form" onSubmit={handleFormSubmit}>
                 <div className="input-group">
                   <input type="text" name="name" placeholder="OPERATIVE NAME" required />
                 </div>
                 <div className="input-group">
                   <input type="email" name="email" placeholder="SECURE EMAIL" required />
                 </div>
                 <div className="input-group">
                   <textarea name="message" placeholder="ENCRYPTED MESSAGE..." rows={5} required></textarea>
                 </div>
                <div className="input-group contact-honeypot" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="turnstile-wrap">
                  <p className="turnstile-note">Protected by Google reCAPTCHA v3.</p>
                  <div ref={captchaBadgeHostRef} className="captcha-badge-host" />
                </div>
                 <button type="submit" className="contact-submit" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'ENCRYPTING...' : 'INITIATE TRANSMISSION'}</span>
                    <div className="btn-arrow">{isSubmitting ? '...' : <ArrowRight size={16} />}</div>
                 </button>
                 {submitStatus === 'error' && (
                   <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '1rem', textAlign: 'center' }}>
                     Error: Transmission failed. Please complete the verification challenge and try again.
                   </p>
                 )}
               </form>
             )}
          </div>
        </div>
      </section>
    </>
  );
}
