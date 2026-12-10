import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../lib/analytics';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

export default function KolkataCtaBanner() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    agreed: false,
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field) => (e) => {
    const value = field === 'agreed' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in your Name, Email, and Message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.agreed) {
      setStatus('error');
      setErrorMsg('Please agree to the Privacy Policy to continue.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const submissionTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const companyName = form.company.trim();
    const phone = form.phone.trim();
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

    try {
      const emailRes = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          companyName,
          company: companyName,
          email,
          phone,
          projectType: 'Quick Contact Inquiry (Kolkata CTA)',
          message,
          submittedAt: submissionTime,
          source: 'Kolkata CTA Contact Form',
          pageUrl,
        }),
      });

      if (!emailRes.ok) {
        throw new Error(`SMTP endpoint returned ${emailRes.status}`);
      }

      if (GOOGLE_SCRIPT_URL) {
        const scriptPayload = new URLSearchParams();
        scriptPayload.append('name', name);
        scriptPayload.append('companyName', companyName);
        scriptPayload.append('email', email);
        scriptPayload.append('phone', phone);
        scriptPayload.append('message', message);
        scriptPayload.append('projectType', 'Quick Contact Inquiry (Kolkata CTA)');
        scriptPayload.append('submittedAt', submissionTime);

        fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: scriptPayload.toString(),
        }).catch(() => {});
      }

      trackEvent('generate_lead', { form_name: 'kolkata_cta_form' });
      setStatus('success');
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: '',
        agreed: false,
      });
    } catch {
      setStatus('error');
      setErrorMsg('Unable to send message right now. Please try again or email novadesk.site@gmail.com.');
    }
  };

  return (
    <div className="nd-kolkata-cta-outer">
      <style>{`
        .nd-kolkata-cta-outer {
          background: #FFFFFF;
          padding: 0 0 56px 0;
        }
        .nd-kolkata-cta {
          position: relative;
          overflow: hidden;
          background: linear-gradient(95deg, #090642 0%, #1B16BD 38%, #2E29FF 76%, #4540FF 100%);
          padding: 88px 0;
          color: #FFFFFF;
          text-align: left;
          font-family: 'Plus Jakarta Sans', 'Space Grotesk', sans-serif;
        }
        .nd-kolkata-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(9, 6, 66, 0.94) 0%,
            rgba(22, 18, 165, 0.84) 42%,
            rgba(29, 44, 215, 0.62) 72%,
            rgba(26, 70, 232, 0.45) 100%
          );
          pointer-events: none;
          z-index: 1;
        }
        .nd-kolkata-cta::after {
          content: '';
          position: absolute;
          top: -90px;
          left: 44%;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
        }
        .nd-kolkata-cta-skyline {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          pointer-events: none;
          z-index: 0;
          mix-blend-mode: luminosity;
          opacity: 0.55;
          filter: contrast(1.12);
        }
        .nd-kolkata-cta-inner {
          max-width: 1640px;
          margin: 0 auto;
          padding: 0 36px;
          position: relative;
          z-index: 2;
          box-sizing: border-box;
        }
        .nd-kolkata-cta-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
          gap: 56px;
          align-items: center;
        }
        .nd-kolkata-cta-content {
          max-width: 620px;
        }
        .nd-kolkata-cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.78);
          margin-bottom: 16px;
        }
        .nd-kolkata-cta-eyebrow::after {
          content: '';
          width: 48px;
          height: 1px;
          background: rgba(255, 255, 255, 0.42);
        }
        .nd-kolkata-cta-h2 {
          font-size: clamp(32px, 3.8vw, 46px);
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.12;
          letter-spacing: -0.9px;
          margin: 0 0 16px 0 !important;
        }
        .nd-kolkata-cta-h2 span {
          color: #8E9BFF;
        }
        .nd-kolkata-cta-sub {
          font-size: 15.5px;
          line-height: 1.62;
          color: rgba(255, 255, 255, 0.84);
          margin: 0 0 26px 0 !important;
          max-width: 540px;
        }
        .nd-kolkata-cta-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .nd-kolkata-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 24px;
          border-radius: 9999px;
          background: #FFFFFF;
          color: #1B15D4 !important;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 12px 28px rgba(6, 9, 24, 0.25);
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }
        .nd-kolkata-btn-primary:hover {
          transform: translateY(-2px);
          background: #F4F6FF;
          box-shadow: 0 16px 34px rgba(6, 9, 24, 0.35);
        }
        .nd-kolkata-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 22px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.36);
          color: #FFFFFF !important;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          backdrop-filter: blur(8px);
          transition: transform 0.22s ease, background 0.22s ease, border-color 0.22s ease;
        }
        .nd-kolkata-btn-secondary:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.16);
          border-color: rgba(255, 255, 255, 0.7);
        }
        .nd-kolkata-cta-features {
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .nd-kolkata-feature {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nd-kolkata-feature-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          flex-shrink: 0;
        }
        .nd-kolkata-feature-text strong {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
        }
        .nd-kolkata-feature-text span {
          display: block;
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.72);
          margin-top: 2px;
          line-height: 1.3;
        }

        /* ── Glassmorphic Transparent Contact Form ── */
        .nd-kolkata-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .nd-kolkata-form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }
        .nd-kolkata-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .nd-kolkata-label {
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
          letter-spacing: 0.01em;
        }
        .nd-kolkata-input,
        .nd-kolkata-textarea {
          width: 100%;
          box-sizing: border-box;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.22);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 6px;
          padding: 13px 15px;
          font-size: 14.5px;
          font-family: inherit;
          color: #FFFFFF;
          outline: none;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .nd-kolkata-textarea {
          min-height: 118px;
          resize: vertical;
        }
        .nd-kolkata-input::placeholder,
        .nd-kolkata-textarea::placeholder {
          color: rgba(255, 255, 255, 0.72);
        }
        .nd-kolkata-input:focus,
        .nd-kolkata-textarea:focus {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.65);
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.14);
        }
        .nd-kolkata-consent {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.88);
          cursor: pointer;
          user-select: none;
        }
        .nd-kolkata-consent input[type="checkbox"] {
          appearance: none;
          -webkit-appearance: none;
          width: 17px;
          height: 17px;
          margin-top: 2px;
          border-radius: 4px;
          border: 1.5px solid rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.08);
          cursor: pointer;
          flex-shrink: 0;
          position: relative;
          transition: background 0.18s ease, border-color 0.18s ease;
        }
        .nd-kolkata-consent input[type="checkbox"]:checked {
          background: #FFFFFF;
          border-color: #FFFFFF;
        }
        .nd-kolkata-consent input[type="checkbox"]:checked::after {
          content: '';
          position: absolute;
          left: 5px;
          top: 1px;
          width: 4px;
          height: 9px;
          border: solid #1B15D4;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
        .nd-kolkata-consent a {
          color: #FFFFFF;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .nd-kolkata-submit-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .nd-kolkata-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 6px;
          border: none;
          background: #FFFFFF;
          color: #0B1235;
          font-size: 15px;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          box-shadow: 0 10px 26px rgba(6, 9, 24, 0.22);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .nd-kolkata-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          background: #F3F6FF;
          box-shadow: 0 14px 32px rgba(6, 9, 24, 0.32);
        }
        .nd-kolkata-submit-btn:disabled {
          opacity: 0.72;
          cursor: not-allowed;
        }
        .nd-kolkata-form-msg {
          font-size: 13.5px;
          font-weight: 600;
          padding: 10px 14px;
          border-radius: 6px;
          backdrop-filter: blur(8px);
        }
        .nd-kolkata-form-msg--error {
          background: rgba(239, 68, 68, 0.22);
          border: 1px solid rgba(252, 165, 165, 0.45);
          color: #FEE2E2;
        }
        .nd-kolkata-form-msg--success {
          background: rgba(16, 185, 129, 0.22);
          border: 1px solid rgba(110, 231, 183, 0.45);
          color: #ECFDF5;
        }

        @media (max-width: 1080px) {
          .nd-kolkata-cta { padding: 72px 0; }
          .nd-kolkata-cta-inner { padding: 0 24px; }
          .nd-kolkata-cta-grid { grid-template-columns: 1fr; gap: 40px; }
          .nd-kolkata-cta-content { max-width: 100%; }
          .nd-kolkata-cta-skyline { opacity: 0.45; }
        }
        @media (max-width: 720px) {
          .nd-kolkata-cta { padding: 44px 0 48px 0; }
          .nd-kolkata-cta::before {
            background: linear-gradient(180deg, rgba(6, 9, 24, 0.92) 0%, rgba(16, 22, 110, 0.86) 60%, rgba(18, 36, 150, 0.82) 100%);
          }
          .nd-kolkata-cta-inner { padding: 0 18px; }
          .nd-kolkata-cta-content { display: none; }
          .nd-kolkata-form-row { grid-template-columns: 1fr; gap: 14px; }
          .nd-kolkata-submit-btn { width: 100%; }
          .nd-kolkata-cta-skyline { object-position: 75% center; opacity: 0.35; }
        }
      `}</style>
      <section className="nd-kolkata-cta">
        <img
          src="/images/kolkata-skyline.webp"
          alt="Kolkata landmarks panorama — Victoria Memorial, Howrah Bridge, Dakshineswar Temple, St. Paul's Cathedral, and Prinsep Ghat"
          width="1941"
          height="544"
          className="nd-kolkata-cta-skyline"
          loading="lazy"
          decoding="async"
        />
        <div className="nd-kolkata-cta-inner">
          <div className="nd-kolkata-cta-grid">
            <div className="nd-kolkata-cta-content">
              <div className="nd-kolkata-cta-eyebrow">Get In Touch</div>
              <h2 className="nd-kolkata-cta-h2">
                Get in Touch with<br />
                <span>NovaDesk</span> Engineering
              </h2>
              <p className="nd-kolkata-cta-sub">
                Whether you need a custom web platform, SaaS architecture, mobile app, or enterprise AI system — NovaDesk is your trusted engineering partner in Greater Kolkata.
              </p>

              <div className="nd-kolkata-cta-actions">
                <a href="tel:+917870142813" className="nd-kolkata-btn-primary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call +91 787 014 2813
                </a>
                <a href="mailto:novadesk.site@gmail.com" className="nd-kolkata-btn-secondary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  novadesk.site@gmail.com
                </a>
              </div>

              <div className="nd-kolkata-cta-features">
                <div className="nd-kolkata-feature">
                  <div className="nd-kolkata-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <div className="nd-kolkata-feature-text">
                    <strong>Quick Response</strong>
                    <span>Same-day replies</span>
                  </div>
                </div>
                <div className="nd-kolkata-feature">
                  <div className="nd-kolkata-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div className="nd-kolkata-feature-text">
                    <strong>Expert Guidance</strong>
                    <span>Founder-led scoping</span>
                  </div>
                </div>
                <div className="nd-kolkata-feature">
                  <div className="nd-kolkata-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="nd-kolkata-feature-text">
                    <strong>Kolkata &amp; Global</strong>
                    <span>Greater Kolkata, WB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Glassmorphic Transparent Contact Form */}
            <form className="nd-kolkata-form" onSubmit={handleSubmit} noValidate>
              <div className="nd-kolkata-form-row">
                <div className="nd-kolkata-field">
                  <label htmlFor="nd-cta-name" className="nd-kolkata-label">Name*</label>
                  <input
                    id="nd-cta-name"
                    type="text"
                    className="nd-kolkata-input"
                    placeholder="Enter your Name"
                    value={form.name}
                    onChange={handleChange('name')}
                    required
                  />
                </div>
                <div className="nd-kolkata-field">
                  <label htmlFor="nd-cta-company" className="nd-kolkata-label">Company</label>
                  <input
                    id="nd-cta-company"
                    type="text"
                    className="nd-kolkata-input"
                    placeholder="Enter your Company Name"
                    value={form.company}
                    onChange={handleChange('company')}
                  />
                </div>
              </div>

              <div className="nd-kolkata-form-row">
                <div className="nd-kolkata-field">
                  <label htmlFor="nd-cta-email" className="nd-kolkata-label">Email*</label>
                  <input
                    id="nd-cta-email"
                    type="email"
                    className="nd-kolkata-input"
                    placeholder="Enter your Email"
                    value={form.email}
                    onChange={handleChange('email')}
                    required
                  />
                </div>
                <div className="nd-kolkata-field">
                  <label htmlFor="nd-cta-phone" className="nd-kolkata-label">Phone Number</label>
                  <input
                    id="nd-cta-phone"
                    type="tel"
                    className="nd-kolkata-input"
                    placeholder="Enter your Phone Number"
                    value={form.phone}
                    onChange={handleChange('phone')}
                  />
                </div>
              </div>

              <div className="nd-kolkata-field">
                <label htmlFor="nd-cta-message" className="nd-kolkata-label">Message*</label>
                <textarea
                  id="nd-cta-message"
                  className="nd-kolkata-textarea"
                  placeholder="Enter the Message"
                  value={form.message}
                  onChange={handleChange('message')}
                  required
                />
              </div>

              <label className="nd-kolkata-consent">
                <input
                  type="checkbox"
                  checked={form.agreed}
                  onChange={handleChange('agreed')}
                />
                <span>
                  I confirm, I have read and agree to NovaDesk&apos;s{' '}
                  <Link to="/privacy-policy">Privacy Policy</Link> and consent to sharing my information.
                </span>
              </label>

              {status === 'error' && errorMsg && (
                <div className="nd-kolkata-form-msg nd-kolkata-form-msg--error" role="alert">
                  {errorMsg}
                </div>
              )}

              {status === 'success' && (
                <div className="nd-kolkata-form-msg nd-kolkata-form-msg--success" role="status">
                  Thank you! Your message has been received — our engineering team will reply within 1 working day.
                </div>
              )}

              <div className="nd-kolkata-submit-row">
                <button
                  type="submit"
                  className="nd-kolkata-submit-btn"
                  disabled={status === 'submitting'}
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Contact Us'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
