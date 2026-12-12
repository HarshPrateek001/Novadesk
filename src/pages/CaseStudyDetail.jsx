import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { caseStudies, getCaseStudyBySlug, getRelatedCaseStudies } from '../data/caseStudiesData';
import MutedYoutubeEmbed from '../components/MutedYoutubeEmbed';
import './case-study-detail.css';

const ArrowLeft = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E29FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

function DetailHeroShowcaseMedia({ caseItem }) {
  const hasYoutube = Boolean(caseItem.youtubeId);
  const hasVideo = Boolean(caseItem.video);
  const slides = Array.isArray(caseItem.images) && caseItem.images.length > 0 ? caseItem.images : [caseItem.image];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setIdx(0);
  }, [caseItem.slug]);

  useEffect(() => {
    if (hasYoutube || hasVideo || slides.length <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [hasYoutube, hasVideo, slides.length, paused]);

  return (
    <div
      className="csd-heavy-frame"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Heavy Browser / Product Window Chrome */}
      <div className="csd-heavy-topbar">
        <div className="csd-heavy-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="csd-heavy-url">
          {caseItem.liveUrl ? caseItem.liveUrl.replace(/^https?:\/\//, '') : `novadesk.site/case-studies/${caseItem.slug}`}
        </div>
        <div className="csd-heavy-meta-right">
          {hasYoutube || hasVideo
            ? 'Product Promo · 16:9'
            : slides.length > 1
              ? `Screen ${idx + 1} of ${slides.length}`
              : 'Production Build'}
        </div>
      </div>

      {/* Full-Width Product Video or Visual / Multi-Screen Slider */}
      {hasYoutube ? (
        <div className="csd-heavy-video-wrap">
          <MutedYoutubeEmbed
            youtubeId={caseItem.youtubeId}
            title={`${caseItem.title} product promo video`}
            loading="eager"
          />
        </div>
      ) : hasVideo ? (
        <div className="csd-heavy-video-wrap">
          <video
            src={caseItem.video}
            poster={caseItem.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${caseItem.title} product promo video`}
            onVolumeChange={(e) => {
              if (!e.currentTarget.muted) e.currentTarget.muted = true;
            }}
          />
        </div>
      ) : slides.length === 1 ? (
        <div className="csd-heavy-single">
          <img src={slides[0]} alt={caseItem.title} loading="eager" decoding="async" />
        </div>
      ) : (
        <div className="csd-heavy-slider">
          <div
            className="csd-heavy-track"
            style={{ transform: `translate3d(-${idx * 100}%, 0, 0)` }}
          >
            {slides.map((src, sIdx) => (
              <div key={src} className="csd-heavy-slide">
                <img
                  src={src}
                  alt={`${caseItem.title} screen ${sIdx + 1}`}
                  loading={sIdx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="csd-heavy-nav prev"
            onClick={() => setIdx((prev) => (prev - 1 + slides.length) % slides.length)}
            aria-label="Previous screenshot"
          >
            ‹
          </button>
          <button
            type="button"
            className="csd-heavy-nav next"
            onClick={() => setIdx((prev) => (prev + 1) % slides.length)}
            aria-label="Next screenshot"
          >
            ›
          </button>

          <div className="csd-heavy-dots-bar">
            {slides.map((src, sIdx) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(sIdx)}
                className={`csd-heavy-dot-btn ${sIdx === idx ? 'active' : ''}`}
                aria-label={`View screenshot ${sIdx + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Heavy Integrated Metrics Strip */}
      {caseItem.metricsList && caseItem.metricsList.length > 0 && (
        <div className="csd-heavy-metrics">
          {caseItem.metricsList.map((m, mIdx) => (
            <div key={mIdx} className="csd-heavy-metric-cell">
              <div className="csd-heavy-metric-val">{m.val}</div>
              <div className="csd-heavy-metric-lbl">{m.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const caseItem = getCaseStudyBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!caseItem) {
    return <Navigate to="/case-studies" replace />;
  }

  const relatedCases = getRelatedCaseStudies(caseItem.slug, 3);
  const projectIndex = Math.max(1, caseStudies.findIndex((c) => c.slug === caseItem.slug) + 1);
  const externalLive = caseItem.liveUrl && caseItem.liveUrl.startsWith('http') && !caseItem.liveUrl.includes('novadesk.site');

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/case-studies' },
    { name: caseItem.title.split(' — ')[0], url: `/case-studies/${caseItem.slug}` },
  ];

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: caseItem.title,
    description: caseItem.seo.description,
    proficiencyLevel: 'Expert',
    author: {
      '@type': 'Organization',
      name: 'NovaDesk Labs',
      url: 'https://www.novadesk.site',
    },
    publisher: {
      '@type': 'Organization',
      name: 'NovaDesk',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.novadesk.site/assets/img/icons/novadesk-logo.webp',
      },
    },
    about: {
      '@type': 'Thing',
      name: caseItem.industry,
    },
  };

  return (
    <div className="csd-craft-page">
      <SEO
        title={caseItem.seo.title}
        description={caseItem.seo.description}
        url={`/case-studies/${caseItem.slug}`}
        keywords={caseItem.seo.keywords}
        breadcrumbs={breadcrumbs}
        schema={caseStudySchema}
      />

      <style>{`
        .csd-craft-page {
          font-family: 'Plus Jakarta Sans', 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #F7F9FF;
          color: #0A0A2E;
          overflow-x: clip;
        }
        .csd-craft-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 28px;
          position: relative;
          z-index: 2;
        }
        .csd-craft-wide-container {
          max-width: 1520px;
          margin: 0 auto;
          padding: 0 28px;
          position: relative;
          z-index: 2;
        }

        /* ── 1. DARK ROYAL-BLUE HERO ── */
        .csd-craft-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(145deg, #060918 0%, #0D1852 52%, #1B15D4 100%);
          padding: 128px 0 64px 0;
          color: #FFFFFF;
        }
        .csd-craft-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
          z-index: 0;
        }
        .csd-craft-hero-glow {
          position: absolute;
          top: -150px;
          right: -120px;
          width: 680px;
          height: 680px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.54) 0%, rgba(56, 189, 248, 0.22) 48%, transparent 72%);
          filter: blur(85px);
          pointer-events: none;
          z-index: 0;
        }
        .csd-craft-hero .csd-craft-container {
          max-width: 1420px;
        }
        .csd-craft-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
          gap: 60px;
          align-items: center;
        }
        .csd-craft-hero-left {
          min-width: 0;
        }
        .csd-craft-hero-right {
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }
        .csd-craft-hero-visual {
          width: 100%;
          max-width: 720px;
          border-radius: 20px;
          overflow: hidden;
          filter: drop-shadow(0 28px 54px rgba(2, 5, 16, 0.55));
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .csd-craft-hero-visual:hover {
          transform: translateY(-4px);
        }
        .csd-craft-hero-visual img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }
        .csd-craft-breadcrumb {
          margin-bottom: 22px;
        }
        .csd-craft-breadcrumb nav,
        .csd-craft-breadcrumb a,
        .csd-craft-breadcrumb span {
          color: rgba(226, 232, 255, 0.72) !important;
        }
        .csd-craft-back {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.78);
          text-decoration: none;
          margin-bottom: 24px;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .csd-craft-back:hover {
          color: #93A8FF;
          transform: translateX(-2px);
        }
        .csd-craft-meta-strip {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
        }
        .csd-craft-badge {
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(10, 10, 46, 0.85);
          padding: 5px 13px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #93A8FF;
        }
        .csd-craft-index-meta {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(203, 213, 255, 0.74);
        }
        .csd-craft-h1 {
          margin: 0 0 24px 0;
          font-size: clamp(32px, 3.8vw, 52px);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          max-width: 740px;
        }
        .csd-craft-lead {
          margin: 0 0 42px 0;
          font-size: 17px;
          line-height: 1.7;
          color: rgba(226, 232, 255, 0.85);
          max-width: 680px;
        }
        .csd-craft-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }
        .csd-craft-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          border-radius: 9999px;
          background: linear-gradient(135deg, #2E29FF 0%, #4F46E5 100%);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 12px 28px rgba(46, 41, 255, 0.4);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .csd-craft-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 34px rgba(46, 41, 255, 0.52);
        }
        .csd-craft-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(10, 10, 46, 0.65);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .csd-craft-btn-secondary:hover {
          border-color: #93A8FF;
          background: rgba(10, 10, 46, 0.92);
        }

        /* ── 2. HEAVY FULL-WIDTH PRODUCT STAGE ── */
        .csd-craft-stage-section {
          padding: 44px 0 28px 0;
          background: #F7F9FF;
        }
        .csd-heavy-frame {
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #CFD8EE;
          background: #FFFFFF;
          box-shadow:
            0 32px 80px rgba(10, 17, 48, 0.14),
            0 8px 24px rgba(46, 41, 255, 0.08);
        }
        .csd-heavy-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 13px 20px;
          background: #0A1130;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .csd-heavy-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .csd-heavy-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.24);
        }
        .csd-heavy-dots span:first-child { background: #FF5F56; }
        .csd-heavy-dots span:nth-child(2) { background: #FFBD2E; }
        .csd-heavy-dots span:nth-child(3) { background: #27C93F; }
        .csd-heavy-url {
          font-size: 12px;
          font-weight: 600;
          color: rgba(226, 232, 255, 0.78);
          background: rgba(255, 255, 255, 0.07);
          padding: 5px 16px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 520px;
        }
        .csd-heavy-meta-right {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #93A8FF;
          white-space: nowrap;
        }
        .csd-heavy-single {
          width: 100%;
          background: #0B1235;
          line-height: 0;
        }
        .csd-heavy-single img {
          width: 100%;
          height: auto;
          max-height: 760px;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .csd-heavy-video-wrap {
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #060918;
          line-height: 0;
          overflow: hidden;
        }
        .csd-heavy-video-wrap video,
        .csd-heavy-video-wrap iframe {
          width: 100%;
          height: 100%;
          border: 0;
          object-fit: contain;
          object-position: center center;
          display: block;
          background: #060918;
          pointer-events: none;
        }
        .csd-heavy-slider {
          position: relative;
          width: 100%;
          aspect-ratio: 1024 / 486;
          overflow: hidden;
          background: #0B1235;
        }
        .csd-heavy-track {
          display: flex;
          width: 100%;
          height: 100%;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .csd-heavy-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
        }
        .csd-heavy-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
        }
        .csd-heavy-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(10, 17, 48, 0.78);
          backdrop-filter: blur(8px);
          color: #FFFFFF;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
          transition: background 0.2s ease;
        }
        .csd-heavy-nav:hover {
          background: #2E29FF;
        }
        .csd-heavy-nav.prev { left: 16px; }
        .csd-heavy-nav.next { right: 16px; }
        .csd-heavy-dots-bar {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 9999px;
          background: rgba(6, 9, 24, 0.72);
          backdrop-filter: blur(8px);
          z-index: 4;
        }
        .csd-heavy-dot-btn {
          width: 7px;
          height: 7px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          cursor: pointer;
          transition: width 0.25s ease, background 0.25s ease;
        }
        .csd-heavy-dot-btn.active {
          width: 20px;
          border-radius: 9999px;
          background: #FFFFFF;
        }
        .csd-heavy-metrics {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid #DDE3F3;
          background: #FFFFFF;
        }
        .csd-heavy-metric-cell {
          padding: 20px 24px;
          border-right: 1px solid #EEF1FC;
          text-align: left;
        }
        .csd-heavy-metric-cell:last-child {
          border-right: none;
        }
        .csd-heavy-metric-val {
          font-size: 26px;
          font-weight: 800;
          color: #2E29FF;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }
        .csd-heavy-metric-lbl {
          font-size: 12.5px;
          font-weight: 600;
          color: #475569;
        }

        /* ── 3. 12-COLUMN EDITORIAL OVERVIEW + STICKY SIDEBAR ── */
        .csd-craft-overview {
          padding: 52px 0 80px 0;
          background: #F7F9FF;
        }
        .csd-craft-grid-12 {
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          gap: 56px;
          align-items: start;
        }
        .csd-craft-narrative {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .csd-craft-block {
          text-align: left;
        }
        .csd-craft-block.bordered {
          border-top: 1px solid #DDE3F3;
          padding-top: 26px;
        }
        .csd-craft-block-label {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #2E29FF;
          margin-bottom: 10px;
          display: block;
        }
        .csd-craft-block h2 {
          margin: 0 0 12px 0;
          font-size: 24px;
          font-weight: 700;
          color: #0A0A2E;
          letter-spacing: -0.015em;
        }
        .csd-craft-block p {
          margin: 0 0 12px 0;
          font-size: 15.5px;
          line-height: 1.7;
          color: #334155;
        }
        .csd-craft-block p:last-child {
          margin-bottom: 0;
        }
        .csd-craft-cs-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 12px;
        }
        .csd-craft-cs-item {
          background: #FFFFFF;
          border: 1px solid #DDE3F3;
          border-radius: 14px;
          padding: 20px 22px;
        }
        .csd-craft-cs-item h3 {
          margin: 0 0 6px 0;
          font-size: 16px;
          font-weight: 700;
          color: #0A0A2E;
        }
        .csd-craft-cs-item p {
          font-size: 14px;
          line-height: 1.62;
          color: #475569;
          margin: 0 0 10px 0;
        }
        .csd-craft-cs-sol {
          padding-top: 10px;
          border-top: 1px dashed #DDE3F3;
          font-size: 14px;
          line-height: 1.6;
          color: #0A0A2E;
        }
        .csd-craft-cs-sol strong {
          color: #2E29FF;
        }
        .csd-craft-bullet-list {
          list-style: none;
          padding: 0;
          margin: 12px 0 0 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .csd-craft-bullet-list li {
          position: relative;
          padding-left: 20px;
          font-size: 15.5px;
          line-height: 1.65;
          color: #334155;
        }
        .csd-craft-bullet-list li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 10px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2E29FF;
        }
        .csd-craft-quote-card {
          background: #FFFFFF;
          border: 1px solid #DDE3F3;
          border-left: 4px solid #2E29FF;
          border-radius: 14px;
          padding: 24px 26px;
        }
        .csd-craft-quote-card p {
          margin: 0 0 12px 0;
          font-size: 16px;
          line-height: 1.65;
          font-weight: 500;
          color: #0A0A2E;
        }
        .csd-craft-quote-author {
          font-size: 13.5px;
          font-weight: 700;
          color: #2E29FF;
        }

        /* Sticky Sidebar */
        .csd-craft-sidebar {
          display: flex;
          flex-direction: column;
          gap: 20px;
          position: sticky;
          top: 96px;
        }
        .csd-craft-side-card {
          border-radius: 16px;
          border: 1px solid #DDE3F3;
          background: #FFFFFF;
          padding: 24px;
          box-shadow: 0 12px 32px rgba(10, 17, 48, 0.04);
          text-align: left;
        }
        .csd-craft-side-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #2E29FF;
          margin-bottom: 10px;
          display: block;
        }
        .csd-craft-side-title {
          margin: 0 0 6px 0;
          font-size: 20px;
          font-weight: 700;
          color: #0A0A2E;
        }
        .csd-craft-side-sub {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
        }
        .csd-craft-check-list {
          list-style: none;
          padding: 0;
          margin: 12px 0 0 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .csd-craft-check-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          line-height: 1.55;
          color: #334155;
        }
        .csd-craft-check-list li svg {
          flex-shrink: 0;
          margin-top: 3px;
        }
        .csd-craft-tech-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin: 12px 0 16px 0;
        }
        .csd-craft-tech-pill {
          border-radius: 6px;
          background: #EEF1FC;
          padding: 5px 10px;
          font-size: 11.5px;
          font-weight: 600;
          color: #2E29FF;
        }
        .csd-craft-arch-notes {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .csd-craft-arch-notes li {
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
          padding-top: 10px;
          border-top: 1px solid #EEF1FC;
        }
        .csd-craft-arch-notes li strong {
          color: #0A0A2E;
        }

        /* ── 4. RELATED BUILDS STRIP ── */
        .csd-craft-related {
          padding: 64px 0 80px 0;
          background: #FFFFFF;
          border-top: 1px solid #DDE3F3;
        }
        .csd-craft-related-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 28px;
          flex-wrap: wrap;
        }
        .csd-craft-related-head h2 {
          margin: 0;
          font-size: 26px;
          font-weight: 700;
          color: #0A0A2E;
        }
        .csd-craft-related-all {
          font-size: 14px;
          font-weight: 700;
          color: #2E29FF;
          text-decoration: none;
        }
        .csd-craft-related-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .csd-craft-rel-card {
          display: flex;
          flex-direction: column;
          border: 1px solid #DDE3F3;
          border-radius: 14px;
          overflow: hidden;
          background: #F7F9FF;
          text-decoration: none;
          transition: transform 0.24s ease, border-color 0.24s ease;
        }
        .csd-craft-rel-card:hover {
          transform: translateY(-4px);
          border-color: rgba(46, 41, 255, 0.45);
        }
        .csd-craft-rel-card img {
          width: 100%;
          aspect-ratio: 1024 / 486;
          object-fit: cover;
          display: block;
          border-bottom: 1px solid #DDE3F3;
        }
        .csd-craft-rel-body {
          padding: 18px 20px;
          text-align: left;
        }
        .csd-craft-rel-cat {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #2E29FF;
          margin-bottom: 6px;
        }
        .csd-craft-rel-title {
          margin: 0;
          font-size: 17px;
          font-weight: 700;
          color: #0A0A2E;
          line-height: 1.32;
        }

        @media (max-width: 1024px) {
          .csd-craft-hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .csd-craft-hero-visual {
            max-width: 580px;
          }
          .csd-craft-grid-12 {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .csd-craft-sidebar {
            position: static;
          }
          .csd-heavy-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .csd-craft-related-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .csd-craft-container,
          .csd-craft-wide-container { padding: 0 16px; }
          .csd-craft-hero { padding: 104px 0 46px 0; }
          .csd-heavy-topbar { padding: 10px 14px; }
          .csd-heavy-url { max-width: 170px; font-size: 11px; }
          .csd-heavy-metric-cell { padding: 14px 14px; }
          .csd-heavy-metric-val { font-size: 20px; }
          .csd-craft-related-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ─── 1. DARK ROYAL-BLUE HERO ─────────────────────────────────────── */}
      <section className="csd-craft-hero" data-case={caseItem.slug}>
        <div className="csd-craft-hero-glow" aria-hidden="true" />
        <div className="csd-craft-container">
          <div className="csd-craft-hero-grid">
            <div className="csd-craft-hero-left">
              <div className="csd-craft-breadcrumb">
                <Breadcrumb items={breadcrumbs} />
              </div>

              <Link to="/case-studies" className="csd-craft-back">
                <ArrowLeft size={15} />
                <span>Back to all products</span>
              </Link>

              <div className="csd-craft-meta-strip">
                <span className="csd-craft-badge">{caseItem.categoryLabel || 'Production'}</span>
                {caseItem.timeline && (
                  <span className="csd-craft-index-meta">{caseItem.timeline}</span>
                )}
              </div>

              <h1 className="csd-craft-h1">{caseItem.title}</h1>

              <p className="csd-craft-lead">{caseItem.heroSummary || caseItem.desc}</p>

              <div className="csd-craft-hero-actions">
                {externalLive ? (
                  <a
                    href={caseItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="csd-craft-btn-primary"
                  >
                    <span>Open Live Product</span>
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link
                    to={caseItem.internalRoute || '/get-a-free-quote'}
                    className="csd-craft-btn-primary"
                  >
                    <span>Explore Live System</span>
                    <ArrowRight size={16} />
                  </Link>
                )}

                <Link
                  to={`/contact-us?need=${encodeURIComponent(caseItem.categoryLabel || 'Custom Software')}`}
                  className="csd-craft-btn-secondary"
                >
                  <span>Discuss a similar project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="csd-craft-hero-right">
              <div className="csd-craft-hero-visual">
                <img
                  src={caseItem.heroImage || caseItem.image}
                  alt={`${caseItem.title} multi-device showcase`}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. HEAVY FULL-WIDTH SHOWCASE STAGE ──────────────────────────── */}
      <section className="csd-craft-stage-section">
        <div className="csd-craft-wide-container">
          <DetailHeroShowcaseMedia caseItem={caseItem} />
        </div>
      </section>

      {/* ─── 3. 12-COLUMN EDITORIAL NARRATIVE + STICKY SIDEBAR ───────────── */}
      <section className="csd-craft-overview">
        <div className="csd-craft-container">
          <div className="csd-craft-grid-12">
            {/* Left Narrative Column */}
            <div className="csd-craft-narrative">
              <div className="csd-craft-block">
                <span className="csd-craft-block-label">Introduction</span>
                <h2>Client Context &amp; Product Vision</h2>
                <p>{caseItem.clientProfile}</p>
                <p>{caseItem.theClient}</p>
              </div>

              {caseItem.challengesSolutions && caseItem.challengesSolutions.length > 0 && (
                <div className="csd-craft-block bordered">
                  <span className="csd-craft-block-label">The Engineering Challenge</span>
                  <h2>Problems Solved in Production</h2>
                  <div className="csd-craft-cs-list">
                    {caseItem.challengesSolutions.map((cs, idx) => (
                      <div key={idx} className="csd-craft-cs-item">
                        <h3>{cs.challengeTitle}</h3>
                        <p>{cs.challengeDesc}</p>
                        <div className="csd-craft-cs-sol">
                          <strong>Solution ({cs.solutionTitle}):</strong> {cs.solutionDesc}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {caseItem.outcomes && caseItem.outcomes.length > 0 && (
                <div className="csd-craft-block bordered">
                  <span className="csd-craft-block-label">Measured Impact</span>
                  <h2>Key Outcomes Delivered</h2>
                  <ul className="csd-craft-bullet-list">
                    {caseItem.outcomes.map((o, idx) => (
                      <li key={idx}>{o}</li>
                    ))}
                  </ul>
                </div>
              )}

              {caseItem.testimonial && (
                <div className="csd-craft-block bordered">
                  <div className="csd-craft-quote-card">
                    <p>&ldquo;{caseItem.testimonial.quote}&rdquo;</p>
                    <div className="csd-craft-quote-author">
                      {caseItem.testimonial.author} — {caseItem.testimonial.role}, {caseItem.testimonial.company}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="csd-craft-sidebar">
              <div className="csd-craft-side-card">
                <span className="csd-craft-side-eyebrow">Current Status</span>
                <h3 className="csd-craft-side-title">{caseItem.timeline}</h3>
                <p className="csd-craft-side-sub">
                  Built for <strong>{caseItem.client}</strong> ({caseItem.region}). Deployed with full source-code ownership.
                </p>
              </div>

              {caseItem.outcomes && (
                <div className="csd-craft-side-card">
                  <span className="csd-craft-side-eyebrow">Capabilities Implemented</span>
                  <ul className="csd-craft-check-list">
                    {caseItem.outcomes.slice(0, 5).map((item, idx) => (
                      <li key={idx}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="csd-craft-side-card">
                <span className="csd-craft-side-eyebrow">Technical Implementation</span>
                <div className="csd-craft-tech-pills">
                  {(caseItem.techStack || []).map((tech) => (
                    <span key={tech} className="csd-craft-tech-pill">{tech}</span>
                  ))}
                </div>
                {caseItem.architecture && (
                  <ul className="csd-craft-arch-notes">
                    {caseItem.architecture.map((layer, idx) => (
                      <li key={idx}>
                        <strong>{layer.layer}:</strong> {layer.title} — {layer.detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ─── 4. MORE PRODUCTS / RELATED CASE STUDIES ─────────────────────── */}
      {relatedCases.length > 0 && (
        <section className="csd-craft-related">
          <div className="csd-craft-container">
            <div className="csd-craft-related-head">
              <h2>More Products &amp; Case Studies</h2>
              <Link to="/case-studies" className="csd-craft-related-all">
                View all projects →
              </Link>
            </div>
            <div className="csd-craft-related-grid">
              {relatedCases.map((rel) => (
                <Link
                  key={rel.id}
                  to={rel.internalRoute || `/case-studies/${rel.slug}`}
                  className="csd-craft-rel-card"
                >
                  {rel.youtubeId ? (
                    <MutedYoutubeEmbed
                      youtubeId={rel.youtubeId}
                      posterImage={rel.image}
                      title={`${rel.title} promo video`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        border: 0,
                        background: '#070B22',
                        display: 'block',
                        pointerEvents: 'none',
                      }}
                    />
                  ) : rel.video ? (
                    <video
                      src={rel.video}
                      poster={rel.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      style={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        objectFit: 'contain',
                        background: '#070B22',
                        display: 'block',
                      }}
                      aria-label={`${rel.title} promo video`}
                      onVolumeChange={(e) => {
                        if (!e.currentTarget.muted) e.currentTarget.muted = true;
                      }}
                    />
                  ) : (
                    <img src={rel.image} alt={rel.title} loading="lazy" decoding="async" />
                  )}
                  <div className="csd-craft-rel-body">
                    <div className="csd-craft-rel-cat">{rel.categoryLabel || rel.industry}</div>
                    <h3 className="csd-craft-rel-title">{rel.title.split(' — ')[0]}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
