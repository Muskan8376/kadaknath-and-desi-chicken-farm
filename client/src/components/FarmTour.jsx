import React from 'react';
import { Sun, Droplet, Sprout, ShieldCheck, CheckCircle2, MessageCircle } from 'lucide-react';

export const FarmTour = ({ onNavigateToGallery }) => {
  return (
    <section id="farm-tour" style={{
      padding: '85px 0',
      background: '#f8faf8',
    }}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <Sprout size={16} color="#059669" />
            <span>OUR RAISING STANDARDS</span>
          </div>
          <h2 className="section-title">Ethical & Hygienic Farming in Gurugram</h2>
          <p className="section-description">
            We reject the cramped, artificial conditions of factory poultry. Our Kadaknath and Desi chickens 
            grow naturally under the Haryana sun with freedom to forage.
          </p>
        </div>

        {/* 4 Pillars of Ethical Farming */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
          gap: '24px',
          marginBottom: '56px',
        }}>
          {farmPillars.map((pillar, index) => (
            <div
              key={index}
              className={`reveal-on-scroll stagger-${index + 1}`}
              style={{
                background: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                border: '1px solid #e5e7eb',
                boxShadow: 'var(--shadow-sm)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 14px 28px rgba(6, 78, 59, 0.12)';
                e.currentTarget.style.borderColor = '#34d399';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            >
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                background: pillar.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '18px',
              }}>
                {pillar.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#064e3b', fontWeight: 700, marginBottom: '10px' }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: 1.6 }}>
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Live Farm Visit Invitation Banner */}
        <div 
          className="reveal-on-scroll farm-visit-banner"
          style={{
            background: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '28px 36px',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            boxShadow: '0 10px 25px rgba(6, 78, 59, 0.2)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fcd34d', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>
              <CheckCircle2 size={15} />
              <span>VISIT US 24/7 • TRANSPARENT LIVESTOCK INSPECTION</span>
            </div>
            <h4 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '2px 0 4px', color: '#ffffff' }}>
              Want to see our birds in person before buying?
            </h4>
            <p style={{ color: '#d1fae5', fontSize: '0.9rem', margin: 0, maxWidth: '640px' }}>
              Our farm is open 24/7 at <strong>Vill. Bandhwari, Gurugram</strong>. Customers, doctors, and commercial breeders are welcome to inspect our birds anytime.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }} className="farm-visit-banner-actions">
            {onNavigateToGallery && (
              <button
                onClick={onNavigateToGallery}
                style={{
                  padding: '12px 22px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255,255,255,0.15)',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  color: '#ffffff',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
              >
                <span>Explore Farm Gallery</span>
              </button>
            )}

            <a
              href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20saw%20your%20website%20and%20want%20to%20visit/order."
              target="_blank"
              rel="noreferrer"
              className="btn btn-accent"
              style={{ padding: '12px 24px', fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <MessageCircle size={18} />
              <span>Chat with Farm Manager</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .farm-visit-banner {
            padding: 22px 18px !important;
            flex-direction: column !important;
            text-align: center !important;
          }
          .farm-visit-banner-actions {
            width: 100% !important;
            flex-direction: column !important;
          }
          .farm-visit-banner-actions button,
          .farm-visit-banner-actions a {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
};

const farmPillars = [
  {
    title: '100% Herbal Natural Feed',
    description: 'Our birds feed on high-protein natural grain mixtures infused with neem leaves, turmeric, moringa, crushed maize, and freshwater spirulina.',
    icon: <Sprout size={24} color="#059669" />,
    bgColor: '#ecfdf5',
  },
  {
    title: 'Open Pasture Sunlight',
    description: 'Unlike factory cages, our birds spend hours daily in the outdoor pasture, developing strong muscular structure, natural stamina, and low subcutaneous fat.',
    icon: <Sun size={24} color="#d97706" />,
    bgColor: '#fef3c7',
  },
  {
    title: 'Zero Artificial Hormones',
    description: 'We do not rush growth. Kadaknath birds take 6 to 8 months to mature naturally, concentrating dense protein and authentic medicinal properties in every gram of meat.',
    icon: <ShieldCheck size={24} color="#0284c7" />,
    bgColor: '#e0f2fe',
  },
  {
    title: 'Purified Water & Clean Coops',
    description: 'Birds drink filtered water with organic apple cider vinegar and herbal decoctions for robust gut health, eliminating the need for prophylactic synthetic antibiotics.',
    icon: <Droplet size={24} color="#7c3aed" />,
    bgColor: '#f5f3ff',
  },
];
