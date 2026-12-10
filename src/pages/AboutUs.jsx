import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';

const AboutHero3DSphere = React.lazy(() => import('../components/AboutHero3DSphere'));

const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const PRINCIPLES = [
  {
    num: '01',
    title: 'Direct access, zero layers',
    desc: 'You work directly with the engineer architecting and writing your product. No account managers, no telephone game, and no lost context.',
  },
  {
    num: '02',
    title: 'Plain-language clarity',
    desc: 'Every technical decision, trade-off, timeline, and cost is explained clearly before work begins — so you always know what is being built and why.',
  },
  {
    num: '03',
    title: 'Built for speed and longevity',
    desc: 'We ship clean, maintainable React, Node.js, and Python codebases engineered for sub-second load times, strong SEO, and effortless scaling.',
  },
  {
    num: '04',
    title: 'Full ownership, no lock-in',
    desc: '100% source-code ownership, clean documentation, and your own cloud accounts from day one. We earn long-term partnerships by delivering results.',
  },
];

const PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Discovery & Scoping',
    desc: 'We map your business goals, user journeys, and technical constraints before writing a single line of code.',
  },
  {
    step: 'STEP 02',
    title: 'Architecture & Design',
    desc: 'Wireframes, UI systems, database schemas, and API contracts designed for clarity, speed, and conversion.',
  },
  {
    step: 'STEP 03',
    title: 'Iterative Engineering',
    desc: 'Weekly live staging previews so you see real progress, test features early, and steer every milestone.',
  },
  {
    step: 'STEP 04',
    title: 'Launch & Ongoing Care',
    desc: 'Production deployment, Search Console & analytics setup, plus responsive post-launch support and optimization.',
  },
];

const CAPABILITIES = [
  {
    title: 'Web Applications & Portals',
    desc: 'High-speed React & Next.js platforms, client portals, and B2B dashboards.',
    to: '/services/web-development',
  },
  {
    title: 'AI Systems & Automation',
    desc: 'Custom LLM agents, RAG workflows, and intelligent business automation.',
    to: '/services/ai-development',
  },
  {
    title: 'SaaS & Custom Software',
    desc: 'Multi-tenant SaaS products, offline-first HRMS, and ERP/CRM engines.',
    to: '/services/saas-development',
  },
  {
    title: 'Mobile App Engineering',
    desc: 'Cross-platform iOS & Android apps engineered for native performance.',
    to: '/services/mobile-app-development',
  },
  {
    title: 'E-Commerce Platforms',
    desc: 'Conversion-focused D2C & B2B storefronts with custom checkout & logistics.',
    to: '/services/ecommerce-development',
  },
];

const TECH_GROUPS = [
  {
    label: 'FRONTEND & INTERFACE',
    items: ['React 19', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js'],
  },
  {
    label: 'BACKEND & APIS',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST & GraphQL', 'WebSockets'],
  },
  {
    label: 'DATA & INFRASTRUCTURE',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Vercel', 'AWS / Docker', 'Cloudflare'],
  },
  {
    label: 'AI & AUTOMATION',
    items: ['OpenAI / Gemini', 'LangChain', 'RAG Pipelines', 'Playwright', 'Webhooks'],
  },
];

export default function AboutUs() {
  const [interactive3D, setInteractive3D] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    let timer = null;
    const enable = () => {
      setMount3D(true);
      cleanup();
    };
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('pointerdown', enable);
      window.removeEventListener('scroll', enable);
      window.removeEventListener('keydown', enable);
    };

    window.addEventListener('pointerdown', enable, { passive: true, once: true });
    window.addEventListener('scroll', enable, { passive: true, once: true });
    window.addEventListener('keydown', enable, { passive: true, once: true });

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => {
        timer = setTimeout(enable, 350);
      }, { timeout: 700 });
    } else {
      timer = setTimeout(enable, 450);
    }

    return cleanup;
  }, []);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about-us' },
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About NovaDesk | Founder-Led Web Development and AI Studio',
    description:
      'Meet NovaDesk, a founder-led studio building fast, modern websites and AI-powered tools for growing businesses. Honest advice, personal service, real results.',
    url: 'https://www.novadesk.site/about-us',
    publisher: {
      '@type': 'Organization',
      name: 'NovaDesk',
      founder: {
        '@type': 'Person',
        name: 'Harsh Prateek',
        jobTitle: 'Founder & Lead Developer',
        url: 'https://www.linkedin.com/in/itsharshprateek/',
      },
    },
  };

  return (
    <div className="au2-page">
      <SEO
        title="About NovaDesk | Founder-Led Web Development and AI Studio"
        description="Meet NovaDesk, a founder-led studio building fast, modern websites and AI-powered tools for growing businesses. Honest advice, personal service, real results."
        url="/about-us"
        keywords="About NovaDesk, Founder-led Software Studio Kolkata, Harsh Prateek Developer Kolkata, Boutique Web Development Agency Kolkata, AI Workflow Automation Studio Kolkata, Custom Software Engineering Firm Kolkata, Best Software Company in Kolkata Harsh Prateek"
        breadcrumbs={breadcrumbs}
        schema={aboutSchema}
      />

      <style>{`
        .au2-page {
          font-family: 'Plus Jakarta Sans', 'Space Grotesk', system-ui, sans-serif;
          color: #0A0A2E;
          background: #FFFFFF;
          overflow-x: hidden;
        }
        .au2-container {
          max-width: 1560px;
          width: 100%;
          margin: 0 auto;
          padding: 0 44px;
          box-sizing: border-box;
        }
        .au2-top-accent {
          height: 2px;
          width: 100%;
          background: linear-gradient(90deg, #2E29FF 0%, #7B78FF 48%, transparent 100%);
        }
        .au2-top-accent--soft {
          opacity: 0.5;
        }
        .au2-index-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid #DDE4F4;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .au2-index-left {
          color: #2E29FF;
        }
        .au2-index-right {
          color: #64748B;
        }
        .au2-overline {
          display: block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #2E29FF;
        }
        .au2-heading {
          margin: 0;
          font-size: clamp(34px, 3.6vw, 54px);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #0A0A2E;
        }
        .au2-heading-accent {
          background: linear-gradient(90deg, #2E29FF 0%, #6864FF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ─── 1. DARK ROYAL-BLUE HERO + ANIMATED MESH GRADIENT ──────────── */
        @keyframes au2AuroraA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-60px, 40px, 0) scale(1.14); }
        }
        @keyframes au2AuroraB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1.04); }
          50% { transform: translate3d(50px, -45px, 0) scale(0.92); }
        }
        @keyframes au2AuroraC {
          0%, 100% { transform: translate3d(-50%, -50%, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(-46%, -54%, 0) rotate(180deg) scale(1.08); }
        }
        @keyframes au2RingSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .au2-hero {
          position: relative;
          background: linear-gradient(135deg, #040717 0%, #091345 45%, #16169E 82%, #2421E8 100%);
          padding: 136px 0 82px;
          color: #FFFFFF;
          overflow: hidden;
        }
        .au2-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at 70% 45%, black 15%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at 70% 45%, black 15%, transparent 75%);
          pointer-events: none;
          z-index: 0;
        }
        .au2-hero-glow {
          position: absolute;
          top: -140px;
          right: -100px;
          width: 720px;
          height: 720px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(79, 93, 255, 0.48) 0%, rgba(46, 41, 255, 0.18) 45%, transparent 70%);
          filter: blur(55px);
          animation: au2AuroraA 14s ease-in-out infinite;
          will-change: transform;
          pointer-events: none;
          z-index: 0;
        }
        .au2-hero-glow-2 {
          position: absolute;
          bottom: -180px;
          left: 12%;
          width: 560px;
          height: 560px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(123, 120, 255, 0.14) 48%, transparent 72%);
          filter: blur(60px);
          animation: au2AuroraB 17s ease-in-out infinite;
          will-change: transform;
          pointer-events: none;
          z-index: 0;
        }
        .au2-hero-orb-stage {
          position: relative;
          width: 100%;
          max-width: 440px;
          aspect-ratio: 1 / 1;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }
        .au2-hero-orb-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 72%;
          height: 72%;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            rgba(46, 41, 255, 0.85),
            rgba(123, 120, 255, 0.72),
            rgba(56, 189, 248, 0.65),
            rgba(99, 102, 241, 0.8),
            rgba(46, 41, 255, 0.85)
          );
          filter: blur(36px);
          opacity: 0.78;
          animation: au2AuroraC 16s linear infinite;
          will-change: transform;
        }
        .au2-hero-orb-ring {
          position: relative;
          width: 68%;
          height: 68%;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: radial-gradient(circle at 32% 30%, rgba(165, 180, 255, 0.34), rgba(14, 24, 88, 0.55) 62%, rgba(6, 9, 28, 0.82) 100%);
          box-shadow:
            inset 0 0 48px rgba(123, 120, 255, 0.35),
            0 0 80px rgba(46, 41, 255, 0.42);
          backdrop-filter: blur(18px);
        }
        .au2-hero-orb-ring::before {
          content: '';
          position: absolute;
          inset: -26px;
          border-radius: 50%;
          border: 1px dashed rgba(147, 168, 255, 0.34);
          animation: au2RingSpin 28s linear infinite;
        }
        .au2-hero-orb-ring::after {
          content: '';
          position: absolute;
          inset: -52px;
          border-radius: 50%;
          border: 1px solid rgba(147, 168, 255, 0.14);
          border-top-color: rgba(147, 168, 255, 0.55);
          animation: au2RingSpin 20s linear infinite reverse;
        }
        .au2-hero-breadcrumb {
          margin-bottom: 20px;
        }
        .au2-hero-breadcrumb a,
        .au2-hero-breadcrumb span,
        .au2-hero-breadcrumb li {
          color: rgba(226, 232, 255, 0.78) !important;
        }
        .au2-hero-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
          gap: 56px;
          align-items: center;
        }
        .au2-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #A5B4FF;
        }
        .au2-live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4ADE80;
          box-shadow: 0 0 10px #4ADE80;
        }
        .au2-hero-h1 {
          margin: 16px 0 0;
          font-size: clamp(38px, 4.9vw, 70px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #FFFFFF;
        }
        .au2-hero-h1 span {
          color: #93A8FF;
        }
        .au2-hero-lead {
          margin: 24px 0 0;
          max-width: 720px;
          font-size: clamp(18px, 1.5vw, 22px);
          font-weight: 500;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.92);
        }
        .au2-hero-sub {
          margin: 14px 0 0;
          max-width: 680px;
          font-size: 17px;
          line-height: 1.65;
          color: rgba(226, 232, 255, 0.76);
        }
        .au2-hero-actions {
          margin-top: 34px;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }
        .au2-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 26px;
          border-radius: 12px;
          background: #FFFFFF;
          color: #131196;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 12px 30px rgba(4, 8, 28, 0.28);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .au2-btn-primary:hover {
          transform: translateY(-2px);
          background: #EEF2FF;
        }
        .au2-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 24px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          backdrop-filter: blur(8px);
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .au2-btn-secondary:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.16);
          border-color: rgba(255, 255, 255, 0.6);
        }
        .au2-hero-trust {
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          display: flex;
          flex-wrap: wrap;
          gap: 14px 28px;
          font-size: 14px;
          font-weight: 500;
          color: rgba(235, 240, 255, 0.88);
        }
        .au2-hero-trust-item {
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }
        .au2-hero-trust-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7B78FF;
        }
        .au2-hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 460px;
          width: 100%;
          z-index: 3;
        }
        .au2-hero-3d-stage {
          position: relative;
          width: 100%;
          height: 480px;
          max-width: 540px;
        }
        .au2-hero-copy {
          transition: opacity 0.35s ease, filter 0.35s ease;
        }
        .au2-hero--3d-active .au2-hero-copy {
          opacity: 0.16;
          filter: blur(1px);
          pointer-events: none;
        }
        .au2-hero--3d-active .au2-hero-visual {
          z-index: 8;
        }
        .au2-btn-3d {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 20px;
          border-radius: 9999px;
          border: 1px solid rgba(147, 168, 255, 0.45);
          background: rgba(46, 41, 255, 0.28);
          color: #E0E7FF;
          font-size: 14px;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .au2-btn-3d:hover {
          transform: translateY(-2px);
          background: rgba(46, 41, 255, 0.48);
          box-shadow: 0 10px 28px rgba(46, 41, 255, 0.35);
        }
        .au2-3d-exit-bar {
          position: relative;
          z-index: 12;
          margin-top: 22px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 11px 22px;
          border-radius: 9999px;
          border: 1px solid rgba(147, 197, 253, 0.65);
          background: linear-gradient(90deg, #2E29FF 0%, #4F46E5 100%);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(46, 41, 255, 0.48);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .au2-3d-exit-bar:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px rgba(46, 41, 255, 0.62);
        }

        /* ─── 2. OUR STORY (SOFT WHITE #FFFFFF) ───────────────────────── */
        .au2-story {
          background: #FFFFFF;
          padding: 0 0 84px;
        }
        .au2-section-body {
          padding-top: 64px;
        }
        .au2-story-grid {
          margin-top: 44px;
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          gap: 64px;
          align-items: start;
        }
        .au2-story-copy {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .au2-story-sublead {
          margin: 4px 0 0;
          font-size: 21px;
          font-weight: 600;
          line-height: 1.48;
          color: #1E293B;
        }
        .au2-story-p {
          margin: 0;
          font-size: 17.5px;
          line-height: 1.72;
          color: #475569;
        }
        .au2-story-quote {
          margin: 8px 0 0;
          padding: 4px 0 4px 22px;
          border-left: 3px solid #2E29FF;
          font-size: 18.5px;
          font-weight: 600;
          line-height: 1.55;
          color: #0A0A2E;
        }
        .au2-practice-card {
          background: #FFFFFF;
          border: 1px solid #DCE3F5;
          border-radius: 24px;
          padding: 34px;
          box-shadow: 0 20px 50px rgba(10, 10, 46, 0.05);
        }
        .au2-practice-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid #E5EAF8;
        }
        .au2-practice-badge {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #64748B;
        }
        .au2-practice-list {
          margin: 24px 0 0;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .au2-practice-item {
          padding-top: 18px;
          border-top: 1px solid #E5EAF8;
        }
        .au2-practice-item:first-child {
          padding-top: 0;
          border-top: none;
        }
        .au2-practice-item dt {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #2E29FF;
        }
        .au2-practice-item dd {
          margin: 6px 0 0;
        }
        .au2-practice-item strong {
          display: block;
          font-size: 18px;
          font-weight: 700;
          color: #0A0A2E;
          margin-bottom: 4px;
        }
        .au2-practice-item span {
          display: block;
          font-size: 15px;
          line-height: 1.6;
          color: #475569;
        }

        /* ─── 3. PRINCIPLES (DARK ROYAL-BLUE + ANIMATED BLUE GLOW) ─────── */
        .au2-principles {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #070D2C 0%, #0D1852 50%, #081038 100%);
          padding: 0 0 88px;
          color: #FFFFFF;
        }
        .au2-principles-glow-a,
        .au2-principles-glow-b {
          position: absolute;
          border-radius: 50%;
          filter: blur(72px);
          pointer-events: none;
          will-change: transform;
          z-index: 0;
        }
        .au2-principles-glow-a {
          top: -120px;
          left: -90px;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.42) 0%, rgba(123, 120, 255, 0.14) 55%, transparent 75%);
          animation: au2AuroraA 15s ease-in-out infinite;
        }
        .au2-principles-glow-b {
          bottom: -140px;
          right: -80px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(46, 41, 255, 0.2) 50%, transparent 75%);
          animation: au2AuroraB 18s ease-in-out infinite;
        }
        .au2-principles .au2-container {
          position: relative;
          z-index: 2;
        }
        .au2-principles .au2-index-bar {
          border-bottom-color: rgba(255, 255, 255, 0.14);
        }
        .au2-principles .au2-index-left {
          color: #93A8FF;
        }
        .au2-principles .au2-index-right {
          color: rgba(207, 218, 255, 0.72);
        }
        .au2-principles .au2-heading {
          color: #FFFFFF;
        }
        .au2-principles .au2-heading-accent {
          background: linear-gradient(90deg, #93A8FF 0%, #6890FF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .au2-principles-head {
          margin-top: 44px;
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          gap: 48px;
          align-items: end;
        }
        .au2-principles-intro {
          margin: 0;
          font-size: 17.5px;
          line-height: 1.68;
          color: #475569;
        }
        .au2-principles .au2-principles-intro {
          color: rgba(226, 232, 255, 0.82);
        }
        .au2-principles-list {
          margin-top: 48px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
        }
        .au2-principle-row {
          display: grid;
          grid-template-columns: minmax(0, 2fr) minmax(0, 4fr) minmax(0, 6fr);
          gap: 32px;
          align-items: baseline;
          padding: 32px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }
        .au2-principle-num {
          font-size: clamp(28px, 2.8vw, 38px);
          font-weight: 800;
          color: #93A8FF;
          letter-spacing: -0.02em;
        }
        .au2-principle-title {
          margin: 0;
          font-size: clamp(21px, 1.8vw, 25px);
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
        }
        .au2-principle-desc {
          margin: 0;
          font-size: 17px;
          line-height: 1.68;
          color: rgba(226, 232, 255, 0.82);
        }

        /* ─── 4. PROCESS TIMELINE (#FFFFFF) ───────────────────────────── */
        .au2-process {
          background: #FFFFFF;
          padding: 0 0 88px;
        }
        .au2-process-intro {
          margin-top: 44px;
          max-width: 780px;
        }
        .au2-process-sub {
          margin: 16px 0 0;
          font-size: 18px;
          line-height: 1.65;
          color: #475569;
        }
        .au2-timeline {
          margin-top: 52px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 32px;
          border-top: 2px solid #DCE3F5;
          padding-top: 34px;
        }
        .au2-timeline-step {
          position: relative;
        }
        .au2-timeline-dot {
          position: absolute;
          top: -42px;
          left: 0;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 3px solid #2E29FF;
          box-sizing: border-box;
        }
        .au2-timeline-step h3 {
          margin: 10px 0 0;
          font-size: 22px;
          font-weight: 700;
          color: #0A0A2E;
          line-height: 1.25;
        }
        .au2-timeline-step p {
          margin: 10px 0 0;
          font-size: 16px;
          line-height: 1.68;
          color: #475569;
        }

        /* ─── 5. CAPABILITIES & TECH STACK (#F0F4FF) ─────────────────── */
        .au2-capabilities {
          background: #F0F4FF;
          padding: 0 0 88px;
        }
        .au2-cap-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 64px;
          align-items: start;
        }
        .au2-cap-h2 {
          margin: 12px 0 0;
          font-size: clamp(28px, 2.8vw, 38px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: #0A0A2E;
        }
        .au2-cap-intro {
          margin: 14px 0 0;
          font-size: 17px;
          line-height: 1.65;
          color: #475569;
        }
        .au2-cap-list {
          margin-top: 30px;
          border-top: 1px solid #D5DEF3;
        }
        .au2-cap-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 20px 0;
          border-bottom: 1px solid #D5DEF3;
          text-decoration: none;
          color: inherit;
          transition: transform 0.2s ease;
        }
        .au2-cap-link:hover {
          transform: translateX(6px);
        }
        .au2-cap-link h3 {
          margin: 0;
          font-size: 18.5px;
          font-weight: 700;
          color: #0A0A2E;
          transition: color 0.2s ease;
        }
        .au2-cap-link:hover h3 {
          color: #2E29FF;
        }
        .au2-cap-link p {
          margin: 4px 0 0;
          font-size: 15px;
          color: #475569;
          line-height: 1.5;
        }
        .au2-cap-arrow {
          color: #2E29FF;
          flex-shrink: 0;
        }
        .au2-tech-card {
          margin-top: 30px;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #DCE3F5;
          border-radius: 22px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .au2-tech-pills {
          margin-top: 10px;
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }
        .au2-tech-pill {
          padding: 7px 14px;
          border-radius: 8px;
          background: #F6F8FF;
          border: 1px solid #DCE3F5;
          font-size: 14px;
          font-weight: 600;
          color: #1E293B;
        }

        /* ─── 6. FOUNDER / TEAM (#FFFFFF) ─────────────────────────────── */
        .au2-founder {
          background: #FFFFFF;
          padding: 0 0 88px;
        }
        .au2-founder-grid {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
          gap: 64px;
          align-items: center;
        }
        .au2-founder-card {
          background: #FFFFFF;
          border: 1px solid #DCE3F5;
          border-radius: 24px;
          padding: 36px;
          box-shadow: 0 18px 46px rgba(10, 10, 46, 0.05);
        }
        .au2-founder-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          padding-bottom: 20px;
          border-bottom: 1px solid #E5EAF8;
        }
        .au2-founder-id {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .au2-founder-img {
          width: 78px;
          height: 78px;
          border-radius: 16px;
          object-fit: cover;
          object-position: center top;
          border: 1px solid #DCE3F5;
          flex-shrink: 0;
        }
        .au2-founder-id h3 {
          margin: 0;
          font-size: 24px;
          font-weight: 800;
          color: #0A0A2E;
        }
        .au2-founder-id span {
          display: block;
          margin-top: 3px;
          font-size: 15px;
          font-weight: 600;
          color: #2E29FF;
        }
        .au2-founder-loc {
          font-size: 13px;
          font-weight: 600;
          color: #64748B;
        }
        .au2-founder-bio {
          margin: 22px 0 0;
          font-size: 17px;
          line-height: 1.72;
          color: #475569;
        }
        .au2-founder-foot {
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #E5EAF8;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .au2-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 9999px;
          background: #F4F6FF;
          border: 1px solid #DCE3F5;
          font-size: 14.5px;
          font-weight: 600;
          color: #0A0A2E;
          text-decoration: none;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .au2-pill-btn:hover {
          background: #2E29FF;
          border-color: #2E29FF;
          color: #FFFFFF;
        }

        /* ─── RESPONSIVE (TABLET & MOBILE) ────────────────────────────── */
        @media (max-width: 1080px) {
          .au2-container { padding: 0 24px; }
          .au2-hero { padding: 120px 0 56px; }
          .au2-hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .au2-hero-visual { min-height: 320px; }
          .au2-hero-3d-stage { height: 340px; max-width: 360px; }
          .au2-story-grid,
          .au2-principles-head,
          .au2-cap-grid,
          .au2-founder-grid { grid-template-columns: 1fr; gap: 36px; }
          .au2-timeline {
            grid-template-columns: 1fr;
            border-top: none;
            border-left: 2px solid #DCE3F5;
            padding-top: 0;
            padding-left: 26px;
            gap: 28px;
          }
          .au2-timeline-dot {
            top: 4px;
            left: -34px;
          }
        }
        @media (max-width: 640px) {
          .au2-container { padding: 0 18px; }
          .au2-hero { padding: 104px 0 44px; }
          .au2-hero-actions a { width: 100%; justify-content: center; }
          .au2-section-body { padding-top: 40px; }
          .au2-story,
          .au2-principles,
          .au2-process,
          .au2-capabilities,
          .au2-founder { padding-bottom: 52px; }
          .au2-index-bar { flex-direction: column; align-items: flex-start; gap: 6px; }
          .au2-principle-row { grid-template-columns: 1fr; gap: 10px; padding: 24px 0; }
          .au2-practice-card,
          .au2-tech-card,
          .au2-founder-card { padding: 24px 20px; border-radius: 18px; }
        }
      `}</style>

      {/* ─── 1. DARK ROYAL-BLUE HERO + INTERACTIVE THREE.JS SPHERE ──── */}
      <section className={`au2-hero ${interactive3D ? 'au2-hero--3d-active' : ''}`}>
        <div className="au2-hero-glow" aria-hidden="true" />
        <div className="au2-hero-glow-2" aria-hidden="true" />
        <div className="au2-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="au2-hero-breadcrumb">
            <Breadcrumb items={breadcrumbs} />
          </div>

          <div className="au2-hero-grid">
            <div className="au2-hero-copy">
              <div className="au2-kicker">
                <span className="au2-live-dot" aria-hidden="true" />
                <span>ABOUT NOVADESK STUDIO</span>
              </div>

              <h1 className="au2-hero-h1">
                Small studio.<br />
                <span>Big care for every build.</span>
              </h1>

              <p className="au2-hero-lead">
                NovaDesk is a founder-led software and AI engineering studio that builds fast, modern web platforms and automation systems for growing businesses.
              </p>
              <p className="au2-hero-sub">
                No agency runaround, no middlemen. You talk directly to the engineer designing your architecture and shipping your product.
              </p>

              <div className="au2-hero-actions">
                <Link to="/get-a-free-quote" className="au2-btn-primary">
                  <span>Start a conversation</span>
                  <ArrowRight size={17} />
                </Link>
                <Link to="/case-studies" className="au2-btn-secondary">
                  <span>See our work</span>
                  <ArrowUpRight size={17} />
                </Link>
                <button
                  type="button"
                  className="au2-btn-3d"
                  onClick={() => {
                    setMount3D(true);
                    setInteractive3D(true);
                  }}
                >
                  <span>Interact with 3D</span>
                </button>
              </div>

              <div className="au2-hero-trust">
                <div className="au2-hero-trust-item">
                  <span className="au2-hero-trust-dot" aria-hidden="true" />
                  <span>Zero account managers</span>
                </div>
                <div className="au2-hero-trust-item">
                  <span className="au2-hero-trust-dot" aria-hidden="true" />
                  <span>Direct developer access</span>
                </div>
                <div className="au2-hero-trust-item">
                  <span className="au2-hero-trust-dot" aria-hidden="true" />
                  <span>100% source-code ownership</span>
                </div>
              </div>
            </div>

            <div className="au2-hero-visual">
              <div className="au2-hero-3d-stage">
                {mount3D ? (
                  <React.Suspense
                    fallback={
                      <div className="au2-hero-orb-stage" aria-hidden="true">
                        <div className="au2-hero-orb-core" />
                        <div className="au2-hero-orb-ring" />
                      </div>
                    }
                  >
                    <AboutHero3DSphere interactive={interactive3D} />
                  </React.Suspense>
                ) : (
                  <div className="au2-hero-orb-stage" aria-hidden="true">
                    <div className="au2-hero-orb-core" />
                    <div className="au2-hero-orb-ring" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {interactive3D && (
            <button
              type="button"
              className="au2-3d-exit-bar"
              onClick={() => setInteractive3D(false)}
            >
              <span>× Exit 3D Mode (Drag / Click Active)</span>
            </button>
          )}
        </div>
      </section>

      {/* ─── 2. OUR STORY & STUDIO PRACTICE (#FFFFFF) ──────────────────── */}
      <section className="au2-story">
        <div className="au2-top-accent" aria-hidden="true" />
        <div className="au2-container au2-section-body">
          <div className="au2-index-bar">
            <span className="au2-index-left">OUR STORY</span>
            <span className="au2-index-right">INDEPENDENT STUDIO · GREATER KOLKATA, INDIA</span>
          </div>

          <div className="au2-story-grid">
            <div className="au2-story-copy">
              <h2 className="au2-heading">
                Why NovaDesk <span className="au2-heading-accent">exists.</span>
              </h2>
              <p className="au2-story-sublead">
                Understanding how a business really works before writing a single line of code.
              </p>
              <p className="au2-story-p">
                We started NovaDesk because we kept seeing the same pattern: ambitious businesses held back by slow websites, and traditional agencies disappearing behind account managers the moment an invoice was paid.
              </p>
              <p className="au2-story-p">
                Every engagement starts with your actual bottlenecks — where leads slip away, what slows down operations, and what your customers need first. Then we engineer clean, fast software tailored to solve it.
              </p>
              <blockquote className="au2-story-quote">
                &ldquo;A small studio where every build gets founder-level focus, plain-language clarity, and production-grade engineering.&rdquo;
              </blockquote>
            </div>

            <div className="au2-practice-card">
              <div className="au2-practice-head">
                <span className="au2-overline">STUDIO PRACTICE</span>
                <span className="au2-practice-badge">DIRECT ACCESS</span>
              </div>

              <dl className="au2-practice-list">
                <div className="au2-practice-item">
                  <dt>MODEL</dt>
                  <dd>
                    <strong>Founder-Led Engineering</strong>
                    <span>Direct Slack, WhatsApp, and call access with the developer building your system.</span>
                  </dd>
                </div>
                <div className="au2-practice-item">
                  <dt>FOCUS</dt>
                  <dd>
                    <strong>Web, SaaS &amp; Practical AI</strong>
                    <span>Production React platforms, offline-capable HRMS/ERP, and real-world AI workflows.</span>
                  </dd>
                </div>
                <div className="au2-practice-item">
                  <dt>OWNERSHIP</dt>
                  <dd>
                    <strong>100% Client-Owned Code</strong>
                    <span>Clean Git repositories, zero vendor lock-in, and documented cloud handoff.</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. FOUR GUIDING PRINCIPLES (DARK ROYAL-BLUE + BLUE GLOW) ── */}
      <section className="au2-principles">
        <div className="au2-principles-glow-a" aria-hidden="true" />
        <div className="au2-principles-glow-b" aria-hidden="true" />
        <div className="au2-top-accent" aria-hidden="true" />
        <div className="au2-container au2-section-body">
          <div className="au2-index-bar">
            <span className="au2-index-left">WHAT WE BELIEVE</span>
            <span className="au2-index-right">FOUR GUIDING PRINCIPLES</span>
          </div>

          <div className="au2-principles-head">
            <h2 className="au2-heading">
              Principles that guide <span className="au2-heading-accent">every build.</span>
            </h2>
            <p className="au2-principles-intro">
              Great software comes from disciplined engineering, transparent communication, and respecting your time and budget.
            </p>
          </div>

          <div className="au2-principles-list">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="au2-principle-row">
                <div className="au2-principle-num">{item.num}</div>
                <h3 className="au2-principle-title">{item.title}</h3>
                <p className="au2-principle-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FOUR-STAGE DELIVERY PROCESS (#FFFFFF) ──────────────────── */}
      <section className="au2-process">
        <div className="au2-top-accent" aria-hidden="true" />
        <div className="au2-container au2-section-body">
          <div className="au2-index-bar">
            <span className="au2-index-left">HOW WE WORK</span>
            <span className="au2-index-right">FOUR-STAGE DELIVERY</span>
          </div>

          <div className="au2-process-intro">
            <h2 className="au2-heading">
              From idea to <span className="au2-heading-accent">production launch.</span>
            </h2>
            <p className="au2-process-sub">
              A clear, predictable workflow with weekly live demos so there are zero surprises on launch day.
            </p>
          </div>

          <div className="au2-timeline">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="au2-timeline-step">
                <span className="au2-timeline-dot" aria-hidden="true" />
                <span className="au2-overline">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. CAPABILITIES & TECH STACK (#F0F4FF) ────────────────────── */}
      <section className="au2-capabilities">
        <div className="au2-top-accent au2-top-accent--soft" aria-hidden="true" />
        <div className="au2-container au2-section-body">
          <div className="au2-cap-grid">
            <div>
              <span className="au2-overline">WHAT WE BUILD</span>
              <h2 className="au2-cap-h2">Systems engineered for growth</h2>
              <p className="au2-cap-intro">
                Every product is built from scratch around your workflows, brand, and performance goals.
              </p>

              <div className="au2-cap-list">
                {CAPABILITIES.map((cap) => (
                  <Link key={cap.to} to={cap.to} className="au2-cap-link">
                    <div>
                      <h3>{cap.title}</h3>
                      <p>{cap.desc}</p>
                    </div>
                    <span className="au2-cap-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="au2-overline">OUR TECHNOLOGY</span>
              <h2 className="au2-cap-h2">Modern, battle-tested stack</h2>
              <p className="au2-cap-intro">
                We choose reliable, mainstream technologies that are fast to ship and easy for any future team to maintain.
              </p>

              <div className="au2-tech-card">
                {TECH_GROUPS.map((grp) => (
                  <div key={grp.label}>
                    <span className="au2-overline">{grp.label}</span>
                    <div className="au2-tech-pills">
                      {grp.items.map((tech) => (
                        <span key={tech} className="au2-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. THE PEOPLE BEHIND THE WORK (#FFFFFF) ───────────────────── */}
      <section className="au2-founder">
        <div className="au2-top-accent" aria-hidden="true" />
        <div className="au2-container au2-section-body">
          <div className="au2-founder-grid">
            <div>
              <span className="au2-overline">THE PEOPLE BEHIND THE WORK</span>
              <h2 className="au2-heading" style={{ marginTop: '12px' }}>
                Led by an <span className="au2-heading-accent">engineer,</span> not a sales desk.
              </h2>
              <p className="au2-principles-intro" style={{ marginTop: '18px' }}>
                When you partner with NovaDesk, you collaborate directly with the founder who architects your codebase and cares about every detail.
              </p>
            </div>

            <div className="au2-founder-card">
              <div className="au2-founder-head">
                <div className="au2-founder-id">
                  <img
                    src="/hero-my-image.webp"
                    alt="Harsh Prateek — Founder & Lead Developer at NovaDesk"
                    className="au2-founder-img"
                    loading="lazy"
                  />
                  <div>
                    <h3>Harsh Prateek</h3>
                    <span>Founder &amp; Lead Engineer</span>
                  </div>
                </div>
                <span className="au2-founder-loc">Greater Kolkata, WB</span>
              </div>

              <p className="au2-founder-bio">
                Full-stack architect and AI product builder focused on helping businesses replace clunky workflows with fast web applications, custom SaaS systems, and practical automation. Every project is built with direct communication, clean code, and measurable business impact.
              </p>

              <div className="au2-founder-foot">
                <a
                  href="https://www.linkedin.com/in/itsharshprateek/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="au2-pill-btn"
                >
                  <LinkedinIcon />
                  <span>Connect on LinkedIn</span>
                </a>
                <Link to="/get-a-free-quote" className="au2-pill-btn">
                  <span>Get a Free Quote</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
