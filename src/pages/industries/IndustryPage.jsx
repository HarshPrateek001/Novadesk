import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import NotFound from '../NotFound';
import SEO from '../../components/SEO';
import FaqSection from '../../components/FaqSection';

const industryData = {
  'fintech': {
    name: 'FinTech',
    title: 'FinTech Software Development Company | Secure Banking, Payments & AI',
    keywords: 'fintech software development company, digital banking app development, payment gateway integration, PCI DSS compliant software, KYC AML verification software, lending platform development, NovaDesk fintech',
    badge: 'FINTECH & DIGITAL BANKING',
    h1: 'Engineering High-Trust FinTech & Payment Platforms',
    subtitle: 'PCI-DSS compliant payment rails, KYC/AML onboarding, neo-banking portals, and AI-powered fraud detection engineered for scale.',
    overview: 'Financial platforms demand sub-second ledger accuracy, bank-grade encryption, and regulatory auditability. NovaDesk architects digital banking apps, UPI/card payment systems, and automated lending workflows with 100% source-code ownership.',
    metrics: [
      { num: '99.99%', lbl: 'Ledger Uptime SLA' },
      { num: 'PCI-DSS', lbl: 'Security Architecture' },
      { num: '<120ms', lbl: 'API Transaction Latency' },
      { num: '100%', lbl: 'Source-Code Ownership' }
    ],
    ticker: ['PCI-DSS READY', 'UPI & PAYMENT RAILS', 'KYC / AML AUTOMATION', 'DIGITAL BANKING', 'FRAUD DETECTION', 'LEDGER APIS'],
    solutions: [
      { title: 'Digital Wallets & Payment Rails', desc: 'UPI, Razorpay, Stripe, and multi-currency escrow architectures with instant reconciliation and webhook resilience.' },
      { title: 'Automated KYC, KYB & AML Engines', desc: 'Instant PAN, Aadhaar, GSTIN, and sanctions screening pipelines with immutable compliance audit logs.' },
      { title: 'Neo-Banking & Lending Portals', desc: 'LOS/LMS loan origination, automated credit scoring, EMI schedules, and borrower self-service mobile apps.' },
      { title: 'Real-Time Fraud & Risk Telemetry', desc: 'Anomaly detection rules, device fingerprinting, velocity limits, and live compliance officer dashboards.' }
    ],
    faqs: [
      { q: 'How do you ensure PCI-DSS and RBI/regulatory readiness?', a: 'We enforce tokenization, AES-256 encryption at rest, TLS 1.3 in transit, strict RBAC, immutable ledger audit trails, and isolated VPC cloud deployments.' },
      { q: 'Can you integrate UPI, Razorpay, Stripe, and banking APIs?', a: 'Yes. We engineer idempotent payment and payout pipelines across UPI, IMPS/NEFT, Razorpay Route, Stripe Connect, and core banking webhooks.' },
      { q: 'How fast can a FinTech MVP launch?', a: 'A production-ready, compliance-hardened FinTech MVP (onboarding, wallet/payments, and admin ledger) typically launches in 8 to 12 weeks.' },
      { q: 'Do we get 100% ownership of the financial codebase and cloud?', a: 'Yes. Everything runs on your own AWS/GCP accounts with full Git source-code ownership and zero third-party vendor lock-in.' }
    ]
  },
  'healthcare': {
    name: 'Healthcare',
    title: 'Healthcare Software Development Company | HIPAA-Compliant HealthTech',
    keywords: 'healthcare software development company, HIPAA compliant app development, custom EHR EMR software development, telehealth app development agency, HealthTech software solutions, patient portal development, NovaDesk healthcare',
    badge: 'HEALTHCARE & HEALTHTECH',
    h1: 'Engineering Secure, Compliant Healthcare Software',
    subtitle: 'From telemedicine portals and EHR/EMR integrations to patient mobile apps and AI diagnostics — built to strict HIPAA and ISO standards.',
    overview: 'Healthcare institutions and digital health startups require rock-solid security, verifiable HIPAA compliance, and frictionless patient-doctor UX. NovaDesk develops clinical-grade digital health platforms that streamline workflows and safeguard sensitive patient data.',
    metrics: [
      { num: '100%', lbl: 'HIPAA & HL7 Compliant' },
      { num: '99.99%', lbl: 'Uptime SLA' },
      { num: '3.5x', lbl: 'Faster Patient Intake' }
    ],
    solutions: [
      { title: 'Telemedicine & Video Consultation', desc: 'WebRTC end-to-end encrypted video appointments, instant chat, and digital prescription issuance.' },
      { title: 'EHR / EMR System Integrations', desc: 'Seamless bi-directional data synchronization with Epic, Cerner, FHIR, and HL7 standard protocols.' },
      { title: 'Patient Portals & Health Apps', desc: 'Intuitive iOS & Android apps for lab report access, doctor booking, and automated medication reminders.' },
      { title: 'Medical Billing & Insurance Automation', desc: 'Automated claims processing, eligibility checks, and secure payment gateway integrations.' }
    ],
    faqs: [
      { q: 'How do you guarantee HIPAA compliance?', a: 'We employ end-to-end AES-256 encryption in transit and at rest, role-based access control (RBAC), immutable audit logging, and sign Business Associate Agreements (BAAs) with certified cloud hosts.' },
      { q: 'Can you integrate with existing hospital EHR systems?', a: 'Yes. We specialize in FHIR and HL7 v2/v3 integrations to seamlessly connect with Epic, Cerner, Allscripts, and custom legacy hospital databases.' },
      { q: 'What is the typical timeline for an MVP healthtech app?', a: 'A complete, compliant MVP (telehealth consultation or patient scheduling app) typically launches in 8 to 12 weeks with full milestone deliverables.' },
      { q: 'Can you build AI triage assistants or clinical decision-support tools?', a: 'Yes. We engineer guardrailed clinical AI workflows for symptom intake, automated SOAP note drafting, radiology/lab report summarization, and smart appointment routing with human-in-the-loop review.' },
      { q: 'Do your telemedicine apps support HD video, e-prescriptions, and lab orders?', a: 'Yes. Our telehealth platforms include encrypted WebRTC video rooms, digital e-prescription PDF/API generation, automated lab order workflows, and instant UPI/card copay collection.' },
      { q: 'Who owns the source code and patient database hosting?', a: 'You retain 100% source-code ownership from day one. Everything is deployed on your own AWS, GCP, or Azure healthcare-compliant cloud accounts with full data residency control.' }
    ],
    ticker: ['HIPAA COMPLIANT', 'HL7 FHIR', 'TELEMEDICINE', 'AI TRIAGE', 'EHR SYNC', 'PATIENT PORTALS']
  },
  'logistics': {
    name: 'Logistics',
    title: 'Logistics & Supply Chain Software Development | NovaDesk',
    keywords: 'logistics software development company, supply chain app development services, fleet management software development, warehouse management system WMS development, last-mile delivery app, freight platform engineering, NovaDesk logistics',
    badge: 'LOGISTICS & SUPPLY CHAIN',
    h1: 'Custom Logistics, Fleet & Warehouse Management Software',
    subtitle: 'Real-time GPS fleet tracking, route optimization algorithms, automated dispatch, and cloud warehouse management systems (WMS).',
    overview: 'Supply chains succeed on speed, transparency, and route efficiency. NovaDesk builds real-time freight and inventory software that cuts fuel waste, automates driver dispatch, and provides live visibility across every transit mile.',
    metrics: [
      { num: '28%', lbl: 'Fuel & Route Cost Savings' },
      { num: '100ms', lbl: 'Real-Time Telemetry' },
      { num: '40%', lbl: 'Faster Yard Turnaround' }
    ],
    solutions: [
      { title: 'Live Fleet Tracking & Telematics', desc: 'Real-time GPS tracking, geofencing triggers, driver behavior telemetry, and maintenance alerts.' },
      { title: 'AI Route & Load Optimization', desc: 'Multi-stop dynamic routing models that account for live traffic, axle weight, and delivery priority.' },
      { title: 'Warehouse Management (WMS)', desc: 'Barcode / RFID scanning, automated stock count, slotting optimization, and cross-docking workflows.' },
      { title: 'Freight Brokerage & Dispatch Portals', desc: 'Digital rate quotation, automated carrier assignment, digital BOLs, and proof-of-delivery capture.' }
    ],
    ticker: ['LIVE GPS TELEMATICS', 'AI ROUTE OPTIMIZATION', 'CLOUD WMS', 'DIGITAL POD', 'FLEET DISPATCH', 'OFFLINE DRIVER APP'],
    faqs: [
      { q: 'Can your logistics software work offline in low-connectivity zones?', a: 'Yes. Our driver and warehouse mobile applications are built offline-first using SQLite / Realm and synchronize automatically when connectivity restores.' },
      { q: 'Can you integrate with IoT sensors and ELD devices?', a: 'Yes. We integrate with OBD-II devices, temperature sensors for cold chain logistics, and major ELD hardware providers via MQTT and REST APIs.' },
      { q: 'Can we build custom carrier billing and invoicing modules?', a: 'Absolutely. We automate dynamic fuel surcharges, detention pay, distance-based invoicing, and one-click PDF generation.' }
    ]
  },
  'real-estate': {
    name: 'Real Estate',
    title: 'Real Estate & PropTech Software Development | NovaDesk',
    keywords: 'real estate app development company, PropTech software development services, MLS integration software, property management software development, real estate CRM development, virtual property tour platform, NovaDesk real estate',
    badge: 'REAL ESTATE & PROPTECH',
    h1: 'Scalable PropTech Platforms & Property Portals',
    subtitle: 'Custom MLS/RETS integrations, tenant leasing portals, digital lease signing, and interactive 3D virtual tour platforms.',
    overview: 'Modern property buyers, renters, and commercial managers demand seamless digital experiences. NovaDesk crafts high-conversion real estate web platforms and property management software designed for maximum scale.',
    metrics: [
      { num: '3x', lbl: 'Lead Conversion Lift' },
      { num: '100k+', lbl: 'Listings Indexed' },
      { num: '65%', lbl: 'Reduction in Vacancy Days' }
    ],
    solutions: [
      { title: 'Custom Real Estate Portals', desc: 'Ultra-fast search with geospatial filters, interactive map exploration, and instant agent scheduling.' },
      { title: 'MLS, IDX & RETS Feed Integration', desc: 'Automated synchronization with national and regional MLS feeds with zero listing lag.' },
      { title: 'Tenant & Property Management SaaS', desc: 'Automated rent collection via UPI/Stripe, maintenance ticket dispatch, and digital lease e-signing.' },
      { title: 'Commercial Leasing Dashboards', desc: 'Multi-tenant occupancy tracking, lease renewal alerts, and financial yield analytics.' }
    ],
    ticker: ['MLS / IDX SYNC', '3D VIRTUAL TOURS', 'TENANT PORTALS', 'DIGITAL LEASING', 'GEOSPATIAL SEARCH', 'PROPTECH CRM'],
    faqs: [
      { q: 'How fast do MLS listings sync on your platforms?', a: 'Our automated webhooks and cron synchronizers ingest and index MLS/IDX data in under 60 seconds with full image caching on global CDNs.' },
      { q: 'Can you implement 360-degree virtual property tours?', a: 'Yes. We embed Matterport, Three.js, and panoramic WebGL viewers for interactive virtual walk-throughs on any mobile or desktop screen.' },
      { q: 'Do you support multi-currency and international listings?', a: 'Yes, our PropTech architecture supports localized currencies, metric/imperial floor plans, and multilingual listing descriptions.' }
    ]
  },
  'staffing': {
    name: 'Staffing',
    title: 'Staffing & HR Tech Software Development | NovaDesk',
    keywords: 'staffing agency software development, recruitment software development company, ATS applicant tracking system development, HR tech software solutions, on-demand staffing platform, job portal app development, NovaDesk staffing',
    badge: 'STAFFING & HR TECH',
    h1: 'Applicant Tracking Systems & Workforce Platforms',
    subtitle: 'AI-assisted resume screening, automated recruiter workflows, interview pipelines, and contractor payroll management.',
    overview: 'Recruiting agencies and enterprise HR teams need to match qualified candidates faster with zero friction. NovaDesk creates custom ATS platforms and on-demand staffing applications that automate sourcing through onboarding.',
    metrics: [
      { num: '70%', lbl: 'Recruiter Time Saved' },
      { num: '4x', lbl: 'Faster Time-to-Hire' },
      { num: '99%', lbl: 'Resume Parsing Accuracy' }
    ],
    solutions: [
      { title: 'Custom Applicant Tracking Systems (ATS)', desc: 'Kanban candidate pipelines, scorecard reviews, automated email/SMS sequences, and interview scheduling.' },
      { title: 'AI Resume Parsing & Matching', desc: 'Vector embeddings and NLP parsing that match candidate skills against job requirements automatically.' },
      { title: 'On-Demand Shift Staffing Apps', desc: 'Uber-style gig and nurse/hospitality shift scheduling with instant acceptance and geo-clock in.' },
      { title: 'Contractor Compliance & Payroll', desc: 'Time tracking, timesheet approval hierarchies, tax forms, and bulk automated payroll disbursements.' }
    ],
    ticker: ['CUSTOM ATS', 'AI RESUME PARSING', 'BIOMETRIC ATTENDANCE', 'SHIFT SCHEDULING', 'OFFLINE PAYROLL', 'WORKFORCE ANALYTICS'],
    faqs: [
      { q: 'Can the platform parse PDF and DOCX resumes automatically?', a: 'Yes. We integrate high-speed document parsers that extract candidate experience, education, skills, and certifications into structured database records.' },
      { q: 'Does your ATS integrate with LinkedIn and job boards?', a: 'Yes, we build one-click posting to LinkedIn, Indeed, Monster, and Google Jobs with automated inbound webhook ingestion.' },
      { q: 'Can we build custom role permissions for clients and recruiters?', a: 'Yes. Role-based access control allows enterprise clients to see candidate shortlists while keeping internal notes and margins private.' }
    ]
  },
  'education': {
    name: 'Education',
    title: 'EdTech & Learning Management Software Development | NovaDesk',
    keywords: 'EdTech software development company, e-learning app development services, custom LMS learning management system development, virtual classroom software, school university management ERP, EdTech mobile apps, NovaDesk education',
    badge: 'EDTECH & E-LEARNING',
    h1: 'Next-Generation Learning Management Systems (LMS)',
    subtitle: 'Interactive virtual classrooms, AI quiz generation, progress analytics, and SCORM/xAPI compliant course delivery.',
    overview: 'Education platforms must captivate students while delivering measurable outcomes. NovaDesk engineers scalable LMS platforms, tutoring marketplaces, and corporate training systems designed for high retention.',
    metrics: [
      { num: '500k+', lbl: 'Concurrent Learners' },
      { num: '<1.2s', lbl: 'Course Video Load' },
      { num: '88%', lbl: 'Course Completion Rate' }
    ],
    solutions: [
      { title: 'Custom LMS Platforms', desc: 'Modular curriculum builders, video lectures, drip content scheduling, and automated certification issuance.' },
      { title: 'Live Interactive Virtual Classrooms', desc: 'Low-latency multi-speaker video, collaborative whiteboards, breakout rooms, and live polling.' },
      { title: 'AI-Powered Study Assistants & Quizzes', desc: 'Automated flashcard generators, personalized knowledge retention quizzes, and AI tutor chatbots.' },
      { title: 'Gamification & Learning Analytics', desc: 'Badges, streaks, leaderboards, and granular drop-off analytics that highlight student confusion points.' }
    ],
    ticker: ['CUSTOM LMS', 'LIVE CLASSROOMS', 'SCORM & XAPI', 'AI STUDY TUTORS', 'DRM VIDEO SECURITY', 'EXAM SCALING'],
    faqs: [
      { q: 'Is the platform SCORM and xAPI compliant?', a: 'Yes, we build and test against SCORM 1.2 / 2004 and Experience API (xAPI) standards for universal course compatibility.' },
      { q: 'How do you protect copyrighted video lectures from piracy?', a: 'We implement DRM encryption (Widevine / FairPlay), signed URLs with expiring tokens, dynamic watermark overlays, and anti-screen-recording detection.' },
      { q: 'Can you handle simultaneous exam submissions for thousands of students?', a: 'Yes. Our serverless auto-scaling architecture handles high-spike exam submissions without database locking or timeouts.' }
    ]
  },
  'retail': {
    name: 'Retail',
    title: 'Retail Software & POS Systems Development | NovaDesk',
    keywords: 'retail software development company, omnichannel retail POS development, retail inventory management software, custom ecommerce store engineering, retail loyalty app development, headless commerce retail, NovaDesk retail',
    badge: 'RETAIL & OMNICHANNEL',
    h1: 'Omnichannel Retail Platforms & Cloud POS Systems',
    subtitle: 'Unified online and offline inventory synchronization, customer loyalty programs, and high-speed in-store checkout.',
    overview: 'Bridging physical storefronts with digital commerce is vital for retail growth. NovaDesk builds unified omnichannel retail engines that sync stocks across warehouses, physical POS registers, and mobile apps in real time.',
    metrics: [
      { num: '0.8s', lbl: 'Barcode Scan-to-Bill' },
      { num: '100%', lbl: 'Omnichannel Stock Sync' },
      { num: '32%', lbl: 'Repeat Customer Lift' }
    ],
    solutions: [
      { title: 'Cloud-Based POS Systems', desc: 'Fast touchscreen point-of-sale supporting barcode scanners, thermal printers, cash drawers, and UPI.' },
      { title: 'Real-Time Inventory Unification', desc: 'Never oversell: instant stock synchronization across brick-and-mortar stores, website, and marketplaces.' },
      { title: 'Loyalty & CRM Customer Profiles', desc: 'Cross-channel loyalty points, personalized discount SMS/WhatsApp campaigns, and purchase history.' },
      { title: 'Buy Online, Pick Up In Store (BOPIS)', desc: 'Seamless click-and-collect workflows with automated store associate notifications and customer tracking.' }
    ],
    ticker: ['CLOUD POS', 'OMNICHANNEL SYNC', 'BOPIS WORKFLOWS', 'LOYALTY CRM', 'OFFLINE BILLING', 'TALLY & ERP BRIDGE'],
    faqs: [
      { q: 'Can the POS run if the store internet goes down?', a: 'Yes. Our POS software supports offline mode with local indexedDB / SQLite storage, allowing offline billing and auto-syncing upon reconnection.' },
      { q: 'What hardware does the POS support?', a: 'It runs seamlessly on iPad, Android tablets, touchscreen Windows terminals, Bluetooth barcode scanners, and Star/Epson thermal receipt printers.' },
      { q: 'Can we integrate with Tally or ERP software?', a: 'Yes, we build automated daily sync bridges to Tally, SAP, Oracle, and Zoho Books.' }
    ]
  },
  'marketplace': {
    name: 'Marketplace',
    title: 'Multi-Vendor Marketplace Platform Development | NovaDesk',
    keywords: 'multi-vendor marketplace app development, B2B marketplace software development company, custom online marketplace platform, peer-to-peer marketplace app, service marketplace engineering, escrow payment marketplace, NovaDesk marketplace',
    badge: 'MARKETPLACE & PLATFORMS',
    h1: 'Scalable Two-Sided Marketplaces & Multi-Vendor Platforms',
    subtitle: 'Automated vendor onboarding, commission split payouts, dispute resolution, and escrow payment architectures.',
    overview: 'Two-sided marketplaces present unique challenges: balancing vendor management with buyer trust. NovaDesk builds high-frequency marketplace platforms engineered for instant payouts, trusted reviews, and friction-free transactions.',
    metrics: [
      { num: 'Sub-Sec', lbl: 'Split Payment Execution' },
      { num: '10k+', lbl: 'Active Vendors Handled' },
      { num: '99.98%', lbl: 'Transaction Success Rate' }
    ],
    solutions: [
      { title: 'Vendor Portals & Product Management', desc: 'Self-serve merchant dashboards for catalog uploads, stock levels, sales analytics, and payout history.' },
      { title: 'Automated Commission & Split Payouts', desc: 'Stripe Connect, Razorpay Route, and PayPal Marketplace integrations with automated split settlement.' },
      { title: 'Trust, Reviews & Dispute Escalation', desc: 'Verified buyer reviews, delivery verification codes, refund escrow, and admin mediation tools.' },
      { title: 'Geospatial Hyperlocal Matching', desc: 'Find closest providers or vendors within a radius, factoring delivery fees and estimated transit time.' }
    ],
    ticker: ['MULTI-VENDOR PORTALS', 'SPLIT PAYOUTS', 'ESCROW PAYMENTS', 'AUTOMATED KYC', 'HYPERLOCAL MATCHING', 'DISPUTE ENGINE'],
    faqs: [
      { q: 'How are vendor commissions calculated and deducted?', a: 'Commissions can be configured globally, by product category, or per merchant as flat fees or percentage splits, deducted automatically at checkout.' },
      { q: 'How do you handle KYC verification for merchants?', a: 'We integrate with Aadhaar, PAN, GSTIN, and international identity verification APIs to automate instant seller onboarding.' },
      { q: 'Can vendors run sponsored advertisements or boost listings?', a: 'Yes. We build native sponsored listing modules that allow vendors to bid for top placements on search and category pages.' }
    ]
  },
  'sports': {
    name: 'Sports',
    title: 'Sports Tech & Fan Engagement Software Development | NovaDesk',
    keywords: 'sports app development company, live sports score streaming platform, tournament league management software, athlete performance analytics app, fan engagement platform development, fantasy sports software engineering, NovaDesk sports',
    badge: 'SPORTS TECH & ANALYTICS',
    h1: 'Sports Management, Analytics & Fan Engagement Platforms',
    subtitle: 'Tournament fixtures, athlete biometric telemetry, live score streaming, and branded fan community apps.',
    overview: 'From professional sports leagues to regional academies and fitness startups, sports software demands real-time responsiveness and high-energy user experiences. NovaDesk creates platforms that engage fans and empower coaches.',
    metrics: [
      { num: '<500ms', lbl: 'Live Score Latency' },
      { num: '250k+', lbl: 'Concurrent Live Streamers' },
      { num: '45%', lbl: 'Higher Fan Retention' }
    ],
    solutions: [
      { title: 'League & Tournament Management', desc: 'Automated round-robin and knockout fixture generation, team rosters, referee assignments, and standings.' },
      { title: 'Live Match Centers & Score Streaming', desc: 'Ball-by-ball or play-by-play live commentary, interactive statistics, and push notification score alerts.' },
      { title: 'Player Performance & Video Analytics', desc: 'GPS tracking data overlays, athlete conditioning metrics, injury logs, and match footage tagging.' },
      { title: 'Fan Club & Merchandise Storefronts', desc: 'Exclusive digital memberships, gamified trivia, VIP matchday passes, and official club jersey sales.' }
    ],
    ticker: ['LIVE SCORE STREAMING', 'TOURNAMENT ENGINE', 'BIOMETRIC TELEMETRY', 'FANTASY CONTESTS', 'FAN COMMUNITIES', 'SUB-500MS UPDATES'],
    faqs: [
      { q: 'Can you ingest live score feeds from Sportradar or Opta?', a: 'Yes. We integrate with Sportradar, Opta, and custom WebSocket feeds to update game state within milliseconds without page refreshes.' },
      { q: 'Can this software manage youth sports academies and fee collection?', a: 'Yes, we provide academy management modules with attendance tracking, batch scheduling, and automated monthly fee reminders via WhatsApp.' },
      { q: 'Do you build fantasy sports or prediction contests?', a: 'Yes. We engineer compliant fantasy sports engines with leaderboard computations, credit systems, and live prize calculations.' }
    ]
  },
  'food-and-restaurant': {
    name: 'Food & Restaurant',
    title: 'Restaurant Tech & Online Food Ordering Software | NovaDesk',
    keywords: 'food delivery app development company, restaurant online ordering system software, kitchen display system KDS development, cloud kitchen software, contactless QR ordering app, white-label food delivery app, NovaDesk foodtech',
    badge: 'FOODTECH & RESTAURANTS',
    h1: 'Custom Food Delivery Apps, POS & Kitchen Display Systems',
    subtitle: 'Zero-commission online ordering, real-time rider tracking, table QR digital menus, and Kitchen Display Systems (KDS).',
    overview: 'Restaurants can no longer afford to give away 30% of their revenues to third-party delivery apps. NovaDesk delivers direct-to-consumer online ordering platforms and kitchen automation software that maximize your margins.',
    metrics: [
      { num: '0%', lbl: 'Third-Party Commission' },
      { num: '35%', lbl: 'Increase in Average Order' },
      { num: '8 min', lbl: 'Saved per Kitchen Ticket' }
    ],
    solutions: [
      { title: 'Direct Online Ordering System', desc: 'Branded web and mobile ordering with custom modifiers, combos, coupon engines, and instant UPI checkout.' },
      { title: 'Kitchen Display System (KDS)', desc: 'Real-time kitchen screens with color-coded preparation timers, bump bars, and recipe instruction cards.' },
      { title: 'QR Code Contactless Table Ordering', desc: 'Dine-in guests scan table QR codes to browse photos, order directly, split bills, and pay without waiting.' },
      { title: 'Delivery Fleet & Rider Dispatch', desc: 'Auto-assign orders to in-house delivery drivers with turn-by-turn navigation and live customer GPS tracking.' }
    ],
    ticker: ['ZERO-COMMISSION ORDERING', 'KITCHEN DISPLAY (KDS)', 'QR TABLE MENUS', 'RIDER GPS DISPATCH', 'KOT AUTO-PRINT', 'FRANCHISE POS'],
    faqs: [
      { q: 'Can we stop paying aggregators high commissions?', a: 'Yes! With your own branded direct ordering platform, you keep 100% of your order revenue and own all customer phone numbers and emails for remarketing.' },
      { q: 'Does it support multiple restaurant branches and cloud kitchens?', a: 'Yes, centralized franchise management lets you manage menus, pricing, inventory, and staff permissions across 50+ locations from one admin dashboard.' },
      { q: 'Can orders print directly to our kitchen thermal printers?', a: 'Yes, our system auto-prints Kitchen Order Tickets (KOT) directly to standard ESC/POS network and Bluetooth thermal printers.' }
    ]
  },
  'travel-and-hospitality': {
    name: 'Travel & Hospitality',
    title: 'Travel & Hospitality Software Development Company | NovaDesk',
    keywords: 'travel booking app development company, hotel management software PMS development, OTA channel manager integration, flight hotel booking engine, tour travel portal development, hospitality guest app, NovaDesk travel',
    badge: 'TRAVEL & HOSPITALITY',
    h1: 'Travel Booking Engines & Hotel Management Software',
    subtitle: 'Direct booking engines, GDS/OTA channel managers, itinerary planners, and contactless hotel guest experiences.',
    overview: 'Travelers demand effortless bookings and real-time confirmations. NovaDesk creates end-to-end travel portals, flight/hotel booking engines, and property management systems that increase direct bookings.',
    metrics: [
      { num: '40%', lbl: 'More Direct Bookings' },
      { num: '100%', lbl: 'Two-Way Channel Sync' },
      { num: '2.8x', lbl: 'Faster Itinerary Creation' }
    ],
    solutions: [
      { title: 'Direct Hotel Booking Engines', desc: 'Commission-free booking widgets with calendar date pickers, room upgrades, add-on packages, and instant confirmation.' },
      { title: 'Two-Way OTA Channel Manager', desc: 'Automatically sync room availability and rates with Booking.com, Airbnb, Agoda, and Expedia to avoid overbooking.' },
      { title: 'Travel Agency Itinerary Builder', desc: 'Drag-and-drop tour itinerary creation with day-by-day maps, hotel vouchers, and automated pricing quotes.' },
      { title: 'Contactless Mobile Guest Check-In', desc: 'Digital ID upload, keyless mobile room entry, in-room service ordering, and instant WhatsApp concierge.' }
    ],
    ticker: ['DIRECT BOOKING ENGINE', 'TWO-WAY OTA SYNC', 'GDS INTEGRATIONS', 'ITINERARY BUILDER', 'CONTACTLESS CHECK-IN', 'MULTI-CURRENCY'],
    faqs: [
      { q: 'Can you integrate with Amadeus, Sabre, or Hotelbeds?', a: 'Yes. We integrate with major Global Distribution Systems (GDS) and hotel bed banks for live flight, hotel, and car rental inventories.' },
      { q: 'How does the channel manager prevent double bookings?', a: 'Our channel manager uses bi-directional XML/REST webhooks to instantly block booked rooms across all connected channels within seconds.' },
      { q: 'Can we accept international currencies and credit cards?', a: 'Yes. We support Stripe, PayPal, Razorpay, and Adyen with automatic currency conversion and dynamic localized pricing.' }
    ]
  },
  'on-demand': {
    name: 'On-Demand',
    title: 'On-Demand App Development Company | Uber-Like Custom Apps',
    keywords: 'on-demand app development company, hyperlocal delivery app development, Uber-like app development services, multi-vendor on-demand platform, real-time GPS dispatch software, quick-commerce Q-commerce app, NovaDesk on-demand',
    badge: 'ON-DEMAND & HYPERLOCAL',
    h1: 'Custom On-Demand Service & Delivery Applications',
    subtitle: 'Uber-for-X platforms featuring three apps in one: Customer App, Service Provider App, and Mission-Control Admin Dashboard.',
    overview: 'On-demand models power the modern service economy — from home repairs and courier dispatch to beauty services and tow trucks. NovaDesk designs scalable on-demand ecosystems that balance real-time matching with high reliability.',
    metrics: [
      { num: '<30s', lbl: 'Provider Match Time' },
      { num: '99.9%', lbl: 'Geofence Accuracy' },
      { num: '100k+', lbl: 'Daily Trips Supported' }
    ],
    solutions: [
      { title: 'Customer Booking App', desc: 'Instant service request, upfront fare estimate, live GPS provider tracking, and seamless digital payments.' },
      { title: 'Provider / Driver Mobile App', desc: 'Job broadcast alerts, acceptance timers, in-app navigation, earnings analytics, and instant cash-out.' },
      { title: 'Central Dispatch Admin Dashboard', desc: 'Live map overview of all active providers, manual dispatch overrides, heatmaps, and surge pricing controls.' },
      { title: 'Dynamic Surge & Fare Engine', desc: 'Algorithms that adjust service pricing based on real-time demand, weather, driver supply, and geographic zones.' }
    ],
    ticker: ['CUSTOMER APP', 'PROVIDER APP', 'DISPATCH MISSION CONTROL', 'LIVE GPS TRACKING', 'SURGE PRICING', '100% CODE OWNERSHIP'],
    faqs: [
      { q: 'What is included in an on-demand software package?', a: 'You receive three dedicated applications: (1) Customer iOS & Android App, (2) Provider iOS & Android App, and (3) Web-based Super Admin Dispatch Dashboard, complete with full source code ownership.' },
      { q: 'How does live location tracking work without draining the battery?', a: 'We employ intelligent background geofencing and motion activity APIs that throttle GPS pings while preserving sub-second accuracy during active jobs.' },
      { q: 'Can we launch our on-demand MVP in a single city first?', a: 'Yes. Our platform is modular, enabling you to prove unit economics in one geographic area and expand across cities with one click.' }
    ]
  }
};

const INDUSTRY_VISUALS = {
  fintech: {
    hero: '/insights/fintech-cybersecurity.webp',
    showcase: '/images/industries/fintech-dashboard.webp',
    tiles: [
      '/images/industries/tiles/fintech-1.webp',
      '/images/industries/tiles/fintech-2.webp',
      '/images/industries/tiles/fintech-3.webp',
      '/images/industries/tiles/fintech-4.webp',
      '/images/industries/tiles/fintech-5.webp',
    ],
  },
  healthcare: {
    hero: '/images/industries/healthcare-hero.webp',
    showcase: '/images/industries/healthcare-dashboard.webp',
    tiles: [
      '/images/industries/tiles/healthcare-1.webp',
      '/images/industries/tiles/healthcare-2.webp',
      '/images/industries/tiles/healthcare-3.webp',
      '/images/industries/tiles/healthcare-4.webp',
      '/images/industries/tiles/healthcare-5.webp',
    ],
  },
  logistics: {
    hero: '/insights/data-automation.webp',
    showcase: '/images/industries/logistics-dashboard.webp',
    tiles: [
      '/images/industries/tiles/logistics-1.webp',
      '/images/industries/tiles/logistics-2.webp',
      '/images/industries/tiles/logistics-3.webp',
      '/images/industries/tiles/logistics-4.webp',
      '/images/industries/tiles/logistics-5.webp',
    ],
  },
  'real-estate': {
    hero: '/insights/business-web-platform.webp',
    showcase: '/images/industries/real-estate-dashboard.webp',
    tiles: [
      '/images/industries/tiles/real-estate-1.webp',
      '/images/industries/tiles/real-estate-2.webp',
      '/images/industries/tiles/real-estate-3.webp',
      '/images/industries/tiles/real-estate-4.webp',
      '/images/industries/tiles/real-estate-5.webp',
    ],
  },
  staffing: {
    hero: '/images/projects/vetancore-dashboard.webp',
    showcase: '/images/industries/staffing-dashboard.webp',
    tiles: [
      '/images/industries/tiles/staffing-1.webp',
      '/images/industries/tiles/staffing-2.webp',
      '/images/industries/tiles/staffing-3.webp',
      '/images/industries/tiles/staffing-4.webp',
      '/images/industries/tiles/staffing-5.webp',
    ],
  },
  education: {
    hero: '/insights/generative-ai-dev.webp',
    showcase: '/images/industries/education-dashboard.webp',
    tiles: [
      '/images/industries/tiles/education-1.webp',
      '/images/industries/tiles/education-2.webp',
      '/images/industries/tiles/education-3.webp',
      '/images/industries/tiles/education-4.webp',
      '/images/industries/tiles/education-5.webp',
    ],
  },
  retail: {
    hero: '/assets/img/testimonials/case_study_2.webp',
    showcase: '/images/industries/retail-dashboard.webp',
    tiles: [
      '/images/industries/tiles/retail-1.webp',
      '/images/industries/tiles/retail-2.webp',
      '/images/industries/tiles/retail-3.webp',
      '/images/industries/tiles/retail-4.webp',
      '/images/industries/tiles/retail-5.webp',
    ],
  },
  marketplace: {
    hero: '/insights/multi-tenant-saas.webp',
    showcase: '/images/industries/marketplace-dashboard.webp',
    tiles: [
      '/images/industries/tiles/marketplace-1.webp',
      '/images/industries/tiles/marketplace-2.webp',
      '/images/industries/tiles/marketplace-3.webp',
      '/images/industries/tiles/marketplace-4.webp',
      '/images/industries/tiles/marketplace-5.webp',
    ],
  },
  sports: {
    hero: '/pillars/data-ai.webp',
    showcase: '/images/industries/sports-dashboard.webp',
    tiles: [
      '/images/industries/tiles/sports-1.webp',
      '/images/industries/tiles/sports-2.webp',
      '/images/industries/tiles/sports-3.webp',
      '/images/industries/tiles/sports-4.webp',
      '/images/industries/tiles/sports-5.webp',
    ],
  },
  'food-and-restaurant': {
    hero: '/assets/img/testimonials/case_study_2.webp',
    showcase: '/images/industries/food-and-restaurant-dashboard.webp',
    tiles: [
      '/images/industries/tiles/food-and-restaurant-1.webp',
      '/images/industries/tiles/food-and-restaurant-2.webp',
      '/images/industries/tiles/food-and-restaurant-3.webp',
      '/images/industries/tiles/food-and-restaurant-4.webp',
      '/images/industries/tiles/food-and-restaurant-5.webp',
    ],
  },
  'travel-and-hospitality': {
    hero: '/pillars/digital-transformation.webp',
    showcase: '/images/industries/travel-and-hospitality-dashboard.webp',
    tiles: [
      '/images/industries/tiles/travel-and-hospitality-1.webp',
      '/images/industries/tiles/travel-and-hospitality-2.webp',
      '/images/industries/tiles/travel-and-hospitality-3.webp',
      '/images/industries/tiles/travel-and-hospitality-4.webp',
      '/images/industries/tiles/travel-and-hospitality-5.webp',
    ],
  },
  'on-demand': {
    hero: '/fullstack_hero_illustration.webp',
    showcase: '/images/industries/on-demand-dashboard.webp',
    tiles: [
      '/images/industries/tiles/on-demand-1.webp',
      '/images/industries/tiles/on-demand-2.webp',
      '/images/industries/tiles/on-demand-3.webp',
      '/images/industries/tiles/on-demand-4.webp',
      '/images/industries/tiles/on-demand-5.webp',
    ],
  },
  default: {
    hero: '/insights/business-web-platform.webp',
    showcase: '/why_us_dashboard.webp',
    tiles: [
      '/pillars/engineering.webp',
      '/insights/generative-ai-dev.webp',
      '/pillars/data-ai.webp',
      '/insights/multi-tenant-saas.webp',
      '/pillars/experience-design.webp',
    ],
  },
};

const DELIVERY_STAGES = [
  {
    step: 'STAGE 01',
    title: 'Discovery & Compliance',
    desc: 'Deep-dive workflow audit, regulatory mapping, and system architecture blueprints before code begins.',
  },
  {
    step: 'STAGE 02',
    title: 'UX Systems & Prototyping',
    desc: 'High-clarity interfaces, clinical/operational dashboards, and interactive prototypes built for real users.',
  },
  {
    step: 'STAGE 03',
    title: 'Iterative Engineering',
    desc: 'Weekly staging builds, API/EHR/ERP integrations, automated QA suites, and security hardening.',
  },
  {
    step: 'STAGE 04',
    title: 'Launch & SLA Care',
    desc: 'Zero-downtime cloud deployment, telemetry monitoring, and dedicated post-launch engineering support.',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Domain-first architecture',
    desc: 'Every platform is engineered around real operational workflows — eliminating manual handoffs and legacy bottlenecks.',
  },
  {
    num: '02',
    title: 'Security & compliance built in',
    desc: 'Role-based access control, AES-256 encryption, audit trails, and strict data governance from day one.',
  },
  {
    num: '03',
    title: 'Sub-second speed at scale',
    desc: 'Optimized React interfaces, resilient APIs, and CDN caching built to handle peak enterprise traffic smoothly.',
  },
  {
    num: '04',
    title: '100% source-code ownership',
    desc: 'Clean Git repositories, complete technical documentation, and zero vendor lock-in on your own cloud accounts.',
  },
];

export default function IndustryPage({ forcedSlug }) {
  const { slug: routeSlug } = useParams();
  const slug = forcedSlug || routeSlug;
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const cleanSlug = (slug || '').toLowerCase();
  const data = industryData[cleanSlug];

  if (!data) {
    return <NotFound />;
  }

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${data.name} Software Development Services`,
    "provider": {
      "@type": "Organization",
      "name": "NovaDesk",
      "url": "https://www.novadesk.site"
    },
    "description": data.subtitle,
    "keywords": data.keywords,
    "areaServed": "India, Global",
    "serviceType": `${data.name} Software Engineering`
  };

  return (
    <div className="page-wraper">
      <SEO 
        title={data.title}
        description={data.subtitle}
        keywords={data.keywords}
        url={`/industries/${cleanSlug}`}
        canonical={`https://www.novadesk.site/industries/${cleanSlug}`}
        schema={jsonLdSchema}
      />

      <style>{`
        .ind2-page {
          font-family: 'Plus Jakarta Sans', 'Space Grotesk', system-ui, sans-serif;
          color: #0A0A2E;
          background: #FFFFFF;
          overflow-x: hidden;
        }
        .ind2-container {
          max-width: 1520px;
          width: 100%;
          margin: 0 auto;
          padding: 0 44px;
          box-sizing: border-box;
        }
        .ind2-index-bar {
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
        .ind2-index-left { color: #2E29FF; }
        .ind2-index-right { color: #64748B; }
        .ind2-overline {
          display: block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #2E29FF;
        }
        .ind2-h2 {
          margin: 0;
          font-size: clamp(32px, 3.5vw, 50px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.025em;
          color: #0A0A2E;
        }
        .ind2-h2 span {
          background: linear-gradient(90deg, #2E29FF 0%, #6864FF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── 1. CONCEPT 3: FULL-BLEED CINEMATIC HERO + FLUENT BLUE OVERLAY ── */
        @keyframes ind2HeroKenBurns {
          0%, 100% { transform: scale(1.02); }
          50% { transform: scale(1.08); }
        }
        .ind2-hero {
          position: relative;
          min-height: 580px;
          padding: 142px 0 88px;
          color: #FFFFFF;
          overflow: hidden;
          background: #050817;
          display: flex;
          align-items: center;
        }
        .ind2-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          opacity: 0.92;
          animation: ind2HeroKenBurns 24s ease-in-out infinite;
          will-change: transform;
          pointer-events: none;
        }
        .ind2-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(5, 8, 25, 0.99) 0%,
            rgba(6, 10, 34, 0.96) 36%,
            rgba(7, 13, 46, 0.78) 52%,
            rgba(8, 16, 56, 0.22) 72%,
            rgba(8, 16, 56, 0.04) 100%
          );
          pointer-events: none;
          z-index: 1;
        }
        .ind2-hero::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(147, 168, 255, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 168, 255, 0.045) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: linear-gradient(90deg, black 0%, black 42%, transparent 70%);
          -webkit-mask-image: linear-gradient(90deg, black 0%, black 42%, transparent 70%);
          pointer-events: none;
          z-index: 1;
        }
        .ind2-hero-inner {
          position: relative;
          z-index: 2;
          max-width: 820px;
        }
        .ind2-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 7px 16px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.24);
          backdrop-filter: blur(8px);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C7D2FE;
        }
        .ind2-h1 {
          margin: 20px 0 0;
          font-size: clamp(36px, 4.6vw, 64px);
          font-weight: 800;
          line-height: 1.07;
          letter-spacing: -0.03em;
          color: #FFFFFF;
        }
        .ind2-sub {
          margin: 20px 0 0;
          max-width: 680px;
          font-size: clamp(17px, 1.4vw, 20px);
          line-height: 1.62;
          color: rgba(235, 240, 255, 0.88);
        }
        .ind2-cta-row {
          margin-top: 34px;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }
        .ind2-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 9999px;
          background: #2E29FF;
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 14px 30px rgba(46, 41, 255, 0.42);
          transition: transform 0.22s ease, background 0.22s ease;
        }
        .ind2-btn-primary:hover {
          transform: translateY(-2px);
          background: #413DFF;
        }
        .ind2-btn-sec {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 26px;
          border-radius: 9999px;
          background: rgba(12, 18, 48, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.26);
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          backdrop-filter: blur(8px);
          transition: transform 0.22s ease, background 0.22s ease;
        }
        .ind2-btn-sec:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.14);
        }

        /* ── HERO BOTTOM ROYAL-BLUE TICKER ── */
        @keyframes ind2TickerScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .ind2-ticker-wrap {
          background: #2E29FF;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
          border-bottom: 1px solid rgba(255, 255, 255, 0.16);
          padding: 14px 0;
          overflow: hidden;
          position: relative;
        }
        .ind2-ticker-track {
          display: flex;
          width: max-content;
          animation: ind2TickerScroll 28s linear infinite;
          will-change: transform;
        }
        .ind2-ticker-wrap:hover .ind2-ticker-track {
          animation-play-state: paused;
        }
        .ind2-ticker-group {
          display: flex;
          align-items: center;
          gap: 36px;
          padding-right: 36px;
          white-space: nowrap;
        }
        .ind2-ticker-item {
          display: inline-flex;
          align-items: center;
          gap: 36px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #FFFFFF;
        }
        .ind2-ticker-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          display: inline-block;
        }

        /* ── 2. CONCEPT 3: 5-TILE STAGGERED AFTERNOW PHOTO COLLAGE ── */
        .ind2-collage-sec {
          background: #FFFFFF;
          padding: 80px 0 92px;
        }
        .ind2-sec-head {
          margin-top: 38px;
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          gap: 44px;
          align-items: end;
        }
        .ind2-sec-desc {
          margin: 0;
          font-size: 17px;
          line-height: 1.68;
          color: #475569;
        }
        .ind2-collage-grid {
          margin-top: 46px;
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: 22px;
        }
        .ind2-tile {
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          background: #09123B;
          min-height: 330px;
          border: 1px solid #DCE3F5;
          box-shadow: 0 14px 36px rgba(10, 10, 46, 0.06);
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
        }
        .ind2-tile--0 { grid-column: span 7; min-height: 360px; }
        .ind2-tile--1 { grid-column: span 5; min-height: 360px; }
        .ind2-tile--2 { grid-column: span 4; }
        .ind2-tile--3 { grid-column: span 4; }
        .ind2-tile--4 { grid-column: span 4; }
        .ind2-tile:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 52px rgba(46, 41, 255, 0.16);
        }
        .ind2-tile-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .ind2-tile:hover .ind2-tile-img {
          transform: scale(1.09);
        }
        .ind2-tile-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(5, 10, 34, 0.15) 0%,
            rgba(6, 12, 42, 0.56) 48%,
            rgba(5, 9, 32, 0.94) 100%
          );
          z-index: 1;
        }
        .ind2-tile-body {
          position: relative;
          z-index: 2;
          height: 100%;
          padding: 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }
        .ind2-tile-num {
          align-self: flex-start;
          padding: 5px 12px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(8px);
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #FFFFFF;
        }
        .ind2-tile-title {
          margin: 0 0 8px;
          font-size: 22px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
        }
        .ind2-tile-desc {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.58;
          color: rgba(226, 232, 255, 0.88);
        }

        /* ── 3. CONCEPT 4: PRECISION SYSTEMS BUILT FOR SCALE (#F0F4FF) ── */
        .ind2-showcase-sec {
          background: #F0F4FF;
          padding: 84px 0 92px;
          border-top: 1px solid #DCE3F5;
          border-bottom: 1px solid #DCE3F5;
        }
        .ind2-browser-frame {
          margin-top: 44px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #CBD5E1;
          background: #0A1130;
          box-shadow: 0 28px 70px rgba(10, 10, 46, 0.14);
        }
        .ind2-browser-top {
          height: 40px;
          background: #0A1130;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ind2-browser-dots {
          display: flex;
          gap: 7px;
        }
        .ind2-browser-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.25);
        }
        .ind2-browser-dots span:nth-child(1) { background: #FF5F56; }
        .ind2-browser-dots span:nth-child(2) { background: #FFBD2E; }
        .ind2-browser-dots span:nth-child(3) { background: #27C93F; }
        .ind2-browser-label {
          font-size: 12px;
          font-weight: 600;
          color: #93A8FF;
        }
        .ind2-browser-media {
          background: #FFFFFF;
          line-height: 0;
          overflow: hidden;
        }
        .ind2-browser-media img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ind2-browser-frame:hover .ind2-browser-media img {
          transform: scale(1.02);
        }
        .ind2-kpi-strip {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }
        .ind2-kpi-cell {
          text-align: center;
          padding: 20px 16px;
          border-radius: 14px;
          background: #FFFFFF;
          border: 1px solid #DCE3F5;
        }
        .ind2-kpi-num {
          font-size: clamp(26px, 2.5vw, 34px);
          font-weight: 800;
          color: #2E29FF;
          line-height: 1.15;
        }
        .ind2-kpi-lbl {
          margin-top: 6px;
          font-size: 13.5px;
          font-weight: 600;
          color: #475569;
        }

        /* ── 4. CONCEPT 3: WHY LEADERS CHOOSE NOVADESK (DARK GLOW MESH) ── */
        @keyframes ind2GlowDriftA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(55px, 35px, 0) scale(1.12); }
        }
        @keyframes ind2GlowDriftB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1.05); }
          50% { transform: translate3d(-50px, -35px, 0) scale(0.94); }
        }
        .ind2-why-sec {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #070D2C 0%, #0D1852 50%, #081038 100%);
          padding: 88px 0;
          color: #FFFFFF;
        }
        .ind2-glow-a,
        .ind2-glow-b {
          position: absolute;
          border-radius: 50%;
          filter: blur(72px);
          pointer-events: none;
          will-change: transform;
          z-index: 0;
        }
        .ind2-glow-a {
          top: -120px;
          left: -80px;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(46, 41, 255, 0.44) 0%, transparent 72%);
          animation: ind2GlowDriftA 15s ease-in-out infinite;
        }
        .ind2-glow-b {
          bottom: -140px;
          right: -80px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(46, 41, 255, 0.22) 50%, transparent 75%);
          animation: ind2GlowDriftB 18s ease-in-out infinite;
        }
        .ind2-why-sec .ind2-container {
          position: relative;
          z-index: 2;
        }
        .ind2-why-sec .ind2-index-bar { border-bottom-color: rgba(255, 255, 255, 0.14); }
        .ind2-why-sec .ind2-index-left { color: #93A8FF; }
        .ind2-why-sec .ind2-index-right { color: rgba(207, 218, 255, 0.72); }
        .ind2-why-sec .ind2-h2 { color: #FFFFFF; }
        .ind2-why-sec .ind2-h2 span {
          background: linear-gradient(90deg, #93A8FF 0%, #60A5FA 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .ind2-why-sec .ind2-sec-desc { color: rgba(226, 232, 255, 0.82); }
        .ind2-principles-list {
          margin-top: 48px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
        }
        .ind2-principle-row {
          display: grid;
          grid-template-columns: minmax(0, 2fr) minmax(0, 4fr) minmax(0, 6fr);
          gap: 32px;
          align-items: baseline;
          padding: 30px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }
        .ind2-principle-num {
          font-size: clamp(28px, 2.8vw, 38px);
          font-weight: 800;
          color: #93A8FF;
        }
        .ind2-principle-title {
          margin: 0;
          font-size: clamp(20px, 1.8vw, 24px);
          font-weight: 700;
          color: #FFFFFF;
        }
        .ind2-principle-desc {
          margin: 0;
          font-size: 16.5px;
          line-height: 1.68;
          color: rgba(226, 232, 255, 0.82);
        }

        /* ── 5. CONCEPT 1: HOW WE DELIVER (4-STAGE TIMELINE) + FAQ (#FFFFFF) ── */
        .ind2-deliver-sec {
          background: #FFFFFF;
          padding: 88px 0 72px;
        }
        .ind2-timeline {
          margin-top: 52px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 32px;
          border-top: 2px solid #DCE3F5;
          padding-top: 34px;
        }
        .ind2-timeline-step {
          position: relative;
        }
        .ind2-timeline-dot {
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
        .ind2-timeline-step h3 {
          margin: 10px 0 0;
          font-size: 21px;
          font-weight: 700;
          color: #0A0A2E;
        }
        .ind2-timeline-step p {
          margin: 10px 0 0;
          font-size: 15.5px;
          line-height: 1.66;
          color: #475569;
        }
        .ind2-faq-wrap {
          margin-top: 68px;
          padding-top: 52px;
          border-top: 1px solid #E2E8F0;
        }

        @media (max-width: 1080px) {
          .ind2-container { padding: 0 24px; }
          .ind2-sec-head { grid-template-columns: 1fr; gap: 18px; }
          .ind2-tile--0, .ind2-tile--1, .ind2-tile--2, .ind2-tile--3, .ind2-tile--4 { grid-column: span 6; min-height: 300px; }
          .ind2-tile--4 { grid-column: span 12; }
          .ind2-kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ind2-timeline {
            grid-template-columns: 1fr;
            border-top: none;
            border-left: 2px solid #DCE3F5;
            padding-top: 0;
            padding-left: 26px;
            gap: 28px;
          }
          .ind2-timeline-dot { top: 4px; left: -34px; }
        }
        @media (max-width: 720px) {
          .ind2-container { padding: 0 18px; }
          .ind2-hero { min-height: auto; padding: 112px 0 56px; }
          .ind2-hero-overlay {
            background: linear-gradient(180deg, rgba(5, 8, 26, 0.92) 0%, rgba(11, 21, 78, 0.88) 55%, rgba(27, 21, 212, 0.78) 100%);
          }
          .ind2-cta-row a { width: 100%; justify-content: center; }
          .ind2-collage-sec,
          .ind2-showcase-sec,
          .ind2-why-sec,
          .ind2-deliver-sec { padding: 56px 0; }
          .ind2-index-bar { flex-direction: column; align-items: flex-start; gap: 6px; }
          .ind2-collage-grid { grid-template-columns: 1fr; gap: 16px; }
          .ind2-tile--0, .ind2-tile--1, .ind2-tile--2, .ind2-tile--3, .ind2-tile--4 {
            grid-column: span 1;
            min-height: 270px;
          }
          .ind2-kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .ind2-principle-row { grid-template-columns: 1fr; gap: 8px; padding: 22px 0; }
        }
      `}</style>

      {(() => {
        const visualSet = INDUSTRY_VISUALS[cleanSlug] || INDUSTRY_VISUALS.default;
        const collageTiles = [
          ...data.solutions.map((sol, idx) => ({
            num: `0${idx + 1}`,
            title: sol.title,
            desc: sol.desc,
            img: visualSet.tiles[idx % visualSet.tiles.length],
          })),
          {
            num: '05',
            title: `${data.name} Security, Scale & SLA`,
            desc: `End-to-end encrypted cloud architecture, audit logging, and 99.99% uptime engineered specifically for ${data.name.toLowerCase()} teams.`,
            img: visualSet.tiles[4 % visualSet.tiles.length],
          },
        ];

        const kpiMetrics =
          data.metrics.length >= 4
            ? data.metrics.slice(0, 4)
            : [...data.metrics, { num: '100%', lbl: 'Source-Code Ownership' }];

        const tickerItems =
          Array.isArray(data.ticker) && data.ticker.length > 0
            ? data.ticker
            : [
                `${data.name.toUpperCase()} PLATFORMS`,
                'CLOUD ARCHITECTURE',
                'AI AUTOMATION',
                '100% CODE OWNERSHIP',
                '99.99% UPTIME SLA',
                'DIRECT ENGINEERING',
              ];

        return (
          <div className="ind2-page">
            {/* ── 1. CONCEPT 3: FULL-BLEED RIGHT-BLENDED CINEMATIC HERO ── */}
            <section className="ind2-hero">
              <img
                src={visualSet.hero}
                alt={`${data.name} Software Engineering`}
                className="ind2-hero-bg"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="ind2-hero-overlay" aria-hidden="true" />
              <div className="ind2-container" style={{ position: 'relative', zIndex: 2 }}>
                <div className="ind2-hero-inner">
                  <div className="ind2-badge">
                    <span>✦</span> {data.badge}
                  </div>
                  <h1 className="ind2-h1">{data.h1}</h1>
                  <p className="ind2-sub">{data.subtitle}</p>
                  <div className="ind2-cta-row">
                    <Link to="/get-a-free-quote" className="ind2-btn-primary">
                      Start Your Project →
                    </Link>
                    <a href="#capabilities" className="ind2-btn-sec">
                      Explore Capabilities ↓
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* ── 1.5 ROYAL-BLUE INFINITE TICKER ── */}
            <section className="ind2-ticker-wrap" aria-label={`${data.name} capabilities ticker`}>
              <div className="ind2-ticker-track">
                {[0, 1, 2].map((dupIdx) => (
                  <div key={dupIdx} className="ind2-ticker-group" aria-hidden={dupIdx > 0}>
                    {tickerItems.map((label) => (
                      <span key={`${dupIdx}-${label}`} className="ind2-ticker-item">
                        <span>{label}</span>
                        <span className="ind2-ticker-dot" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* ── 2. CONCEPT 3: 5-TILE STAGGERED AFTERNOW PHOTO COLLAGE ── */}
            <section className="ind2-collage-sec" id="capabilities">
              <div className="ind2-container">
                <div className="ind2-index-bar">
                  <span className="ind2-index-left">CORE CAPABILITIES</span>
                  <span className="ind2-index-right">TAILORED FOR {data.name.toUpperCase()}</span>
                </div>

                <div className="ind2-sec-head">
                  <h2 className="ind2-h2">
                    Tailored Software Solutions for <span>{data.name}.</span>
                  </h2>
                  <p className="ind2-sec-desc">{data.overview}</p>
                </div>

                <div className="ind2-collage-grid">
                  {collageTiles.map((tile, idx) => (
                    <article key={tile.num} className={`ind2-tile ind2-tile--${idx}`}>
                      <img
                        src={tile.img}
                        alt={tile.title}
                        className="ind2-tile-img"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="ind2-tile-overlay" aria-hidden="true" />
                      <div className="ind2-tile-body">
                        <span className="ind2-tile-num">{tile.num}</span>
                        <div>
                          <h3 className="ind2-tile-title">{tile.title}</h3>
                          <p className="ind2-tile-desc">{tile.desc}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 3. CONCEPT 4: PRECISION SYSTEMS BUILT FOR SCALE ── */}
            <section className="ind2-showcase-sec">
              <div className="ind2-container">
                <div className="ind2-sec-head" style={{ marginTop: 0 }}>
                  <h2 className="ind2-h2">
                    Precision {cleanSlug === 'healthcare' ? 'Clinical' : data.name} Systems{' '}
                    <span>Built for Scale.</span>
                  </h2>
                  <p className="ind2-sec-desc">
                    Live operational visibility, encrypted integrations, and sub-second dashboards built around your {data.name.toLowerCase()} workflows.
                  </p>
                </div>

                <div className="ind2-browser-frame">
                  <div className="ind2-browser-top">
                    <div className="ind2-browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="ind2-browser-label">
                      NovaDesk {data.name} Operations Suite
                    </span>
                  </div>
                  <div className="ind2-browser-media">
                    <img
                      src={visualSet.showcase}
                      alt={`${data.name} Operations Dashboard`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div className="ind2-kpi-strip">
                  {kpiMetrics.map((m, idx) => (
                    <div key={idx} className="ind2-kpi-cell">
                      <div className="ind2-kpi-num">{m.num}</div>
                      <div className="ind2-kpi-lbl">{m.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 4. CONCEPT 3: WHY LEADERS CHOOSE NOVADESK (DARK GLOW MESH) ── */}
            <section className="ind2-why-sec">
              <div className="ind2-glow-a" aria-hidden="true" />
              <div className="ind2-glow-b" aria-hidden="true" />
              <div className="ind2-container">
                <div className="ind2-index-bar">
                  <span className="ind2-index-left">WHY NOVADESK</span>
                  <span className="ind2-index-right">FOUR ENGINEERING PRINCIPLES</span>
                </div>

                <div className="ind2-sec-head">
                  <h2 className="ind2-h2">
                    Why {data.name} Leaders <span>Choose NovaDesk.</span>
                  </h2>
                  <p className="ind2-sec-desc">
                    Direct founder-led engineering, verifiable security standards, and zero middleman overhead from kickoff to launch.
                  </p>
                </div>

                <div className="ind2-principles-list">
                  {PRINCIPLES.map((p) => (
                    <div key={p.num} className="ind2-principle-row">
                      <div className="ind2-principle-num">{p.num}</div>
                      <h3 className="ind2-principle-title">{p.title}</h3>
                      <p className="ind2-principle-desc">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 5. CONCEPT 1: HOW WE DELIVER + FAQ ── */}
            <section className="ind2-deliver-sec">
              <div className="ind2-container">
                <div className="ind2-index-bar">
                  <span className="ind2-index-left">HOW WE DELIVER</span>
                  <span className="ind2-index-right">FOUR-STAGE {data.name.toUpperCase()} LIFECYCLE</span>
                </div>

                <div className="ind2-sec-head">
                  <h2 className="ind2-h2">
                    How we deliver <span>{data.name.toLowerCase()} platforms.</span>
                  </h2>
                  <p className="ind2-sec-desc">
                    Weekly live staging demos, transparent milestones, and production-hardened launches with zero guesswork.
                  </p>
                </div>

                <div className="ind2-timeline">
                  {DELIVERY_STAGES.map((st) => (
                    <div key={st.step} className="ind2-timeline-step">
                      <span className="ind2-timeline-dot" aria-hidden="true" />
                      <span className="ind2-overline">{st.step}</span>
                      <h3>{st.title}</h3>
                      <p>{st.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="ind2-faq-wrap">
                  <FaqSection
                    title={`Got Questions About Our ${data.name} Software?`}
                    faqs={data.faqs}
                    variant={`industry-${slug}`}
                  />
                </div>
              </div>
            </section>
          </div>
        );
      })()}
    </div>
  );
}

