import React from 'react';

export default function KolkataCtaBanner() {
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
          padding: 96px 0;
          color: #FFFFFF;
          text-align: left;
          font-family: 'Space Grotesk', sans-serif;
        }
        .nd-kolkata-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(9, 6, 66, 0.96) 0%,
            rgba(22, 18, 165, 0.86) 32%,
            rgba(46, 41, 255, 0.42) 56%,
            rgba(46, 41, 255, 0.14) 80%,
            transparent 100%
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
          opacity: 0.78;
          filter: contrast(1.12);
        }
        .nd-kolkata-cta-inner {
          max-width: 1640px;
          margin: 0 auto;
          padding: 0 36px;
          position: relative;
          z-index: 2;
        }
        .nd-kolkata-cta-content {
          max-width: 630px;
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
          font-size: clamp(32px, 4vw, 46px);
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
          color: rgba(255, 255, 255, 0.82);
          margin: 0 0 28px 0 !important;
          max-width: 560px;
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
          padding: 14px 26px;
          border-radius: 9999px;
          background: #FFFFFF;
          color: #1B15D4 !important;
          font-size: 14.5px;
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
          padding: 14px 24px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.36);
          color: #FFFFFF !important;
          font-size: 14.5px;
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
          margin-top: 30px;
          padding-top: 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        .nd-kolkata-feature {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nd-kolkata-feature-icon {
          width: 38px;
          height: 38px;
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
          font-size: 13.5px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
        }
        .nd-kolkata-feature-text span {
          display: block;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.72);
          margin-top: 2px;
          line-height: 1.3;
        }
        @media (max-width: 1024px) {
          .nd-kolkata-cta { padding: 72px 0; }
          .nd-kolkata-cta-inner { padding: 0 24px; }
          .nd-kolkata-cta-skyline { opacity: 0.55; }
        }
        @media (max-width: 720px) {
          .nd-kolkata-cta { padding: 64px 0 72px 0; }
          .nd-kolkata-cta::before {
            background: linear-gradient(180deg, rgba(6, 9, 24, 0.92) 0%, rgba(6, 9, 24, 0.78) 60%, rgba(6, 9, 24, 0.68) 100%);
          }
          .nd-kolkata-cta-inner { padding: 0 18px; }
          .nd-kolkata-cta-features { grid-template-columns: 1fr; gap: 14px; }
          .nd-kolkata-cta-skyline { object-position: 75% center; opacity: 0.45; }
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
        </div>
      </section>
    </div>
  );
}
