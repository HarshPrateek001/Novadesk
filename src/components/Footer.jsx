import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitLeadPayload } from '../services/novaAiService';
import { trackEvent } from '../lib/analytics';

const GOOGLE_SCRIPT_FALLBACK = "https://script.google.com/macros/s/AKfycby5JEjLhCyXvkxfKEu05WEbN9HlSRs4USuCQTudEygl7Cy_3YCN1zcD3E5f5DGKUpMY/exec";

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const XIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const ChevronRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const LogoIconWhite = () => (
  <svg 
    width="40" 
    height="28" 
    viewBox="-14 -14 196 140" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    <g transform="translate(-24 -44)">
      <path d="M24 44H54L134 156H104Z" fill="#8F8CFF" />
      <rect x="24" y="44" width="24" height="112" fill="#FFFFFF" />
      <path fillRule="evenodd" clipRule="evenodd" d="M110 44H130C168 44 192 68 192 100C192 132 168 156 130 156H110Z M134 68H136C154 68 168 82 168 100C168 118 154 132 136 132H134Z" fill="#FFFFFF" />
      <path d="M151 86Q153.24 97.76 165 100Q153.24 102.24 151 114Q148.76 102.24 137 100Q148.76 97.76 151 86Z" fill="#8F8CFF" />
    </g>
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    const leadPayload = {
      name: 'Footer Insights Subscriber',
      email: cleanEmail,
      scope: 'Footer Insights Subscription',
      source: 'Footer Stay Updated Card',
      budget: 'N/A',
      timeline: 'Newsletter'
    };

    try {
      const result = await submitLeadPayload(leadPayload);

      if (!result?.backendSuccess && !import.meta.env.VITE_GOOGLE_SCRIPT_URL) {
        try {
          const payload = new URLSearchParams();
          payload.append('name', leadPayload.name);
          payload.append('email', leadPayload.email);
          payload.append('scope', leadPayload.scope);
          payload.append('source', leadPayload.source);
          payload.append('submittedAt', new Date().toISOString());

          await fetch(GOOGLE_SCRIPT_FALLBACK, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: payload.toString()
          });
        } catch (scriptErr) {
          console.warn('[Footer Insights] Fallback script sync warning:', scriptErr);
        }
      }

      setStatus('success');
      setEmail('');
      trackEvent('newsletter_signup', { form_location: 'footer_insights' });
    } catch (err) {
      console.error('[Footer Insights] Subscription error:', err);
      setStatus('error');
      setErrorMsg('Unable to subscribe right now. Please try again.');
    }
  };

  return (
    <footer className="nd-footer">
      <style>{`
        .nd-footer {
          background: #2E29FF;
          color: #ffffff;
          padding: 72px 0 0 0;
          font-family: 'Space Grotesk', sans-serif;
          position: relative;
          z-index: 20;
          overflow: hidden;
        }
        .nd-footer *,
        .nd-footer *::before,
        .nd-footer *::after {
          box-sizing: border-box;
        }
        .nd-footer-container {
          max-width: 1640px;
          margin: 0 auto;
          padding: 0 36px;
        }
        .nd-footer-top {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: 1.55fr 1.05fr 0.9fr 1.2fr 1.35fr;
          gap: 24px;
          align-items: start;
          padding-bottom: 44px;
        }
        .nd-footer-logo-area {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .nd-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #ffffff;
        }
        .nd-footer-brand-text {
          font-size: 25px;
          font-weight: 900;
          letter-spacing: -1px;
          text-transform: uppercase;
        }
        .nd-footer-tagline {
          font-size: 16.5px;
          font-weight: 700;
          line-height: 1.35;
          color: #ffffff;
          margin: 2px 0 0 0;
          max-width: 310px;
        }
        .nd-footer-tagline span {
          color: #C7D2FE;
        }
        .nd-footer-desc {
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.88);
          max-width: 320px;
          font-weight: 400;
          margin: 0;
        }
        .nd-footer-socials {
          display: flex;
          gap: 10px;
          margin-top: 6px;
        }
        .nd-footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.16);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition: all 0.25s;
          text-decoration: none;
        }
        .nd-footer-social-btn:hover {
          background: #ffffff;
          color: #2E29FF;
          transform: translateY(-2px);
        }
        .nd-footer-social-btn:focus-visible {
          outline: 2px solid #C7D2FE;
          outline-offset: 2px;
        }

        .nd-footer-col h4 {
          font-size: 13.5px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.4px;
          margin: 0 0 18px 0;
        }
        .nd-footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .nd-footer-links a {
          color: rgba(255, 255, 255, 0.88);
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 2px 0;
          transition: color 0.2s, transform 0.2s;
        }
        .nd-footer-links a svg {
          opacity: 0.6;
          flex-shrink: 0;
          transition: transform 0.2s, opacity 0.2s;
        }
        .nd-footer-links a:hover {
          color: #C7D2FE;
        }
        .nd-footer-links a:hover svg {
          opacity: 1;
          transform: translateX(3px);
        }
        .nd-footer-links a:focus-visible {
          outline: 2px solid #C7D2FE;
          outline-offset: 2px;
        }

        /* ── CONTACT US ICON LIST ── */
        .nd-footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .nd-footer-contact-row {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: #ffffff;
          transition: transform 0.2s ease;
        }
        .nd-footer-contact-row:hover {
          transform: translateX(2px);
        }
        .nd-footer-contact-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #2E29FF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 16px rgba(10, 10, 46, 0.16);
        }
        .nd-footer-contact-main {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.3;
          word-break: break-word;
        }
        .nd-footer-contact-row:hover .nd-footer-contact-main {
          color: #C7D2FE;
        }
        .nd-footer-contact-sub {
          display: block;
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.35;
        }

        /* ── RIGHT INSIGHTS CARD ── */
        .nd-footer-card {
          background: rgba(10, 10, 46, 0.28);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 20px;
          padding: 28px 24px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 16px 36px rgba(10, 10, 46, 0.2);
          display: flex;
          flex-direction: column;
        }
        .nd-footer-card-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #2E29FF;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          box-shadow: 0 6px 16px rgba(10, 10, 46, 0.16);
        }
        .nd-footer-card h5 {
          font-size: 18px;
          font-weight: 800;
          line-height: 1.3;
          color: #ffffff;
          margin: 0 0 10px 0 !important;
        }
        .nd-footer-card h5 span {
          color: #C7D2FE;
        }
        .nd-footer-card p {
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.82);
          margin: 0 0 24px 0 !important;
        }
        .nd-footer-form {
          display: flex;
          align-items: center;
          background: rgba(10, 10, 46, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 9999px;
          padding: 5px 5px 5px 16px;
          gap: 10px;
          height: 46px;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .nd-footer-form:focus-within {
          border-color: rgba(255, 255, 255, 0.5);
          background: rgba(10, 10, 46, 0.58);
        }
        .nd-footer-form-mail {
          color: rgba(255, 255, 255, 0.55);
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .nd-footer-form input {
          flex: 1;
          min-width: 0;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 13px;
          font-family: inherit;
        }
        .nd-footer-form input::placeholder {
          color: rgba(255, 255, 255, 0.62);
        }
        .nd-footer-form button {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: #FFFFFF;
          color: #2E29FF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .nd-footer-form button:hover {
          transform: scale(1.06);
          background: #E0E7FF;
        }
        .nd-footer-form-msg {
          margin-top: 8px;
          font-size: 12px;
          color: #C7D2FE;
          font-weight: 600;
        }

        /* ── GIANT WATERMARK (Unchanged) ── */
        .nd-footer-watermark-wrap {
          position: relative;
          z-index: 1;
          width: 100%;
          text-align: center;
          overflow: hidden;
          pointer-events: none;
        }
        .nd-footer-watermark {
          display: inline-block;
          position: relative;
          box-sizing: border-box;
          pointer-events: auto;
          font-size: clamp(30px, 12.5vw, 240px);
          font-weight: 900;
          white-space: nowrap;
          max-width: 100%;
          padding: 20px 0 6px 0;
          text-align: center;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          letter-spacing: 0px;
          line-height: 0.94;
          user-select: none;
          font-family: inherit;
          cursor: pointer;
          transition: transform 0.7s cubic-bezier(0.25, 0.8, 0.25, 1);
          transform: translateY(0);
        }
        .nd-footer-watermark::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          box-sizing: border-box;
          padding: 20px 0 6px 0;
          pointer-events: none;
          color: rgba(255, 255, 255, 0.92);
          -webkit-text-fill-color: currentColor;
          text-shadow:
            0 0 28px rgba(255, 255, 255, 0.55),
            0 0 64px rgba(165, 180, 252, 0.45);
          -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 0.15) 100%);
          mask-image: linear-gradient(180deg, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 0.15) 100%);
          opacity: 0;
          transition: opacity 0.65s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .nd-footer-watermark:hover {
          transform: translateY(-5px);
        }
        .nd-footer-watermark:hover::after {
          opacity: 1;
        }

        /* ── BOTTOM BAR ── */
        .nd-footer-bottom {
          position: relative;
          z-index: 10;
          background: #1914b8;
          padding: 22px 0;
        }
        .nd-footer-bottom-inner {
          max-width: 1640px;
          margin: 0 auto;
          padding: 0 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .nd-footer-copy {
          font-size: 13.5px;
          color: #ffffff;
          font-weight: 500;
        }
        .nd-footer-bottom-links {
          display: flex;
          gap: 24px;
        }
        .nd-footer-bottom-links a {
          color: #ffffff;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nd-footer-bottom-links a:hover {
          color: #C7D2FE;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1200px) {
          .nd-footer-top {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }
          .nd-footer-card {
            grid-column: span 2;
          }
        }
        @media (max-width: 820px) {
          .nd-footer-top {
            grid-template-columns: repeat(2, 1fr);
            gap: 28px;
          }
          .nd-footer-logo-area,
          .nd-footer-card {
            grid-column: span 2;
          }
        }
        @media (max-width: 640px) {
          .nd-footer-top {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .nd-footer-logo-area,
          .nd-footer-card {
            grid-column: span 1;
          }
          .nd-footer-container {
            padding: 0 20px;
          }
          .nd-footer-bottom-inner {
            padding: 0 20px;
            flex-direction: column;
            text-align: center;
          }
          .nd-footer-watermark {
            font-size: 16.5vw;
          }
        }
      `}</style>

      <div className="nd-footer-container">
        {/* Top Blocks: Wide 5-Column Hub */}
        <div className="nd-footer-top">
          {/* Col 1: Identity, Tagline & Socials */}
          <div className="nd-footer-logo-area">
            <Link to="/" className="nd-footer-brand" aria-label="NovaDesk Homepage">
              <LogoIconWhite />
              <span className="nd-footer-brand-text">NOVA<span style={{ color: '#8F8CFF' }}>DESK</span></span>
            </Link>
            <p className="nd-footer-tagline">
              Engineering High-Velocity <span>Digital &amp; AI Systems</span>
            </p>
            <p className="nd-footer-desc">
              Founded by Harsh Prateek, NOVADESK builds scalable web platforms, mobile apps, SaaS architectures, and enterprise AI systems across India and global markets.
            </p>
            <div className="nd-footer-socials" aria-label="NovaDesk Official Social Profiles">
              <a href="https://www.linkedin.com/company/novadesk-solutions/" target="_blank" rel="noopener noreferrer" className="nd-footer-social-btn" aria-label="NovaDesk on LinkedIn"><LinkedInIcon /></a>
              <a href="https://www.instagram.com/novadesk_officials_?igsh=MW5yZGtrbzg5aXNscg==" target="_blank" rel="noopener noreferrer" className="nd-footer-social-btn" aria-label="NovaDesk on Instagram"><InstagramIcon /></a>
              <a href="https://www.facebook.com/share/1BfvnjhFV9/" target="_blank" rel="noopener noreferrer" className="nd-footer-social-btn" aria-label="NovaDesk on Facebook"><FacebookIcon /></a>
              <a href="https://x.com/novasolut" target="_blank" rel="noopener noreferrer" className="nd-footer-social-btn" aria-label="NovaDesk on X"><XIcon /></a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="nd-footer-col">
            <h4>Services</h4>
            <ul className="nd-footer-links">
              <li><Link to="/services/web-development"><span>Web Development</span><ChevronRight /></Link></li>
              <li><Link to="/services/gen-ai-development"><span>Generative AI Engineering</span><ChevronRight /></Link></li>
              <li><Link to="/services/chatbot-development"><span>AI Chatbot Development</span><ChevronRight /></Link></li>
              <li><Link to="/services/saas-development"><span>SaaS &amp; MVP Development</span><ChevronRight /></Link></li>
              <li><Link to="/services/mobile-app-development"><span>Mobile App Development</span><ChevronRight /></Link></li>
              <li><Link to="/services/ecommerce-development"><span>E-Commerce Solutions</span><ChevronRight /></Link></li>
              <li><Link to="/services/ui-ux-design"><span>UI/UX Product Design</span><ChevronRight /></Link></li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="nd-footer-col">
            <h4>Quick Links</h4>
            <ul className="nd-footer-links">
              <li><Link to="/"><span>Home</span><ChevronRight /></Link></li>
              <li><Link to="/forge-ai"><span>FORGE AI</span><ChevronRight /></Link></li>
              <li><Link to="/about-us"><span>About Us</span><ChevronRight /></Link></li>
              <li><Link to="/case-studies"><span>Case Studies</span><ChevronRight /></Link></li>
              <li><Link to="/blog"><span>Blog &amp; Insights</span><ChevronRight /></Link></li>
              <li><Link to="/contact-us"><span>Contact Us</span><ChevronRight /></Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="nd-footer-col">
            <h4>Contact Us</h4>
            <div className="nd-footer-contact-list">
              <a href="tel:+917870142813" className="nd-footer-contact-row" aria-label="Call NovaDesk at +91 787 014 2813">
                <span className="nd-footer-contact-icon"><PhoneIcon /></span>
                <span>
                  <span className="nd-footer-contact-main">+91 787 014 2813</span>
                  <span className="nd-footer-contact-sub">Call us for a quick response</span>
                </span>
              </a>
              <a href="mailto:novadesk.site@gmail.com" className="nd-footer-contact-row" aria-label="Email NovaDesk at novadesk.site@gmail.com">
                <span className="nd-footer-contact-icon"><MailIcon /></span>
                <span>
                  <span className="nd-footer-contact-main">novadesk.site@gmail.com</span>
                  <span className="nd-footer-contact-sub">Drop us an email anytime</span>
                </span>
              </a>
              <div className="nd-footer-contact-row" style={{ cursor: 'default' }}>
                <span className="nd-footer-contact-icon"><MapPinIcon /></span>
                <span>
                  <span className="nd-footer-contact-main">Greater Kolkata, West Bengal</span>
                  <span className="nd-footer-contact-sub">Our head office</span>
                </span>
              </div>
              <Link to="/get-a-free-quote" className="nd-footer-contact-row" aria-label="Request a Free Project Quote">
                <span className="nd-footer-contact-icon"><GlobeIcon /></span>
                <span>
                  <span className="nd-footer-contact-main">novadesk.site</span>
                  <span className="nd-footer-contact-sub">Get a free project quote</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Col 5: Stay Updated With Our Insights */}
          <div className="nd-footer-card">
            <div className="nd-footer-card-icon"><SendIcon /></div>
            <h5>Stay Updated With Our <span>Insights</span></h5>
            <p>Get the latest engineering guides, AI playbooks, and product launches straight to your inbox.</p>
            <form className="nd-footer-form" onSubmit={handleSubscribe}>
              <span className="nd-footer-form-mail" aria-hidden="true"><MailIcon /></span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for insights"
                required
              />
              <button type="submit" aria-label="Subscribe" disabled={status === 'loading'}>
                <ArrowRightIcon />
              </button>
            </form>
            {status === 'success' && (
              <div className="nd-footer-form-msg">Thanks! Confirmation sent to your inbox.</div>
            )}
            {status === 'error' && errorMsg && (
              <div className="nd-footer-form-msg" style={{ color: '#FDA4AF' }}>{errorMsg}</div>
            )}
          </div>
        </div>

        {/* Large Watermark Text */}
        <div className="nd-footer-watermark-wrap" aria-hidden="true">
          <div className="nd-footer-watermark" data-text="NOVADESK">NOVADESK</div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="nd-footer-bottom">
        <div className="nd-footer-bottom-inner">
          <div className="nd-footer-copy">
            &copy; {new Date().getFullYear()} NOVADESK. All rights reserved. Founded by Harsh Prateek.
          </div>
          <div className="nd-footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/contact-us">Get in Touch</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
