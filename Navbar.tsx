import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  scrolled?: boolean;
  scrollToSection?: (ref: React.RefObject<HTMLElement | null>) => void;
  refs?: {
    liveMapRef: React.RefObject<HTMLElement | null>;
    sbRef: React.RefObject<HTMLElement | null>;
    aiRef: React.RefObject<HTMLElement | null>;
    pricingRef: React.RefObject<HTMLElement | null>;
    contactRef: React.RefObject<HTMLElement | null>;
  };
}

const DARK_ROUTES = ['/privacy', '/terms'];

export default function Navbar({ scrolled: externalScrolled, scrollToSection, refs }: NavbarProps) {
  const [internalScrolled, setInternalScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isDarkPage = DARK_ROUTES.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setInternalScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = externalScrolled ?? internalScrolled;

  const NavLinks = () => (
    <>
      <Link to="/" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }}>HOME</Link>
      {location.pathname === '/' && scrollToSection && refs ? (
        <>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection(refs.liveMapRef); setMobileMenuOpen(false); }}>LIVE FEED</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection(refs.sbRef); setMobileMenuOpen(false); }}>PLATFORM</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection(refs.pricingRef); setMobileMenuOpen(false); }}>PRICING</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection(refs.contactRef); setMobileMenuOpen(false); }}>CONTACT</a>
        </>
      ) : (
        <>
          <Link to="/#live-feed" onClick={() => setMobileMenuOpen(false)}>LIVE FEED</Link>
          <Link to="/#platform" onClick={() => setMobileMenuOpen(false)}>PLATFORM</Link>
          <Link to="/#pricing" onClick={() => setMobileMenuOpen(false)}>PRICING</Link>
          <Link to="/#contact" onClick={() => setMobileMenuOpen(false)}>CONTACT</Link>
        </>
      )}
    </>
  );

  const navClasses = [
    isScrolled ? 'nav-scrolled' : '',
    mobileMenuOpen ? 'nav-open' : '',
    isDarkPage ? 'nav-dark' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <nav className={navClasses}>
        <div className="nav-logo">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src="/Logo.png" alt="NERIXA Logo" className="nav-logo-img" />
          </Link>
        </div>

        <div className="nav-center desktop-only">
          <NavLinks />
        </div>

        <div className="nav-right">
          <span className="node-status desktop-only">SECURE NODE :: ONLINE</span>
          <Link to="/access" className="btn-signup desktop-only">
            NERIXAAI PLATFORM <ArrowRight size={16} style={{ marginLeft: '4px' }} />
          </Link>
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className={isDarkPage ? 'mobile-menu mobile-menu-dark' : 'mobile-menu'}>
          <div className="mobile-links">
            <NavLinks />
            <Link to="/access" className="mobile-access-btn" onClick={() => setMobileMenuOpen(false)}>
              NERIXAAI PLATFORM <ArrowRight size={18} style={{ marginLeft: '6px' }} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
