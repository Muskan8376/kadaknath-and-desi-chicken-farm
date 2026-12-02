import React, { useState } from 'react';
import { CheckCircle, Phone, MessageCircle, ShieldCheck, Sparkles, ZoomIn } from 'lucide-react';

export const PosterShowcase = ({ onCallClick }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section id="poster-view" style={{
      padding: '80px 0',
      background: 'linear-gradient(180deg, #f8faf8 0%, #eef5f0 100%)',
      position: 'relative',
    }}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <Sparkles size={16} color="#059669" />
            <span>OFFICIAL FARM PAMPHLET</span>
          </div>
          <h2 className="section-title">Verified Farm Poster & Direct Contact</h2>
          <p className="section-description">
            See our genuine farm leaflet as distributed across Gurugram. Every claim of 100% natural feed, 
            pure desi breed, and zero chemicals is strictly verified at our open-pasture farm.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '40px',
          alignItems: 'center',
          background: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          padding: '36px',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid rgba(6, 95, 70, 0.12)',
        }} className="poster-container reveal-on-scroll">
          
          {/* Left: Original Flyer Display */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div 
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.18)',
                cursor: 'pointer',
                border: '2px solid #065f46',
                maxWidth: '380px',
                width: '100%',
                transition: 'transform 0.3s ease',
              }}
              onClick={() => setIsZoomed(true)}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <img
                src="/images/farm-poster.jpg?v=3"
                alt="Kadaknath & Desi Chicken Farm Official Flyer"
                style={{ width: '100%', display: 'block', height: 'auto' }}
              />
              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'rgba(6, 78, 59, 0.85)',
                color: '#ffffff',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                backdropFilter: 'blur(6px)',
              }}>
                <ZoomIn size={14} />
                <span>Click to Expand</span>
              </div>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '10px' }}>
              Original Leaflet • Kadaknath &amp; Desi Chicken Farm
            </span>
          </div>

          {/* Right: Breakdown of Flyer Details */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              background: '#ecfdf5',
              color: '#065f46',
              fontWeight: 700,
              fontSize: '0.82rem',
              marginBottom: '16px',
            }}>
              <ShieldCheck size={16} color="#059669" />
              <span>OFFICIAL CONTACT VERIFIED</span>
            </div>

            <h3 style={{ fontSize: '1.8rem', color: '#064e3b', marginBottom: '12px', fontWeight: 800 }}>
              Order Hotline: 9773757129
            </h3>
            <p style={{ color: '#4b5563', fontSize: '1rem', marginBottom: '24px', lineHeight: 1.6 }}>
              You can call or WhatsApp our official number <strong>9773757129</strong> directly. 
              We take orders for live birds, freshly cleaned and dressed cuts, daily fresh egg trays, 
              and commercial poultry breeding stock.
            </p>

            {/* Flyer Key Highlights Box */}
            <div style={{
              background: '#f8faf8',
              borderRadius: 'var(--radius-md)',
              padding: '20px',
              border: '1px solid #e2e8e3',
              marginBottom: '28px',
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#13201a', marginBottom: '12px' }}>
                Key Highlights from the Leaflet:
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#374151' }}>
                  <CheckCircle size={17} color="#10b981" />
                  <span><strong>Natural Feed:</strong> Fed on herbal diet, greens, maize, and natural supplements.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#374151' }}>
                  <CheckCircle size={17} color="#10b981" />
                  <span><strong>Zero Antibiotics:</strong> Naturally resilient immunity without forced medical chemicals.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#374151' }}>
                  <CheckCircle size={17} color="#10b981" />
                  <span><strong>Hygienic & Ethical:</strong> Ample open space, sunlight, and clean water at all times.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#374151' }}>
                  <CheckCircle size={17} color="#10b981" />
                  <span><strong>Fast Delivery:</strong> Same-day dispatch across Gurugram, Delhi, and surrounding NCR.</span>
                </li>
              </ul>
            </div>

            {/* Call to Actions */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20saw%20your%20poster%20and%20want%20to%20order."
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp at 9773757129</span>
              </a>
              <a
                href="tel:+919773757129"
                onClick={onCallClick}
                className="btn btn-outline"
                title="Call Farm Director: +91 9773757129"
                style={{ cursor: 'pointer' }}
              >
                <Phone size={18} />
                <span>Call Farm Director</span>
              </a>
            </div>
          </div>
        </div>

        {/* Modal for full flyer view */}
        {isZoomed && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.85)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setIsZoomed(false)}
          >
            <div 
              style={{
                position: 'relative',
                maxWidth: '650px',
                width: '100%',
                maxHeight: '90vh',
                overflow: 'auto',
                borderRadius: '16px',
                background: '#000',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src="/images/farm-poster.jpg?v=3"
                alt="Enlarged Farm Poster"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <button
                onClick={() => setIsZoomed(false)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  fontSize: '18px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .poster-container {
            grid-template-columns: 1fr !important;
            padding: 24px !important;
            gap: 28px !important;
          }
        }
        @media (max-width: 480px) {
          .poster-container {
            padding: 16px 12px !important;
            border-radius: 18px !important;
          }
        }
      `}</style>
    </section>
  );
};
