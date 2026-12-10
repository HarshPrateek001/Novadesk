import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { trackEvent } from '../lib/analytics';

const CalendlyWidget = () => {
  useEffect(() => {
    // Add the Calendly script to the body when the component mounts
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    const handleCalendlyMessage = (e) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        trackEvent('schedule_consultation', { form_name: 'calendly_widget' });
      }
    };
    window.addEventListener('message', handleCalendlyMessage);

    return () => {
      window.removeEventListener('message', handleCalendlyMessage);
      // Clean up the script when the component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      className="calendly-inline-widget nd-calendly-widget"
      data-url="https://calendly.com/itsharshprateek/30min"
    />
  );
};

export default function ContactUs() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact NovaDesk",
    "description": "Get in touch with NovaDesk to discuss your tech requirements.",
    "url": "https://www.novadesk.site/contact-us"
  };

  return (
    <>
      <SEO 
        title="Contact Us"
        description="Schedule a free consultation or get in touch with our team to start building your next big idea."
        keywords="Contact Software Development Agency Kolkata, Hire Custom Software Developers Kolkata, Book Software Architecture Consultation Kolkata, AI Engineering Discovery Call Kolkata, Dedicated Engineering Team Inquiry Kolkata, NovaDesk Contact Kolkata"
        url="/contact-us"
        schema={contactSchema}
      />
      
      <style>{`
        .nd-contact-page {
          padding: 150px 0 96px;
          background-color: #f8fafc;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
          overflow-x: hidden;
        }
        .nd-contact-header {
          text-align: center;
          max-width: 800px;
          width: 100%;
          margin: 0 auto 40px;
          padding: 0 20px;
          box-sizing: border-box;
        }
        .nd-contact-title {
          font-size: clamp(30px, 4.5vw, 44px);
          font-weight: 800;
          color: #0b0f19;
          line-height: 1.18;
          margin: 0;
          letter-spacing: -0.02em;
        }
        .nd-contact-subtitle {
          font-size: 18px;
          color: #4B5563;
          margin: 16px 0 0;
          line-height: 1.6;
        }
        .nd-contact-container {
          width: 100%;
          max-width: 1060px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }
        .nd-contact-card {
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          border: 1px solid rgba(46, 41, 255, 0.08);
          width: 100%;
        }
        .nd-calendly-widget {
          width: 100%;
          min-width: 0;
          height: 700px;
        }
        .nd-contact-quote-banner {
          margin-top: 32px;
          background: #ffffff;
          border-radius: 16px;
          padding: 28px 32px;
          border: 1px solid rgba(46, 41, 255, 0.1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          box-sizing: border-box;
        }
        .nd-contact-quote-copy {
          text-align: left;
          flex: 1;
          min-width: 0;
        }
        .nd-contact-quote-copy h3 {
          font-size: 18px;
          font-weight: 800;
          color: #0b0f19;
          margin: 0 0 4px;
        }
        .nd-contact-quote-copy p {
          font-size: 14px;
          color: #64748b;
          margin: 0;
          line-height: 1.5;
        }
        .nd-contact-quote-btn {
          flex-shrink: 0;
          white-space: nowrap;
        }
        @media (max-width: 960px) {
          .nd-contact-page {
            padding: 124px 0 76px;
          }
          .nd-calendly-widget {
            height: 820px;
          }
        }
        @media (max-width: 640px) {
          .nd-contact-page {
            padding: 104px 0 56px;
          }
          .nd-contact-header {
            padding: 0 16px;
            margin-bottom: 24px;
          }
          .nd-contact-subtitle {
            font-size: 15.5px;
            margin-top: 12px;
          }
          .nd-contact-container {
            padding: 0 16px;
          }
          .nd-contact-card {
            border-radius: 14px;
          }
          .nd-calendly-widget {
            height: 920px;
          }
          .nd-contact-quote-banner {
            margin-top: 22px;
            padding: 22px 18px;
            border-radius: 14px;
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }
          .nd-contact-quote-copy {
            text-align: center;
          }
          .nd-contact-quote-copy h3 {
            font-size: 17px;
          }
          .nd-contact-quote-btn {
            width: 100%;
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>

      <div className="nd-contact-page">
        <div className="nd-contact-header">
          <h1 className="nd-contact-title">
            Let&apos;s Discuss Your <span style={{ color: '#2E29FF' }}>Project</span>
          </h1>
          <p className="nd-contact-subtitle">
            Pick a time that works for you. We&apos;ll hop on a quick, no-pressure call to talk about your requirements, technical architecture, and how NovaDesk can help.
          </p>
        </div>

        <div className="nd-contact-container">
          {/* Real Calendly Embed */}
          <div className="nd-contact-card">
            <CalendlyWidget />
          </div>

          {/* Secondary Quote Banner */}
          <div className="nd-contact-quote-banner">
            <div className="nd-contact-quote-copy">
              <h3>Prefer an itemized project estimate?</h3>
              <p>
                Fill out our quick 4-step quote request and get a detailed breakdown in 48h.
              </p>
            </div>
            <Link to="/get-a-free-quote" className="btn-primary nd-contact-quote-btn">
              Get a Free Quote ↗
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
