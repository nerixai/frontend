import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiFacebook, SiPinterest, SiX, SiYoutube } from 'react-icons/si';

const Footer = React.forwardRef<HTMLElement>((_, ref) => {
  const socialLinks = [
    {
      label: 'Facebook',
      freq: '0.5Hz',
      href: 'https://www.facebook.com/NerixaAi/',
      icon: <SiFacebook />,
    },
    {
      label: 'X',
      freq: '1.2Hz',
      href: 'https://x.com/NerixaAi',
      icon: <SiX />,
    },
    {
      label: 'Pinterest',
      freq: '84MHz',
      href: 'https://www.pinterest.com/NerixaAi/',
      icon: <SiPinterest />,
    },
    {
      label: 'YouTube',
      freq: '192kHz',
      href: 'https://www.youtube.com/@Nerixa-Ai',
      icon: <SiYoutube />,
    },
    {
      label: 'LinkedIn',
      freq: '48Hz',
      href: 'https://www.linkedin.com/company/nerixa-ai/',
      icon: <FaLinkedinIn />,
    },
  ];

  return (
    <footer className="footer-industrial" ref={ref}>
      <div className="footer-top-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/Logo.png" alt="NERIXA Logo" className="footer-logo-img" />
          </div>
          <p className="footer-desc">
            Next-generation road intelligence. <br />
            Connected. Predictive. Absolute.
          </p>
          <div className="footer-system-box">
            <div className="fs-line"><span>VERSION:</span> <b>v3.0.4-STABLE</b></div>
            <div className="fs-line"><span>UPTIME:</span> <b>99.98%</b></div>
            <div className="fs-line"><span>LATENCY:</span> <b>32ms (GLO)</b></div>
          </div>
        </div>

        <div className="footer-comms">
          <h4>CONNECTION FREQUENCIES</h4>
          <div className="freq-grid">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="freq-link"
              >
                <span className="freq-freq">{link.freq}</span>
                <span className="freq-social">
                  <span className="freq-icon">{link.icon}</span>
                  <span>{link.label}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="fbb-left">
          <span>© 2024-2025 NERIXA AI</span>
          <span className="divider">/</span>
          <Link to="/privacy" className="footer-bottom-link">PRIVACY POLICY</Link>
          <span className="divider">/</span>
          <Link to="/terms" className="footer-bottom-link">TERMS & CONDITIONS</Link>
          <span className="divider">/</span>
          <span>SF HQ: 108 POLK ST, SAN FRANCISCO, CA</span>
        </div>
        <div className="fbb-right">
          <div className="status-terminal">
             <div className="st-dot" />
             SYSTEMS OPERATIONAL :: ALL NODES SYNCED
          </div>
        </div>
      </div>

      <div className="footer-giant-outline">NERIXA</div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
