import React from 'react';
import { Phone, MessageCircle, ShieldCheck } from 'lucide-react';

export const Footer = ({ onCallClick }) => {
  return (
    <footer style={{
      background: '#09120e',
      color: '#ffffff',
      padding: '70px 0 30px',
      borderTop: '3px solid #10b981',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr',
          gap: '40px',
          marginBottom: '50px',
        }} className="footer-grid">
          
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#0a0f0d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #10b981',
                flexShrink: 0,
              }}>
                <img
                  src="/images/kadaknath-rooster.jpg"
                  alt="Kadaknath Face Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '64% 18%',
                    transform: 'scale(1.25)',
                    display: 'block',
                  }}
                />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  KADAKNATH & DESI
                </h3>
                <span style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: 700, letterSpacing: '0.1em' }}>
                  CHICKEN FARM • 100% PURE
                </span>
              </div>
            </div>

            <p style={{ color: '#9ca3af', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Healthy Family, Happy Life. Dedicated to raising authentic GI-tagged Kadaknath black meat chickens 
              and pure desi country fowl using 100% organic natural feed without chemical intervention.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#34d399',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}>
              <ShieldCheck size={14} />
              <span>GI Tagged Native Breed Guarantee</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fcd34d', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Offerings
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <li><a href="#products" style={footerLink}>Kadaknath Rooster (Live)</a></li>
              <li><a href="#products" style={footerLink}>Desi Country Rooster</a></li>
              <li><a href="#products" style={footerLink}>Kadaknath Farm Eggs</a></li>
              <li><a href="#products" style={footerLink}>Clean Dressed Meat</a></li>
              <li><a href="#products" style={footerLink}>Day-Old Chicks (Hatchery)</a></li>
            </ul>
          </div>

          {/* Col 3: Delivery Areas */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fcd34d', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Delivery Hubs
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: '#9ca3af' }}>
              <li>Gurugram (All Sectors)</li>
              <li>DLF Phase 1, 2, 3, 4, 5</li>
              <li>Golf Course Rd & Extn</li>
              <li>Sohna Road Corridor</li>
              <li>South Delhi & Noida (By Slot)</li>
              <li>Pan-India (Eggs & Chicks)</li>
            </ul>
          </div>

          {/* Col 4: Contact & Order Hotline from Poster */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fcd34d', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Order & Inquiries
            </h4>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginBottom: '4px' }}>DIRECT PHONE / WHATSAPP:</div>
              <a 
                href="tel:+919773757129"
                onClick={onCallClick}
                title="Call Farm Hotline: +91 9773757129"
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 900,
                  color: '#34d399',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Phone size={20} />
                <span>+91 9773757129</span>
              </a>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5, marginBottom: '16px' }}>
              Farm Address: Vill. Bandhwari, Gurugram, Haryana - 122101.
            </p>

            <a
              href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm"
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ width: '100%' }}
            >
              <MessageCircle size={16} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Banner Strip from Flyer */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.84rem',
          color: '#9ca3af',
        }}>
          <div>
            © 2026 Kadaknath and Desi Chicken Farm. All rights reserved.
          </div>

          <div style={{
            color: '#fcd34d',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span>GOOD FOOD, GOOD HEALTH, GOOD LIFE</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};

const footerLink = {
  color: '#cbd5e1',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};
