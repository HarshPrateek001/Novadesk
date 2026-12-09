import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ_IMAGE_PAIRS = [
  { main: '/images/faq/team1.webp', inset: '/images/faq/dev1.webp', mainAlt: 'Indian software engineering team collaborating around a laptop', insetAlt: 'Indian senior developer working at his desk' },
  { main: '/images/faq/team2.webp', inset: '/images/faq/dev2.webp', mainAlt: 'Indian developers pair-programming at dual-monitor workstation', insetAlt: 'Indian female software engineer coding on laptop' },
  { main: '/images/faq/team3.webp', inset: '/images/faq/dev3.webp', mainAlt: 'Indian product engineers discussing system architecture', insetAlt: 'Indian AI and backend engineer reviewing code' },
  { main: '/images/faq/team4.webp', inset: '/images/faq/dev4.webp', mainAlt: 'Indian tech team huddle in modern studio office', insetAlt: 'Indian tech lead reviewing product analytics' },
  { main: '/images/faq/team1.webp', inset: '/images/faq/dev3.webp', mainAlt: 'Indian software engineering team collaborating around a laptop', insetAlt: 'Indian AI and backend engineer reviewing code' },
  { main: '/images/faq/team2.webp', inset: '/images/faq/dev4.webp', mainAlt: 'Indian developers pair-programming at dual-monitor workstation', insetAlt: 'Indian tech lead reviewing product analytics' },
  { main: '/images/faq/team3.webp', inset: '/images/faq/dev1.webp', mainAlt: 'Indian product engineers discussing system architecture', insetAlt: 'Indian senior developer working at his desk' },
  { main: '/images/faq/team4.webp', inset: '/images/faq/dev2.webp', mainAlt: 'Indian tech team huddle in modern studio office', insetAlt: 'Indian female software engineer coding on laptop' },
  { main: '/images/faq/team2.webp', inset: '/images/faq/dev1.webp', mainAlt: 'Indian developers pair-programming at dual-monitor workstation', insetAlt: 'Indian senior developer working at his desk' },
  { main: '/images/faq/team3.webp', inset: '/images/faq/dev4.webp', mainAlt: 'Indian product engineers discussing system architecture', insetAlt: 'Indian tech lead reviewing product analytics' },
  { main: '/images/faq/team4.webp', inset: '/images/faq/dev1.webp', mainAlt: 'Indian tech team huddle in modern studio office', insetAlt: 'Indian senior developer working at his desk' },
  { main: '/images/faq/team1.webp', inset: '/images/faq/dev2.webp', mainAlt: 'Indian software engineering team collaborating around a laptop', insetAlt: 'Indian female software engineer coding on laptop' },
];

function pickImagePair(variant = 'default') {
  let hash = 0;
  const str = String(variant);
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return FAQ_IMAGE_PAIRS[hash % FAQ_IMAGE_PAIRS.length];
}

export default function FaqSection({
  title = 'Frequently Asked Questions',
  faqs = [],
  variant = 'default',
  ctaText = 'More Questions? Contact Us',
  ctaTo = '/contact-us',
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const pair = pickImagePair(variant || title);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="nd-faq-sec" aria-label="Frequently Asked Questions">
      <style>{`
        .nd-faq-sec {
          background: #FFFFFF;
          padding: 88px 0;
          position: relative;
          overflow-x: clip;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .nd-faq-sec *,
        .nd-faq-sec *::before,
        .nd-faq-sec *::after {
          box-sizing: border-box;
        }
        .nd-faq-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 0.92fr 1.08fr;
          gap: 64px;
          align-items: start;
        }

        /* ── LEFT STICKY 3-LAYER COLLAGE ── */
        .nd-faq-sticky-col {
          position: sticky;
          top: 96px;
          display: flex;
          justify-content: center;
        }
        .nd-faq-collage {
          position: relative;
          width: 100%;
          max-width: 470px;
          padding-right: 40px;
          padding-bottom: 54px;
        }
        .nd-faq-img-main {
          width: 100%;
          aspect-ratio: 4 / 3.7;
          object-fit: cover;
          border-radius: 18px;
          display: block;
          box-shadow: 0 18px 42px rgba(15, 23, 42, 0.11);
          background: #F1F5F9;
        }
        .nd-faq-img-inset {
          position: absolute;
          right: 4px;
          bottom: 0;
          width: 46%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 14px;
          border: 5px solid #FFFFFF;
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.16);
          z-index: 3;
          background: #F1F5F9;
        }
        .nd-faq-badge-link {
          position: absolute;
          top: 8px;
          right: 0;
          width: 86px;
          height: 86px;
          border-radius: 50%;
          background: #FFFFFF;
          box-shadow: 0 8px 24px rgba(46, 41, 255, 0.16);
          border: 1px solid rgba(46, 41, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .nd-faq-badge-link:hover {
          transform: scale(1.06);
          box-shadow: 0 12px 30px rgba(46, 41, 255, 0.24);
        }
        .nd-faq-badge-svg {
          width: 78px;
          height: 78px;
          animation: ndFaqSpin 18s linear infinite;
        }
        .nd-faq-badge-arrow {
          position: absolute;
          color: #2E29FF;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @keyframes ndFaqSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ── RIGHT ACCORDION COLUMN ── */
        .nd-faq-content-col {
          width: 100%;
          min-width: 0;
        }
        .nd-faq-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          color: #2E29FF;
          letter-spacing: 0.4px;
          margin-bottom: 12px;
        }
        .nd-faq-heading {
          font-size: clamp(28px, 3.6vw, 40px);
          font-weight: 800;
          color: #0F172A;
          line-height: 1.18;
          letter-spacing: -0.8px;
          margin: 0 0 28px 0;
        }
        .nd-faq-accordion {
          border-top: 1px solid #E2E8F0;
        }
        .nd-faq-row {
          border-bottom: 1px solid #E2E8F0;
        }
        .nd-faq-q-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 0;
          background: transparent;
          border: none;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          font-size: 16px;
          font-weight: 700;
          color: #0F172A;
          line-height: 1.45;
          transition: color 0.2s ease;
        }
        .nd-faq-q-btn:hover {
          color: #2E29FF;
        }
        .nd-faq-row.is-open .nd-faq-q-btn {
          color: #2E29FF;
        }
        .nd-faq-chevron {
          flex-shrink: 0;
          color: #475569;
          transition: transform 0.25s ease, color 0.2s ease;
        }
        .nd-faq-row.is-open .nd-faq-chevron {
          transform: rotate(180deg);
          color: #2E29FF;
        }
        .nd-faq-ans-text {
          padding: 0 0 22px 0;
          margin: 0;
          font-size: 14.8px;
          line-height: 1.72;
          color: #475569;
        }
        .nd-faq-cta-row {
          margin-top: 32px;
          display: flex;
          justify-content: center;
        }
        .nd-faq-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #2E29FF;
          color: #FFFFFF !important;
          padding: 13px 26px;
          border-radius: 9999px;
          font-size: 14.5px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(46, 41, 255, 0.24);
          transition: all 0.2s ease;
        }
        .nd-faq-more-btn:hover {
          background: #1C17D4;
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(46, 41, 255, 0.34);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .nd-faq-sec {
            padding: 64px 0;
          }
          .nd-faq-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .nd-faq-sticky-col {
            position: static;
          }
          .nd-faq-collage {
            max-width: 440px;
            margin: 0 auto;
          }
          .nd-faq-cta-row {
            justify-content: flex-start;
          }
        }
        @media (max-width: 480px) {
          .nd-faq-sec {
            padding: 52px 0;
          }
          .nd-faq-container {
            padding: 0 16px;
            gap: 32px;
          }
          .nd-faq-collage {
            padding-right: 18px;
            padding-bottom: 38px;
          }
          .nd-faq-img-inset {
            width: 48%;
            border-width: 3px;
          }
          .nd-faq-badge-link {
            width: 70px;
            height: 70px;
            top: 4px;
          }
          .nd-faq-badge-svg {
            width: 64px;
            height: 64px;
          }
          .nd-faq-q-btn {
            font-size: 15px;
            padding: 16px 0;
          }
          .nd-faq-ans-text {
            font-size: 14px;
          }
          .nd-faq-more-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <div className="nd-faq-container">
        {/* LEFT: STICKY 3-LAYER COLLAGE */}
        <div className="nd-faq-sticky-col">
          <div className="nd-faq-collage">
            <img
              src={pair.main}
              alt={pair.mainAlt}
              className="nd-faq-img-main"
              loading="lazy"
            />
            <img
              src={pair.inset}
              alt={pair.insetAlt}
              className="nd-faq-img-inset"
              loading="lazy"
            />
            <Link
              to="/contact-us"
              className="nd-faq-badge-link"
              aria-label="Get a free consultation now"
            >
              <svg className="nd-faq-badge-svg" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path
                    id={`nd-faq-circle-${String(variant).replace(/[^a-zA-Z0-9]/g, '')}`}
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#2E29FF"
                  fontSize="8.8"
                  fontWeight="800"
                  letterSpacing="1.6"
                >
                  <textPath href={`#nd-faq-circle-${String(variant).replace(/[^a-zA-Z0-9]/g, '')}`}>
                    GET A FREE CONSULTATION • NOW •
                  </textPath>
                </text>
              </svg>
              <span className="nd-faq-badge-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* RIGHT: EYEBROW, HEADING, ACCORDION & CTA */}
        <div className="nd-faq-content-col">
          <div className="nd-faq-eyebrow">
            <span aria-hidden="true">←</span>
            <span>FAQs</span>
            <span aria-hidden="true">→</span>
          </div>
          <h2 className="nd-faq-heading">{title}</h2>

          <div className="nd-faq-accordion">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className={`nd-faq-row ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="nd-faq-q-btn"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <svg
                      className="nd-faq-chevron"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {isOpen && <p className="nd-faq-ans-text">{faq.a}</p>}
                </div>
              );
            })}
          </div>

          <div className="nd-faq-cta-row">
            <Link to={ctaTo} className="nd-faq-more-btn">
              <span>{ctaText}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
