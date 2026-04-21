import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';

const PrivacyPolicy = () => {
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
          Privacy Policy
        </h1>
        <p style={{ color: '#555', fontSize: '0.85rem', marginBottom: '48px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '32px' }}>
          Last updated: April 17, 2026
        </p>

        <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
        <p>We use Your Personal Data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>

        <h2 style={h2Style}>Interpretation and Definitions</h2>
        <h3 style={h3Style}>Interpretation</h3>
        <p>The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>

        <h3 style={h3Style}>Definitions</h3>
        <p>For the purposes of this Privacy Policy:</p>
        <ul style={ulStyle}>
          <li><strong style={strongStyle}>Account</strong> means a unique account created for You to access our Service or parts of our Service.</li>
          <li><strong style={strongStyle}>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
          <li><strong style={strongStyle}>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Privacy Policy) refers to NerixaAI.</li>
          <li><strong style={strongStyle}>Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.</li>
          <li><strong style={strongStyle}>Country</strong> refers to: Alaska, United States</li>
          <li><strong style={strongStyle}>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
          <li><strong style={strongStyle}>Personal Data</strong> (or "Personal Information") is any information that relates to an identified or identifiable individual.</li>
          <li><strong style={strongStyle}>Service</strong> refers to the Website.</li>
          <li><strong style={strongStyle}>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company.</li>
          <li><strong style={strongStyle}>Usage Data</strong> refers to data collected automatically.</li>
          <li><strong style={strongStyle}>Website</strong> refers to NerixaAI, accessible from <a href="https://nerixaai.com" rel="external nofollow noopener" target="_blank" style={linkStyle}>https://nerixaai.com</a>.</li>
          <li><strong style={strongStyle}>You</strong> means the individual accessing or using the Service.</li>
        </ul>

        <h2 style={h2Style}>Collecting and Using Your Personal Data</h2>
        <h3 style={h3Style}>Types of Data Collected</h3>
        <h4 style={h4Style}>Personal Data</h4>
        <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You.</p>

        <h4 style={h4Style}>Usage Data</h4>
        <p>Usage Data is collected automatically when using the Service.</p>
        <p>Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>

        <h4 style={h4Style}>Tracking Technologies and Cookies</h4>
        <p>We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information.</p>

        <h2 style={h2Style}>Disclosure of Your Personal Data</h2>
        <h3 style={h3Style}>Business Transactions</h3>
        <p>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>

        <h3 style={h3Style}>Law Enforcement</h3>
        <p>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities.</p>

        <h2 style={h2Style}>Security of Your Personal Data</h2>
        <p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure.</p>

        <h2 style={h2Style}>Children's Privacy</h2>
        <p>Our Service does not address anyone under the age of 16. We do not knowingly collect personally identifiable information from anyone under the age of 16.</p>

        <h2 style={h2Style}>Changes to this Privacy Policy</h2>
        <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>

        <h2 style={h2Style}>Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, You can contact us:</p>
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
const h4Style: React.CSSProperties = {
  fontSize: '1rem', fontWeight: 700, color: '#aaa',
  marginTop: '20px', marginBottom: '8px',
};
const ulStyle: React.CSSProperties = {
  paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px',
};
const strongStyle: React.CSSProperties = { color: '#fff', fontWeight: 700 };
const linkStyle: React.CSSProperties = { color: '#00c2ff', textDecoration: 'none' };

export default PrivacyPolicy;
