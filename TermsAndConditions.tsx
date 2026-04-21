import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';

const TermsAndConditions = () => {
  useEffect(() => {

    document.body.style.background = '#0a0a0a';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <div style={{ backgroundColor: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '120px 24px 80px', lineHeight: '1.75' }}>

        <Link
          to="/"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            marginBottom: '48px', color: '#00c2ff', textDecoration: 'none',
            fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em',
            textTransform: 'uppercase', border: '1px solid rgba(0,194,255,0.2)',
            padding: '0.5rem 1.2rem', borderRadius: '100px',
            background: 'rgba(0,194,255,0.06)', transition: 'background 0.2s',
          }}
        >
          ← Back to Home
        </Link>

        <div style={{
          display: 'inline-block', padding: '4px 14px', borderRadius: '100px',
          background: 'rgba(0,194,255,0.1)', border: '1px solid rgba(0,194,255,0.2)',
          color: '#00c2ff', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.15em',
          textTransform: 'uppercase', marginBottom: '24px',
        }}>
          Legal
        </div>

        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', marginBottom: '8px', lineHeight: 1.1 }}>
          Terms and Conditions
        </h1>
        <p style={{ color: '#555', fontSize: '0.85rem', marginBottom: '48px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '32px' }}>
          Last updated: April 17, 2026
        </p>

        <p>Please read these terms and conditions carefully before using Our Service.</p>

        <h2 style={h2Style}>Interpretation and Definitions</h2>
        <h3 style={h3Style}>Interpretation</h3>
        <p>The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>

        <h3 style={h3Style}>Definitions</h3>
        <p>For the purposes of these Terms and Conditions:</p>
        <ul style={ulStyle}>
          <li><strong style={strongStyle}>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party.</li>
          <li><strong style={strongStyle}>Country</strong> refers to: Alabama, United States</li>
          <li><strong style={strongStyle}>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in these Terms and Conditions) refers to NerixaAI.</li>
          <li><strong style={strongStyle}>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
          <li><strong style={strongStyle}>Service</strong> refers to the Website.</li>
          <li><strong style={strongStyle}>Terms and Conditions</strong> (also referred to as "Terms") means these Terms and Conditions that govern Your access to and use of the Service.</li>
          <li><strong style={strongStyle}>Third-Party Social Media Service</strong> means any services or content provided by a third party.</li>
          <li><strong style={strongStyle}>Website</strong> refers to NerixaAI, accessible from <a href="https://nerixaai.com/" rel="external nofollow noopener" target="_blank" style={linkStyle}>https://nerixaai.com/</a></li>
          <li><strong style={strongStyle}>You</strong> means the individual accessing or using the Service.</li>
        </ul>

        <h2 style={h2Style}>Acknowledgment</h2>
        <p>These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company.</p>
        <p>By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.</p>

        <h2 style={h2Style}>Links to Other Websites</h2>
        <p>Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.</p>
        <p>The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services.</p>

        <h2 style={h2Style}>Termination</h2>
        <p>We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.</p>

        <h2 style={h2Style}>Limitation of Liability</h2>
        <p>Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms shall be limited to 100 USD if You haven't purchased anything through the Service.</p>

        <h2 style={h2Style}>"AS IS" and "AS AVAILABLE" Disclaimer</h2>
        <p>The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind.</p>

        <h2 style={h2Style}>Governing Law</h2>
        <p>The laws of the Country, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service.</p>

        <h2 style={h2Style}>Disputes Resolution</h2>
        <p>If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.</p>

        <h2 style={h2Style}>Changes to These Terms and Conditions</h2>
        <p>We reserve the right, at Our sole discretion, to modify or replace these Terms at any time.</p>

        <h2 style={h2Style}>Contact Us</h2>
        <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
        <ul style={ulStyle}>
          <li>By email: <a href="mailto:help@nerixaai.com" style={linkStyle}>help@nerixaai.com</a></li>
          <li>By visiting: <a href="https://nerixaai.com/" rel="external nofollow noopener" target="_blank" style={linkStyle}>https://nerixaai.com/</a></li>
          <li>By phone: +1 415-622-4842</li>
          <li>By mail: 108 Polk St, San Francisco, CA 94102, United States</li>
        </ul>
      </div>
    </div>
  );
};

const h2Style: React.CSSProperties = {
  fontSize: '1.4rem', fontWeight: 800, color: '#fff',
  marginTop: '48px', marginBottom: '16px', letterSpacing: '-0.02em',
  paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)',
};
const h3Style: React.CSSProperties = {
  fontSize: '1.05rem', fontWeight: 700, color: '#ccc',
  marginTop: '28px', marginBottom: '10px',
};
const ulStyle: React.CSSProperties = {
  paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px',
};
const strongStyle: React.CSSProperties = { color: '#fff', fontWeight: 700 };
const linkStyle: React.CSSProperties = { color: '#00c2ff', textDecoration: 'none' };

export default TermsAndConditions;
