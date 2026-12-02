import React from 'react';
import { MessageCircle, Phone, ArrowDown, CheckCircle2 } from 'lucide-react';

export const Hero = ({ onExploreClick, onCallClick }) => {
  return (
    <section style={{
      position: 'relative',
      background: '#ffffff',
      color: '#111827',
      padding: '28px 0 85px',
      overflow: 'hidden',
    }}>
      {/* Decorative subtle ambient background glows */}
      <div className="ambient-glow-1" style={{
        position: 'absolute',
        top: '-15%',
        right: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />
      <div className="ambient-glow-2" style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245, 158, 11, 0.06) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Top Tagline from Poster */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '22px' }} className="hero-top-tagline-wrap">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            backdropFilter: 'blur(8px)',
            borderRadius: 'var(--radius-full)',
            padding: '8px 24px',
            fontSize: '0.85rem',
            fontWeight: 800,
            letterSpacing: '0.15em',
            color: '#065f46',
            textTransform: 'uppercase',
            boxShadow: '0 2px 10px rgba(6, 95, 70, 0.06)'
          }}>
            <span>NATURAL</span>
            <span style={{ color: '#d97706' }}>|</span>
            <span>PURE</span>
            <span style={{ color: '#d97706' }}>|</span>
            <span>TRUSTED</span>
          </div>
        </div>

        {/* Main Grid: Left Headline & Badges, Right Rooster Showcase */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '48px',
          alignItems: 'center',
        }} className="hero-grid">
          
          {/* Left Column */}
          <div>
            <h1 className="hero-main-title" style={{
              fontSize: 'clamp(2rem, 5.5vw, 4.2rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.02em',
              lineHeight: 1.08,
              marginBottom: '18px',
            }}>
              KADAKNATH & DESI <br />
              <span style={{
                background: 'linear-gradient(90deg, #059669 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                CHICKEN FARM
              </span>
            </h1>

            {/* Ribbon Badge from Poster */}
            <div 
              className="shimmer-badge hero-ribbon-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'linear-gradient(90deg, #059669 0%, #047857 100%)',
                color: '#ffffff',
                padding: '9px 18px',
                borderRadius: '6px',
                fontWeight: 800,
                fontSize: 'clamp(0.78rem, 2.2vw, 0.95rem)',
                letterSpacing: '0.05em',
                marginBottom: '20px',
                boxShadow: '0 4px 14px rgba(5, 150, 105, 0.25)',
                borderLeft: '4px solid #f59e0b',
                maxWidth: '100%',
              }}
            >
              <span>➔ HEALTHY FAMILY, HAPPY LIFE ➔</span>
            </div>

            <p className="hero-intro-desc" style={{
              fontSize: 'clamp(0.98rem, 2.2vw, 1.15rem)',
              color: '#1f2937',
              lineHeight: 1.65,
              fontWeight: 500,
              marginBottom: '32px',
              maxWidth: '560px',
            }}>
              Original GI-Tagged pure Kadaknath black meat and farm-fresh desi roosters. 
              Organically nurtured in Gurugram with 100% natural feed, zero antibiotics, and zero hormone injections.
            </p>

            {/* 4 Trust Badges Directly from Poster */}
            <div className="hero-guarantee-card" style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 'var(--radius-lg)',
              padding: '20px',
              marginBottom: '36px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
            }}>
              <div style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#b45309',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}>
                Our Natural Guarantee:
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                gap: '12px',
              }} className="hero-guarantee-grid">
                <div style={trustBadgeBox} className="hero-trust-badge">
                  <div style={badgeIconCircle}>🌱</div>
                  <strong style={{ fontSize: '0.82rem', color: '#111827' }}>100%</strong>
                  <span style={{ fontSize: '0.72rem', color: '#4b5563', fontWeight: 600 }}>NATURAL FEED</span>
                </div>

                <div style={trustBadgeBox} className="hero-trust-badge">
                  <div style={badgeIconCircle}>⚗️</div>
                  <strong style={{ fontSize: '0.82rem', color: '#111827' }}>NO HARMFUL</strong>
                  <span style={{ fontSize: '0.72rem', color: '#4b5563', fontWeight: 600 }}>CHEMICALS</span>
                </div>

                <div style={trustBadgeBox} className="hero-trust-badge">
                  <div style={badgeIconCircle}>💉</div>
                  <strong style={{ fontSize: '0.82rem', color: '#111827' }}>NO ADDED</strong>
                  <span style={{ fontSize: '0.72rem', color: '#4b5563', fontWeight: 600 }}>HORMONES</span>
                </div>

                <div style={trustBadgeBox} className="hero-trust-badge">
                  <div style={badgeIconCircle}>💊</div>
                  <strong style={{ fontSize: '0.82rem', color: '#111827' }}>NO UNNECESSARY</strong>
                  <span style={{ fontSize: '0.72rem', color: '#4b5563', fontWeight: 600 }}>ANTIBIOTICS</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }} className="hero-action-buttons">
              <a
                href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20am%20interested%20in%20ordering%20Kadaknath%20or%20desi%20chicken."
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-lg pulse-glow"
              >
                <MessageCircle size={22} />
                <span>WhatsApp Order (9773757129)</span>
              </a>

              <a
                href="tel:+919773757129"
                onClick={onCallClick}
                className="btn btn-accent btn-lg"
                title="Call Farm Hotline: +91 9773757129"
                style={{ cursor: 'pointer' }}
              >
                <Phone size={20} />
                <span>Call Hotline</span>
              </a>

              <button
                onClick={onExploreClick}
                className="btn btn-outline btn-lg"
                style={{
                  borderColor: '#065f46',
                  color: '#065f46',
                  fontWeight: 700,
                  backgroundColor: '#ffffff',
                }}
              >
                <ArrowDown size={18} />
                <span>View Products</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Poster Card & Kadaknath Picture */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', marginTop: '-65px' }} className="hero-image-col">
            <div 
              className="hero-rooster-card"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '480px',
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 20px 45px rgba(6, 95, 70, 0.16), 0 4px 15px rgba(0, 0, 0, 0.08)',
                border: '3px solid #10b981',
                background: '#ffffff',
                transform: 'none',
                animation: 'none',
              }}
            >
              <img
                src="/images/kadaknath-rooster-real.jpg"
                alt="Original Kadaknath Black Rooster"
                className="hero-rooster-img"
                style={{
                  width: '100%',
                  height: '560px',
                  objectFit: 'cover',
                  objectPosition: 'center 18%',
                  display: 'block',
                  animation: 'none',
                  transform: 'none',
                }}
              />

              {/* 100% Farm Fresh Badge (Matches Flyer Top Right Circle) */}
              <div 
                className="hero-float-badge"
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '94px',
                  height: '94px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
                  border: '3px solid #34d399',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  color: '#ffffff',
                  padding: '4px',
                  animation: 'none',
                  transform: 'none',
                }}
              >
                <span className="badge-fresh" style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.08em', color: '#a7f3d0' }}>
                  FARM FRESH
                </span>
                <span className="badge-100" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fcd34d', lineHeight: 1.1 }}>
                  100%
                </span>
                <span className="badge-natural" style={{ fontSize: '0.62rem', fontWeight: 800, color: '#ffffff' }}>
                  NATURAL
                </span>
              </div>

              {/* Bottom Card Ribbon */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)',
                padding: '24px 20px 16px',
              }}>
                <div style={{
                  display: 'inline-block',
                  background: '#f59e0b',
                  color: '#111827',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  marginBottom: '6px',
                }}>
                  PURE DESI BREED • RAISED WITH CARE
                </div>
                <h2 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 700, margin: 0 }}>
                  GI-Tagged Pure Kadaknath Rooster
                </h2>
                <p style={{ fontSize: '0.82rem', color: '#d1d5db', margin: '4px 0 0' }}>
                  Known as "Kali Masi" • High Melanin & Iron Superfood
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner Strip from Poster */}
        <div 
          className="hero-bottom-strip"
          style={{
            marginTop: '60px',
            background: '#f9fafb',
            border: '1px solid #e5e7eb',
            borderRadius: '16px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontSize: '0.92rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>Natural Herbal Feed</span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontSize: '0.92rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>Farm Fresh Eggs Daily</span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontSize: '0.92rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>Healthy Family, Happy Life</span>
            </span>
          </div>

          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            color: '#065f46',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span>🌱 GOOD FOOD, GOOD HEALTH, GOOD LIFE 🌱</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero-trust-badge {
          transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .hero-trust-badge:hover {
          transform: translateY(-4px);
          background: #ffffff !important;
          border-color: #059669 !important;
          box-shadow: 0 6px 16px rgba(5, 150, 105, 0.15) !important;
        }
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .hero-image-col {
            margin-top: 10px !important;
          }
          .hero-rooster-card {
            max-width: 440px !important;
            margin: 0 auto;
          }
          .hero-rooster-img {
            height: clamp(320px, 46vw, 480px) !important;
          }
          .hero-bottom-strip {
            margin-top: 36px !important;
            flex-direction: column !important;
            gap: 16px !important;
            text-align: center;
            justify-content: center !important;
          }
        }
        @media (max-width: 600px) {
          .hero-top-tagline-wrap {
            display: none !important;
          }
          .hero-main-title {
            font-size: 1.65rem !important;
            line-height: 1.15 !important;
            margin-bottom: 8px !important;
          }
          .hero-ribbon-badge {
            padding: 5px 10px !important;
            font-size: 0.7rem !important;
            margin-bottom: 12px !important;
          }
          .hero-intro-desc {
            font-size: 0.8rem !important;
            line-height: 1.45 !important;
            margin-bottom: 14px !important;
          }
          .hero-guarantee-card {
            padding: 10px !important;
            margin-bottom: 16px !important;
            border-radius: 12px !important;
          }
          .hero-action-buttons {
            flex-direction: column !important;
            width: 100% !important;
            gap: 8px !important;
          }
          .hero-action-buttons a,
          .hero-action-buttons button {
            width: 100% !important;
            justify-content: center !important;
            font-size: 0.82rem !important;
            padding: 10px 14px !important;
            min-height: 38px !important;
          }
          .hero-guarantee-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 6px !important;
          }
          .hero-trust-badge {
            padding: 6px 4px !important;
            border-radius: 8px !important;
          }
          .hero-trust-badge div {
            font-size: 1rem !important;
            margin-bottom: 0 !important;
          }
          .hero-trust-badge strong {
            font-size: 0.72rem !important;
          }
          .hero-trust-badge span {
            font-size: 0.62rem !important;
          }
          .hero-float-badge {
            display: none !important;
          }
          .hero-rooster-img {
            height: 230px !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};

const trustBadgeBox = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
  padding: '12px 8px',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '3px',
  cursor: 'default',
  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
};

const badgeIconCircle = {
  fontSize: '1.4rem',
  marginBottom: '2px',
};
