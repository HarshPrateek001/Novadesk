import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { caseStudies } from '../data/caseStudiesData';
import './case-studies.css';

const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E29FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const LayersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E29FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

function getMutedYoutubeEmbedUrl(youtubeId) {
  return `https://www.youtube.com/embed/${youtubeId}?si=bdCwhRqd8mEqyczs&controls=0&mute=1&autoplay=1&playsinline=1`;
}

function WorkCardMedia({ youtubeId, video, images, fallbackImage, alt }) {
  const slides = Array.isArray(images) && images.length > 0 ? images : [fallbackImage];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (youtubeId || video || slides.length <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [youtubeId, video, slides.length, paused]);

  if (youtubeId) {
    return (
      <iframe
        src={getMutedYoutubeEmbedUrl(youtubeId)}
        title={`${alt} promo video`}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="cs-craft-iframe"
      />
    );
  }

  if (video) {
    return (
      <video
        src={video}
        poster={fallbackImage}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="cs-craft-video"
        aria-label={`${alt} promo video`}
        onVolumeChange={(e) => {
          if (!e.currentTarget.muted) e.currentTarget.muted = true;
        }}
      />
    );
  }

  if (slides.length === 1) {
    return (
      <img
        src={slides[0]}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="cs-craft-single-img"
      />
    );
  }

  return (
    <div
      className="cs-craft-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="cs-craft-slider-track"
        style={{ transform: `translate3d(-${idx * 100}%, 0, 0)` }}
      >
        {slides.map((src, sIdx) => (
          <div key={src} className="cs-craft-slider-slide">
            <img
              src={src}
              alt={`${alt} preview ${sIdx + 1}`}
              loading={sIdx === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}
      </div>
      <div className="cs-craft-slider-dots" aria-hidden="true">
        {slides.map((src, sIdx) => (
          <span
            key={src}
            className={`cs-craft-slider-dot ${sIdx === idx ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const [filter, setFilter] = useState('all');
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedCase) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setSelectedCase(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [selectedCase]);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products & Case Studies', url: '/case-studies' },
  ];

  const filterCategories = [
    { id: 'all', label: 'All Projects', count: caseStudies.length },
    { id: 'saas', label: 'SaaS, HRMS & CMS', count: caseStudies.filter((c) => c.category === 'saas').length },
    { id: 'ai', label: 'AI & Automation', count: caseStudies.filter((c) => c.category === 'ai').length },
    { id: 'ecommerce', label: 'E-Commerce & D2C', count: caseStudies.filter((c) => c.category === 'ecommerce').length },
  ];

  const filteredCases = filter === 'all' ? caseStudies : caseStudies.filter((item) => item.category === filter);
  const activeFilterObj = filterCategories.find((c) => c.id === filter);

  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NovaDesk Products & Client Case Studies',
    description: 'Production software systems, offline HRMS, D2C e-commerce platforms, SaaS, and AI engineering by NovaDesk.',
    itemListElement: caseStudies.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'TechArticle',
        name: c.title,
        description: c.desc,
        url: `https://www.novadesk.site/case-studies/${c.slug}`,
      },
    })),
  };

  return (
    <div className="cs-craft-page">
      <SEO
        title="Products & Case Studies | NovaDesk Software Engineering"
        description="Explore NovaDesk's production software, VetanCore offline HRMS, FORGE AI, Buy Elaichi Online, Mahaveer Herbals, RiYO CMS, and Authentiq AI."
        url="/case-studies"
        keywords="NovaDesk products, NovaDesk case studies, VetanCore HRMS, FORGE AI, custom software portfolio Kolkata, SaaS case studies"
        breadcrumbs={breadcrumbs}
        schema={portfolioSchema}
      />

      <style>{`
        .cs-craft-page {
          font-family: 'Plus Jakarta Sans', 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #F7F9FF;
          color: #0A0A2E;
          overflow-x: clip;
        }
        .cs-craft-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 28px;
          position: relative;
          z-index: 2;
        }

        /* ── 1. DARK ROYAL-BLUE GRADIENT HERO ── */
        .cs-craft-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(145deg, #060918 0%, #0D1852 52%, #1B15D4 100%);
          padding: 132px 0 68px 0;
          color: #FFFFFF;
        }
        .cs-craft-hero::before {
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
        .cs-craft-hero-glow {
          position: absolute;
          top: -140px;
          right: -120px;
          width: 680px;
          height: 680px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.52) 0%, rgba(56, 189, 248, 0.22) 48%, transparent 72%);
          filter: blur(85px);
          pointer-events: none;
          z-index: 0;
        }
        .cs-craft-breadcrumb {
          margin-bottom: 22px;
        }
        .cs-craft-breadcrumb nav,
        .cs-craft-breadcrumb a,
        .cs-craft-breadcrumb span {
          color: rgba(226, 232, 255, 0.72) !important;
        }
        .cs-craft-breadcrumb a:hover {
          color: #FFFFFF !important;
        }
        .cs-craft-eyebrow {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #93A8FF;
          margin-bottom: 14px;
        }
        .cs-craft-h1 {
          margin: 0 0 20px 0;
          font-size: clamp(36px, 4.6vw, 62px);
          font-weight: 700;
          line-height: 1.07;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          max-width: 820px;
        }
        .cs-craft-h1 span {
          display: block;
          background: linear-gradient(90deg, #93A8FF 0%, #38BDF8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cs-craft-lead {
          margin: 0 0 28px 0;
          font-size: 16.5px;
          line-height: 1.65;
          color: rgba(226, 232, 255, 0.8);
          max-width: 640px;
          font-weight: 400;
        }
        .cs-craft-disciplines {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(203, 213, 255, 0.65);
        }

        /* ── 2. FILTERABLE WORK SHOWCASE (#F7F9FF) ── */
        .cs-craft-top-accent {
          height: 3px;
          width: 100%;
          background: linear-gradient(90deg, #2E29FF 0%, #38BDF8 55%, transparent 100%);
        }
        .cs-craft-showcase {
          padding: 64px 0 84px 0;
          background: #F7F9FF;
        }
        .cs-craft-index-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 14px;
          margin-bottom: 28px;
          border-bottom: 1px solid #DDE3F3;
        }
        .cs-craft-index-left {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #2E29FF;
        }
        .cs-craft-index-right {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #64748B;
        }
        .cs-craft-sec-head {
          margin-bottom: 26px;
        }
        .cs-craft-sec-h2 {
          margin: 0 0 10px 0;
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: #0A0A2E;
        }
        .cs-craft-sec-h2 span {
          color: #2E29FF;
        }
        .cs-craft-sec-sub {
          margin: 0;
          font-size: 15.5px;
          line-height: 1.6;
          color: #475569;
          max-width: 620px;
        }

        /* Filter Pill Bar */
        .cs-craft-filters {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 36px;
        }
        .cs-craft-filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 9999px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid #DCE2F2;
          background: #FFFFFF;
          color: #0A0A2E;
          transition: all 0.2s ease;
        }
        .cs-craft-filter-btn:hover {
          border-color: rgba(46, 41, 255, 0.5);
          color: #2E29FF;
        }
        .cs-craft-filter-btn.is-active {
          background: #0A0A2E;
          border-color: #0A0A2E;
          color: #FFFFFF;
        }
        .cs-craft-filter-count {
          font-size: 11px;
          font-weight: 700;
          padding: 1px 7px;
          border-radius: 9999px;
          background: rgba(46, 41, 255, 0.08);
          color: #2E29FF;
        }
        .cs-craft-filter-btn.is-active .cs-craft-filter-count {
          background: rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
        }

        /* 2-Column Project Grid */
        .cs-craft-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
        }
        .cs-craft-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid #DDE3F3;
          background: #FFFFFF;
          box-shadow: 0 14px 36px rgba(10, 10, 46, 0.05);
          transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cs-craft-card:hover {
          transform: translateY(-4px);
          border-color: rgba(46, 41, 255, 0.45);
          box-shadow: 0 22px 48px rgba(46, 41, 255, 0.1);
        }
        .cs-craft-media {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 1024 / 486;
          overflow: hidden;
          border-bottom: 1px solid #DDE3F3;
          background: #0B1235;
          padding: 0;
          margin: 0;
          line-height: 0;
        }
        .cs-craft-single-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cs-craft-card:hover .cs-craft-single-img {
          transform: scale(1.03);
        }
        .cs-craft-video {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center center;
          background: #070B22;
          display: block;
        }
        .cs-craft-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          background: #070B22;
          pointer-events: none;
        }
        .cs-craft-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 4;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(10, 10, 46, 0.9);
          backdrop-filter: blur(6px);
          padding: 5px 12px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #93A8FF;
          line-height: 1.2;
        }
        .cs-craft-slider {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #0B1235;
        }
        .cs-craft-slider-track {
          display: flex;
          width: 100%;
          height: 100%;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .cs-craft-slider-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .cs-craft-slider-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
        }
        .cs-craft-slider-dots {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 9px;
          border-radius: 9999px;
          background: rgba(6, 9, 24, 0.65);
          backdrop-filter: blur(6px);
          z-index: 3;
        }
        .cs-craft-slider-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          transition: width 0.25s ease, background 0.25s ease;
        }
        .cs-craft-slider-dot.active {
          width: 16px;
          border-radius: 9999px;
          background: #FFFFFF;
        }

        .cs-craft-card-body {
          padding: 24px 26px;
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: left;
        }
        .cs-craft-meta {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #2E29FF;
          margin-bottom: 8px;
        }
        .cs-craft-title {
          margin: 0 0 10px 0;
          font-size: 22px;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.015em;
          color: #0A0A2E;
        }
        .cs-craft-title a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-craft-title a:hover {
          color: #2E29FF;
        }
        .cs-craft-desc {
          margin: 0 0 18px 0;
          font-size: 14.5px;
          line-height: 1.62;
          color: #475569;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .cs-craft-tech-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: auto;
          padding-bottom: 16px;
        }
        .cs-craft-tech-pill {
          border-radius: 6px;
          background: #EEF1FC;
          padding: 4px 10px;
          font-size: 11.5px;
          font-weight: 600;
          color: #2E29FF;
        }
        .cs-craft-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid #EEF1FC;
          flex-wrap: wrap;
        }
        .cs-craft-primary-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          font-weight: 700;
          color: #0A0A2E;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-craft-primary-link svg {
          color: #2E29FF;
        }
        .cs-craft-primary-link:hover {
          color: #2E29FF;
        }
        .cs-craft-secondary-actions {
          display: inline-flex;
          align-items: center;
          gap: 14px;
        }
        .cs-craft-arch-btn {
          background: none;
          border: none;
          padding: 0;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .cs-craft-arch-btn:hover {
          color: #2E29FF;
        }
        .cs-craft-live-link {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-craft-live-link:hover {
          color: #2E29FF;
        }

        /* Empty State */
        .cs-craft-empty {
          padding: 48px 24px;
          text-align: center;
          background: #FFFFFF;
          border: 1px solid #DDE3F3;
          border-radius: 16px;
        }
        .cs-craft-empty h3 {
          margin: 0 0 8px 0;
          font-size: 20px;
          font-weight: 700;
          color: #0A0A2E;
        }
        .cs-craft-empty p {
          margin: 0 0 18px 0;
          font-size: 14.5px;
          color: #475569;
        }
        .cs-craft-empty a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 700;
          color: #2E29FF;
          text-decoration: none;
        }

        @media (max-width: 900px) {
          .cs-craft-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
        }
        @media (max-width: 640px) {
          .cs-craft-container { padding: 0 16px; }
          .cs-craft-hero { padding: 108px 0 48px 0; }
          .cs-craft-showcase { padding: 48px 0 60px 0; }
          .cs-craft-card-body { padding: 18px 16px; }
          .cs-craft-title { font-size: 18px; }
        }
      `}</style>

      {/* ─── 1. DARK ROYAL-BLUE HERO ─────────────────────────────────────── */}
      <section className="cs-craft-hero">
        <div className="cs-craft-hero-glow" aria-hidden="true" />
        <div className="cs-craft-container">
          <div className="cs-craft-breadcrumb">
            <Breadcrumb items={breadcrumbs} />
          </div>

          <span className="cs-craft-eyebrow">What We Have Built</span>

          <h1 className="cs-craft-h1">
            Selected Products &amp;
            <span>Production Systems.</span>
          </h1>

          <p className="cs-craft-lead">
            Explore real-world software, offline HRMS platforms, D2C storefronts, and indigenous AI engines engineered by NovaDesk — built with clean architecture and 100% client ownership.
          </p>

          <div className="cs-craft-disciplines">
            Websites · Web Apps · Custom Software · Offline HRMS · AI &amp; Automation
          </div>
        </div>
      </section>

      {/* ─── 2. FILTERABLE WORK SHOWCASE ─────────────────────────────────── */}
      <div className="cs-craft-top-accent" aria-hidden="true" />
      <section className="cs-craft-showcase">
        <div className="cs-craft-container">
          <div className="cs-craft-index-bar">
            <span className="cs-craft-index-left">Projects We Have</span>
            <span className="cs-craft-index-right">Production Builds</span>
          </div>

          <div className="cs-craft-sec-head">
            <h2 className="cs-craft-sec-h2">
              Engineered for reliability. <span>Built with full ownership.</span>
            </h2>
            <p className="cs-craft-sec-sub">
              Every product below is running in live production — engineered end-to-end from UI and database schema to deployment.
            </p>
          </div>

          <div className="cs-craft-filters" role="group" aria-label="Filter projects by category">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={filter === cat.id}
                onClick={() => setFilter(cat.id)}
                className={`cs-craft-filter-btn ${filter === cat.id ? 'is-active' : ''}`}
              >
                <span>{cat.label}</span>
                <span className="cs-craft-filter-count">{cat.count}</span>
              </button>
            ))}
          </div>

          {filteredCases.length === 0 ? (
            <div className="cs-craft-empty">
              <h3>No published projects in {activeFilterObj?.label || 'this category'} yet.</h3>
              <p>We&apos;re actively shipping new builds in this area. Have a project in mind?</p>
              <Link to={`/contact-us?need=${encodeURIComponent(activeFilterObj?.label || '')}`}>
                Discuss a {activeFilterObj?.label} project <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="cs-craft-grid">
              {filteredCases.map((project, idx) => {
                const detailRoute = project.internalRoute || `/case-studies/${project.slug}`;
                const shortTitle = project.title.split(' — ')[0];
                const externalLive = project.liveUrl && project.liveUrl.startsWith('http') && !project.liveUrl.includes('novadesk.site');
                return (
                  <article key={project.id} className="cs-craft-card">
                    <Link to={detailRoute} className="cs-craft-media" aria-label={shortTitle}>
                      <WorkCardMedia
                        youtubeId={project.youtubeId}
                        video={project.video}
                        images={project.images}
                        fallbackImage={project.image}
                        alt={shortTitle}
                      />
                      <span className="cs-craft-badge">{project.categoryLabel || 'Production'}</span>
                    </Link>

                    <div className="cs-craft-card-body">
                      <div className="cs-craft-meta">
                        {String(idx + 1).padStart(2, '0')} · {project.industry || project.categoryLabel}
                      </div>

                      <h3 className="cs-craft-title">
                        <Link to={detailRoute}>{project.title}</Link>
                      </h3>

                      <p className="cs-craft-desc">{project.desc}</p>

                      <div className="cs-craft-tech-row">
                        {(project.techStack || []).slice(0, 4).map((tech) => (
                          <span key={tech} className="cs-craft-tech-pill">{tech}</span>
                        ))}
                      </div>

                      <div className="cs-craft-card-footer">
                        <Link to={detailRoute} className="cs-craft-primary-link">
                          <span>Explore project</span>
                          <ArrowUpRight size={15} />
                        </Link>

                        <div className="cs-craft-secondary-actions">
                          <button
                            type="button"
                            onClick={() => setSelectedCase(project)}
                            className="cs-craft-arch-btn"
                          >
                            Architecture
                          </button>
                          {externalLive && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cs-craft-live-link"
                            >
                              <span>Open live</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─── 3. ENGINEERING STANDARDS STRIP ──────────────────────────────── */}
      <section className="cs-standards-section">
        <div className="cs-container">
          <div className="cs-standards-title">
            <span className="cs-pill-badge" style={{ marginBottom: '12px' }}>Engineering Principles</span>
            <h2>How NovaDesk Delivers Predictable Results</h2>
            <p>Every product we ship adheres to four non-negotiable architectural mandates from discovery to deployment.</p>
          </div>

          <div className="cs-standards-grid">
            <div className="cs-standard-card">
              <span className="cs-standard-num">01 / ARCHITECTURE</span>
              <h3>Modular &amp; Type-Safe</h3>
              <p>Strict TypeScript and modular component layers so your product scales with future teams without rewrite debt.</p>
            </div>

            <div className="cs-standard-card">
              <span className="cs-standard-num">02 / PERFORMANCE</span>
              <h3>Sub-Second Speed</h3>
              <p>Edge asset caching, WebP optimizations, and lazy hydration tuned for maximum Google Core Web Vitals scores.</p>
            </div>

            <div className="cs-standard-card">
              <span className="cs-standard-num">03 / SECURITY</span>
              <h3>Bank-Grade Hardening</h3>
              <p>Strict CORS, CSRF defenses, RLS data isolation, and encrypted secrets management matching SOC2 and HIPAA standards.</p>
            </div>

            <div className="cs-standard-card">
              <span className="cs-standard-num">04 / OWNERSHIP</span>
              <h3>100% IP Handover</h3>
              <p>Zero vendor lock-in. Full repository ownership, clean documentation, CI/CD pipelines, and zero proprietary runtimes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Technical Architecture Deep Dive Modal ─────────────────── */}
      {selectedCase && (
        <div
          className="cs-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCase(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-modal-title"
        >
          <div className="cs-modal-window">
            <div className="cs-modal-header">
              <div>
                <span className="cs-modal-badge">
                  {selectedCase.categoryLabel} • {selectedCase.region}
                </span>
                <h3 id="cs-modal-title" className="cs-modal-title">
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="cs-modal-close-btn"
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="cs-modal-body">
              <div className="cs-modal-grid-2">
                <div className="cs-modal-box">
                  <h4>The Business Problem</h4>
                  <p>{selectedCase.challengesSolutions[0].challengeDesc}</p>
                </div>
                <div className="cs-modal-solution-box">
                  <h4>NovaDesk Engineered Solution</h4>
                  <p>{selectedCase.challengesSolutions[0].solutionDesc}</p>
                </div>
              </div>

              <div>
                <div className="cs-modal-section-title">
                  <CheckCircleIcon />
                  <span>Verified Production Benchmarks</span>
                </div>
                <div className="cs-modal-stats">
                  {selectedCase.metricsList.map((m, idx) => (
                    <div key={idx} className="cs-stat-item">
                      <div className="cs-stat-item-label">{m.label}</div>
                      <div className="cs-stat-item-val" style={{ fontSize: '18px' }}>{m.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedCase.architecture && (
                <div>
                  <div className="cs-modal-section-title">
                    <LayersIcon />
                    <span>Technical Architecture Blueprint</span>
                  </div>
                  <div className="cs-architecture-layer">
                    {selectedCase.architecture.map((layer, idx) => (
                      <div key={idx} className="cs-arch-row">
                        <div className="cs-arch-layer-name">{layer.layer}</div>
                        <div className="cs-arch-layer-detail">
                          <strong>{layer.title}:</strong> {layer.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedCase.testimonial && (
                <div className="cs-modal-testimonial">
                  <p className="cs-modal-testimonial-quote">
                    &ldquo;{selectedCase.testimonial.quote}&rdquo;
                  </p>
                  <div className="cs-modal-testimonial-author">
                    {selectedCase.testimonial.author}
                    <span className="cs-modal-testimonial-role">
                      — {selectedCase.testimonial.role}, {selectedCase.testimonial.company}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="cs-modal-footer">
              <span className="cs-modal-footer-note">
                Looking for detailed technical specs?
              </span>
              <Link
                to={`/case-studies/${selectedCase.slug}`}
                className="cs-btn-primary"
                onClick={() => setSelectedCase(null)}
                style={{ padding: '10px 20px', fontSize: '13.5px' }}
              >
                <span>Read Full Case Study</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
