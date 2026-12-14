import { Calculator, ArrowDown } from 'lucide-react';
import ProjectPlanner from '../components/ProjectPlanner';
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { blogService } from '../services/blogService';
import { caseStudies } from '../data/caseStudiesData';
import MutedYoutubeEmbed from '../components/MutedYoutubeEmbed';

const FaqSection = React.lazy(() => import('../components/FaqSection'));
import { HeroInteractiveStage } from '../../HeroInteractiveStage';

// ─── ICONS ─────────────────────────────────────────────────────────────────
const IconAI = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M15 2.25V5.25M16.5 3.75H13.5M3 12.75V14.25M3.75 13.5H2.25M7.45 11.625a2.5 2.5 0 01-.49-.688L1.77 9.361a.5.5 0 010-.722l5.19-1.576a2.5 2.5 0 001.44-1.44l1.186-4.6a.5.5 0 01.964 0l1.185 4.6a2.5 2.5 0 001.44 1.44l4.6 1.186a.5.5 0 010 .964l-4.6 1.185a2.5 2.5 0 00-1.44 1.44l-1.185 4.6a.5.5 0 01-.964 0l-1.186-4.6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconWeb = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M7.5 3V6M1.5 6H16.5M4.5 3V6M3 3H15C15.83 3 16.5 3.67 16.5 4.5v9c0 .83-.67 1.5-1.5 1.5H3c-.83 0-1.5-.67-1.5-1.5v-9C1.5 3.67 2.17 3 3 3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconMobile = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M9 13.5H9.0075M5.25 1.5H12.75c.83 0 1.5.67 1.5 1.5v12c0 .83-.67 1.5-1.5 1.5H5.25c-.83 0-1.5-.67-1.5-1.5V3c0-.83.67-1.5 1.5-1.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconCode = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M12 13.5L16.5 9 12 4.5M6 4.5L1.5 9 6 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconDevOps = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M13.5 12L16.5 9l-3-3M4.5 6L1.5 9l3 3M10.875 3l-3.75 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconMVP = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M9 1.5L11.12 6.26L16.5 7.27L12.75 10.9L13.74 16.5L9 14.01L4.26 16.5L5.25 10.9L1.5 7.27L6.88 6.26L9 1.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconCheck = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18.33C14.6 18.33 18.33 14.6 18.33 10S14.6 1.67 10 1.67 1.67 5.4 1.67 10 5.4 18.33 10 18.33zm4.12-11.25L8.5 12.58 5.63 9.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconArrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M16 9.41L7.4 18.02 5.98 16.6 14.59 8H7V6h11v11h-2V9.41z" fill="currentColor" /></svg>
);
/* Unused icons/helpers commented out for bundle size optimization
const IconPin = () => (
  <svg width="10" height="14" viewBox="0 0 10 14" fill="none"><path d="M5 13.67c-.16 0-.29-.04-.4-.13a.73.73 0 01-.25-.35c-.21-.62-.48-1.2-.8-1.74-.31-.55-.75-1.18-1.32-1.92C1.67 8.78 1.2 8.08.85 7.42.5 6.75.33 5.95.33 5c0-1.3.45-2.4 1.35-3.3C2.59.79 3.7.33 5 .33s2.4.46 3.3 1.37C9.21 2.6 9.67 3.7 9.67 5c0 1.01-.2 1.86-.58 2.53-.38.67-.82 1.32-1.32 1.97-.6.8-1.06 1.47-1.37 2-.3.52-.55 1.08-.75 1.68a.73.73 0 01-.25.32c-.11.08-.24.12-.4.12zm0-8c.47 0 .86-.16 1.18-.48.32-.32.49-.71.49-1.19s-.17-.87-.49-1.18A1.62 1.62 0 005 3.33c-.47 0-.86.16-1.18.48C3.5 4.13 3.33 4.52 3.33 5s.17.87.49 1.19c.32.32.71.48 1.18.48z" fill="currentColor" /></svg>
);
const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
);
*/
const IconCart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);
const IconCloud = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
);

// ─── FAQ ITEM ─────────────────────────────────────────────────────────────
/* Unused legacy FaqItem helper commented out (FaqSection is lazy-loaded)
const IconChevronDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
);

function FaqItem({ q, a, open, onToggle, id = 0 }) {
  return (
    <div className={`nd-faq-item ${open ? 'nd-faq-open' : ''}`}>
      <button
        type="button"
        className="nd-faq-q"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        id={`faq-btn-${id}`}
      >
        <span>{q}</span>
        <span className="nd-faq-icon" aria-hidden="true">
          <IconChevronDown />
        </span>
      </button>
      {open && (
        <div
          className="nd-faq-a"
          id={`faq-answer-${id}`}
          role="region"
          aria-labelledby={`faq-btn-${id}`}
        >
          {a}
        </div>
      )}
    </div>
  );
}
*/

function useSliderVisibility(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

function WorkMediaSlider({ youtubeId, video, images, fallbackImage, alt }) {
  const slides = Array.isArray(images) && images.length > 0 ? images : [fallbackImage];
  const [idx, setIdx] = useState(0);
  const sliderRef = useRef(null);
  const visible = useSliderVisibility(sliderRef);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!visible || youtubeId || video || slides.length <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [visible, youtubeId, video, slides.length, paused]);

  if (youtubeId) {
    return (
      <MutedYoutubeEmbed
        youtubeId={youtubeId}
        posterImage={fallbackImage}
        title={`${alt} promo video`}
        loading="lazy"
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
      />
    );
  }

  return (
    <div
      ref={sliderRef}
      className="nd-work-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="nd-work-slider-track"
        style={{ transform: `translate3d(-${idx * 100}%, 0, 0)` }}
      >
        {slides.map((src, sIdx) => (
          <div key={src} className="nd-work-slider-slide">
            <img
              src={src}
              alt={`${alt} preview ${sIdx + 1}`}
              loading={sIdx === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}
      </div>
      <div className="nd-work-slider-dots" aria-hidden="true">
        {slides.map((src, sIdx) => (
          <span
            key={src}
            className={`nd-work-slider-dot ${sIdx === idx ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── TECH STACK DATA FOR TICKER ───────────────────────────────────────────
const techRow1 = [
  { name: 'Next.js', icon: <svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="80" stroke="#000000" strokeWidth="12" /><path d="M136.5 125L94.5 73.5V125H82.5V55H92.5L134.5 106.5V55H146.5V125H136.5Z" fill="#000000" /></svg> },
  { name: 'FastAPI', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15V12.5H8.5l4-6.5V11h2.5l-4 6z" fill="#009688" /></svg> },
  { name: 'Supabase', icon: <svg viewBox="0 0 24 24" fill="none"><path d="M19 10h-6.5l3.5-7.5H8L4 14h6.5l-3.5 7.5H16L19 10z" fill="#3ECF8E" /></svg> },
  { name: 'OpenAI', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.3 9.3a5.5 5.5 0 0 0-2.8-2.8 5.6 5.6 0 0 0-5.8.7 5.6 5.6 0 0 0-2.5-4.1A5.6 5.6 0 0 0 4.6 4a5.6 5.6 0 0 0 .7 5.8A5.6 5.6 0 0 0 1.2 12a5.6 5.6 0 0 0 2.7 4.9A5.6 5.6 0 0 0 9.7 18a5.6 5.6 0 0 0 2.5 4 5.6 5.6 0 0 0 5.6-1 5.6 5.6 0 0 0-.7-5.8 5.6 5.6 0 0 0 4.2-2.1c1.2-1.1 1.7-2.6 1.7-3.8zm-11.8 8.1c-.6 0-1.1-.3-1.4-.8l-3-5.2a1.6 1.6 0 0 1 .6-2.2 1.6 1.6 0 0 1 2.2.6l3 5.2a1.6 1.6 0 0 1-.6 2.2c-.3.2-.5.2-.8.2zm4.1-1.1l-3-5.2a1.6 1.6 0 0 1 .6-2.2 1.6 1.6 0 0 1 2.2.6l3 5.2a1.6 1.6 0 0 1-.6 2.2 1.6 1.6 0 0 1-2.2-.6zm-5-8.7c-.3-.2-.5-.5-.5-.8a1.6 1.6 0 0 1 1.6-1.6c.6 0 1.1.3 1.4.8l3 5.2a1.6 1.6 0 0 1-.6 2.2 1.6 1.6 0 0 1-2.2-.6l-3-5.2z" fill="#10A37F" /></svg> },
  { name: 'PostgreSQL', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7.58 2 4 3.79 4 6v12c0 2.21 3.58 4 8 4s8-1.79 8-4V6c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.34 6 2s-2.13 2-6 2-6-1.34-6-2 2.13-2 6-2zm6 14c0 .66-2.13 2-6 2s-6-1.34-6-2v-3.5c1.45 1.05 3.65 1.5 6 1.5s4.55-.45 6-1.5V18zm0-5c0 .66-2.13 2-6 2s-6-1.34-6-2V9.5c1.45 1.05 3.65 1.5 6 1.5s4.55-.45 6-1.5V13z" fill="#336791" /></svg> },
  { name: 'TypeScript', icon: <svg viewBox="0 0 100 100" fill="currentColor"><rect width="100" height="100" rx="15" fill="#3178C6" /><path d="M35 30h-10v45h-10v-45h-10v-10h30v10zm45 20c0 5-2 9-5 12-3 3-8 4-15 4-5 0-9-1-13-3v-10c4 2 8 3 12 3 4 0 7-1 9-2s3-4 3-6c0-2-1-4-2-5s-5-3-9-4c-6-2-10-4-12-7s-3-7-3-11c0-5 2-9 5-12s8-4 14-4c5 0 9 1 13 3v10c-4-2-7-3-11-3-3 0-6 1-8 2s-2 3-2 5c0 2 1 4 2 5s4 3 8 4c6 2 10 4 13 7s4 7 4 11z" fill="#ffffff" transform="translate(10, 5) scale(0.8)" /></svg> }
];

const techRow2 = [
  { name: 'React', icon: <svg viewBox="-11.5 -10.23174 23 20.46348"><circle cx="0" cy="0" r="2.05" fill="#61DAFB" /><g stroke="#61DAFB" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g></svg> },
  { name: 'Flutter', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.314 0L2.3 12l3.6 3.6 15.8-15.8H14.314zM21.7 12l-3.6-3.6L5.9 20.6l3.6 3.6L21.7 12z" fill="#02569B" /></svg> },
  { name: 'Vercel', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 22.5L12 1.5 0 22.5z" fill="#000000" /></svg> },
  { name: 'Docker', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 13.5V15h20v-1.5H2zm1-2.5h3v2H3v-2zm4 0h3v2H7v-2zm4 0h3v2h-3v-2zm4 0h3v2h-3v-2zm-12-3h3v2H3V8zm4 0h3v2H7V8zm4 0h3v2h-3V8zm-8-3h3v2H3V5zm4 0h3v2H7V5z" fill="#2496ED" /></svg> },
  { name: 'Claude', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5-1.5-2.5-3.5-2.5-5.5s1-4 2.5-5.5 3.5-2.5 5.5-2.5 4 1 5.5 2.5 2.5 3.5 2.5 5.5-1 4-2.5 5.5-3.5 2.5-5.5 2.5-4-1-5.5-2.5z" stroke="#D97706" /><path d="M12 6v12M6 12h12M7.75 7.75l8.5 8.5M7.75 16.25l8.5-8.5" stroke="#D97706" /></svg> },
  { name: 'Tailwind', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.4 1.7 1.2 1.3 2.7 2.9 5.4 2.9 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.4-1.7-1.2-1.3-2.7-2.9-5.4-2.9zm-6 6.4c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.4 1.7 1.2 1.3 2.7 2.9 5.4 2.9 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.4-1.7-1.2-1.3-2.7-2.9-5.4-2.9z" fill="#38BDF8" /></svg> }
];


const pillarsData = [
  {
    num: '01',
    group: 'product',
    title: 'Product Engineering',
    accent: '#6a215b',
    bgImage: '/pillars/engineering.webp',
    link: '/services/web-application-development',
    subhead: 'Turning Product Strategy Into Scalable Digital Products',
    bullets: [
      'Scalable product architecture and technology decisions',
      'Full-stack product development and platform engineering',
      'AI-enabled product capabilities and integrations'
    ],
    summary: 'We turn product strategy into resilient digital products built to scale, evolve, and deliver long-term value.'
  },
  {
    num: '02',
    group: 'design',
    title: 'Experience Design',
    accent: '#0f5a4e',
    bgImage: '/pillars/experience-design.webp',
    link: '/services/ui-ux-design',
    subhead: 'Design That Drives Adoption, Not Just Aesthetics',
    bullets: [
      'User research & behavioral insight',
      'Experience strategy & service design',
      'Product UX/UI design & interaction design',
      'Design systems for scalable digital products'
    ],
    summary: 'Intuitive experiences that drive adoption and engagement.'
  },
  {
    num: '03',
    group: 'data',
    title: 'Data & AI',
    accent: '#9e3a24',
    bgImage: '/pillars/data-ai.webp',
    link: '/services/ai-development',
    subhead: 'Building The Foundations For Enterprise AI',
    bullets: [
      'AI readiness assessment and strategic use-case discovery',
      'Responsible AI governance, risk, and compliance frameworks',
      'Data platform readiness for AI and machine learning',
      'AI innovation labs and rapid prototyping programs'
    ],
    summary: 'Preparing data, platforms, and governance for AI adoption.'
  },
  {
    num: '04',
    group: 'transformation',
    title: 'Digital Transformation',
    accent: '#1e4d73',
    bgImage: '/pillars/digital-transformation.webp',
    link: '/services/custom-software-development',
    subhead: 'Enterprise Transformation With Product Thinking & Engineering.',
    bullets: [
      'Digital transformation strategy and business model evolution',
      'Legacy modernization and platform reinvention',
      'Cloud-native architecture and connected digital ecosystems',
      'Intelligent automation and AI-enabled operations'
    ],
    summary: 'Enabling enterprises to scale and deliver value.'
  },
  {
    num: '05',
    group: 'quality',
    title: 'Quality Engineering',
    accent: '#113a6e',
    bgImage: '/pillars/quality-engineering.webp',
    link: '/services/website-maintenance',
    subhead: 'Ensuring Digital Products Perform Flawlessly At Scale',
    bullets: [
      'Test strategy and automated testing frameworks',
      'Continuous testing within CI/CD pipelines',
      'Performance, security, and reliability testing'
    ],
    summary: 'We embed quality across the product lifecycle to ensure reliability, performance, and user trust.'
  }
];

/* Previous service-to-pillar links
const servicePillars = {
  product: { title: 'Product Engineering', link: '/services/web-application-development' },
  design: { title: 'Experience Design', link: '/services/ui-ux-design' },
  data: { title: 'Data & AI', link: '/services/ai-development' },
  transformation: { title: 'Digital Transformation', link: '/services/custom-software-development' },
  quality: { title: 'Quality Engineering', link: '/services/website-maintenance' },
};

*/
const RESOURCE_FILTERS = [
  'Artificial Intelligence',
  'Application Development',
  'Cloud Modernization',
  'Cybersecurity & FinTech',
  'Data & Automation',
  'Design & UX',
  'Healthcare IT',
  'SaaS Engineering',
  'Web Engineering',
  'Enterprise Strategy'
];

const RESOURCE_CATALOG_DEFAULTS = [
  {
    slug: 'ai-integration-in-healthcare-software',
    title: 'AI Integration in Healthcare Software: Trends and Use Cases',
    coverImage: '/insights/healthcare-ai.webp',
    categories: ['Artificial Intelligence', 'Healthcare IT', 'Cybersecurity & FinTech'],
    tagLabel: 'Blog'
  },
  {
    slug: 'cybersecurity-and-compliance-in-fintech',
    title: 'Cybersecurity and PCI-DSS Compliance in Modern FinTech Platforms',
    coverImage: '/insights/fintech-cybersecurity.webp',
    categories: ['Cybersecurity & FinTech', 'Healthcare IT', 'Cloud Modernization'],
    tagLabel: 'Blog'
  },
  {
    slug: 'cloud-application-modernization-guide',
    title: 'Cloud Application Modernization: Migrating Legacy Systems Safely',
    coverImage: '/insights/cloud-modernization.webp',
    categories: ['Cloud Modernization', 'Application Development', 'Cybersecurity & FinTech', 'Enterprise Strategy'],
    tagLabel: 'Blog'
  },
  {
    slug: 'enterprise-automation-and-data-engineering',
    title: 'Enterprise Automation & Data Pipelines for Regulated Operations',
    coverImage: '/insights/data-automation.webp',
    categories: ['Data & Automation', 'Artificial Intelligence', 'Healthcare IT', 'Cybersecurity & FinTech'],
    tagLabel: 'Blog'
  },
  {
    slug: 'accelerating-dev-with-generative-ai',
    title: 'Accelerating Custom Software Development with Generative AI',
    coverImage: '/insights/generative-ai-dev.webp',
    categories: ['Artificial Intelligence', 'Application Development', 'Data & Automation'],
    tagLabel: 'Blog'
  },
  {
    slug: 'custom-saas-architecture',
    title: 'Building a Multi-Tenant SaaS Platform for Scale in 2026',
    coverImage: '/insights/multi-tenant-saas.webp',
    categories: ['SaaS Engineering', 'Cloud Modernization', 'Enterprise Strategy'],
    tagLabel: 'Blog'
  },
  {
    slug: 'hiring-react-js-development-company',
    title: 'The Ultimate Guide to Hiring a React.js Development Company',
    coverImage: '/insights/react-engineering.webp',
    categories: ['Web Engineering', 'Application Development', 'Design & UX'],
    tagLabel: 'Blog'
  },
  {
    slug: 'saas-vs-custom-software-which-is-right-for-your-business',
    title: 'SaaS vs Custom Software: Which Is Right for Your Business?',
    coverImage: '/insights/saas-vs-custom.webp',
    categories: ['SaaS Engineering', 'Application Development', 'Enterprise Strategy'],
    tagLabel: 'Blog'
  },
  {
    slug: 'why-startups-choose-nodejs-for-backend',
    title: 'Why High-Growth Startups Choose Node.js for Backend Scale',
    coverImage: '/insights/nodejs-backend.webp',
    categories: ['Cloud Modernization', 'SaaS Engineering', 'Data & Automation'],
    tagLabel: 'Blog'
  },
  {
    slug: 'how-much-does-custom-software-development-cost',
    title: 'How Much Does Custom Software Development Cost in 2026?',
    coverImage: '/insights/software-cost-guide.webp',
    categories: ['Enterprise Strategy', 'SaaS Engineering', 'Application Development'],
    tagLabel: 'Blog'
  },
  {
    slug: 'seo-guide-2026',
    title: 'The Complete SEO Guide for Tech Startups & Digital Products',
    coverImage: '/insights/tech-seo-growth.webp',
    categories: ['Web Engineering', 'Design & UX', 'Enterprise Strategy'],
    tagLabel: 'Blog'
  },
  {
    slug: 'why-your-business-needs-a-website',
    title: 'Why Your Business Needs a High-Converting Web Platform',
    coverImage: '/insights/business-web-platform.webp',
    categories: ['Web Engineering', 'Design & UX'],
    tagLabel: 'Blog'
  }
];

const RESOURCE_META_MAP = new Map(RESOURCE_CATALOG_DEFAULTS.map((item) => [item.slug, item]));

// ─── MAIN HOME ────────────────────────────────────────────────────────────

const ResourceSection = React.memo(function ResourceSection() {
  const [blogs, setBlogs] = useState([]);
  const [activeResourceCat, setActiveResourceCat] = useState('All');
  const [isResourceFiltering, setIsResourceFiltering] = useState(false);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const blogSliderRef = useRef(null);
  const visible = useSliderVisibility(blogSliderRef);
  const filterTimerRef = useRef(null);

  useEffect(() => {
    let active = true;
    blogService.getAllBlogs().then(data => {
      if (active) setBlogs(data);
    }).catch(error => console.error('Could not load blog cards', error));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    return () => {
      if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    };
  }, []);

  const resourceCards = React.useMemo(() => {
    if (!blogs || blogs.length === 0) return RESOURCE_CATALOG_DEFAULTS;
    const bySlug = new Map(blogs.map((b) => [b.slug, b]));
    const orderedSlugs = RESOURCE_CATALOG_DEFAULTS.map((d) => d.slug);
    const merged = orderedSlugs
      .map((slug) => {
        const meta = RESOURCE_META_MAP.get(slug);
        const post = bySlug.get(slug);
        if (!post && !meta) return null;
        return {
          slug,
          title: meta?.title || post.title,
          coverImage: meta?.coverImage || post?.coverImage,
          categories: meta?.categories || [post?.category].filter(Boolean),
          tagLabel: meta?.tagLabel || 'Blog'
        };
      })
      .filter(Boolean);

    blogs.forEach((post) => {
      if (!RESOURCE_META_MAP.has(post.slug)) {
        merged.push({
          slug: post.slug,
          title: post.title,
          coverImage: post.coverImage,
          categories: [post.category, ...(post.tags || [])].filter(Boolean),
          tagLabel: 'Blog'
        });
      }
    });
    return merged;
  }, [blogs]);

  const filteredResourceCards = React.useMemo(() => {
    if (activeResourceCat === 'All') return resourceCards;
    return resourceCards.filter((card) =>
      card.categories.some((c) => c.toLowerCase() === activeResourceCat.toLowerCase())
    );
  }, [resourceCards, activeResourceCat]);

  const handleResourceFilter = (cat) => {
    const nextCat = activeResourceCat === cat ? 'All' : cat;
    if (nextCat === activeResourceCat) return;
    if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    setIsResourceFiltering(true);
    filterTimerRef.current = setTimeout(() => {
      setActiveResourceCat(nextCat);
      if (blogSliderRef.current) {
        blogSliderRef.current.scrollTo({ left: 0, behavior: 'auto' });
      }
      requestAnimationFrame(() => {
        setIsResourceFiltering(false);
      });
    }, 280);
  };

  useEffect(() => {
    if (!visible || isSliderPaused || isResourceFiltering || filteredResourceCards.length <= 3) return;
    const interval = setInterval(() => {
      const el = blogSliderRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 12) return;
      if (el.scrollLeft >= maxScroll - 24) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 390, behavior: 'smooth' });
      }
    }, 3400);
    return () => clearInterval(interval);
  }, [visible, isSliderPaused, isResourceFiltering, filteredResourceCards.length]);

  const scrollBlogsLeft = () => {
    if (blogSliderRef.current) {
      blogSliderRef.current.scrollBy({ left: -390, behavior: 'smooth' });
    }
  };

  const scrollBlogsRight = () => {
    if (blogSliderRef.current) {
      const el = blogSliderRef.current;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 24) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 390, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="nd-resource-section" id="insights-blogs">
      <div className="nd-resource-container">
        <div className="nd-resource-top">
          <span className="nd-resource-sub">Built for complex, regulated industries</span>
          <h2 className="nd-resource-title">
            Deep domain expertise that bridges critical business gaps and enables faster decision-making
          </h2>
        </div>

        <div className="nd-resource-filters">
          <ul className="nd-resource-filter-list">
            {RESOURCE_FILTERS.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  className={`nd-resource-filter-item${activeResourceCat === cat ? ' active' : ''}`}
                  onClick={() => handleResourceFilter(cat)}
                  aria-pressed={activeResourceCat === cat}
                  title={activeResourceCat === cat ? 'Click again to show all insights' : `Filter by ${cat}`}
                >
                  {cat}
                </button>
              </li>
            ))}
            <li>
              <Link to="/blog" className="nd-resource-view-all">
                View All
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div
        className={`nd-resource-slider-container${isResourceFiltering ? ' filtering' : ''}`}
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        onFocus={() => setIsSliderPaused(true)}
        onBlur={() => setIsSliderPaused(false)}
      >
        <div className="nd-resource-track" ref={blogSliderRef}>
          {filteredResourceCards.map((item) => (
            <div className="nd-resource-slide" key={item.slug}>
              <Link to={`/blog/${item.slug}`} className="nd-resource-card">
                <div
                  className="nd-resource-card-bg"
                  style={{ backgroundImage: `url('${item.coverImage}')` }}
                />
                <div className="nd-resource-card-overlay" />
                <div className="nd-resource-card-content">
                  <h3 className="nd-resource-card-title">{item.title}</h3>
                  <div className="nd-resource-card-footer">
                    <span className="nd-resource-tag">{item.tagLabel || 'Blog'}</span>
                    <span className="nd-resource-card-arrow" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="nd-resource-controls-row">
        <div className="nd-resource-meta-hint">
          <span>
            {activeResourceCat === 'All'
              ? `Showing all ${filteredResourceCards.length} engineering & domain insights`
              : `${filteredResourceCards.length} insights in ${activeResourceCat}`}
          </span>
          {activeResourceCat !== 'All' && (
            <button
              type="button"
              className="nd-resource-reset-btn"
              onClick={() => handleResourceFilter(activeResourceCat)}
            >
              Show all
            </button>
          )}
        </div>
        <div className="nd-resource-nav-btns">
          <button
            type="button"
            className="nd-resource-nav-btn"
            onClick={scrollBlogsLeft}
            aria-label="Scroll insights left"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="nd-resource-nav-btn"
            onClick={scrollBlogsRight}
            aria-label="Scroll insights right"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="nd-resource-mobile-footer">
        <Link to="/blog" className="nd-resource-mobile-btn">
          View All Insights
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  );
});

function PillarServices({ pillar, tabs, desktop }) {
  const services = Object.values(tabs).filter(service => service.group === pillar.group);
  return (
    <div className="nd-pillar-services">
      {services.map(service => (
        <details key={service.label} open={services.length === 1}>
          <summary>{service.label}</summary>
          <p>{service.desc}</p>
          <ul>
            {service.links.map(item => (
              <li key={item.label}><strong>{item.label}</strong> {item.desc}</li>
            ))}
          </ul>
          {service.whothisfor && <p>{service.whothisfor}</p>}
          <Link to="/get-a-free-quote">Start a Project &#8599;</Link>
        </details>
      ))}
      {desktop && <Link to={pillar.link}>Explore {pillar.title} &#8599;</Link>}
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('ai');
  const [activeMobilePillar, setActiveMobilePillar] = useState(0);
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTechFilter, setActiveTechFilter] = useState('All');
  const [activeWhyPillar, setActiveWhyPillar] = useState(0);

  // ─── BLOG SLIDER STATE & METHODS ───
  const projects = [
    {
      name: 'Diagnostic & Patient Portal',
      category: 'Web Application',
      desc: 'Digital test report delivery & doctor appointment bookings',
      location: 'Healthcare • India',
      status: 'DEPLOYED',
      mockTitle: 'HEALTHCARE & DIAGNOSTICS',
      mockTag: 'PATIENT PORTAL BY NOVADESK',
      mockEmoji: '🏥',
      mockGradient: 'linear-gradient(135deg, #00C6FF 0%, #0072FF 100%)'
    },
    {
      name: 'D2C Headless Storefront',
      category: 'E-commerce',
      desc: 'Sub-second mobile checkout, UPI & inventory synchronization',
      location: 'Retail • India',
      status: 'DEPLOYED',
      mockTitle: 'RETAIL COMMERCE',
      mockTag: 'D2C APPAREL BY NOVADESK',
      mockEmoji: '🛍️',
      mockGradient: 'linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)'
    },
    {
      name: 'Commercial Property SaaS',
      category: 'SaaS Platform',
      desc: 'Multi-tenant commercial leasing workflow & tenant records',
      location: 'PropTech • UAE / India',
      status: 'DEPLOYED',
      mockTitle: 'PROPTECH PLATFORM',
      mockTag: 'SAAS PORTAL BY NOVADESK',
      mockEmoji: '🏢',
      mockGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
    },
    {
      name: 'Regional Business Catalog Portal',
      category: 'Web Portal',
      desc: 'Dynamic catalog & direct WhatsApp lead qualification',
      location: 'Regional SMB • West Bengal',
      status: 'DEPLOYED',
      mockTitle: 'BUSINESS COMMERCE',
      mockTag: 'CATALOG PORTAL BY NOVADESK',
      mockEmoji: '🏭',
      mockGradient: 'linear-gradient(135deg, #FFc312 0%, #EE5A24 100%)'
    }
  ];

  const tabs = {
    ai: {
      icon: <IconAI />,
      label: 'AI & ML Integration',
      title: 'AI & Machine Learning Integration',
      // pillar: servicePillars.data,
      group: 'data',
      desc: 'We check whether your data can support the AI feature you need, prototype it with real workflows and test accuracy and privacy before launch.',
      whothisfor: 'Businesses that want AI features that genuinely improve the product experience, not just check a marketing box.',
      links: [
        { label: 'Custom Chatbots & Conversational AI', desc: 'Trained on your business context for accurate, relevant responses.' },
        { label: 'Retrieval-Augmented Generation (RAG)', desc: 'Accurate, source-grounded AI responses using your own data.' },
        { label: 'Workflow Automation', desc: 'Removes repetitive manual work from your team\'s day.' },
        { label: 'Document Processing Pipelines', desc: 'Intelligent extraction and analysis of documents at scale.' },
        { label: 'AI-Assisted Search & Recommendations', desc: 'Customized user suggestions and intelligent search.' },
        { label: 'Responsible AI Deployment', desc: 'Safety, data privacy, and compliance built in from the start.' }
      ]
    },
    web: {
      icon: <IconWeb />,
      label: 'Web Development',
      title: 'Web Development',
      // pillar: servicePillars.design,
      group: 'design',
      desc: 'We map how visitors find a product, request a quote or book a call, then design and build responsive pages around those journeys.',
      whothisfor: 'Businesses that need a website that actually works for their sales and marketing funnel, not just a digital business card.',
      links: [
        { label: 'Custom-Coded Websites', desc: 'Built on Next.js — not template-based, not generic.' },
        { label: 'Responsive Design', desc: 'Works cleanly across mobile, tablet, and desktop.' },
        { label: 'SEO-Friendly Architecture', desc: 'Proper heading structure, fast load times, clean URLs from day one.' },
        { label: 'Content Management Systems', desc: 'Update your own site without calling us for every text change.' },
        { label: 'Conversion-Optimised Landing Pages', desc: 'Built specifically for conversion, not just information.' },
        { label: 'Multi-Language & Multi-Region Support', desc: 'For businesses operating across markets.' }
      ]
    },
    saas: {
      icon: <IconCloud />,
      label: 'SaaS Development',
      title: 'SaaS Product Development',
      // pillar: servicePillars.product,
      group: 'product',
      desc: 'We plan the architecture around your first release and build the billing, permissions and data separation your SaaS platform needs as it grows.',
      whothisfor: 'Founders building a SaaS product from scratch, and existing SaaS businesses that need to re-architect for scale.',
      links: [
        { label: 'Multi-Tenant Architecture', desc: 'Scales from your first customer to your thousandth.' },
        { label: 'Subscription Billing & Payments', desc: 'Payment gateway integration and subscription logic.' },
        { label: 'Role-Based Access Control', desc: 'Team and organisation structures built right.' },
        { label: 'Admin Dashboards & Analytics', desc: 'For both you and your end customers.' },
        { label: 'API-First Architecture', desc: 'Integrate with the tools your customers already use.' },
        { label: 'Scalable Backend Infrastructure', desc: 'Grows with your user base instead of breaking under it.' }
      ]
    },
    mobile: {
      icon: <IconMobile />,
      label: 'App Development',
      title: 'Mobile App Development',
      // pillar: servicePillars.design,
      group: 'design',
      desc: 'We prototype key screens, test navigation on real devices and build native or cross-platform apps that work even on unreliable connections.',
      whothisfor: 'Startups launching their first app, and established businesses looking to extend their product into mobile.',
      links: [
        { label: 'Native iOS & Android', desc: 'Where performance demands it — built with Swift and Kotlin.' },
        { label: 'Cross-Platform (React Native, Flutter)', desc: 'Faster, cost-efficient builds across both platforms.' },
        { label: 'Offline-First Architecture', desc: 'Apps that work in low-connectivity environments.' },
        { label: 'Push Notifications & In-App Purchases', desc: 'Third-party SDK integrations done properly.' },
        { label: 'App Store & Play Store Submission', desc: 'Including compliance reviews and metadata.' },
        { label: 'Post-Launch Monitoring', desc: 'Performance issues caught before users complain.' }
      ]
    },
    api: {
      icon: <IconDevOps />,
      label: 'API & Integrations',
      title: 'API Development & Integration',
      // pillar: servicePillars.transformation,
      group: 'transformation',
      desc: 'We connect legacy systems to modern tools so orders, payments and customer records stay in sync without manual data entry.',
      whothisfor: 'Businesses that need their software ecosystem to actually work together instead of existing as disconnected tools.',
      links: [
        { label: 'RESTful & GraphQL APIs', desc: 'Clean design and development for any use case.' },
        { label: 'Third-Party Integrations', desc: 'Payment gateways, CRMs, marketing platforms, communication tools.' },
        { label: 'API Documentation', desc: 'So your team or external partners can work with your system easily.' },
        { label: 'Auth & Security Best Practices', desc: 'OAuth, JWT, rate limiting — done right.' },
        { label: 'Webhook Systems', desc: 'Real-time data sync between platforms.' },
        { label: 'Legacy System Integration', desc: 'Modernising older infrastructure without full rebuilds.' }
      ]
    },
    software: {
      icon: <IconCode />,
      label: 'Cloud & DevOps',
      title: 'Cloud & DevOps',
      // pillar: servicePillars.quality,
      group: 'quality',
      desc: 'We automate tests in your deployment pipeline, check security and performance under load, and monitor the live application after each release.',
      whothisfor: 'Any business running a live product that needs to stay reliable as usage grows.',
      links: [
        { label: 'Cloud Infrastructure Setup', desc: 'AWS, Vercel, and other platforms based on your needs.' },
        { label: 'CI/CD Pipeline Setup', desc: 'Smooth, low-risk deployments every time.' },
        { label: 'Performance Monitoring & Alerting', desc: 'Know about issues before your users do.' },
        { label: 'Security Best Practices', desc: 'Encrypted data, secure environment config, regular audits.' },
        { label: 'Scalable Infrastructure Design', desc: 'Traffic spikes don\'t take your product down.' },
        { label: 'Cost Optimisation', desc: 'Cloud bill doesn\'t grow faster than your business.' }
      ]
    },
    erp: {
      icon: <IconCart />,
      label: 'E-commerce & Portals',
      title: 'E-commerce Storefronts, Custom Portals & Web Applications',
      // pillar: servicePillars.product,
      group: 'product',
      desc: 'We build storefronts and portals around your order, inventory and fulfilment workflows, connecting the customer experience to the systems your team uses.',
      whothisfor: 'D2C brands, retail businesses, regional service firms, and growing companies looking for custom web software.',
      links: [
        { label: 'Headless & Custom E-commerce', desc: 'Sub-second product browsing with optimized mobile checkout.' },
        { label: 'Payment Gateway Integration', desc: 'Secure UPI, Cards, NetBanking, Razorpay, Stripe, and Cashfree.' },
        { label: 'Order & Inventory Automation', desc: 'Real-time stock audits, automated alerts, and courier webhook sync.' },
        { label: 'Client & Patient Portals', desc: 'Secure authentication, role-based records, and automated notifications.' },
        { label: 'Administrative Dashboards', desc: 'Internal operational metrics, role permissions, and financial exports.' },
        { label: 'Custom Business Software (PHP / Node / Python)', desc: 'Clean, well-documented backend microservices with database design.' },
        { label: 'API Integrations & Webhooks', desc: 'Bi-directional sync with CRM, accounting, and third-party tools.' },
        { label: 'Conversion & Funnel Optimization', desc: 'Designed to capture high-intent inquiries and customer orders.' }
      ]
    }
  };

  const faqs = [
    { q: 'Who will actually work on my project at NovaDesk?', a: 'You work directly with senior engineers and the agency founders (Harsh Prateek & Piusha Patra). We do not employ non-technical account managers who play telephone with your requirements. The people scoping your architecture are the ones writing your code.' },
    { q: 'Do I own the source code and designs after completion?', a: 'Yes, 100%. Upon final project delivery and settlement, full intellectual property, source code repositories, design assets, and deployment environments belong entirely to you. We never lock you into proprietary platforms or hold your code hostage.' },
    { q: 'How do you price projects? Are there hidden costs?', a: 'We scope projects with transparent, milestone-based estimates before starting work. You receive an itemized proposal detailing deliverables, timeline, and payment stages. There are zero hidden surprises.' },
    { q: 'Can you take over or redesign an existing project?', a: 'Yes. We frequently help businesses rescue sluggish, poorly architected, or abandoned codebases. We begin with a code audit and architectural assessment, identify key bottlenecks and security vulnerabilities, and formulate an incremental modernization roadmap without disrupting current operations.' },
    { q: 'What happens after launch? Do you provide warranty and support?', a: 'Every NovaDesk build includes a complimentary 30-day post-launch warranty covering any bug fixes, security monitoring, and minor adjustments. We also offer monthly maintenance, performance monitoring, and retainer engineering packages for ongoing feature development.' },
    { q: 'How do we communicate and track progress during development?', a: 'We maintain clear, structured communication through a dedicated WhatsApp or Slack channel, weekly demo milestones, and shared task tracking. You get regular staging preview links so you can interact with the product throughout the build rather than waiting until the end.' },
    { q: 'What services does NovaDesk offer?', a: 'As a Kolkata-based software development agency serving clients across West Bengal, Bihar, Odisha, Uttar Pradesh, and Pan-India, we engineer business websites, modern e-commerce storefronts, custom web applications, mobile apps, SaaS platforms, and AI/workflow automation with ongoing maintenance and speed optimization.' },
    { q: 'How long does a typical project take?', a: 'Timelines vary by scope. A modern business website typically takes 2–3 weeks, an e-commerce storefront takes 3–5 weeks, and a full custom web application or SaaS MVP takes 4–8 weeks. You get a guaranteed timeline during discovery.' }
  ];

  const jsonLdSchema = [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": "https://www.novadesk.site/#organization",
      "name": "NovaDesk",
      "alternateName": [
        "NovaDesk Software Solutions",
        "NovaDesk Technologies",
        "NovaDesk Kolkata"
      ],
      "url": "https://www.novadesk.site",
      "logo": "https://www.novadesk.site/favicon.svg",
      "image": "https://www.novadesk.site/novadesk_team_5_members_hero.webp",
      "description": "NovaDesk designs and engineers high-performance web applications, modern e-commerce stores, and custom software for growing businesses and startups.",
      "knowsAbout": [
        "Custom Software Development",
        "Generative AI & Agentic Workflows",
        "Web Application Engineering",
        "Multi-Tenant SaaS Architecture",
        "Mobile App Development",
        "E-Commerce Platforms",
        "Cloud-Native DevOps",
        "Technical SEO",
        "Enterprise ERP & CRM Development"
      ],
      "priceRange": "$$",
      "telephone": "+91-7870142813",
      "email": "novadesk.site@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Newtown",
        "addressLocality": "Kolkata",
        "addressRegion": "West Bengal",
        "postalCode": "700156",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "22.5858",
        "longitude": "88.4735"
      },
      "areaServed": [
        "Kolkata",
        "West Bengal",
        "Bihar",
        "Odisha",
        "Uttar Pradesh",
        "India",
        "Worldwide"
      ],
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:00"
      },
      "founder": {
        "@type": "Person",
        "@id": "https://www.novadesk.site/#harsh-prateek",
        "name": "Harsh Prateek",
        "jobTitle": "Founder & Lead Software Engineer",
        "url": "https://www.novadesk.site/about-us",
        "sameAs": [
          "https://linkedin.com/in/harshprateek",
          "https://calendly.com/itsharshprateek/30min"
        ]
      },
      "sameAs": [
        "https://www.linkedin.com/company/novadesk-solutions/",
        "https://www.instagram.com/novadesk_officials_/",
        "https://www.facebook.com/share/1BfvnjhFV9/",
        "https://github.com/novadesksite-001"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.slice(0, 8).map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  return (
    <>
      <SEO
        title="NovaDesk | Custom Software, Mobile App & AI Development Company in Kolkata, India"
        description="NovaDesk is a custom software development company, mobile app development agency & AI app development partner in Kolkata, India. SaaS, web apps & 100% code ownership."
        keywords="custom software development company, mobile app development company, app development companies, ai app development company, saas product development, software development agency, software development company near me, custom web application development company, Software Development Agency in Kolkata, Custom Software Development Company Kolkata, NovaDesk"
        url="/"
        canonical="https://www.novadesk.site/"
        schema={jsonLdSchema}
      />
      <style>{`
        /* ── BASE ── */
        .nd { font-family: 'Space Grotesk', sans-serif; }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .nd-btn-teal {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 16px 36px;
          background: #0D9488;
          color: #fff;
          border-radius: 50px;
          font-weight: 700;
          font-size: 15.5px;
          border: none;
          cursor: pointer;
          transition: all .25s;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(13, 148, 136, 0.22);
        }
        .nd-btn-teal:hover {
          background: #0f766e;
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(13, 148, 136, 0.32);
        }

        .nd {
          overflow-x: clip;
          width: 100%;
        }
        @keyframes ndHeroFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nd-hero-left-anim {
          animation: ndHeroFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* ── HERO (Concept 2: Light Editorial Architectural Grid + 3D Product Bento) ── */
        .nd-hero {
          position: relative;
          overflow: hidden;
          padding: 24px 0 32px 0;
          background-color: #F7F9FF;
          background-image:
            radial-gradient(circle at 76% 48%, rgba(46, 41, 255, 0.09) 0%, transparent 52%);
          /* Previous hero grid
          background-image:
            radial-gradient(circle at 76% 48%, rgba(46, 41, 255, 0.09) 0%, transparent 52%),
            linear-gradient(rgba(46, 41, 255, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(46, 41, 255, 0.045) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
          */
        }
        .nd-hero-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 28px;
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: 0.86fr 1.14fr;
          align-items: center;
          gap: 20px;
        }

        /* LEFT SIDE — ENTERPRISE HERO STYLING */
        .nd-hero-left {
          max-width: 570px;
          width: 100%;
          text-align: left;
          justify-self: start;
        }
        .nd-hero-left .nd-subtext-sm {
          margin: 0 0 24px 0 !important;
        }
        .nd-hero-trust-strip {
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .nd-hero-trust-label {
          font-size: 12.5px;
          font-weight: 600;
          color: #64748B;
        }
        .nd-hero-trust-logos {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #94A3B8;
        }
        .nd-hero-rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFFFFF;
          border: 1px solid rgba(46, 41, 255, 0.14);
          padding: 5px 12px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 700;
          color: #0A0A2E;
          box-shadow: 0 4px 12px rgba(10, 10, 46, 0.04);
        }

        /* RIGHT SIDE — THREE.JS 3D HERO SHOWCASE (From hero-3d.html) */
        .nd-atlas-stage { position: relative; width: 100%; max-width: 780px; overflow: visible; }
        .nd-atlas-art { position: relative; height: clamp(350px, 40vw, 620px); overflow: visible; }
        .nd-atlas-art > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
        }
        .nd-atlas-canvas {
          position: absolute;
          top: -160px;
          bottom: -160px;
          left: -220px;
          right: -220px;
          width: calc(100% + 440px);
          height: calc(100% + 320px);
          pointer-events: none;
        }
        .nd-atlas-canvas canvas {
          display: block;
          width: 100%;
          height: 100%;
        }
        .nd-atlas-toggle {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          padding: 8px 16px;
          border-radius: 24px;
          border: 1px solid #c4cdf3;
          background: white;
          color: #2825c5;
          cursor: pointer;
        }
        .nd-eyebrow { 
          display: inline-flex; 
          align-items: center; 
          gap: 8px; 
          background: rgba(46, 41, 255, 0.05); 
          border: 1px solid rgba(46, 41, 255, 0.16); 
          padding: 8px 18px; 
          border-radius: 40px; 
          font-size: 11.5px; 
          font-weight: 700; 
          color: #2E29FF; 
          letter-spacing: 0.8px; 
          text-transform: uppercase; 
          margin-bottom: 22px; 
          box-shadow: 0 2px 10px rgba(46, 41, 255, 0.04);
        }
        .nd-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #2E29FF;
          box-shadow: 0 0 8px #2E29FF;
        }
        .nd-h1 { 
          font-size: 50px; 
          line-height: 1.12; 
          letter-spacing: -1.6px; 
          color: #0F172A; 
          font-weight: 800; 
          margin-bottom: 18px; 
        }
        .nd-h1-blue { 
          color: #2E29FF; 
          background: linear-gradient(135deg, #2E29FF 0%, #4F46E5 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nd-typing-box {
          display: inline-block;
          background: linear-gradient(135deg, rgba(46, 41, 255, 0.06) 0%, rgba(46, 41, 255, 0.02) 100%);
          border: 1.5px solid rgba(46, 41, 255, 0.28);
          box-shadow: 0 4px 20px rgba(46, 41, 255, 0.06);
          padding: 8px 24px;
          border-radius: 14px;
          margin-bottom: 28px;
          text-align: left;
        }
        .nd-typing-cursor { display: inline-block; margin-left: 4px; color: #2E29FF; font-weight: 300; }
        .nd-typing-cursor.blink { opacity: 0; }
        .nd-subtext-sm { font-size: 15.5px; line-height: 1.68; color: #475569; max-width: 530px; margin-bottom: 18px; font-weight: 450; }
        .nd-industry-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
          margin-bottom: 34px;
        }
        .nd-ind-tag {
          font-size: 12.5px;
          font-weight: 600;
          color: #334155;
          background: #F1F5F9;
          border: 1px solid #E2E8F0;
          padding: 4px 12px;
          border-radius: 20px;
          letter-spacing: 0.2px;
        }
        .nd-cta-row { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 0; margin-bottom: 32px; align-items: center; }
        .nd-btn-primary { 
          display: inline-flex; 
          align-items: center; 
          gap: 8px; 
          padding: 16px 34px; 
          background: linear-gradient(135deg, #2E29FF 0%, #1D18E0 100%); 
          color: #fff; 
          border-radius: 50px; 
          font-weight: 700; 
          font-size: 15.5px; 
          border: none; 
          cursor: pointer; 
          transition: all .25s; 
          text-decoration: none; 
          letter-spacing: -0.2px; 
          box-shadow: 0 10px 28px rgba(46, 41, 255, 0.25); 
        }
        .nd-btn-primary:hover { 
          background: linear-gradient(135deg, #1A16DD 0%, #120FB8 100%); 
          transform: translateY(-2px); 
          box-shadow: 0 14px 34px rgba(46, 41, 255, 0.35); 
        }
        .nd-btn-outline { 
          display: inline-flex; 
          align-items: center; 
          gap: 8px; 
          padding: 16px 32px; 
          background: #FFFFFF; 
          color: #2E29FF; 
          border-radius: 50px; 
          font-weight: 700; 
          font-size: 15.5px; 
          border: 1.5px solid rgba(46, 41, 255, 0.28); 
          cursor: pointer; 
          transition: all .25s; 
          text-decoration: none; 
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03); 
        }
        .nd-btn-outline:hover { 
          border-color: #2E29FF; 
          background: #F4F5FF; 
          transform: translateY(-2px);
        }
        .nd-hero .nd-estimate-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 46px;
          padding: 10px 18px;
          border: 1px solid #cdd5ff;
          border-radius: 32px;
          background: #eaefff;
          color: #2420cd;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.4;
          text-decoration: none;
          transition: background .2s, border-color .2s;
        }
        .nd-hero .nd-estimate-link:hover { background: #dfe6ff; border-color: #909aff; }
        .nd-hero .nd-estimate-link:focus-visible { outline: 3px solid #4942ff; outline-offset: 4px; }
        .nd-hero .nd-estimate-row { flex-basis: 100%; }
        @media (prefers-reduced-motion: no-preference) {
          .nd-estimate-link svg:last-child { transition: transform .2s ease; }
          .nd-estimate-link:is(:hover, :focus-visible) svg:last-child { transform: translateY(3px); }
        }
        @media (max-width: 1024px) {
          .nd-hero .nd-estimate-row { text-align: center; }
        }
        .nd-rating-row { display: flex; align-items: center; gap: 16px; margin-top: 0; }
        .nd-avatars { display: flex; align-items: center; }
        .nd-avatar { width: 40px; height: 40px; border-radius: 50%; border: 2px solid #fff; background: #E5E7EB; margin-left: -10px; display: flex; align-items: center; justify-content: center; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12); }
        .nd-avatars .nd-avatar:first-child { margin-left: 0; }
        .nd-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .nd-stars { display: flex; gap: 3px; color: #F59E0B; margin-bottom: 2px; }
        .nd-rating-text { font-size: 14px; font-weight: 700; color: #0F172A; line-height: 1.2; }
        .nd-rating-sub { font-size:12px; color:#6B7280; font-weight:400; }

        /* RIGHT SIDE — DIRECT IMAGE */
        .nd-hero-right { position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:5; }
        .nd-hero-direct-img { width:100%; max-width:500px; display:block; border-radius:24px; margin-top:-85px; transition:transform 0.4s cubic-bezier(0.16,1,0.3,1); cursor:pointer; }
        .nd-hero-direct-img:hover { transform:translateY(-8px) scale(1.03); }
        .nd-hero-img-caption { 
          text-align: center; 
          margin-top: -50px; 
          position: relative; 
          z-index: 10; 
          background: rgba(255, 255, 255, 0.72); 
          border: 1px solid rgba(46, 41, 255, 0.12); 
          border-radius: 20px; 
          padding: 16px 28px; 
          box-shadow: 0 15px 35px rgba(46, 41, 255, 0.06); 
          animation: fadeInUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0.3s;
        }
        .nd-hero-img-caption h3 { font-size: 21px; font-weight: 800; color: #0A0A2E; margin-bottom: 4px; line-height: 1.2; text-transform: uppercase; letter-spacing: 0.5px; }
        .nd-hero-img-caption h4 { font-size: 21px; font-weight: 800; color: #2E29FF; line-height: 1.2; margin: 0; text-transform: uppercase; letter-spacing: 0.5px; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* TRUST BADGES BELOW IMAGE */
        .nd-trust-badges { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:40px; }
        .nd-trust-card { background:#fff; border:1px solid rgba(46,41,255,0.1); border-radius:12px; padding:16px 20px; display:flex; align-items:center; gap:12px; box-shadow:0 2px 12px rgba(46,41,255,0.06); transition:all .2s; }
        .nd-trust-card:hover { border-color:#2E29FF; transform:translateY(-2px); box-shadow:0 8px 24px rgba(46,41,255,0.1); }
        .nd-trust-icon { width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0; }
        .nd-trust-name { font-size:13px; font-weight:700; color:#0A0A2E; line-height:1.2; }
        .nd-trust-label { font-size:11px; color:#6B7280; font-weight:400; text-transform:uppercase; letter-spacing:0.4px; margin-top:2px; }

        /* ── DARK INTRO SECTION (Animated Multi-Stop Gradient + Exact Editorial 2x2 Grid) ── */
        .nd-intro {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #090C24 0%, #1813A8 35%, #2E29FF 68%, #544EFF 100%);
          background-size: 200% 200%;
          padding: 78px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .nd-intro::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -80px;
          width: 460px;
          height: 460px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 182, 219, 0.22) 0%, rgba(123, 120, 255, 0.14) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
        }
        .nd-intro::after {
          content: '';
          position: absolute;
          bottom: -140px;
          left: -80px;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.45) 0%, transparent 72%);
          pointer-events: none;
          z-index: 0;
        }
        .nd-intro-inner {
          position: relative;
          z-index: 2;
          max-width: 1380px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: 0.9fr 1.15fr;
          align-items: center;
          gap: 64px;
        }
        .nd-intro-eyebrow {
          display: block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
          margin-bottom: 14px;
        }
        .nd-intro-text h2 { color: #fff; font-size: clamp(32px, 3.2vw, 42px); max-width: 520px; line-height: 1.14; letter-spacing: -0.8px; margin: 0 0 16px 0; }
        .nd-intro-text h2 em { color: #FFB6DB; font-style: normal; }
        .nd-intro-text p { color: rgba(255, 255, 255, 0.82); font-size: 15px; max-width: 460px; font-weight: 400; margin: 0 0 26px 0 !important; line-height: 1.62; }
        .nd-intro-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .nd-intro-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 9999px;
          background: #FFFFFF;
          color: #1813A8 !important;
          font-size: 13.5px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(6, 9, 24, 0.25);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .nd-intro-btn-primary:hover {
          transform: translateY(-2px);
          background: #F4F6FF;
        }
        .nd-intro-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.88) !important;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .nd-intro-btn-secondary:hover {
          color: #FFB6DB !important;
          transform: translateY(1px);
        }

        .nd-intro-grid-2x2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          border-top: 1px solid rgba(255, 255, 255, 0.22);
          border-bottom: 1px solid rgba(255, 255, 255, 0.22);
        }
        .nd-intro-cell {
          padding: 28px 34px;
          text-align: left;
          transition: background 0.22s ease;
        }
        .nd-intro-cell:hover {
          background: rgba(255, 255, 255, 0.04);
        }
        .nd-intro-cell:nth-child(1),
        .nd-intro-cell:nth-child(2) {
          border-bottom: 1px solid rgba(255, 255, 255, 0.22);
        }
        .nd-intro-cell:nth-child(odd) {
          border-right: 1px solid rgba(255, 255, 255, 0.22);
        }
        .nd-intro-cell-num {
          font-size: 50px;
          font-weight: 800;
          color: #FFB6DB;
          line-height: 1;
          letter-spacing: -1.2px;
        }
        .nd-intro-cell-dash {
          width: 24px;
          height: 2px;
          background: rgba(255, 182, 219, 0.85);
          margin: 14px 0 12px 0;
        }
        .nd-intro-cell-title {
          font-size: 16.5px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.28;
          margin: 0 0 5px 0;
        }
        .nd-intro-cell-desc {
          font-size: 13.5px;
          line-height: 1.48;
          color: rgba(255, 255, 255, 0.78);
          margin: 0 !important;
        }
        @media (max-width: 960px) {
          .nd-intro-inner {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .nd-intro-text h2,
          .nd-intro-text p {
            max-width: 100%;
          }
        }

        /* ── DUAL ROW AUTO-SCROLLING TICKER ── */
        .nd-logos { 
          background-color: #ffffff;
          padding: 80px 0; 
          border-bottom: 1px solid rgba(46,41,255,0.06); 
          position: relative;
          overflow: hidden;
        }
        .nd-logos::before {
          content: '';
          position: absolute;
          top: 0; left: 0; bottom: 0;
          width: 180px;
          background: linear-gradient(90deg, #ffffff 0%, transparent 100%);
          z-index: 3;
          pointer-events: none;
        }
        .nd-logos::after {
          content: '';
          position: absolute;
          top: 0; right: 0; bottom: 0;
          width: 180px;
          background: linear-gradient(270deg, #ffffff 0%, transparent 100%);
          z-index: 3;
          pointer-events: none;
        }
        
        .nd-logos-inner { max-width:1330px; margin:0 auto; padding:0 24px; text-align:center; position:relative; z-index:2; }
        .nd-logos-title { text-align:center; font-size:14px; font-weight:700; color:#2E29FF; margin-bottom:40px; text-transform:uppercase; letter-spacing:1px; }
        
        .nd-ticker-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
          overflow: hidden;
        }
        
        .nd-ticker-row {
          display: flex;
          width: max-content;
          overflow: hidden;
        }
        
        .nd-ticker-track-lr {
          display: flex;
          gap: 60px;
          animation: scroll-lr 25s linear infinite;
        }
        .nd-ticker-track-rl {
          display: flex;
          gap: 60px;
          animation: scroll-rl 25s linear infinite;
        }
        
        /* Pause on hover */
        .nd-ticker-container:hover .nd-ticker-track-lr,
        .nd-ticker-container:hover .nd-ticker-track-rl {
          animation-play-state: paused;
        }
        
        .nd-tech-card {
          background: transparent;
          border: none;
          border-radius: 0;
          display: inline-flex;
          align-items: center;
          gap: 14px;
          padding: 10px 0;
          box-shadow: none;
          white-space: nowrap;
          transition: all 0.3s ease;
          cursor: pointer;
          filter: grayscale(1) opacity(0.5);
        }
        .nd-tech-card:hover {
          filter: grayscale(0) opacity(1);
          transform: translateY(-2px);
        }
        .nd-tech-card span {
          font-size: 20px;
          font-weight: 700;
          color: #4B5563;
          transition: color 0.3s ease;
        }
        .nd-tech-card:hover span {
          color: #0A0A2E;
        }
        .nd-tech-card svg {
          flex-shrink: 0;
          width: 28px !important;
          height: 28px !important;
          transition: transform 0.3s ease;
        }
        .nd-tech-card:hover svg {
          transform: scale(1.1);
        }
        
        @keyframes scroll-lr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes scroll-rl {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* ── WHY CHOOSE NOVADESK (Dark + 3 Animated Royal-Blue Cards) ── */
        .nd-achievements { 
          background-color: #060918;
          position: relative;
          overflow: hidden;
          padding: 96px 0;
          color: #ffffff;
        }
        .nd-achievements::before {
          content: '';
          position: absolute;
          top: -180px;
          right: -120px;
          width: 820px;
          height: 820px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.62) 0%, rgba(46, 41, 255, 0.22) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        .nd-achievements::after {
          content: '';
          position: absolute;
          bottom: -200px;
          left: -140px;
          width: 780px;
          height: 780px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(70, 66, 255, 0.55) 0%, rgba(46, 41, 255, 0.2) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        @keyframes ndAuroraDrift {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-150px, 90px, 0) scale(1.14); }
          100% { transform: translate3d(-260px, 20px, 0) scale(0.96); }
        }
        @keyframes ndAuroraDriftLeft {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(160px, -85px, 0) scale(1.16); }
          100% { transform: translate3d(260px, -25px, 0) scale(0.98); }
        }
        @keyframes ndBlueShift {
          0% { background-position: 0% 20%; }
          50% { background-position: 100% 80%; }
          100% { background-position: 0% 20%; }
        }
        .nd-achievements-inner { max-width: 1380px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 2; }
        .nd-why-top-bar {
          width: 84px;
          height: 6px;
          border-radius: 9999px;
          background: #2E29FF;
          margin: 0 auto 22px auto;
          box-shadow: 0 0 20px rgba(46, 41, 255, 0.75);
        }
        .nd-why-h2 {
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 400;
          color: #FFFFFF;
          margin: 0 0 12px 0;
          text-align: center;
          letter-spacing: -0.8px;
          line-height: 1.15;
        }
        .nd-why-h2 strong {
          font-weight: 800;
        }
        .nd-achievements .nd-why-sub {
          display: block;
          width: 100%;
          max-width: 560px;
          margin: 0 auto !important;
          font-size: 15.5px;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.55;
          text-align: center !important;
        }
        .nd-section-tag { display:inline-flex; align-items:center; justify-content:center; gap:10px; font-size:14px; font-weight:700; color:#2E29FF; text-transform:uppercase; letter-spacing:1px; margin:0 auto 12px auto; text-align:center; }
        .nd-section-tag::before, .nd-section-tag::after { content:'✦'; font-size:12px; color:#FFB6DB; }
        .nd-section-h2 { font-size:40px; font-weight:800; color:#0A0A2E; margin-bottom:16px; text-align:center; }
        .nd-section-sub { font-size:16px; color:#6B7280; font-weight:400; max-width:680px; margin:0 auto; line-height:1.6; text-align:center; display:block; }
        /* ── 3-CARD DARK + ANIMATED ROYAL BLUE LAYOUT (Matches Reference) ── */
        .nd-why-dock-wrap {
          position: relative;
          margin-top: 48px;
          padding: 0 28px 34px 28px;
        }
        .nd-why-dock-bg {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: 120px;
          background: rgba(46, 41, 255, 0.14);
          border: 1px solid rgba(46, 41, 255, 0.28);
          border-radius: 28px;
          z-index: 0;
        }
        .nd-why-cards-3 {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 18px;
        }
        .nd-why-card-blue {
          background: linear-gradient(155deg, #2E29FF 0%, #1B15D4 50%, #4642FF 100%);
          background-size: 200% 200%;
          border: 1.5px solid rgba(255, 255, 255, 0.45);
          border-radius: 22px;
          padding: 34px 20px 32px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 20px 44px rgba(10, 10, 46, 0.45);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease, border-color 0.32s ease;
        }
        .nd-why-card-blue:hover {
          transform: translateY(-8px);
          border-color: rgba(255, 255, 255, 0.85);
          box-shadow: 0 28px 56px rgba(46, 41, 255, 0.42);
        }
        .nd-why-card-icon {
          color: #FFFFFF;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nd-why-card-blue h3 {
          font-size: 19px;
          font-weight: 800;
          color: #FFFFFF !important;
          line-height: 1.25;
          margin: 0 0 12px 0;
        }
        .nd-why-card-blue p {
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.88) !important;
          margin: 0;
          max-width: 240px;
        }
        .nd-why-dock-url {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-top: 28px;
          font-size: 14.5px;
          font-weight: 500;
          letter-spacing: 0.4px;
          color: rgba(255, 255, 255, 0.85);
        }
        @media (max-width: 1180px) {
          .nd-why-cards-3 {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 900px) {
          .nd-why-dock-wrap {
            padding: 0;
          }
          .nd-why-dock-bg {
            display: none;
          }
          .nd-why-cards-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
          .nd-why-card-blue {
            padding: 20px 14px;
            border-radius: 16px;
          }
          .nd-why-card-blue:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
          .nd-why-card-icon {
            margin-bottom: 12px;
          }
          .nd-why-card-blue h3 {
            font-size: 15px;
            margin-bottom: 8px;
          }
          .nd-why-card-blue p {
            font-size: 12.5px;
            line-height: 1.48;
          }
        }

        /* ── INDUSTRIES WE SERVE (Matches Why Choose NovaDesk Dark + Animated Blue Cards) ── */
        .nd-industries-section {
          background-color: #060918;
          position: relative;
          overflow: hidden;
          padding: 100px 0;
          color: #ffffff;
        }
        .nd-industries-section::before {
          content: '';
          position: absolute;
          top: -180px;
          right: -120px;
          width: 820px;
          height: 820px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.62) 0%, rgba(46, 41, 255, 0.22) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        .nd-industries-section::after {
          content: '';
          position: absolute;
          bottom: -200px;
          left: -140px;
          width: 780px;
          height: 780px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(70, 66, 255, 0.55) 0%, rgba(46, 41, 255, 0.2) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        .nd-industries-inner {
          max-width: 1380px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }
        .nd-industries-section .nd-ind-sub {
          display: block;
          width: 100%;
          max-width: 640px;
          margin: 0 auto !important;
          font-size: 15.5px;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.58;
          text-align: center !important;
        }
        .nd-ind-dock-wrap {
          position: relative;
          margin-top: 48px;
          padding: 0 28px 34px 28px;
        }
        .nd-ind-dock-bg {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: 110px;
          background: rgba(46, 41, 255, 0.14);
          border: 1px solid rgba(46, 41, 255, 0.28);
          border-radius: 28px;
          z-index: 0;
        }
        .nd-ind-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .nd-ind-card-blue {
          background: linear-gradient(155deg, #2E29FF 0%, #1B15D4 50%, #4642FF 100%);
          background-size: 200% 200%;
          border: 1.5px solid rgba(255, 255, 255, 0.42);
          border-radius: 22px;
          padding: 30px 22px 26px 22px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 20px 44px rgba(10, 10, 46, 0.45);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease, border-color 0.32s ease;
        }
        .nd-ind-card-blue:hover {
          transform: translateY(-8px);
          border-color: rgba(255, 255, 255, 0.85);
          box-shadow: 0 28px 56px rgba(46, 41, 255, 0.42);
        }
        .nd-ind-card-icon {
          color: #FFFFFF;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nd-ind-card-blue h3 {
          font-size: 18.5px;
          font-weight: 800;
          color: #FFFFFF !important;
          line-height: 1.28;
          margin: 0 0 10px 0;
        }
        .nd-ind-card-blue p {
          font-size: 13.5px;
          line-height: 1.58;
          color: rgba(255, 255, 255, 0.86) !important;
          margin: 0 !important;
        }
        .nd-ind-card-tag {
          margin-top: 20px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 5px 12px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.7px;
          color: #FFFFFF;
          text-transform: uppercase;
        }
        @media (max-width: 1180px) {
          .nd-ind-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 720px) {
          .nd-ind-dock-wrap { padding: 0; }
          .nd-ind-dock-bg { display: none; }
          .nd-ind-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .nd-ind-card-blue { padding: 18px 12px; border-radius: 16px; }
          .nd-ind-card-icon { margin-bottom: 10px; }
          .nd-ind-card-blue h3 { font-size: 14.5px; margin-bottom: 6px; }
          .nd-ind-card-blue p { font-size: 12px; line-height: 1.45; }
          .nd-ind-card-tag { margin-top: 12px; font-size: 9.5px; padding: 4px 8px; }
        }

        /* ── INDUSTRIES SLIDER (REVERSE TICKER) ── */
        .nd-industries-slider-wrap {
          width: 100%;
          position: relative;
          padding: 30px 0;
          margin-top: 40px;
          overflow: hidden;
          white-space: nowrap;
        }
        .nd-industries-slider-track {
          display: flex;
          gap: 24px;
          width: max-content;
          animation: nd-ticker-reverse 35s linear infinite;
        }
        .nd-industries-slider-wrap:hover .nd-industries-slider-track {
          animation-play-state: paused;
        }
        @keyframes nd-ticker-reverse {
          0% { transform: translateX(calc(-50% - 12px)); }
          100% { transform: translateX(0); }
        }
        .nd-industry-card-container {
          width: 400px;
          flex-shrink: 0;
        }

        /* ── POP ANIMATION ON HOVER FOR WHY CHOOSE & INDUSTRIES CARDS ── */
        .nd-why-choose-card-container > div,
        .nd-industry-card-container > div {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), 
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      border-color 0.4s ease;
          cursor: pointer;
          will-change: transform, box-shadow;
        }

        .nd-why-choose-card-container > div:hover,
        .nd-industry-card-container > div:hover {
          transform: translateY(-10px) scale(1.035);
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.28), 0 0 24px rgba(255, 182, 219, 0.25) !important;
          border-color: rgba(255, 182, 219, 0.5) !important;
        }

        .nd-why-choose-card-container img,
        .nd-industry-card-container img {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nd-why-choose-card-container > div:hover img,
        .nd-industry-card-container > div:hover img {
          transform: scale(1.08);
        }

        /* ── PORTFOLIO / BLOG SECTION (Dark Background + Animated Royal Blue Glow) ── */
        .nd-portfolio {
          background-color: #060918;
          padding: 100px 0;
          color: white;
          position: relative;
          overflow: hidden;
        }
        .nd-portfolio-card-link {
          text-decoration: none !important;
          color: inherit !important;
          display: block;
          height: 100%;
        }
        .nd-portfolio::before {
          content: '';
          position: absolute;
          top: -180px; right: -120px;
          width: 820px; height: 820px;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.6) 0%, rgba(46, 41, 255, 0.22) 45%, transparent 72%);
          border-radius: 50%;
          pointer-events: none;
          will-change: transform;
        }
        .nd-portfolio::after {
          content: '';
          position: absolute;
          bottom: -200px; left: -140px;
          width: 780px; height: 780px;
          background: radial-gradient(circle, rgba(70, 66, 255, 0.52) 0%, rgba(46, 41, 255, 0.2) 45%, transparent 72%);
          border-radius: 50%;
          pointer-events: none;
          will-change: transform;
        }
        .nd-portfolio-inner {
          max-width: 1330px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 2;
        }
        .nd-portfolio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
          text-align: left;
        }
        .nd-portfolio-tag {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 14px; font-weight: 700; color: #FFB6DB;
          text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;
        }
        .nd-portfolio-h2 {
          font-size: 40px; font-weight: 800; color: white; margin-bottom: 16px;
        }
        .nd-portfolio-sub {
          font-size: 16px; color: rgba(255,255,255,0.8); max-width: 680px; line-height: 1.6; text-align: left;
        }
        .nd-portfolio-nav-buttons {
          display: flex;
          gap: 12px;
          margin-bottom: 8px;
        }
        .nd-slider-nav-btn {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .nd-slider-nav-btn:hover {
          background: white;
          color: #2E29FF;
          border-color: white;
          transform: scale(1.05);
        }
        .nd-portfolio-track-wrap {
          display: flex;
          gap: 32px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          scrollbar-width: none; /* Firefox */
          padding: 20px 0;
        }
        .nd-portfolio-track-wrap::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
        .nd-portfolio-card-wrap {
          scroll-snap-align: start;
          flex: 0 0 380px; /* fixed width on desktop */
        }
        .nd-portfolio-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          overflow: hidden;
          transition: all 0.35s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .nd-portfolio-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          background: rgba(255, 255, 255, 0.06);
        }
        .nd-portfolio-img-wrap {
          height: 200px;
          overflow: hidden;
          position: relative;
        }
        .nd-portfolio-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .nd-portfolio-card:hover .nd-portfolio-img {
          transform: scale(1.05);
        }
        .nd-portfolio-info {
          padding: 24px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .nd-portfolio-title {
          font-size: 20px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
          line-height: 1.3;
        }
        .nd-portfolio-desc {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .nd-portfolio-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .nd-portfolio-tech span {
          font-size: 11px;
          font-weight: 700;
          color: #FFB6DB;
          background: rgba(255, 182, 219, 0.1);
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .nd-portfolio-meta {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.4);
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nd-portfolio-meta span.dot {
          width: 4px;
          height: 4px;
          background: rgba(255,255,255,0.3);
          border-radius: 50%;
        }
        .nd-portfolio-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 18px;
        }
        .nd-portfolio-author {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nd-portfolio-author img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          object-fit: cover;
        }
        .nd-portfolio-author span {
          font-size: 13px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.85);
        }
        .nd-portfolio-readmore {
          font-size: 14px;
          font-weight: 700;
          color: #FFB6DB;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: all 0.25s ease;
        }
        .nd-portfolio-readmore:hover {
          color: #ffffff;
          transform: translateX(4px);
        }

        @media (max-width: 1024px) {
          .nd-portfolio-card-wrap {
            flex: 0 0 340px;
          }
        }
        @media (max-width: 768px) {
          .nd-portfolio-slider-wrap {
            width: 100vw !important;
            margin-left: -40px !important;
            margin-right: -40px !important;
          }
          .nd-portfolio-track-wrap {
            padding: 20px 40px !important;
          }
          .nd-portfolio-card-wrap {
            flex: 0 0 calc(100vw - 80px) !important;
          }
        }
        @media (max-width: 640px) {
          .nd-portfolio-slider-wrap {
            margin-left: -20px !important;
            margin-right: -20px !important;
          }
          .nd-portfolio-track-wrap {
            padding: 20px 20px !important;
          }
          .nd-portfolio-card-wrap {
            flex: 0 0 calc(100vw - 40px) !important;
          }
        }

        /* ── EXPERTISE / SERVICES ── */
        .nd-expertise {
          scroll-margin-top: 80px;
          background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FF 100%);
          padding: 104px 0;
          position: relative;
          overflow-x: clip;
        }
        .nd-expertise-inner { max-width: 1330px; margin: 0 auto; padding: 0 40px; position: relative; z-index: 2; }
        .nd-expertise-header {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 56px;
          align-items: end;
          margin-bottom: 48px;
          text-align: left;
        }
        .nd-expertise-h2 {
          font-size: clamp(32px, 3.8vw, 44px);
          font-weight: 800;
          color: #0A0A2E;
          line-height: 1.15;
          letter-spacing: -0.8px;
          margin: 0;
          text-align: left;
        }
        .nd-expertise-h2 span { color: #2E29FF; }
        .nd-expertise .nd-expertise-desc { font-size: 15.5px; color: #4B5563; line-height: 1.65; font-weight: 400; margin: 0 0 14px 0 !important; }
        .nd-expertise .nd-expertise-desc:last-child { margin-bottom: 0 !important; }

        .nd-services-wrapper {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 24px;
          background: #EEF1FC;
          border-radius: 30px;
          padding: 24px;
          border: 1px solid rgba(46, 41, 255, 0.1);
          box-shadow: 0 24px 60px rgba(10, 10, 46, 0.06);
        }
        .nd-service-nav {
          background: #ffffff;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          border-radius: 22px;
          box-shadow: 0 10px 30px rgba(46, 41, 255, 0.05);
          border: 1px solid rgba(46, 41, 255, 0.07);
          align-self: start;
          position: sticky;
          top: 108px;
        }
        .nd-tab-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 16px;
          border-radius: 13px;
          border: 1px solid transparent;
          background: transparent;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          color: #4B5563;
          cursor: pointer;
          text-align: left;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .nd-tab-btn-main { display: flex; align-items: center; gap: 11px; }
        .nd-tab-btn-arrow { font-size: 14px; opacity: 0; transform: translateX(-4px); transition: opacity 0.2s ease, transform 0.2s ease; }
        .nd-tab-btn:hover { background: rgba(46, 41, 255, 0.06); color: #2E29FF; }
        .nd-tab-btn.active {
          background: linear-gradient(135deg, #2E29FF 0%, #4E49FF 100%);
          color: #ffffff;
          box-shadow: 0 10px 24px rgba(46, 41, 255, 0.28);
        }
        .nd-tab-btn.active .nd-tab-btn-arrow { opacity: 1; transform: translateX(0); }
        .nd-tab-btn svg { flex-shrink: 0; color: inherit; }

        .nd-service-content {
          background: #ffffff;
          border-radius: 22px;
          padding: 36px;
          text-align: left;
          border: 1px solid rgba(46, 41, 255, 0.08);
          box-shadow: 0 12px 32px rgba(10, 10, 46, 0.04);
        }
        .nd-service-article { display: none; }
        .nd-service-article.active { display: block; animation: ndTabFadeIn 0.28s ease-out; }
        @keyframes ndTabFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nd-service-pillar {
          display: inline-block;
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 700;
          color: #2E29FF;
          text-decoration: none;
        }
        .nd-service-pillar:hover, .nd-service-pillar:focus-visible { text-decoration: underline; }
        .nd-service-top-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: nowrap;
          margin-bottom: 14px;
        }
        .nd-service-title {
          flex: 1;
          min-width: 0;
          font-size: clamp(24px, 2.3vw, 28px);
          font-weight: 800;
          color: #0A0A2E;
          margin: 0;
          line-height: 1.25;
          letter-spacing: -0.5px;
        }
        .nd-service-pill-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          white-space: nowrap;
          font-size: 13px;
          font-weight: 700;
          color: #2E29FF;
          background: rgba(46, 41, 255, 0.08);
          padding: 8px 16px;
          border-radius: 9999px;
          text-decoration: none;
          margin-top: 2px;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .nd-service-pill-link:hover { background: #2E29FF; color: #ffffff; transform: translateY(-1px); }
        .nd-service-content .nd-service-desc-detail { font-size: 15.5px; color: #4B5563; line-height: 1.68; margin: 0 0 28px 0 !important; font-weight: 400; max-width: 780px; }
        .nd-service-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .nd-service-link-card {
          padding: 20px 22px;
          background: #F8F9FF;
          border: 1px solid rgba(46, 41, 255, 0.09);
          border-radius: 16px;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 8px;
          transition: transform 0.22s ease, background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .nd-service-link-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
        .nd-service-link-card:hover {
          background: #ffffff;
          border-color: rgba(46, 41, 255, 0.32);
          transform: translateY(-3px);
          box-shadow: 0 12px 26px rgba(46, 41, 255, 0.09);
        }
        .nd-service-link-head { display: flex; align-items: flex-start; gap: 10px; }
        .nd-service-link-num {
          font-size: 11px;
          font-weight: 800;
          color: #2E29FF;
          background: rgba(46, 41, 255, 0.1);
          padding: 3px 8px;
          border-radius: 6px;
          letter-spacing: 0.4px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .nd-service-link-title { font-size: 15px; font-weight: 700; color: #0A0A2E; line-height: 1.35; transition: color 0.18s; }
        .nd-service-link-card:hover .nd-service-link-title { color: #2E29FF; }
        .nd-service-link-desc { font-size: 13.5px; color: #6B7280; line-height: 1.52; font-weight: 400; margin: 0; }

        .nd-service-whofor {
          margin-top: 24px;
          background: linear-gradient(90deg, rgba(46, 41, 255, 0.07) 0%, rgba(46, 41, 255, 0.02) 100%);
          border: 1px solid rgba(46, 41, 255, 0.15);
          border-radius: 16px;
          padding: 18px 22px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }
        .nd-service-whofor-tag {
          font-size: 11px;
          font-weight: 800;
          color: #2E29FF;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          background: rgba(46, 41, 255, 0.1);
          padding: 4px 10px;
          border-radius: 9999px;
          flex-shrink: 0;
        }
        .nd-service-whofor-text { font-size: 14px; color: #374151; font-weight: 500; line-height: 1.55; }

        .nd-expertise-cta {
          position: relative;
          overflow: hidden;
          background: linear-gradient(105deg, #090C24 0%, #1B1799 52%, #2E29FF 100%);
          border-radius: 24px;
          padding: 32px 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 32px;
          box-shadow: 0 20px 44px rgba(10, 10, 46, 0.16);
        }
        .nd-expertise-cta-copy h3 { font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 6px 0; }
        .nd-expertise-cta-copy p { font-size: 14.5px; color: rgba(255, 255, 255, 0.78); margin: 0; }

        @media (max-width:1024px) {
          .nd-services-wrapper { grid-template-columns: 1fr; gap: 20px; padding: 18px; }
          .nd-service-nav { position: static; padding: 12px; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
          .nd-service-content { padding: 24px; }
        }
        @media (max-width:768px) {
          .nd-expertise { padding: 72px 0; }
          .nd-expertise-header { grid-template-columns: 1fr; gap: 20px; margin-bottom: 32px; }
          .nd-service-top-row { flex-wrap: wrap; gap: 12px; }
          .nd-service-links { grid-template-columns: 1fr; }
          .nd-expertise-cta { flex-direction: column; text-align: center; padding: 28px 22px; }
        }

        /* ── PROJECT SHOWCASE CARDS ── */
        .nd-projects { background:#2E29FF; padding:100px 0; color:#ffffff; }
        .nd-projects-inner { max-width:1330px; margin:0 auto; padding:0 40px; }
        .nd-projects-track { display:grid; grid-template-columns:repeat(3, 1fr); gap:32px; margin-top:60px; }
        
        .nd-project-card { 
          background:#ffffff; 
          border-radius:24px; 
          overflow:hidden; 
          box-shadow:0 16px 40px rgba(0, 0, 0, 0.15); 
          transition:all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
          cursor:pointer;
          display:flex;
          flex-direction:column;
        }
        .nd-project-card:hover { 
          transform:translateY(-8px); 
          box-shadow:0 24px 60px rgba(0, 0, 0, 0.25); 
        }
        
        .nd-project-header { 
          height:200px; 
          position:relative; 
          overflow:hidden; 
          padding:24px;
          display:flex;
          align-items:flex-end;
        }
        
        .nd-project-play-btn {
          position:absolute;
          top:20px;
          right:20px;
          width:48px;
          height:48px;
          border-radius:50%;
          background:#2E29FF;
          display:flex;
          align-items:center;
          justify-content:center;
          color:#ffffff;
          box-shadow:0 4px 12px rgba(46, 41, 255, 0.3);
          z-index:10;
          transition:all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nd-project-card:hover .nd-project-play-btn {
          transform:scale(1.1);
          background:#1a16dd;
          box-shadow:0 6px 18px rgba(46, 41, 255, 0.4);
        }
        
        /* Inside Mock Content */
        .nd-project-mock-content {
          width:100%;
          display:flex;
          justify-content:space-between;
          align-items:flex-end;
          z-index:2;
          color:#ffffff;
          font-family:sans-serif;
        }
        .nd-project-mock-left {
          text-align:left;
        }
        .nd-project-mock-title {
          font-size:18px;
          font-weight:900;
          letter-spacing:-0.2px;
          line-height:1.2;
          margin-bottom:6px;
          text-transform:uppercase;
        }
        .nd-project-mock-tag {
          font-size:10px;
          font-weight:700;
          opacity:0.85;
          letter-spacing:0.5px;
          text-transform:uppercase;
        }
        .nd-project-mock-right {
          display:flex;
          flex-direction:column;
          align-items:flex-end;
        }
        .nd-project-mock-logo {
          background:#ffffff;
          border-radius:12px;
          padding:6px 12px;
          display:flex;
          align-items:center;
          gap:6px;
          box-shadow:0 4px 12px rgba(0,0,0,0.06);
        }
        .nd-project-mock-emoji {
          font-size:18px;
        }
        .nd-project-mock-brand {
          font-size:12px;
          font-weight:900;
          color:#2E29FF;
          letter-spacing:-0.2px;
        }
        
        /* Card Body */
        .nd-project-body {
          padding:24px;
          background:#ffffff;
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:16px;
          border-top:1px solid rgba(46, 41, 255, 0.04);
        }
        .nd-project-meta-left {
          text-align:left;
        }
        .nd-project-title-text {
          font-size:17px;
          font-weight:800;
          color:#0A0A2E;
          margin:0;
        }
        .nd-project-desc-text {
          font-size:13.5px;
          color:#6B7280;
          margin:4px 0 0 0;
          font-weight:400;
        }
        
        /* Location Pill Tag with Left Accent Line */
        .nd-project-loc-tag {
          background:#F4F6FF;
          border-left:3px solid #2E29FF;
          border-radius:0 6px 6px 0;
          padding:6px 14px;
          font-size:13px;
          color:#2E29FF;
          font-weight:700;
          display:inline-flex;
          align-items:center;
          gap:6px;
          white-space:nowrap;
        }
        
        .nd-new-studio {
          background: rgba(255, 255, 255, 0.03);
          border: 2px dashed rgba(255, 255, 255, 0.25);
          border-radius: 20px;
          padding: 48px;
          text-align: center;
          margin-top: 40px;
          color: #ffffff;
        }
        .nd-new-studio blockquote {
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.6;
          margin-bottom: 28px;
          font-style: italic;
        }
        .nd-new-studio blockquote::before {
          content: '\"';
          font-size: 40px;
          color: #FFB6DB;
          display: block;
          line-height: 1;
          margin-bottom: -8px;
        }

        /* ── HOW I WORK ── */
        .nd-process {
          background-color: #060918;
          position: relative;
          overflow: hidden;
          padding: 100px 0;
          color: #ffffff;
        }
        .nd-process::before {
          content: '';
          position: absolute;
          top: -180px;
          right: -120px;
          width: 820px;
          height: 820px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.62) 0%, rgba(46, 41, 255, 0.22) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        .nd-process::after {
          content: '';
          position: absolute;
          bottom: -200px;
          left: -140px;
          width: 780px;
          height: 780px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(70, 66, 255, 0.55) 0%, rgba(46, 41, 255, 0.2) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }
        .nd-process-inner { max-width:1330px; margin:0 auto; padding:0 40px; position: relative; z-index: 2; }
        .nd-process-header-grid { display:grid; grid-template-columns:1.2fr 1fr; gap:60px; align-items:flex-end; margin-bottom:60px; text-align:left; }
        .nd-process-tag { font-size:13px; font-weight:700; color:#FFB6DB; text-transform:uppercase; letter-spacing:1.5px; margin-bottom:16px; display:flex; align-items:center; gap:8px; }
        .nd-process-h2 { font-size:42px; font-weight:800; color:#ffffff; line-height:1.2; margin:0; }
        .nd-process-sub { font-size:16px; line-height:1.65; color:rgba(255, 255, 255, 0.85); margin:0; font-weight:400; }
        .nd-process-steps { display:grid; grid-template-columns:repeat(5, 1fr); gap:16px; }
        .nd-step { border:1px solid rgba(255, 255, 255, 0.16); background:rgba(255, 255, 255, 0.04); border-radius:20px; padding:24px 18px; display:flex; flex-direction:column; gap:20px; transition:all 0.3s cubic-bezier(0.16, 1, 0.3, 1); text-align:left; }
        .nd-step:hover { background:rgba(46, 41, 255, 0.14); border-color:rgba(120, 116, 255, 0.65); transform:translateY(-6px); box-shadow:0 16px 36px rgba(46, 41, 255, 0.22); }
        .nd-step-badge { width:32px; height:32px; border-radius:50%; background:#ffffff; color:#2E29FF; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; flex-shrink:0; }
        .nd-step-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:10px; }
        .nd-step-list li { font-size:13.5px; line-height:1.5; color:rgba(255, 255, 255, 0.95); position:relative; padding-left:16px; font-weight:400; }
        .nd-step-list li::before { content:'•'; position:absolute; left:0; color:#FFB6DB; font-weight:bold; }
        
        .nd-process-footer { display:flex; justify-content:space-between; align-items:center; margin-top:60px; border-top:1px solid rgba(255, 255, 255, 0.15); padding-top:32px; flex-wrap:wrap; gap:24px; }
        .nd-process-profile { display:flex; align-items:center; gap:12px; }
        .nd-process-avatar { width:44px; height:44px; border-radius:50%; object-fit:cover; border:2px solid #ffffff; background:#ffffff; }
        .nd-process-profile-info h4 { font-size:14px; font-weight:700; color:#ffffff; margin:0; }
        .nd-process-profile-info p { font-size:12px; color:rgba(255, 255, 255, 0.7); margin:2px 0 0 0; }
        .nd-process-cta-btn { display:inline-flex; align-items:center; gap:8px; padding:14px 28px; background:#ffffff; color:#2E29FF; border-radius:60px; font-weight:700; font-size:14px; text-decoration:none; transition:all 0.25s; }
        .nd-process-cta-btn:hover { transform:translateY(-2px); box-shadow:0 10px 24px rgba(0, 0, 0, 0.15); background:#f8f9ff; }

        @media (max-width:1024px) {
          .nd-process-header-grid { grid-template-columns:1fr; gap:20px; }
          .nd-process-steps { grid-template-columns:repeat(2, minmax(0, 1fr)); gap: 12px; }
          .nd-step:last-child:nth-child(odd) { grid-column: 1 / -1; }
        }
        @media (max-width:640px) {
          .nd-process-inner { padding: 0 16px; }
          .nd-process-steps { grid-template-columns:repeat(2, minmax(0, 1fr)); gap: 10px; }
          .nd-step { padding: 14px 12px; gap: 10px; border-radius: 16px; min-width: 0; overflow: hidden; }
          .nd-step > div:first-child { gap: 8px !important; width: 100%; }
          .nd-step > div:first-child h3 { font-size: 14.5px !important; line-height: 1.25 !important; min-width: 0; flex: 1; overflow-wrap: break-word; }
          .nd-step-badge { width: 26px; height: 26px; font-size: 11px; }
          .nd-step-list li { font-size: 11.5px; line-height: 1.42; padding-left: 11px; }
        }

        /* ── COMPARISON TABLE ── */
        .nd-compare { 
          background-color: #ffffff;
          background-image: 
            linear-gradient(rgba(46, 41, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(46, 41, 255, 0.04) 1px, transparent 1px);
          background-size: 26px 26px;
          position: relative;
          overflow: hidden;
          padding: 100px 0;
        }
        .nd-compare::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 182, 219, 0.22) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .nd-compare-inner { max-width: 1140px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 2; }
        .nd-compare-table-wrapper {
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 32px 72px rgba(46, 41, 255, 0.08), 0 8px 24px rgba(46, 41, 255, 0.04);
          border: 1px solid rgba(46, 41, 255, 0.08);
          margin-top: 60px;
        }
        .nd-compare-table { width: 100%; border-collapse: collapse; }
        .nd-compare-table thead tr { background: #2E29FF; }
        .nd-compare-table thead th { padding: 22px 30px; text-align: left; font-size: 15px; font-weight: 700; color: #ffffff; }
        .nd-compare-table thead th:last-child { background: #120ee3; }
        .nd-compare-table tbody tr { border-bottom: 1px solid rgba(46, 41, 255, 0.06); transition: background 0.2s; }
        .nd-compare-table tbody tr:last-child { border-bottom: none; }
        .nd-compare-table tbody tr:hover { background: rgba(46, 41, 255, 0.02); }
        .nd-compare-table tbody td { padding: 22px 30px; font-size: 14.5px; text-align: left; }
        .nd-compare-table tbody td:first-child { font-weight: 700; color: #0A0A2E; }
        .nd-compare-table tbody td:nth-child(2) { color: #6B7280; font-weight: 400; }
        .nd-compare-table tbody td:last-child { font-weight: 700; color: #2E29FF; }
        .nd-compare-note { font-size: 13.5px; color: #6B7280; margin-top: 28px; font-style: italic; font-weight: 400; text-align: center; }

        /* ── FAQ ── (Moved to index.css) */

        /* ── RECOGNIZED & FEATURED ── */
        .nd-recognized { background:#fff; padding:100px 0; border-top:1px solid rgba(46,41,255,0.06); }
        .nd-recognized-inner { max-width:1100px; margin:0 auto; padding:0 24px; text-align:center; }
        .nd-recognized-tag { text-align:center; font-size:13px; font-weight:700; color:#2E29FF; text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; justify-content:center; gap:8px; }
        .nd-recognized-title { font-size:32px; font-weight:800; color:#0A0A2E; text-align:center; margin-bottom:12px; line-height:1.25; }
        .nd-recognized-sub { font-size:15.5px; color:#6B7280; max-width:780px; margin:0 auto 40px auto; line-height:1.65; }
        
        .nd-featured-network { position:relative; width:100%; max-width:900px; height:420px; margin:50px auto 0 auto; }
        .nd-network-lines { position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index:1; }
        
        .nd-network-center {
          position:absolute;
          top:50%;
          left:50%;
          transform:translate(-50%, -50%);
          width:100px;
          height:100px;
          border-radius:50%;
          background:#2E29FF;
          display:flex;
          align-items:center;
          justify-content:center;
          box-shadow:0 12px 36px rgba(46,41,255,0.25);
          z-index:3;
        }
        .nd-network-center-inner {
          width:84px;
          height:84px;
          border-radius:50%;
          background:#fff;
          display:flex;
          align-items:center;
          justify-content:center;
          box-shadow:inset 0 2px 6px rgba(0,0,0,0.06);
        }
        .nd-network-card {
          position:absolute;
          background:#ffffff;
          border:1px solid rgba(46,41,255,0.08);
          border-radius:12px;
          padding:14px 24px;
          box-shadow:0 4px 20px rgba(0, 0, 0, 0.02);
          transition:all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:2;
        }
        .nd-network-card:hover {
          transform:translateY(-4px) scale(1.05);
          border-color:rgba(46,41,255,0.25);
          box-shadow:0 12px 32px rgba(46, 41, 255, 0.1);
        }
        
        /* Position Nodes */
        .nd-node-yahoo { top:35px; left:230px; }
        .nd-node-fortune { top:35px; right:230px; }
        .nd-node-aol { top:150px; left:60px; }
        .nd-node-forbes { top:150px; right:60px; }
        .nd-node-techcrunch { top:265px; left:220px; }
        .nd-node-ani { top:265px; right:220px; }
        .nd-node-yourstory { bottom:10px; left:50%; transform:translateX(-50%); }

        @media (max-width: 768px) {
          .nd-network-lines { display: none; }
          .nd-featured-network { height: auto !important; display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; align-items: center; margin-top: 30px; }
          .nd-network-card { position: static !important; transform: none !important; margin: 0 !important; }
          .nd-network-center { display: none; }
        }

        /* ── WHY NOVADESK EXISTS STANDALONE ── */
        .nd-why-exist {
          background-color: #2E29FF;
          background-image: linear-gradient(135deg, #2E29FF 0%, #150E63 100%);
          padding: 100px 0;
          color: #ffffff;
        }
        .nd-why-exist-inner { max-width: 1330px; margin: 0 auto; padding: 0 40px; }
        .nd-why-exist-header { display: grid; grid-template-columns: 1.2fr 1fr; gap: 60px; align-items: flex-end; margin-bottom: 60px; text-align: left; }
        .nd-why-exist-tag { font-size: 13px; font-weight: 700; color: #FFB6DB; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
        .nd-why-exist-h2 { font-size: 42px; font-weight: 800; color: #ffffff; line-height: 1.2; margin: 0; }
        .nd-why-exist-sub { font-size: 16px; line-height: 1.65; color: rgba(255, 255, 255, 0.85); margin: 0; font-weight: 400; }
        .nd-why-exist-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .nd-why-exist-card { border: 1.5px solid rgba(255, 255, 255, 0.35); background: rgba(255, 255, 255, 0.02); border-radius: 20px; padding: 32px 24px; display: flex; flex-direction: column; gap: 20px; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); text-align: left; }
        .nd-why-exist-card:hover { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.7); transform: translateY(-6px); }
        .nd-why-exist-badge { width: 32px; height: 32px; border-radius: 50%; background: rgba(255, 255, 255, 0.1); color: #FFB6DB; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; flex-shrink: 0; }
        .nd-why-exist-card-title { font-size: 18px; font-weight: 800; color: #ffffff; margin: 0; line-height: 1.3; }
        .nd-why-exist-card-desc { font-size: 13.5px; line-height: 1.6; color: rgba(255, 255, 255, 0.8); margin: 0; font-weight: 400; }
        .nd-why-exist-footer { background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 40px; margin-top: 50px; text-align: left; }
        .nd-why-exist-footer p { font-size: 15.5px; line-height: 1.75; color: rgba(255, 255, 255, 0.9); margin: 0 0 20px 0; }
        .nd-why-exist-footer p:last-child { margin-bottom: 0; }
        
        /* ── FINTECH GRID OVERRIDES & SUBCLASSES ── */
        .fintech_grid.grid-4 {
          grid-template-columns: repeat(4, 1fr);
        }
        .fintech_card:hover .nd-tech-showcase-item {
          background: rgba(255, 255, 255, 0.2) !important;
          color: #ffffff !important;
        }
        
        /* ── GLOBALLY RETROFIT top-tag-blue TO REMOVE ARROWS & MATCH THE PINK STAR DESIGN ── */
        .top-tag-blue {
          position: relative;
          display: inline-flex !important;
          align-items: center;
          gap: 10px;
          font-size: 14px !important;
          font-weight: 700 !important;
          color: #2E29FF !important;
          text-transform: uppercase;
          letter-spacing: 1px !important;
          margin: 0 auto 12px auto !important;
          padding: 0 !important;
          width: fit-content !important;
          justify-content: center !important;
        }
        .top-tag-blue::before,
        .top-tag-blue::after {
          content: '✦' !important;
          position: static !important;
          width: auto !important;
          height: auto !important;
          background: none !important;
          font-size: 12px !important;
          color: #FFB6DB !important;
          display: inline-block !important;
        }
        /* ── SELECTED WORK (Wide 3-Column Showcase + Moving Glowing Blue Blur) ── */
        @keyframes ndWorkGlowA {
          0%, 100% { transform: translate3d(-8%, -6%, 0) scale(1); }
          50% { transform: translate3d(14%, 10%, 0) scale(1.12); }
        }
        @keyframes ndWorkGlowB {
          0%, 100% { transform: translate3d(8%, 8%, 0) scale(1.06); }
          50% { transform: translate3d(-14%, -8%, 0) scale(0.95); }
        }
        .nd-work-showcase {
          position: relative;
          overflow: hidden;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(155deg, #070D2C 0%, #0D1852 50%, #081038 100%);
          padding: 88px 0 96px 0;
          color: #FFFFFF;
        }
        .nd-work-glow-a,
        .nd-work-glow-b {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .nd-work-glow-a {
          top: -160px;
          left: -120px;
          width: 780px;
          height: 780px;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.56) 0%, rgba(59, 130, 246, 0.24) 45%, transparent 72%);
        }
        .nd-work-glow-b {
          bottom: -180px;
          right: -100px;
          width: 760px;
          height: 760px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(46, 41, 255, 0.42) 45%, transparent 74%);
        }
        .nd-work-inner {
          position: relative;
          z-index: 2;
          max-width: 1740px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .nd-work-head-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }
        .nd-work-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #93A8FF;
          margin-bottom: 10px;
        }
        .nd-work-h2 {
          margin: 0;
          font-size: clamp(30px, 3vw, 44px);
          font-weight: 700;
          line-height: 1.14;
          letter-spacing: -0.025em;
          color: #FFFFFF;
        }
        .nd-work-h2 span {
          color: #8DA2FF;
        }
        .nd-work-sub {
          margin: 0;
          max-width: 460px;
          font-size: 15px;
          line-height: 1.65;
          font-weight: 400;
          color: rgba(232, 238, 255, 0.8);
        }
        .nd-work-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
        }
        .nd-work-card {
          background: rgba(10, 17, 48, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 0 !important;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 18px 42px rgba(4, 8, 30, 0.35);
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
        }
        .nd-work-card:hover {
          transform: translateY(-4px);
          border-color: rgba(141, 162, 255, 0.45);
          background: rgba(13, 22, 62, 0.88);
        }
        .nd-work-media {
          position: relative;
          width: 100%;
          aspect-ratio: 1024 / 486;
          padding: 0 !important;
          margin: 0 !important;
          border-radius: 0 !important;
          overflow: hidden;
          background: #0B1235;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: block;
          line-height: 0;
        }
        .nd-work-media > img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center top !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          border-radius: 0 !important;
          display: block !important;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nd-work-card:hover .nd-work-media > img {
          transform: scale(1.03);
        }
        .nd-work-card .nd-work-media[data-device-mockup] > img {
          object-fit: contain;
          transform: none;
        }
        .nd-work-media > video {
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center center !important;
          background: #070B22;
          margin: 0 !important;
          padding: 0 !important;
          border-radius: 0 !important;
          display: block !important;
        }
        .nd-work-media > iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          background: #070B22;
          pointer-events: none;
        }
        .nd-work-slider {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #0B1235;
        }
        .nd-work-slider-track {
          display: flex;
          width: 100%;
          height: 100%;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nd-work-slider-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
          padding: 0 !important;
          margin: 0 !important;
          overflow: hidden;
          background: #0B1235;
        }
        .nd-work-slider-slide img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center center !important;
          margin: 0 !important;
          padding: 0 !important;
          border-radius: 0 !important;
          display: block !important;
          transform: none !important;
        }
        .nd-work-slider-dots {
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
          z-index: 3;
        }
        .nd-work-slider-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.38);
          transition: width 0.25s ease, background 0.25s ease;
        }
        .nd-work-slider-dot.active {
          width: 16px;
          border-radius: 9999px;
          background: #FFFFFF;
        }
        .nd-work-body {
          padding: 20px 22px 18px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: left;
        }
        .nd-work-cat {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #93A8FF;
          margin-bottom: 6px;
        }
        .nd-work-title {
          margin: 0 0 8px 0;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.015em;
          color: #FFFFFF;
        }
        .nd-work-desc {
          margin: 0 0 14px 0;
          font-size: 13.5px;
          line-height: 1.55;
          font-weight: 400;
          color: rgba(226, 232, 255, 0.8);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .nd-work-bottom {
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .nd-work-stack {
          font-size: 12.5px;
          font-weight: 600;
          color: #93A8FF;
          letter-spacing: 0.01em;
        }
        .nd-work-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .nd-work-link {
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .nd-work-link:hover {
          color: #93A8FF;
          transform: translateX(2px);
        }
        .nd-work-live {
          font-size: 13px;
          font-weight: 500;
          color: rgba(226, 232, 255, 0.72);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s ease;
        }
        .nd-work-live:hover {
          color: #FFFFFF;
        }
        .nd-work-footer {
          margin-top: 34px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }
        .nd-work-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          background: #FFFFFF;
          color: #0A0A2E;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 26px rgba(4, 8, 30, 0.3);
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .nd-work-all-btn:hover {
          background: #2E29FF;
          color: #FFFFFF;
          transform: translateY(-2px);
        }
        @media (max-width: 1180px) {
          .nd-work-media { height: auto; }
        }
        @media (max-width: 1024px) {
          .nd-work-inner { padding: 0 22px; }
          .nd-work-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .nd-work-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
        }
        @media (max-width: 768px) {
          .nd-work-showcase { padding: 56px 0 64px 0; }
          .nd-work-inner { padding: 0 18px; }
          .nd-work-head-row { flex-direction: column; align-items: flex-start; gap: 12px; margin-bottom: 26px; }
          .nd-work-grid { grid-template-columns: 1fr; gap: 18px; }
          .nd-work-card:last-child:nth-child(odd) { grid-column: auto; }
          .nd-work-media { height: auto; }
          .nd-work-body { padding: 18px 18px 16px 18px; }
          .nd-work-cat { font-size: 11px; margin-bottom: 6px; }
          .nd-work-title { font-size: 18px; margin-bottom: 8px; }
          .nd-work-desc { font-size: 13.5px; margin-bottom: 14px; -webkit-line-clamp: 3; }
          .nd-work-bottom { padding-top: 12px; gap: 10px; }
          .nd-work-stack { font-size: 12px; }
          .nd-work-actions { gap: 10px; flex-wrap: wrap; }
          .nd-work-link { font-size: 13.5px; }
          .nd-work-live { font-size: 13px; }
          .nd-work-footer { margin-top: 26px; }
          .nd-work-all-btn { width: 100%; justify-content: center; }
        }

        /* ── FIVE PILLARS: ONE PRODUCT MINDSET (Redesigned Section Chrome, Cards Untouched) ── */
        .nd-pillars-section {
          scroll-margin-top: 80px;
          background: linear-gradient(180deg, #F7F9FF 0%, #FFFFFF 52%, #F2F5FF 100%);
          background-image:
            radial-gradient(circle at 12% 18%, rgba(46, 41, 255, 0.08) 0%, transparent 42%),
            radial-gradient(circle at 88% 82%, rgba(99, 102, 241, 0.09) 0%, transparent 45%),
            linear-gradient(180deg, #F7F9FF 0%, #FFFFFF 52%, #F2F5FF 100%);
          padding: 104px 0 112px;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(46, 41, 255, 0.06);
          border-bottom: 1px solid rgba(46, 41, 255, 0.06);
        }

        .nd-pillars-container {
          max-width: 1540px;
          margin: 0 auto;
          padding: 0 36px;
          position: relative;
          z-index: 2;
        }

        .nd-pillars-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
          margin-bottom: 44px;
          text-align: left;
        }

        .nd-pillars-header-left {
          max-width: 780px;
        }

        .nd-pillars-subhead {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 800;
          font-size: 12px;
          line-height: 1;
          text-transform: uppercase;
          letter-spacing: 1.1px;
          color: #2E29FF;
          background: rgba(46, 41, 255, 0.08);
          border: 1px solid rgba(46, 41, 255, 0.16);
          padding: 7px 14px;
          border-radius: 9999px;
          margin: 0 0 18px 0 !important;
        }

        .nd-pillars-subhead::before {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2E29FF;
          box-shadow: 0 0 8px rgba(46, 41, 255, 0.6);
        }

        .nd-pillars-title {
          font-size: clamp(32px, 3.6vw, 48px);
          font-weight: 800;
          line-height: 1.14;
          letter-spacing: -1px;
          color: #0A0A2E;
          margin: 0 !important;
        }

        .nd-pillars-title span {
          color: #2E29FF;
        }

        .nd-pillars-header-right {
          max-width: 390px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .nd-pillars-intro {
          font-size: 15px;
          line-height: 1.62;
          color: #4B5563;
          margin: 0 !important;
        }

        .nd-pillars-hint {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 700;
          color: #1E1B4B;
          background: #FFFFFF;
          border: 1px solid rgba(46, 41, 255, 0.14);
          padding: 7px 14px;
          border-radius: 9999px;
          box-shadow: 0 6px 18px rgba(46, 41, 255, 0.05);
        }

        @media (max-width: 768px) {
          .nd-pillars-section { padding: 72px 0 80px; }
          .nd-pillars-container { padding: 0 18px; }
          .nd-pillars-header { gap: 20px; margin-bottom: 28px; }
          .nd-pillars-title { font-size: 32px; }
        }

        /* ── ULTRA-SMOOTH HARDWARE-ACCELERATED FLEX TRACK ── */
        .nd-pillars-track {
          display: flex;
          gap: 14px;
          height: 420px;
          width: 100%;
          align-items: stretch;
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .nd-pillar-item {
          flex: 1;
          height: 100%;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          text-decoration: none;
          color: #ffffff;
          transition: flex 0.7s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: flex;
          cursor: pointer;
          background: #000000;
          display: block;
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
        }

        /* When hovering track, non-hovered items shrink with silky deceleration */
        .nd-pillars-track:is(:hover, :has(:focus-visible)) .nd-pillar-item {
          flex: 0.38;
        }

        .nd-pillars-track:is(:hover, :has(:focus-visible)) .state-initial {
          opacity: 0;
          pointer-events: none;
          transform: scale(0.96);
        }

        .nd-pillars-track:is(:hover, :has(:focus-visible)) .state-shrunk {
          opacity: 1;
          pointer-events: auto;
          transform: scale(1);
        }

        /* Hovered item expands broadly with cinematic momentum */
        .nd-pillars-track .nd-pillar-item:is(:hover, :focus-visible) {
          flex: 3.4 !important;
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.28);
          z-index: 5;
        }

        .nd-pillars-track .nd-pillar-item:is(:hover, :focus-visible) .state-shrunk {
          opacity: 0;
          pointer-events: none;
          transform: scale(0.94);
        }

        .nd-pillars-track .nd-pillar-item:is(:hover, :focus-visible) .state-expanded {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
          transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.14s, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.14s;
        }

        /* ── CARD LAYERS WITH GPU COMPOSITING ── */
        .nd-pillar-bg-layer {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
          transform: scale(1) translateZ(0);
        }

        .nd-pillar-item:is(:hover, :focus-visible) .nd-pillar-bg-layer {
          transform: scale(1.06) translateZ(0);
        }

        .nd-pillar-overlay-layer {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.38);
          transition: background-color 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nd-pillar-item:is(:hover, :focus-visible) .nd-pillar-overlay-layer {
          background-color: rgba(0, 0, 0, 0.78);
        }

        /* Shared States Base */
        .state-initial,
        .state-shrunk,
        .state-expanded {
          position: absolute;
          inset: 0;
          transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          will-change: transform, opacity;
        }

        /* ── 1. STATE INITIAL ── */
        .state-initial {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 2;
        }

        .state-initial .pillar-number-display {
          opacity: 0.35;
          padding: 24px 22px;
          display: block;
          font-weight: 300;
          font-size: 64px;
          line-height: 1;
          letter-spacing: -2px;
          color: #ffffff;
        }

        /* Fixed height for footer so all 5 cards have exactly identical footer & button arrow area */
        .state-initial .initial-footer {
          margin-top: auto;
          background-color: var(--accent);
          height: 64px;
          box-sizing: border-box;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          width: 100%;
        }

        .state-initial .initial-title {
          font-weight: 500;
          font-size: 17px;
          line-height: 1.2;
          letter-spacing: -0.2px;
          color: #ffffff;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .state-initial .initial-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          color: #ffffff;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nd-pillar-item:is(:hover, :focus-visible) .initial-arrow {
          transform: translateX(3px);
        }

        /* ── 2. STATE SHRUNK ── */
        .state-shrunk {
          opacity: 0;
          pointer-events: none;
          transform: scale(0.96);
          z-index: 2;
          padding: 24px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .state-shrunk .pillar-number-display {
          opacity: 0.35;
          padding: 0;
          text-align: center;
          width: 100%;
          font-weight: 300;
          font-size: 46px;
          line-height: 1;
          color: #ffffff;
        }

        .state-shrunk .shrunk-title-vertical {
          transform: rotate(-90deg);
          transform-origin: left bottom;
          white-space: nowrap;
          font-size: 20px;
          font-weight: 500;
          position: absolute;
          bottom: 34px;
          left: 54px;
          color: #ffffff;
          letter-spacing: -0.2px;
        }

        /* ── 3. STATE EXPANDED (Zero-Jank with min-width fixed text coordinate layout) ── */
        .state-expanded {
          opacity: 0;
          pointer-events: none;
          transform: translateY(10px);
          z-index: 3;
          padding: 34px 38px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .expanded-top,
        .expanded-body {
          width: 100%;
          min-width: 380px; /* Prevents text layout reflow stutter during flex expansion */
        }

        .expanded-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 6px;
        }

        .expanded-title {
          font-size: 26px;
          font-weight: 600;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.4px;
        }

        .expanded-number {
          font-size: 26px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.45);
          letter-spacing: -0.5px;
        }

        .expanded-body {
          margin: 12px 0 16px;
        }

        .expanded-subhead {
          font-size: 16px;
          font-weight: 500;
          color: #ffffff;
          margin: 0 0 12px 0;
          line-height: 1.4;
        }

        .expanded-bullets {
          list-style-type: disc;
          padding-left: 18px;
          margin: 0 0 14px 0;
        }

        .expanded-bullets li {
          font-size: 14px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .expanded-summary {
          font-size: 13.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
        }

        .expanded-footer {
          margin-top: auto;
          display: flex;
          align-items: center;
        }

        .expanded-arrow-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 22px;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nd-pillar-item:is(:hover, :focus-visible) .expanded-arrow-icon {
          transform: translateX(4px);
        }

        /* ── RESPONSIVE MOBILE VIEW (<= 991px) ── */
        @media (max-width: 991px) {
          .nd-pillars-section {
            padding: 70px 0;
          }
          .nd-pillars-track {
            display: none !important;
          }
          .nd-pillars-mobile-stack {
            display: flex;
            flex-direction: column;
            gap: 12px;
            width: 100%;
          }
          .nd-pillar-mobile-card {
            border-radius: 16px;
            overflow: hidden;
            background: #080A12;
            position: relative;
            box-shadow: 0 8px 22px rgba(0, 0, 0, 0.14);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .nd-pillar-mobile-header {
            padding: 18px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            cursor: pointer;
            background-color: var(--accent);
            background-image: linear-gradient(110deg, rgba(0, 0, 0, 0.38) 0%, rgba(0, 0, 0, 0.18) 100%), var(--pillar-bg);
            background-size: cover;
            background-position: center;
            background-blend-mode: multiply;
            position: relative;
            z-index: 3;
            color: #ffffff;
          }
          .nd-pillar-mobile-title-wrap {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: 0;
          }
          .nd-pillar-mobile-num {
            font-size: 20px;
            font-weight: 400;
            color: rgba(255, 255, 255, 0.65);
            flex-shrink: 0;
          }
          .nd-pillar-mobile-title {
            font-size: 17.5px;
            font-weight: 600;
            color: #ffffff;
            margin: 0;
            line-height: 1.25;
            text-align: left;
          }
          .nd-pillar-mobile-toggle {
            font-size: 20px;
            color: #ffffff;
            font-weight: 300;
          }
          .nd-pillar-mobile-content {
            padding: 24px 20px;
            position: relative;
            z-index: 3;
            background: rgba(0, 0, 0, 0.88);
            color: #ffffff;
          }
        }

        @media (min-width: 992px) {
          .nd-pillars-mobile-stack {
            display: none !important;
          }
        }


        .nd-pillar-item { border: 0; padding: 0; text-align: left; font: inherit; cursor: pointer; }
        .nd-pillar-services { margin-top: 22px; }
        .nd-pillar-services details { border-top: 1px solid #dbe1f4; padding: 14px 0; }
        .nd-pillar-services summary { cursor: pointer; font-size: 17px; font-weight: 700; }
        .nd-pillar-services p { margin: 12px 0; line-height: 1.55; color: inherit; }
        .nd-pillar-services a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
        .nd-pillar-services ul { padding-left: 20px; margin: 12px 0; line-height: 1.6; }
        .nd-pillars-mobile-stack .nd-pillar-services { margin: 0 0 16px; color: white; }
        @media (max-width: 991px) { .nd-pillar-desktop-details { display: none; } }

        /* ── INTERACTIVE TECH FILTER BUTTONS ── */
        .nd-tech-filter-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-top: 28px;
        }

        .nd-tech-filter-btn {
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(46, 41, 255, 0.12);
          color: #4B5563;
          font-size: 13.5px;
          font-weight: 600;
          padding: 8px 18px;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .nd-tech-filter-btn:hover {
          background: rgba(46, 41, 255, 0.06);
          color: #2E29FF;
          border-color: rgba(46, 41, 255, 0.25);
          transform: translateY(-2px);
        }

        .nd-tech-filter-btn.active {
          background: linear-gradient(135deg, #2E29FF 0%, #4F46E5 100%);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 6px 16px rgba(46, 41, 255, 0.25);
          transform: translateY(-2px);
        }

        /* ── 3D TECH SHOWCASE SECTION STYLES ── */
        .nd-tech-showcase-3d {
          background: linear-gradient(180deg, #F8F9FF 0%, #EEF2FF 50%, #F8F9FF 100%);
          padding: 110px 0;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(46, 41, 255, 0.08);
          border-bottom: 1px solid rgba(46, 41, 255, 0.08);
        }

        .nd-tech-bg-grid {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(rgba(46, 41, 255, 0.07) 1px, transparent 1px),
            radial-gradient(rgba(46, 41, 255, 0.04) 1px, transparent 1px);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
          pointer-events: none;
          opacity: 0.7;
        }

        .nd-tech-ambient-orb-1 {
          position: absolute;
          top: -10%;
          left: -5%;
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(46, 41, 255, 0) 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .nd-tech-ambient-orb-2 {
          position: absolute;
          bottom: -10%;
          right: -5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, rgba(46, 41, 255, 0) 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        @keyframes floatOrb {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -40px) scale(1.1); }
          100% { transform: translate(-20px, 30px) scale(0.95); }
        }

        .nd-tech-3d-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          margin-top: 54px;
        }

        .nd-tech-3d-card-wrapper {
          perspective: 1000px;
          height: 100%;
        }

        .nd-tech-3d-card {
          position: relative;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(46, 41, 255, 0.12);
          border-radius: 24px;
          padding: 36px 30px 32px 30px;
          height: 100%;
          min-height: 270px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-style: preserve-3d;
          transition: transform 0.2s cubic-bezier(0.1, 0.9, 0.2, 1), box-shadow 0.3s ease, border-color 0.3s ease, background 0.3s ease;
          box-shadow: 
            0 10px 30px -10px rgba(46, 41, 255, 0.06),
            0 1px 3px rgba(0, 0, 0, 0.02),
            inset 0 1px 1px #ffffff;
        }

        .nd-tech-3d-card.hovered {
          border-color: rgba(46, 41, 255, 0.35);
          background: rgba(255, 255, 255, 0.96);
          box-shadow: 
            0 25px 50px -12px rgba(46, 41, 255, 0.16),
            0 0 25px rgba(46, 41, 255, 0.08),
            inset 0 1px 1px #ffffff;
        }

        .nd-tech-3d-glow {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          pointer-events: none;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .nd-tech-3d-orb {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2E29FF 0%, #6366F1 100%);
          color: #ffffff;
          font-weight: 800;
          font-size: 15px;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateZ(45px);
          box-shadow: 
            0 10px 22px rgba(46, 41, 255, 0.35),
            inset 0 2px 4px rgba(255, 255, 255, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          z-index: 2;
        }

        .nd-tech-3d-card.hovered .nd-tech-3d-orb {
          transform: translateZ(55px) scale(1.08);
          box-shadow: 
            0 14px 28px rgba(46, 41, 255, 0.45),
            inset 0 2px 4px rgba(255, 255, 255, 0.6);
        }

        .nd-tech-3d-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
          transform: translateZ(35px);
          transition: transform 0.3s ease;
          z-index: 2;
        }

        .nd-tech-3d-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(46, 41, 255, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%);
          border: 1px solid rgba(46, 41, 255, 0.15);
          color: #2E29FF;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(46, 41, 255, 0.06);
          transition: all 0.3s ease;
        }

        .nd-tech-3d-card.hovered .nd-tech-3d-icon-badge {
          background: linear-gradient(135deg, #2E29FF 0%, #4F46E5 100%);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 8px 20px rgba(46, 41, 255, 0.3);
          transform: rotate(-4deg) scale(1.05);
        }

        .nd-tech-3d-title {
          font-size: 22px;
          font-weight: 800;
          color: #0A0A2E;
          margin: 0;
          letter-spacing: -0.3px;
        }

        .nd-tech-3d-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          transform: translateZ(28px);
          transition: transform 0.3s ease;
          z-index: 2;
        }

        .nd-tech-3d-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 13.5px;
          font-weight: 600;
          color: #1E1B4B;
          background: #ffffff;
          border: 1px solid rgba(46, 41, 255, 0.14);
          padding: 8px 16px;
          border-radius: 30px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
          transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: default;
        }

        .nd-tech-pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #2E29FF;
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .nd-tech-3d-pill:hover {
          transform: translateZ(20px) translateY(-3px) scale(1.05);
          background: linear-gradient(135deg, #2E29FF 0%, #4F46E5 100%);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 8px 20px rgba(46, 41, 255, 0.28);
        }

        .nd-tech-3d-pill:hover .nd-tech-pill-dot {
          background: #ffffff;
          transform: scale(1.3);
        }

        .nd-tech-3d-bottom-glow {
          position: absolute;
          bottom: 0;
          left: 20%;
          right: 20%;
          height: 3px;
          background: linear-gradient(90deg, transparent, #2E29FF, #6366F1, transparent);
          border-radius: 3px 3px 0 0;
          opacity: 0;
          transform: scaleX(0.4);
          transition: all 0.4s ease;
          z-index: 2;
        }

        .nd-tech-3d-card.hovered .nd-tech-3d-bottom-glow {
          opacity: 1;
          transform: scaleX(1);
        }

        .nd-tech-3d-note-box {
          margin-top: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 28px;
          background: rgba(255, 255, 255, 0.7);
          border: 1px dashed rgba(46, 41, 255, 0.2);
          border-radius: 40px;
          width: fit-content;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 4px 15px rgba(46, 41, 255, 0.03);
        }

        .nd-tech-3d-note-text {
          font-size: 14px;
          color: #4B5563;
          font-weight: 500;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .nd-tech-3d-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 640px) {
          .nd-tech-3d-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .nd-tech-3d-card {
            padding: 28px 22px;
          }
          .nd-tech-3d-note-box {
            border-radius: 16px;
            padding: 12px 18px;
          }
        }

        /* ── WHY CLIENTS WORK WITH US (Modern Sticky Split + Elevated Cards) ── */
        .nd-why-work-section {
          background: linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 100%);
          padding: 104px 0;
          position: relative;
          overflow-x: clip;
          border-bottom: 1px solid rgba(46, 41, 255, 0.08);
        }
        .nd-why-work-inner {
          max-width: 1330px;
          margin: 0 auto;
          padding: 0 40px;
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 64px;
          align-items: start;
        }
        .nd-why-work-left {
          position: sticky;
          top: 112px;
          text-align: left;
        }
        .nd-why-work-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 800;
          color: #2E29FF;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: rgba(46, 41, 255, 0.08);
          border: 1px solid rgba(46, 41, 255, 0.16);
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 18px;
        }
        .nd-why-work-tag::before {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2E29FF;
        }
        .nd-why-work-h2 {
          font-size: clamp(32px, 3.6vw, 44px);
          font-weight: 800;
          color: #0A0A2E;
          line-height: 1.16;
          letter-spacing: -0.8px;
          margin: 0 !important;
        }
        .nd-why-work-h2 span { color: #2E29FF; }
        .nd-why-work-desc {
          font-size: 15.5px;
          line-height: 1.68;
          color: #4B5563;
          margin: 18px 0 24px 0 !important;
          max-width: 520px;
        }
        .nd-why-work-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 30px;
        }
        .nd-why-work-pill {
          font-size: 12.5px;
          font-weight: 700;
          color: #1E1B4B;
          background: #FFFFFF;
          border: 1px solid rgba(46, 41, 255, 0.14);
          padding: 7px 13px;
          border-radius: 9999px;
          box-shadow: 0 4px 12px rgba(46, 41, 255, 0.04);
        }
        .nd-why-work-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 28px;
          background: linear-gradient(135deg, #2E29FF 0%, #4E49FF 100%);
          color: #FFFFFF !important;
          font-size: 14.5px;
          font-weight: 700;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 12px 28px rgba(46, 41, 255, 0.28);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .nd-why-work-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 34px rgba(46, 41, 255, 0.38);
        }
        .nd-why-work-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .nd-why-work-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 22px 24px;
          background: #FFFFFF;
          border: 1px solid rgba(46, 41, 255, 0.1);
          border-radius: 20px;
          box-shadow: 0 10px 28px rgba(10, 10, 46, 0.04);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          text-align: left;
        }
        .nd-why-work-card:hover {
          transform: translateY(-4px);
          border-color: rgba(46, 41, 255, 0.34);
          box-shadow: 0 18px 38px rgba(46, 41, 255, 0.1);
        }
        .nd-why-work-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: linear-gradient(135deg, #2E29FF 0%, #5B57FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          flex-shrink: 0;
          box-shadow: 0 8px 18px rgba(46, 41, 255, 0.22);
        }
        .nd-why-work-card-body { flex: 1; min-width: 0; }
        .nd-why-work-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 6px;
        }
        .nd-why-work-card-body h3 {
          font-size: 18px;
          font-weight: 800;
          color: #0A0A2E;
          margin: 0 !important;
          line-height: 1.3;
        }
        .nd-why-work-num {
          font-size: 11.5px;
          font-weight: 800;
          color: #2E29FF;
          background: rgba(46, 41, 255, 0.08);
          padding: 3px 9px;
          border-radius: 9999px;
          flex-shrink: 0;
        }
        .nd-why-work-card-body p {
          font-size: 14.5px;
          line-height: 1.58;
          color: #4B5563;
          margin: 0 !important;
        }
        @media (max-width: 1024px) {
          .nd-why-work-inner { grid-template-columns: 1fr; gap: 36px; padding: 0 24px; }
          .nd-why-work-left { position: static; }
          .nd-why-work-cards {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }
          .nd-why-work-card:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 640px) {
          .nd-why-work-section { padding: 60px 0; }
          .nd-why-work-inner { padding: 0 16px; gap: 28px; }
          .nd-why-work-cards { gap: 12px; }
          .nd-why-work-card {
            flex-direction: column;
            padding: 16px 14px;
            gap: 10px;
            border-radius: 16px;
          }
          .nd-why-work-icon {
            width: 38px;
            height: 38px;
            border-radius: 11px;
          }
          .nd-why-work-card-body h3 { font-size: 14.5px; }
          .nd-why-work-card-body p { font-size: 12px; line-height: 1.45; }
        }
        /* ── FINAL CTA ── */
        .nd-final-cta { background:#0A0A2E; padding:100px 0; text-align:center; position:relative; overflow:hidden; }
        .nd-final-cta::before { content:''; position:absolute; top:-200px; left:50%; transform:translateX(-50%); width:600px; height:600px; border-radius:50%; background:radial-gradient(circle, rgba(255,182,219,0.12) 0%, transparent 70%); }
        .nd-final-cta-inner { max-width:600px; margin:0 auto; padding:0 24px; position:relative; }
        .nd-final-cta h2 { font-size:42px; color:#fff; margin-bottom:16px; }
        .nd-final-cta p { font-size:16px; color:rgba(255,255,255,0.7); margin-bottom:36px; font-weight:400; }
        .nd-email-link { font-size:14px; color:rgba(255,255,255,0.5); margin-top:16px; }
        .nd-email-link strong { color:#FFB6DB; }

        /* ── TICKER ── */
        .nd-ticker-wrap { background:#2E29FF; padding:18px 0; overflow:hidden; position:relative; z-index:10; border-top:1px solid rgba(255,255,255,0.1); border-bottom:1px solid rgba(255,255,255,0.1); }
        .nd-ticker { display:flex; width:100%; }
        .nd-ticker-track { display:flex; width:max-content; animation:ticker-slide 32s linear infinite; }
        .nd-ticker-group { display:flex; align-items:center; gap:50px; padding-right:50px; white-space:nowrap; }
        .nd-ticker-group span { font-family:'Space Grotesk',sans-serif; font-size:14px; font-weight:800; color:#fff; letter-spacing:1.5px; text-transform:uppercase; display:flex; align-items:center; gap:8px; }
        @keyframes ticker-slide { 0% { transform:translate3d(0, 0, 0); } 100% { transform:translate3d(-50%, 0, 0); } }

        /* ── RESPONSIVE ── */
        @media (max-width:1024px) {
          .nd-hero { padding: 48px 0 56px 0 !important; }
          .nd-hero-inner { max-width: 100% !important; padding: 0 24px !important; grid-template-columns: 1fr !important; gap: 36px !important; }
          .nd-hero-left { max-width: 100% !important; text-align: center !important; margin: 0 auto !important; padding-bottom: 0 !important; }
          .nd-eyebrow { margin: 0 auto 20px auto !important; }
          .nd-h1 { font-size: 42px !important; letter-spacing: -1.2px !important; text-align: center !important; margin-bottom: 16px !important; }
          .nd-typing-box { margin: 0 auto 24px auto !important; text-align: center !important; width: fit-content !important; max-width: 100% !important; }
          .nd-subtext-sm { text-align: center !important; margin: 0 auto 24px auto !important; }
          .nd-industry-tags { justify-content: center !important; margin: 0 auto 28px auto !important; }
          .nd-cta-row { justify-content: center !important; margin: 0 auto !important; }
          .nd-hero-trust-strip { justify-content: center !important; }
          .nd-bento-3d-group { transform: none !important; }

          .nd-stats-grid { grid-template-columns:repeat(2, minmax(0, 1fr)); }
          .nd-services-wrapper { grid-template-columns:1fr; }
          .nd-service-nav {
            position: static !important;
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 8px !important;
            border-right: none;
            border-bottom: 1px solid rgba(46,41,255,0.08);
          }
          .nd-tab-btn:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
          .nd-service-links { grid-template-columns:repeat(2, minmax(0, 1fr)); }
          .nd-process-steps { grid-template-columns:repeat(2, minmax(0, 1fr)); }
          .nd-process-steps::before { display:none; }
          .nd-expertise-header { grid-template-columns:1fr; }
          .nd-logo-grid { grid-template-columns:repeat(3,1fr); }
          .nd-projects-track { grid-template-columns:repeat(2,1fr); }
          .nd-intro-inner { justify-content:center; text-align:center; }
          .nd-intro-stats { justify-content:center; }
          .nd-trust-badges { grid-template-columns:repeat(3,1fr); }
          
          /* Grids */
          .nd-why-exist-grid { grid-template-columns: repeat(2, 1fr); }
          .nd-why-exist-header { grid-template-columns: 1fr; gap: 20px; }
          .nd-core-glance-grid { grid-template-columns: repeat(2, 1fr); }
          .nd-tech-showcase-grid { grid-template-columns: repeat(2, 1fr); }
          .nd-why-clients-inner { grid-template-columns: 1fr; gap: 50px; }
          .nd-why-clients-left { position: static !important; }
          .fintech_grid.grid-4 { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width:768px) {
          .nd-hero { padding: 28px 0 68px 0 !important; }
          .nd-hero-inner { position: relative !important; padding: 0 16px !important; display: block !important; }
          .nd-hero-left { position: relative !important; z-index: 3 !important; transition: opacity 0.3s ease !important; }
          .nd-hero-inner:has(.nd-atlas-toggle[aria-pressed="true"]) .nd-hero-left { opacity: 0.14 !important; pointer-events: none !important; }
          .nd-atlas-stage {
            position: absolute !important;
            inset: -16px 0 -52px 0 !important;
            max-width: 100% !important;
            z-index: 1 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            pointer-events: none !important;
          }
          .nd-hero-inner:has(.nd-atlas-toggle[aria-pressed="true"]) .nd-atlas-stage { z-index: 6 !important; pointer-events: auto !important; }
          .nd-atlas-art {
            width: 100% !important;
            height: 360px !important;
            opacity: 0.34 !important;
            transition: opacity 0.3s ease !important;
          }
          .nd-hero-inner:has(.nd-atlas-toggle[aria-pressed="true"]) .nd-atlas-art { opacity: 1 !important; }
          .nd-atlas-canvas {
            inset: -40px -24px !important;
            width: calc(100% + 48px) !important;
            height: calc(100% + 80px) !important;
          }
          .nd-atlas-toggle {
            position: absolute !important;
            bottom: 6px !important;
            z-index: 8 !important;
            pointer-events: auto !important;
            font-size: 12.5px !important;
            padding: 7px 16px !important;
            box-shadow: 0 6px 18px rgba(46, 41, 255, 0.14) !important;
          }
          .nd-eyebrow { font-size: 11px !important; padding: 5px 12px !important; margin: 0 auto 14px auto !important; }
          .nd-h1 { font-size: 32px !important; letter-spacing: -1px !important; line-height: 1.15 !important; margin-bottom: 12px !important; }
          .nd-typing-box { padding: 6px 16px !important; border-radius: 12px !important; margin: 0 auto 16px auto !important; }
          .nd-subtext-sm { font-size: 14px !important; line-height: 1.6 !important; margin: 0 auto 16px auto !important; }
          .nd-industry-tags { margin: 0 auto 20px auto !important; gap: 6px !important; }
          .nd-ind-tag { font-size: 11.5px !important; padding: 4px 10px !important; }
          .nd-cta-row { flex-direction: row !important; justify-content: center !important; flex-wrap: wrap !important; width: 100% !important; gap: 10px !important; margin: 0 auto 22px auto !important; }
          .nd-btn-primary, .nd-btn-outline { width: auto !important; min-width: 155px !important; justify-content: center !important; padding: 13px 20px !important; font-size: 14px !important; }
          .nd-rating-row { flex-direction: column !important; text-align: center !important; gap: 8px !important; }

          /* Mobile 2-by-2 Grid Architecture (2+2+1 for 5 cards, 2+2+2 for 6 cards) */
          .nd-why-exist-grid,
          .nd-core-glance-grid,
          .nd-tech-showcase-grid,
          .fintech_grid.grid-4,
          .nd-process-steps,
          .nd-logo-grid,
          .nd-projects-track,
          .nd-stats-grid,
          .nd-service-links,
          .nd-trust-badges {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
          }
          .nd-why-exist-grid > *:last-child:nth-child(odd),
          .nd-core-glance-grid > *:last-child:nth-child(odd),
          .nd-tech-showcase-grid > *:last-child:nth-child(odd),
          .nd-stats-grid > *:last-child:nth-child(odd),
          .nd-trust-badges > *:last-child:nth-child(odd),
          .nd-process-steps > *:last-child:nth-child(odd),
          .nd-service-links > *:last-child:nth-child(odd) {
            grid-column: 1 / -1 !important;
          }

          /* Services & Tab Buttons Mobile Optimization */
          .nd-expertise-inner { padding: 0 16px !important; }
          .nd-services-wrapper { padding: 14px !important; border-radius: 20px !important; gap: 16px !important; }
          .nd-service-nav { padding: 10px !important; border-radius: 16px !important; width: 100% !important; box-sizing: border-box !important; }
          .nd-tab-btn { width: 100% !important; justify-content: space-between !important; padding: 10px 11px !important; font-size: 12.5px !important; box-sizing: border-box !important; border-radius: 11px !important; }
          .nd-tab-btn-main { gap: 7px !important; min-width: 0; }
          .nd-tab-btn-main span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .nd-service-content { padding: 18px 14px !important; border-radius: 16px !important; }
          .nd-service-top-row { flex-wrap: wrap !important; gap: 10px !important; }
          .nd-service-links { gap: 10px !important; background: transparent !important; border: none !important; }
          .nd-service-link-card { border-radius: 14px !important; border: 1px solid rgba(46, 41, 255, 0.1) !important; padding: 14px 12px !important; width: 100% !important; box-sizing: border-box !important; }
          .nd-service-link-title { font-size: 13.5px !important; }
          .nd-service-link-desc { font-size: 12px !important; line-height: 1.45 !important; }

          /* General Padding Reductions */
          .nd-why-exist, .nd-core-glance, .nd-portfolio, .nd-achievements, 
          .nd-expertise, .nd-process, .nd-compare, .nd-tech-showcase, 
          .nd-why-clients, .nd-projects, .nd-recognized, .nd-final-cta, 
          section[style*="padding: 100px"] {
            padding: 60px 0 !important;
          }

          /* ── ND-INTRO MOBILE OPTIMIZATION (Compact, proportional & zero-gap) ── */
          .nd-ticker-wrap {
            padding: 10px 0 !important;
          }
          .nd-ticker-group span {
            font-size: 12px !important;
            gap: 6px !important;
            letter-spacing: 1px !important;
          }
          .nd-intro {
            padding: 44px 0 !important;
          }
          .nd-intro-inner {
            display: grid !important;
            grid-template-columns: 1fr !important;
            text-align: left !important;
            gap: 28px !important;
            padding: 0 18px !important;
          }
          .nd-intro-text {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            text-align: left !important;
          }
          .nd-intro-text h2 {
            font-size: 28px !important;
            line-height: 1.2 !important;
            margin-bottom: 10px !important;
            text-align: left !important;
            letter-spacing: -0.5px !important;
          }
          .nd-intro-text p {
            font-size: 14px !important;
            line-height: 1.5 !important;
            text-align: left !important;
            max-width: 100% !important;
            margin: 0 0 20px 0 !important;
            color: rgba(255, 255, 255, 0.82) !important;
          }
          .nd-intro-grid-2x2 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .nd-intro-cell {
            padding: 20px 16px !important;
          }
          .nd-intro-cell-num {
            font-size: 34px !important;
          }
          .nd-intro-cell-title {
            font-size: 14px !important;
          }
          .nd-intro-cell-desc {
            font-size: 12px !important;
          }
          /* Headings */
          .nd-section-h2, .nd-process-h2, .nd-why-exist-h2, .nd-portfolio-h2 { font-size: 32px !important; }
          .nd-h1-blue { min-height: auto !important; white-space: normal !important; }
          
          .nd-portfolio-grid { grid-template-columns: 1fr; }
          
          /* Table horizontal scrolling on Mobile */
          .nd-compare-table-wrapper { 
            overflow-x: auto !important; 
            -webkit-overflow-scrolling: touch; 
            box-shadow: 0 32px 72px rgba(46, 41, 255, 0.08), 0 8px 24px rgba(46, 41, 255, 0.04);
            border: 1px solid rgba(46, 41, 255, 0.08) !important;
            border-radius: 24px;
            background: #ffffff;
            margin-top: 40px;
          }
          .nd-compare-table-wrapper::-webkit-scrollbar {
            height: 8px !important;
            display: block !important;
          }
          .nd-compare-table-wrapper::-webkit-scrollbar-track {
            background: rgba(46, 41, 255, 0.04) !important;
            border-radius: 4px !important;
          }
          .nd-compare-table-wrapper::-webkit-scrollbar-thumb {
            background: rgba(46, 41, 255, 0.25) !important;
            border-radius: 4px !important;
          }
          .nd-compare-table-wrapper::-webkit-scrollbar-thumb:hover {
            background: rgba(46, 41, 255, 0.45) !important;
          }
          .nd-compare-table { 
            min-width: 600px !important; 
            width: 100%; 
            display: table !important;
          }
          .nd-compare-table thead { display: table-header-group !important; }
          .nd-compare-table thead tr { background: #2E29FF !important; }
          .nd-compare-table thead th { background: #2E29FF !important; color: #ffffff !important; }
          .nd-compare-table thead th:last-child { background: #120ee3 !important; }
          .nd-compare-table tbody { display: table-row-group !important; }
          .nd-compare-table tr { display: table-row !important; border: none !important; padding: 0 !important; background: transparent !important; box-shadow: none !important; }
          .nd-compare-table td, .nd-compare-table th { display: table-cell !important; border: none !important; border-bottom: 1px solid rgba(46, 41, 255, 0.06) !important; padding: 13px 12px !important; font-size: 12.5px !important; line-height: 1.45 !important; text-align: left !important; }
          .nd-compare-table tr:last-child td { border-bottom: none !important; }
          .nd-compare-table td::before { display: none !important; }
          
          /* Sticky first column + clean widths on Mobile */
          .nd-compare-table th, .nd-compare-table td { 
            width: 26% !important; 
            min-width: 150px !important; 
            box-sizing: border-box !important;
            white-space: normal !important;
          }
          .nd-compare-table th:first-child, .nd-compare-table td:first-child { 
            position: sticky !important;
            left: 0 !important;
            z-index: 2 !important;
            min-width: 122px !important; 
            width: 22% !important; 
            box-shadow: 4px 0 10px rgba(10, 10, 46, 0.06) !important;
          }
          .nd-compare-table td:first-child {
            background: #ffffff !important;
          }
        }
        @media (max-width:640px) {
          .nd-h1 { font-size: 28px !important; }
          .nd-h1-blue { font-size: 28px !important; }
          .nd-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .nd-process-steps { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .nd-logo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .nd-projects-track { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .nd-trust-badges { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .nd-hero-right { padding-bottom: 0 !important; }
          .nd-hero-left { padding-bottom: 8px !important; }
          
          /* Slider Cards - Spanning absolute screen edges with edge-to-edge flow */
          .nd-why-choose-slider-wrap, .nd-industries-slider-wrap { 
            width: 100vw !important; 
            margin-left: -20px !important; 
            margin-right: -20px !important; 
          }
          .nd-why-choose-card-container, .nd-industry-card-container { 
            width: 100vw !important; 
            display: flex !important; 
            padding: 0 20px !important; 
            box-sizing: border-box !important; 
          }
          .nd-why-choose-slider-track, .nd-industries-slider-track { gap: 0px !important; }
          @keyframes nd-ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        }

        /* ── BUILT FOR COMPLEX, REGULATED INDUSTRIES (BLOGS / INSIGHTS) ── */
        .nd-resource-section {
          padding: 100px 0;
          background-color: #000000;
          background-image:
            radial-gradient(circle at 0% 0%, rgba(23, 62, 148, 0.78) 0%, transparent 45%),
            radial-gradient(circle at 100% 50%, rgba(17, 46, 110, 0.73) 0%, transparent 40%);
          overflow: hidden;
          color: #ffffff;
          position: relative;
        }
        .nd-resource-container {
          max-width: 1540px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .nd-resource-top {
          margin-bottom: 46px;
          max-width: 1200px;
        }
        .nd-resource-sub {
          font-size: 22px;
          font-weight: 400;
          line-height: 1.3;
          opacity: 1;
          color: rgba(255, 255, 255, 0.92);
          display: block;
          margin-bottom: 20px;
        }
        .nd-resource-title {
          font-weight: 500;
          font-size: clamp(32px, 4.4vw, 68px);
          line-height: 1.14;
          letter-spacing: -0.045em;
          color: #ffffff;
          margin: 0;
        }
        .nd-resource-filters {
          margin-bottom: 56px;
        }
        .nd-resource-filter-list {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .nd-resource-filter-item {
          padding: 13px 26px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 50px;
          color: #ffffff;
          cursor: pointer;
          font-family: inherit;
          font-size: 15.5px;
          font-weight: 400;
          line-height: 1.25;
          transition: background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease, transform 0.25s ease;
          white-space: nowrap;
        }
        .nd-resource-filter-item:hover,
        .nd-resource-filter-item.active {
          background: #ffffff;
          color: #000000;
          border-color: #ffffff;
        }
        .nd-resource-filter-item.active {
          font-weight: 500;
        }
        .nd-resource-view-all {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 28px;
          border-radius: 50px;
          background-color: #2b2bff;
          border: 1px solid #2b2bff;
          color: #ffffff;
          font-family: inherit;
          font-size: 15.5px;
          font-weight: 500;
          line-height: 1.25;
          text-decoration: none;
          white-space: nowrap;
          transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
        }
        .nd-resource-view-all:hover {
          background-color: #1a1ad6;
          border-color: #1a1ad6;
          color: #ffffff;
        }
        .nd-resource-view-all svg {
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }
        .nd-resource-view-all:hover svg {
          transform: translateX(4px);
        }
        .nd-resource-slider-container {
          padding-left: calc((100% - min(100%, 1540px)) / 2 + 24px);
          transition: opacity 0.34s ease, transform 0.34s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .nd-resource-slider-container.filtering {
          opacity: 0;
          transform: translateY(20px);
          pointer-events: none;
        }
        .nd-resource-track {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding-right: 40px;
          padding-bottom: 6px;
        }
        .nd-resource-track::-webkit-scrollbar {
          display: none;
        }
        .nd-resource-slide {
          flex: 0 0 clamp(320px, 24.5vw, 390px);
          outline: none;
        }
        .nd-resource-card {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 450px;
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: border-color 0.4s ease, box-shadow 0.5s ease;
        }
        .nd-resource-card:hover {
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
        }
        .nd-resource-card-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: transform 0.8s cubic-bezier(0.2, 1, 0.3, 1);
        }
        .nd-resource-card:hover .nd-resource-card-bg {
          transform: scale(1.1);
        }
        .nd-resource-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.76) 0%, rgba(0, 0, 0, 0.16) 54%, rgba(0, 0, 0, 0.62) 100%);
          z-index: 1;
        }
        .nd-resource-card-content {
          position: relative;
          height: 100%;
          padding: 38px 34px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          z-index: 2;
        }
        .nd-resource-card-title {
          color: #ffffff;
          margin: 0;
          font-weight: 500;
          font-size: 25px;
          line-height: 1.22;
          letter-spacing: -0.025em;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .nd-resource-card-footer {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .nd-resource-tag {
          display: inline-block;
          padding: 8px 14px;
          background: rgba(255, 255, 255, 0.12);
          border: 1.5px solid rgba(255, 255, 255, 0.22);
          color: #ffffff;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.2;
          border-radius: 10px;
        }
        .nd-resource-card-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          transition: background-color 0.3s ease, transform 0.3s ease, color 0.3s ease;
        }
        .nd-resource-card:hover .nd-resource-card-arrow {
          background: #ffffff;
          color: #000000;
          transform: translateX(3px);
        }
        .nd-resource-controls-row {
          max-width: 1540px;
          margin: 32px auto 0;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .nd-resource-meta-hint {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.65);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nd-resource-reset-btn {
          background: transparent;
          border: none;
          color: #7c9eff;
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .nd-resource-reset-btn:hover {
          color: #ffffff;
        }
        .nd-resource-nav-btns {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nd-resource-nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
        }
        .nd-resource-nav-btn:hover {
          background: #ffffff;
          color: #000000;
          border-color: #ffffff;
          transform: scale(1.04);
        }
        .nd-resource-mobile-footer {
          display: none;
          padding: 28px 20px 0;
          justify-content: flex-start;
        }
        .nd-resource-mobile-footer .nd-resource-mobile-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          border: 1px solid rgba(255, 255, 255, 0.72);
          border-radius: 12px;
          font-size: 16px;
          font-weight: 500;
          color: #ffffff;
          text-decoration: none;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .nd-resource-mobile-footer .nd-resource-mobile-btn:hover {
          background: #ffffff;
          color: #000000;
        }
        @media (max-width: 1024px) {
          .nd-resource-title {
            font-size: 48px;
            line-height: 1.18;
          }
          .nd-resource-slide {
            flex: 0 0 clamp(290px, 40vw, 350px);
          }
          .nd-resource-card {
            height: 400px;
          }
          .nd-resource-card-content {
            padding: 30px 26px;
          }
          .nd-resource-card-title {
            font-size: 22px;
          }
        }
        @media (max-width: 768px) {
          .nd-resource-section {
            padding: 56px 0;
          }
          .nd-resource-container {
            padding: 0 20px;
          }
          .nd-resource-sub {
            font-size: 18px;
            margin-bottom: 14px;
          }
          .nd-resource-title {
            font-size: 32px;
            line-height: 1.24;
            letter-spacing: -0.8px;
          }
          .nd-resource-filters {
            margin-bottom: 32px;
          }
          .nd-resource-filter-item {
            background: rgba(255, 255, 255, 0.06);
            padding: 9px 18px;
            font-size: 14.5px;
          }
          .nd-resource-view-all {
            padding: 9px 20px;
            font-size: 14.5px;
          }
          .nd-resource-slider-container {
            padding-left: 20px;
          }
          .nd-resource-track {
            gap: 16px;
            padding-right: 20px;
          }
          .nd-resource-slide {
            flex: 0 0 clamp(270px, 78vw, 325px);
          }
          .nd-resource-card {
            height: 380px;
          }
          .nd-resource-card-title {
            font-size: 21px;
          }
          .nd-resource-controls-row {
            padding: 0 20px;
          }
          .nd-resource-mobile-footer {
            display: flex;
          }
        }

        /* Keep homepage content aligned with the project showcase. */
        .nd, body:has(.nd .nd-work-showcase) {
          --home-width: 1740px;
          --home-gutter: 24px;
        }
        @media (max-width: 1024px) {
          .nd, body:has(.nd .nd-work-showcase) { --home-gutter: 22px; }
        }
        @media (max-width: 768px) {
          .nd, body:has(.nd .nd-work-showcase) { --home-gutter: 18px; }
        }
        .nd :is(.nd-intro-inner, .nd-logos-inner, .nd-work-inner, .nd-pillars-container,
          .nd-achievements-inner, .nd-expertise-inner, .plan-wrap, .nd-compare-inner,
          .nd-industries-inner, .nd-why-work-inner, .nd-resource-container,
          .nd-resource-controls-row, .nd-resource-slider-container, .nd-faq-container),
        body:has(.nd .nd-work-showcase) :is(.nd-kolkata-cta-inner, .nd-footer-container) {
          box-sizing: border-box;
          width: 100%;
          max-width: var(--home-width);
          margin-inline: auto;
          padding-inline: var(--home-gutter) !important;
        }
      `}</style>

      <div className="nd">

        {/* ── 1. HERO (Light Editorial Architectural Grid + Deferred 3D Product Bento) ── */}
        <section className="nd-hero">
          <div className="nd-hero-inner">
            <div className="nd-hero-left nd-hero-left-anim">
              <div className="nd-eyebrow">
                <span className="nd-eyebrow-dot" />
                NOW ACCEPTING Q3 PARTNERS
              </div>
              <h1 className="nd-h1">
                Websites, Software &amp;<br />Digital Products <span className="nd-h1-blue">Built for<br />Growth</span>
              </h1>
              <p className="nd-subtext-sm">
                NovaDesk helps businesses and startups design and engineer fast, modern websites, e-commerce stores, and custom software. No bloated templates. Full code ownership. Real engineering delivered on time.
              </p>
              <div className="nd-industry-tags">
                <span className="nd-ind-tag">Startups</span>
                <span className="nd-ind-tag">E-Commerce</span>
                <span className="nd-ind-tag">Healthcare</span>
                <span className="nd-ind-tag">Education</span>
                <span className="nd-ind-tag">SaaS</span>
                <span className="nd-ind-tag">Local SMBs</span>
              </div>
              <div className="nd-cta-row">
                <Link to="/contact-us" className="nd-btn-primary">Start Your Project ↗</Link>
                <Link to="/case-studies" className="nd-btn-outline">View Our Work ↗</Link>
                <div className="nd-estimate-row">
                  <a
                    href="#project-estimate"
                    className="nd-estimate-link"
                    onClick={event => {
                      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                      const calculator = document.getElementById('project-estimate');
                      if (!calculator) return;
                      event.preventDefault();
                      calculator.closest('.plan-anchor')?.focus({ preventScroll: true });
                      calculator.scrollIntoView({ behavior: 'instant', block: 'start' });
                    }}
                  >
                    <Calculator size={18} aria-hidden="true" />
                    Get an instant project estimate
                    <ArrowDown size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="nd-rating-row">
                <div className="nd-stars" aria-label="5 out of 5 stars">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <div>
                  <div className="nd-rating-text">Verified Milestone Delivery</div>
                  <div className="nd-rating-sub">Direct Founder Access • 100% IP &amp; Code Ownership</div>
                </div>
              </div>
            </div>

            <HeroInteractiveStage />
          </div>
        </section>

        {/* ── TICKER SECTION (Infinite Scrolling Tech & Trust) ── */}
        <section className="nd-ticker-wrap">
          <div className="nd-ticker">
            <div className="nd-ticker-track">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="nd-ticker-group">
                  <span>✦ BUSINESS WEBSITES</span>
                  <span>✦ E-COMMERCE STORES</span>
                  <span>✦ CUSTOM WEB APPLICATIONS</span>
                  <span>✦ SAAS PLATFORMS</span>
                  <span>✦ AI &amp; AUTOMATION</span>
                  <span>✦ 100% IP &amp; CODE OWNERSHIP</span>
                  <span>✦ DIRECT DEVELOPER ACCESS</span>
                  <span>✦ TRANSPARENT MILESTONES</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. DARK INTRO BAR ── */}
        <section className="nd-intro">
          <div className="nd-intro-inner">
            <div className="nd-intro-text">
              <span className="nd-intro-eyebrow">Built Around Your Needs</span>
              <h2>Built for founders who are <em>tired of agency theater</em></h2>
              <p>Engineered in Kolkata for founders across West Bengal, Bihar, Odisha, and UP — direct access to full-stack + AI builders who ship weekly milestones and reply the same day.</p>
              <div className="nd-intro-actions">
                <Link to="/get-a-free-quote" className="nd-intro-btn-primary">
                  Start a Project ↗
                </Link>
                <a href="#five-pillars" className="nd-intro-btn-secondary">
                  Explore what we build ↓
                </a>
              </div>
            </div>
            <div className="nd-intro-grid-2x2">
              <div className="nd-intro-cell">
                <div className="nd-intro-cell-num">100%</div>
                <div className="nd-intro-cell-dash" aria-hidden="true" />
                <div className="nd-intro-cell-title">Code ownership</div>
                <p className="nd-intro-cell-desc">Your code. Your product. Your ownership.</p>
              </div>
              <div className="nd-intro-cell">
                <div className="nd-intro-cell-num">0</div>
                <div className="nd-intro-cell-dash" aria-hidden="true" />
                <div className="nd-intro-cell-title">Hidden charges</div>
                <p className="nd-intro-cell-desc">Clear scope and agreed pricing.</p>
              </div>
              <div className="nd-intro-cell">
                <div className="nd-intro-cell-num">1:1</div>
                <div className="nd-intro-cell-dash" aria-hidden="true" />
                <div className="nd-intro-cell-title">Direct collaboration</div>
                <p className="nd-intro-cell-desc">Work directly with the people building it.</p>
              </div>
              <div className="nd-intro-cell">
                <div className="nd-intro-cell-num">24h</div>
                <div className="nd-intro-cell-dash" aria-hidden="true" />
                <div className="nd-intro-cell-title">Response commitment</div>
                <p className="nd-intro-cell-desc">A reply within one business day.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. CLIENT LOGOS (DUAL ROW TICKER) ── */}
        <section className="nd-logos">
          <div className="nd-logos-inner">
            <p className="nd-logos-title">Tech Stack We Ship With</p>
          </div>

          <div className="nd-ticker-container">
            {/* Row 1: Left-to-Right */}
            <div className="nd-ticker-row">
              <div className="nd-ticker-track-lr">
                {[...techRow1, ...techRow1, ...techRow1, ...techRow1].map((t, i) => (
                  <div key={i} className="nd-tech-card">
                    {t.icon}
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Right-to-Left */}
            <div className="nd-ticker-row">
              <div className="nd-ticker-track-rl">
                {[...techRow2, ...techRow2, ...techRow2, ...techRow2].map((t, i) => (
                  <div key={i} className="nd-tech-card">
                    {t.icon}
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. WHY NOVADESK EXISTS (Commented Out - Not Required) ── */}
        {/*
          <section className="nd-why-exist">
            <div className="nd-why-exist-inner">
              <div className="nd-why-exist-header">
                <div>
                  <div className="nd-why-exist-tag">✦ Why NovaDesk Exists ✦</div>
                  <h2 className="nd-why-exist-h2">Built Because Most Software Partnerships Break Down.</h2>
                </div>
                <div>
                  <p className="nd-why-exist-sub">
                    Most businesses don't need "another developer." They need a team that understands the product, ships on time, and doesn't disappear after the invoice is paid.
                  </p>
                </div>
              </div>

              <div className="nd-why-exist-grid">
                <div className="nd-why-exist-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                    <h3 className="nd-why-exist-card-title">Freelancers<br />who vanish</h3>
                    <div className="nd-why-exist-badge">⚠️</div>
                  </div>
                  <p className="nd-why-exist-card-desc">
                    Leaving half-built code, zero documentation, and a scramble to find someone new who can pick up where they left off. You lose months, not just money.
                  </p>
                </div>

                <div className="nd-why-exist-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                    <h3 className="nd-why-exist-card-title">Agencies that<br />oversell</h3>
                    <div className="nd-why-exist-badge">⚠️</div>
                  </div>
                  <p className="nd-why-exist-card-desc">
                    Impressive pitch decks followed by missed deadlines and features that don't actually work the way they were promised. You pay for process, not product.
                  </p>
                </div>

                <div className="nd-why-exist-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                    <h3 className="nd-why-exist-card-title">In-house teams<br />stretched thin</h3>
                    <div className="nd-why-exist-badge">⚠️</div>
                  </div>
                  <p className="nd-why-exist-card-desc">
                    Your core team is busy keeping the lights on, and the new product idea sitting in your backlog never gets built. Growth stalls while competition moves.
                  </p>
                </div>

                <div className="nd-why-exist-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                    <h3 className="nd-why-exist-card-title">AI hype without<br />real engineering</h3>
                    <div className="nd-why-exist-badge">⚠️</div>
                  </div>
                  <p className="nd-why-exist-card-desc">
                    Tools and vendors promising "AI-powered everything" without the underlying software discipline to make it reliable and secure in production.
                  </p>
                </div>
              </div>

              <div className="nd-why-exist-footer">
                <p>
                  <strong>NovaDesk exists to close that gap.</strong> We're a full-stack and AI development team that treats every project like it's our own product — because for us, your success is the only real measure of whether we did our job well.
                </p>
                <p>
                  We're not a 500-person outsourcing shop, and we don't pretend to be. What we offer instead is direct access to the people actually building your product, clear communication at every step, and the technical range to handle a project end-to-end — from the first wireframe to the server it runs on.
                </p>
              </div>
            </div>
          </section>
        */}

        {/* ── 2.5 CLIENT BUILDS — WIDE 3-COLUMN SHOWCASE + MOVING GLOWING BLUE BLUR ── */}
        <section className="nd-work-showcase" id="recent-builds">
          <div className="nd-work-glow-a" aria-hidden="true" />
          <div className="nd-work-glow-b" aria-hidden="true" />
          <div className="nd-work-inner">
            <div className="nd-work-head-row">
              <div>
                <span className="nd-work-eyebrow">Client Builds &amp; In-House Systems</span>
                <h2 className="nd-work-h2">
                  Software we&apos;ve shipped <span>for real businesses</span>
                </h2>
              </div>
              <p className="nd-work-sub">
                Three recent builds — custom AI pipelines, D2C storefronts, and B2B portals running in production.
              </p>
            </div>

            <div className="nd-work-grid">
              {caseStudies.slice(0, 3).map((project) => {
                const detailRoute = project.internalRoute || `/case-studies/${project.slug}`;
                const shortTitle = project.title.split(' — ')[0];
                const externalLive = project.liveUrl && project.liveUrl.startsWith('http') && !project.liveUrl.includes('novadesk.site');
                return (
                  <div key={project.id} className="nd-work-card">
                    <Link to={detailRoute} className="nd-work-media" aria-label={shortTitle} data-device-mockup={project.useHeroInShowcase || undefined}>
                      <WorkMediaSlider
                        youtubeId={project.youtubeId}
                        video={project.video}
                        images={project.images}
                        fallbackImage={project.heroImage || project.image}
                        alt={shortTitle}
                      />
                    </Link>
                    <div className="nd-work-body">
                      <span className="nd-work-cat">{project.categoryLabel || project.industry}</span>
                      <h3 className="nd-work-title">{shortTitle}</h3>
                      <p className="nd-work-desc">{project.desc}</p>
                      <div className="nd-work-bottom">
                        <div className="nd-work-stack">
                          {(project.techStack || []).slice(0, 3).join(' · ')}
                        </div>
                        <div className="nd-work-actions">
                          <Link to={detailRoute} className="nd-work-link">
                            Read Case Study →
                          </Link>
                          {project.showProjectEnquiry ? (
                            <Link to={`/contact-us?need=${encodeURIComponent(shortTitle)}`} className="nd-work-live">
                              Discuss this project ↗
                            </Link>
                          ) : externalLive ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="nd-work-live"
                            >
                              Visit Live Site ↗
                            </a>
                          ) : (
                            <Link to={detailRoute} className="nd-work-live">
                              Explore Platform ↗
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="nd-work-footer">
              <Link to="/case-studies" className="nd-work-all-btn">
                See All Case Studies →
              </Link>
            </div>
          </div>
        </section>

        <section className="nd-pillars-section" id="five-pillars">
          <div className="nd-pillars-container">
            <div className="nd-pillars-header">
              <div className="nd-pillars-header-left">
                <p className="nd-pillars-subhead">Our Services • Five Pillars</p>
                <h2 className="nd-pillars-title">
                  Everything It Takes to Build<br /><span>High-Impact Digital Products</span>
                </h2>
              </div>
              <div className="nd-pillars-header-right">
                <p className="nd-pillars-intro">
                  From architecture and experience design to AI pipelines and QA — five unified engineering pillars working as one product team.
                </p>
                <span className="nd-pillars-hint">Select a pillar to explore its services</span>
              </div>
            </div>

            {/* Desktop Flex Accordion Track (min-width: 992px) */}
            <div className="nd-pillars-track">
              {pillarsData.map((pillar, idx) => (
                <button
                  key={pillar.num}
                  type="button"
                  aria-expanded={selectedPillar === idx}
                  aria-controls="pillar-service-details"
                  onClick={() => setSelectedPillar(selectedPillar === idx ? null : idx)}
                  className="nd-pillar-item"
                  style={{ '--accent': pillar.accent }}
                  aria-label={pillar.title + ' - ' + pillar.subhead}
                >
                  {/* Background Fluid Texture Image */}
                  <div
                    className="nd-pillar-bg-layer"
                    style={{ backgroundImage: 'url(' + pillar.bgImage + ')' }}
                  />
                  <div className="nd-pillar-overlay-layer" />

                  {/* 1. Initial State (Visible when track is not hovered) */}
                  <div className="state-initial">
                    <span className="pillar-number-display">{pillar.num}</span>
                    <div className="initial-footer">
                      <h3 className="initial-title">{pillar.title}</h3>
                      <div className="initial-arrow">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* 2. Shrunk State (Visible when sibling item is hovered) */}
                  <div className="state-shrunk">
                    <span className="pillar-number-display">{pillar.num}</span>
                    <h3 className="shrunk-title-vertical">{pillar.title}</h3>
                  </div>

                  {/* 3. Expanded State (Pure Clean White Typography, matching Image 1) */}
                  <div className="state-expanded">
                    <div className="expanded-top">
                      <h3 className="expanded-title">{pillar.title}</h3>
                      <span className="expanded-number">{pillar.num}</span>
                    </div>

                    <div className="expanded-body">
                      <div className="expanded-subhead">{pillar.subhead}</div>
                      <ul className="expanded-bullets">
                        {pillar.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                      <p className="expanded-summary">{pillar.summary}</p>
                    </div>

                    <div className="expanded-footer">
                      <div className="expanded-arrow-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Mobile / Tablet Accordion Stack (max-width: 991px) */}
            <div className="nd-pillar-desktop-details" id="pillar-service-details">
              {selectedPillar !== null && (
                <PillarServices key={selectedPillar} pillar={pillarsData[selectedPillar]} tabs={tabs} desktop />
              )}
            </div>
            <div className="nd-pillars-mobile-stack">
              {pillarsData.map((pillar, idx) => {
                const isActive = activeMobilePillar === idx;
                return (
                  <div
                    key={pillar.num}
                    className={'nd-pillar-mobile-card ' + (isActive ? 'is-active' : '')}
                    style={{ '--accent': pillar.accent, '--pillar-bg': `url(${pillar.bgImage})` }}
                  >
                    <div
                      className="nd-pillar-mobile-header"
                      onClick={() => setActiveMobilePillar(isActive ? -1 : idx)}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isActive}
                    >
                      <div className="nd-pillar-mobile-title-wrap">
                        <span className="nd-pillar-mobile-num">{pillar.num}</span>
                        <h3 className="nd-pillar-mobile-title">{pillar.title}</h3>
                      </div>
                      <div className="nd-pillar-mobile-toggle">
                        {isActive ? '−' : '+'}
                      </div>
                    </div>

                    {isActive && (
                      <div className="nd-pillar-mobile-content">
                        <div className="expanded-subhead">{pillar.subhead}</div>
                        <ul className="expanded-bullets">
                          {pillar.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                        <p className="expanded-summary" style={{ marginBottom: '18px' }}>
                          {pillar.summary}
                        </p>
                        <PillarServices pillar={pillar} tabs={tabs} />
                        <Link
                          to={pillar.link}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#ffffff',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '14.5px'
                          }}
                        >
                          <span>Explore {pillar.title}</span>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE NOVADESK (Dark + 3 Animated Royal-Blue Cards) ── */}
        <section className="nd-achievements">
          <div className="nd-achievements-inner">
            <div className="nd-why-top-bar" aria-hidden="true" />
            <h2 className="nd-why-h2">
              Why Choose <strong>NovaDesk?</strong>
            </h2>
            <p className="nd-why-sub">
              Committed to delivering high-velocity software &amp; AI systems for your business needs.
            </p>

            <div className="nd-why-dock-wrap">
              <div className="nd-why-dock-bg" aria-hidden="true" />
              <div className="nd-why-cards-3">
                {/* Card 1 */}
                <div className="nd-why-card-blue">
                  <div className="nd-why-card-icon" aria-hidden="true">
                    <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 13.8 5.6 17.8 6.2 14.9 9 15.6 13 12 11.1 8.4 13 9.1 9 6.2 6.2 10.2 5.6 12 2" />
                      <path d="M5 21a7 7 0 0 1 14 0" />
                      <circle cx="12" cy="14" r="3" />
                    </svg>
                  </div>
                  <h3>Proven<br />Engineering</h3>
                  <p>
                    Years of shipping scalable web, SaaS, and AI products with consistent client satisfaction.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="nd-why-card-blue">
                  <div className="nd-why-card-icon" aria-hidden="true">
                    <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="3.5" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a3.5 3.5 0 0 1 0 6.74" />
                    </svg>
                  </div>
                  <h3>Dedicated<br />Builders</h3>
                  <p>
                    Direct access to senior engineers working together without account-manager delays.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="nd-why-card-blue">
                  <div className="nd-why-card-icon" aria-hidden="true">
                    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                    </svg>
                  </div>
                  <h3>On-Time<br />Delivery</h3>
                  <p>
                    Projects shipped in weekly milestones with clean architecture and full code ownership.
                  </p>
                </div>

                {/* Card 4 */}
                <div className="nd-why-card-blue">
                  <div className="nd-why-card-icon" aria-hidden="true">
                    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <h3>Full-Stack &amp;<br />AI Unified</h3>
                  <p>
                    Design, cloud backend, and generative AI engineered together under one roof.
                  </p>
                </div>

                {/* Card 5 */}
                <div className="nd-why-card-blue">
                  <div className="nd-why-card-icon" aria-hidden="true">
                    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </div>
                  <h3>Post-Launch<br />Partnership</h3>
                  <p>
                    Ongoing SLA monitoring, rapid iteration, and long-term scaling support.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
        {/* ── 6. SERVICES IN DETAIL (Tabbed) ── */}
        <ProjectPlanner>
        <section className="nd-expertise">
          <div className="nd-expertise-inner">
            <div className="nd-expertise-header">
              <div style={{ textAlign: 'left' }}>
                <div className="nd-section-tag" style={{ color: '#2E29FF', margin: '0 0 12px 0', textAlign: 'left', justifyContent: 'flex-start' }}>OUR SERVICES</div>
                <h2 className="nd-expertise-h2">Find The Right<br /><span>Solutions For You</span></h2>
              </div>
              <div>
                <p className="nd-expertise-desc">
                  NovaDesk operates like a mission-control center for your software needs — every service is built to integrate cleanly with the next, so your product scales without technical debt piling up behind it.
                </p>
                <p className="nd-expertise-desc">
                  From custom web and mobile development to SaaS platforms, API systems, AI integration, and cloud infrastructure — we cover every layer from idea to launch.
                </p>
              </div>
            </div>

            <div className="nd-services-wrapper">
              <nav className="nd-service-nav" aria-label="Services navigation" role="tablist">
                {Object.entries(tabs).map(([key, t]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`tab-${key}`}
                    aria-selected={activeTab === key}
                    aria-controls={`tabpanel-${key}`}
                    className={`nd-tab-btn ${activeTab === key ? 'active' : ''}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <span className="nd-tab-btn-main">{t.icon} {t.label}</span>
                    <span className="nd-tab-btn-arrow" aria-hidden="true">→</span>
                  </button>
                ))}
              </nav>
              <div className="nd-service-content">
                {Object.entries(tabs).map(([key, t]) => (
                  <article
                    key={key}
                    role="tabpanel"
                    id={`tabpanel-${key}`}
                    aria-labelledby={`tab-${key}`}
                    className={`nd-service-article ${activeTab === key ? 'active' : ''}`}
                  >
                    <div className="nd-service-top-row">
                      <h3 className="nd-service-title">{t.title}</h3>
                      <Link to="/get-a-free-quote" className="nd-service-pill-link">
                        Start a Project ↗
                      </Link>
                    </div>
                    <p className="nd-service-desc-detail">{t.desc}</p>
                    <div className="nd-service-links">
                      {t.links.map((l, i) => (
                        <div key={i} className="nd-service-link-card">
                          <div className="nd-service-link-head">
                            <span className="nd-service-link-num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="nd-service-link-title">{l.label}</span>
                          </div>
                          <span className="nd-service-link-desc">{l.desc}</span>
                        </div>
                      ))}
                    </div>
                    {t.whothisfor && (
                      <div className="nd-service-whofor">
                        <span className="nd-service-whofor-tag">Who this is for</span>
                        <span className="nd-service-whofor-text">{t.whothisfor}</span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div className="nd-expertise-cta">
              <div className="nd-expertise-cta-copy">
                <h3>Ready to build something that actually works?</h3>
                <p>Tell us what you&apos;re building — we&apos;ll map out the architecture, timeline, and engineering squad.</p>
              </div>
              <Link to="/contact-us" className="nd-process-cta-btn" style={{ padding: '14px 28px', whiteSpace: 'nowrap' }}>
                Schedule a Free Consultation ↗
              </Link>
            </div>
          </div>
        </section>
        </ProjectPlanner>

        {/* Standalone Services layout retained for reference.
        <section className="nd-expertise" id="five-pillars">
          <div className="nd-expertise-inner">
            <div className="nd-expertise-header">
              <div style={{ textAlign: 'left' }}>
                <div className="nd-section-tag" style={{ color: '#2E29FF', margin: '0 0 12px 0', textAlign: 'left', justifyContent: 'flex-start' }}>OUR SERVICES</div>
                <h2 className="nd-expertise-h2">Find The Right<br /><span>Solutions For You</span></h2>
              </div>
              <div>
                <p className="nd-expertise-desc">
                  Our services bring together five disciplines. Choose a service to see how we design, build and test your product, and what is included.
                </p>
              </div>
            </div>

            <div className="nd-services-wrapper">
              <nav className="nd-service-nav" aria-label="Services navigation" role="tablist">
                {Object.entries(tabs).map(([key, t]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`tab-${key}`}
                    aria-selected={activeTab === key}
                    aria-controls={`tabpanel-${key}`}
                    className={`nd-tab-btn ${activeTab === key ? 'active' : ''}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <span className="nd-tab-btn-main">{t.icon} {t.label}</span>
                    <span className="nd-tab-btn-arrow" aria-hidden="true">→</span>
                  </button>
                ))}
              </nav>
              <div className="nd-service-content">
                {Object.entries(tabs).map(([key, t]) => (
                  <article
                    key={key}
                    role="tabpanel"
                    id={`tabpanel-${key}`}
                    aria-labelledby={`tab-${key}`}
                    className={`nd-service-article ${activeTab === key ? 'active' : ''}`}
                  >
                    <Link className="nd-service-pillar" to={t.pillar.link}>
                      {t.pillar.title} <span aria-hidden="true">&#8599;</span>
                    </Link>
                    <div className="nd-service-top-row">
                      <h3 className="nd-service-title">{t.title}</h3>
                      <Link to="/get-a-free-quote" className="nd-service-pill-link">
                        Start a Project ↗
                      </Link>
                    </div>
                    <p className="nd-service-desc-detail">{t.desc}</p>
                    <div className="nd-service-links">
                      {t.links.map((l, i) => (
                        <div key={i} className="nd-service-link-card">
                          <div className="nd-service-link-head">
                            <span className="nd-service-link-num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="nd-service-link-title">{l.label}</span>
                          </div>
                          <span className="nd-service-link-desc">{l.desc}</span>
                        </div>
                      ))}
                    </div>
                    {t.whothisfor && (
                      <div className="nd-service-whofor">
                        <span className="nd-service-whofor-tag">Who this is for</span>
                        <span className="nd-service-whofor-text">{t.whothisfor}</span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div className="nd-expertise-cta">
              <div className="nd-expertise-cta-copy">
                <h3>Ready to build something that actually works?</h3>
                <p>Tell us what you&apos;re building — we&apos;ll map out the architecture, timeline, and engineering squad.</p>
              </div>
              <Link to="/contact-us" className="nd-process-cta-btn" style={{ padding: '14px 28px', whiteSpace: 'nowrap' }}>
                Schedule a Free Consultation ↗
              </Link>
            </div>
          </div>
        </section>
        */}

        {/* ── 6. PROJECT LOG ── */}


        {/* ── 7. HOW WE WORK — OUR PROCESS ── */}
        {/* <ProjectPlanner /> */}

        {/* Original static development process retained for reference.
        <section id="how-i-work" className="nd-process">
          <div className="nd-process-inner">
            <div className="nd-process-header-grid">
              <div className="nd-process-header-left">
                <div className="nd-process-tag">✦ Our Process ✦</div>
                <h2 className="nd-process-h2">How We Build Products Without Surprises.</h2>
              </div>
              <div className="nd-process-header-right">
                <p className="nd-process-sub">
                  Software gets built badly when nobody asks the hard questions early, and when progress happens invisibly. Our process is designed to avoid both of those failure modes.
                </p>
              </div>
            </div>

            <div className="nd-process-steps">
              Step 1
              <div className="nd-step">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>Discovery<br />&amp; Planning</h3>
                  <div className="nd-step-badge">01</div>
                </div>
                <ul className="nd-step-list">
                  <li>Understand your business, users, and what success looks like.</li>
                  <li>What problem is this product solving, and for whom?</li>
                  <li>What does the first version absolutely need to do?</li>
                  <li>What does success look like in 90 days? In a year?</li>
                  <li>Scope honestly — timeline and budget reality upfront.</li>
                </ul>
              </div>

              Step 2
              <div className="nd-step">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>Proposal<br />&amp; Roadmap</h3>
                  <div className="nd-step-badge">02</div>
                </div>
                <ul className="nd-step-list">
                  <li>Clear, itemized project scope and realistic timeline.</li>
                  <li>Transparent pricing — no hidden costs.</li>
                  <li>No vague "it depends" deliverables.</li>
                  <li>If something is genuinely uncertain, we say so clearly.</li>
                </ul>
              </div>

              Step 3
              <div className="nd-step">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>Design<br />&amp; Prototyping</h3>
                  <div className="nd-step-badge">03</div>
                </div>
                <ul className="nd-step-list">
                  <li>You see exactly what's being built before development starts.</li>
                  <li>Wireframes that map out structure and flow.</li>
                  <li>Clickable prototypes — test the experience before it's coded.</li>
                  <li>Final visual designs reviewed and approved by you.</li>
                  <li>No surprises once real development begins.</li>
                </ul>
              </div>

              Step 4
              <div className="nd-step">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>Development<br />&amp; QA</h3>
                  <div className="nd-step-badge">04</div>
                </div>
                <ul className="nd-step-list">
                  <li>Short, structured sprints — progress is always visible.</li>
                  <li>Regular check-ins with real working software, not slide decks.</li>
                  <li>Code reviewed for quality and maintainability every sprint.</li>
                  <li>Testing built in throughout, not bolted on at the end.</li>
                  <li>Every feature tested before it reaches your users.</li>
                </ul>
              </div>

              Step 5
              <div className="nd-step">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>Launch<br />&amp; Support</h3>
                  <div className="nd-step-badge">05</div>
                </div>
                <ul className="nd-step-list">
                  <li>Launch day is when real usage starts, not when we disappear.</li>
                  <li>Deployment, infrastructure, and app store submissions handled.</li>
                  <li>Performance monitoring and issue resolution post-launch.</li>
                  <li>Ongoing support, bug fixes, and feature growth as you scale.</li>
                  <li>We stay engaged as your product and business evolve.</li>
                </ul>
              </div>
            </div>

            Section footer profile & CTA
            <div className="nd-process-footer">
              <div className="nd-process-profile">
                <img src="/hero-my-image.webp" alt="Harsh Prateek" loading="lazy" decoding="async" width="100" height="100" className="nd-process-avatar" />
                <div className="nd-process-profile-info">
                  <h4>Harsh Prateek</h4>
                  <p>Founder, NOVADESK</p>
                </div>
              </div>
              <Link to="/contact-us" className="nd-process-cta-btn">
                Schedule a Free Consultation ↗
              </Link>
            </div>
          </div>
        </section>
        */}

        {/* ── 8. COMPARISON TABLE ── */}
        <section className="nd-compare">
          <div className="nd-compare-inner" style={{ textAlign: 'center' }}>
            <div className="nd-section-tag">HOW WE COMPARE</div>
            <h2 className="nd-section-h2">Freelancers vs. Large Agencies vs. NovaDesk</h2>
            <p className="nd-section-sub">A genuine tradeoff — not a domination claim. Here's how we honestly compare across the things that matter most in a software build.</p>
            <div className="nd-compare-table-wrapper">
              <table className="nd-compare-table">
                <thead>
                  <tr>
                    <th></th>
                    <th>Freelancers</th>
                    <th>Large Agencies</th>
                    <th style={{ background: '#120ee3' }}>NovaDesk ✦</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Communication', 'Direct, but inconsistent availability', 'Filtered through account managers', 'Direct, with a dedicated team'],
                    ['Continuity', 'High risk of disappearing mid-project', 'Team members rotate frequently', 'Same team from kickoff to launch and beyond'],
                    ['Technical Range', 'Usually specialized in one area', 'Broad, but often siloed departments', 'Full-stack + AI under one team'],
                    ['Speed', 'Fast, but limited bandwidth', 'Often slow due to internal processes', 'Fast, lean, and focused'],
                    ['Post-Launch Support', 'Rarely available', 'Often a separate, costly engagement', 'Built into our long-term partnership approach'],
                    ['Transparency', 'Varies by individual', 'Often buried in reports and dashboards', 'Clear updates, honest scoping, no inflated claims'],
                  ].map(([f, a, b, n], i) => (
                    <tr key={i}>
                      <td data-label="Aspect"><strong>{f}</strong></td>
                      <td data-label="Freelancers">{a}</td>
                      <td data-label="Large Agencies">{b}</td>
                      <td data-label="NovaDesk" style={{ color: '#2E29FF', fontWeight: '600' }}>{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nd-compare-note">We're not trying to be the biggest agency in the market. We're trying to be the most reliable technical partner for the businesses we work with.</p>
          </div>
        </section>

        {/* ── 8.5 INDUSTRIES WE SERVE ── */}
        <section className="nd-industries-section">
          <div className="nd-industries-inner">
            <div className="nd-why-top-bar" aria-hidden="true" />
            <div className="nd-section-tag" style={{ color: '#FFB6DB', display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>INDUSTRIES WE SERVE</div>
            <h2 className="nd-why-h2">
              Built for the Businesses That <strong>Drive Real Economies</strong>
            </h2>
            <p className="nd-ind-sub">
              We work across both hyper-local businesses and broader India-wide and international clients — the same engineering discipline applies regardless of scale.
            </p>

            <div className="nd-ind-dock-wrap">
              <div className="nd-ind-dock-bg" aria-hidden="true" />
              <div className="nd-ind-grid">
                {[
                  {
                    title: 'Restaurants & Hospitality',
                    desc: 'Online ordering systems, table booking platforms, and digital presence that drives footfall and repeat orders.',
                    location: 'HOSPITALITY',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                        <path d="M7 2v20" />
                        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                      </svg>
                    )
                  },
                  {
                    title: 'Real Estate',
                    desc: 'Property listing platforms, lead-capture systems, virtual tour integrations, and CRM connections for agents.',
                    location: 'REAL ESTATE',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l7-4 7 4v14" />
                        <path d="M9 21v-6h6v6" />
                        <path d="M9 9h.01" />
                        <path d="M15 9h.01" />
                        <path d="M9 12h.01" />
                        <path d="M15 12h.01" />
                      </svg>
                    )
                  },
                  {
                    title: 'Startups & SaaS Founders',
                    desc: 'MVP development, product scaling support, and technical guidance for founders without an in-house engineering team.',
                    location: 'STARTUPS',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                      </svg>
                    )
                  },
                  {
                    title: 'EdTech',
                    desc: 'Learning management systems, AI-assisted content tools, and student engagement platforms built for scale.',
                    location: 'EDUCATION',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                    )
                  },
                  {
                    title: 'Healthcare & Wellness',
                    desc: 'Secure, privacy-conscious platforms for patient engagement, appointment booking, and digital health services.',
                    location: 'HEALTH',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                      </svg>
                    )
                  },
                  {
                    title: 'E-commerce',
                    desc: 'Custom storefronts, inventory management, and conversion-optimized shopping experiences.',
                    location: 'ECOMMERCE',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="8" cy="21" r="1" />
                        <circle cx="19" cy="21" r="1" />
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                      </svg>
                    )
                  },
                  {
                    title: 'Professional Services',
                    desc: 'Websites and internal tools that reflect credibility and streamline day-to-day operations.',
                    location: 'SERVICES',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    )
                  },
                  {
                    title: 'Local & Regional Businesses',
                    desc: 'Digital transformation for businesses that have historically relied on offline growth — building an online presence.',
                    location: 'LOCAL',
                    icon: (
                      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    )
                  }
                ].map((item, i) => (
                  <div key={i} className="nd-ind-card-blue">
                    <div>
                      <div className="nd-ind-card-icon" aria-hidden="true">
                        {item.icon}
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                    <span className="nd-ind-card-tag">{item.location}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>



        {/* ── 10. WHY CLIENTS WORK WITH US ── */}
        <section className="nd-why-work-section">
          <div className="nd-why-work-inner">
            <div className="nd-why-work-left">
              <span className="nd-why-work-tag">Why Clients Work With Us</span>
              <h2 className="nd-why-work-h2">
                What You Can Expect<br /><span>Working With Us</span>
              </h2>
              <p className="nd-why-work-desc">
                We&apos;re upfront about where we are as a company: NovaDesk is a focused, founder-led team — not a 500-person outsourcing operation. For many clients, that&apos;s exactly the point. You get direct access to the people building your product, honest scoping, and a team genuinely invested in your outcome.
              </p>
              <div className="nd-why-work-pills">
                <span className="nd-why-work-pill">Founder-Led Delivery</span>
                <span className="nd-why-work-pill">Honest Scoping</span>
                <span className="nd-why-work-pill">Zero Black-Box Code</span>
              </div>
              <Link to="/contact-us" className="nd-why-work-cta">
                Get a Free Consultation
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
            </div>

            <div className="nd-why-work-cards">
              {[
                {
                  title: 'Direct communication',
                  desc: 'Talk directly to the people writing your code — no relay through account managers.',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  )
                },
                {
                  title: 'Honest timelines & pricing',
                  desc: 'Even when that means saying "this will take longer than you\'d like".',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  )
                },
                {
                  title: 'Goal-oriented engineering',
                  desc: 'A team that pushes back when a request doesn\'t serve your actual business goals.',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                      <circle cx="12" cy="12" r="6"></circle>
                      <circle cx="12" cy="12" r="2"></circle>
                    </svg>
                  )
                },
                {
                  title: 'Documentation & handoffs',
                  desc: 'Your product is never a black box only we understand.',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                  )
                },
                {
                  title: 'Long-term partnership',
                  desc: 'We\'d rather build a lasting relationship than maximize one project\'s invoice.',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  )
                }
              ].map((bullet, i) => (
                <div key={i} className="nd-why-work-card">
                  <div className="nd-why-work-icon" aria-hidden="true">
                    {bullet.icon}
                  </div>
                  <div className="nd-why-work-card-body">
                    <div className="nd-why-work-card-top">
                      <h3>{bullet.title}</h3>
                      <span className="nd-why-work-num">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p>{bullet.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 11. BUILT FOR COMPLEX, REGULATED INDUSTRIES (BLOGS & INSIGHTS) ── */}
        <ResourceSection />

        {/* ── 9. FAQs (Lazy Loaded Below the Fold) ── */}
        <React.Suspense fallback={null}>
          <FaqSection
            title="Your Software Development Questions, Answered"
            faqs={faqs}
            variant="home"
          />
        </React.Suspense>

      </div>
    </>
  );
}



