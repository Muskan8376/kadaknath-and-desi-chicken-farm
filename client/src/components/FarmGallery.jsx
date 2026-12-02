import React, { useState } from 'react';
import { Camera, ZoomIn, X, MapPin, Sparkles, CheckCircle2, MessageCircle, ArrowLeft } from 'lucide-react';

export const FarmGallery = ({ onBackToHome }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      title: 'Kadaknath Flock in Open Farm Shed',
      category: 'Kadaknath Flock',
      image: '/images/farm-shed-run-flock.jpg',
      badge: 'Farm Shed',
    },
    {
      id: 2,
      title: 'Hygienic Ventilated Poultry Coop & Perches',
      category: 'Farm & Pasture',
      image: '/images/farm-ventilated-coop.jpg',
      badge: 'Hygienic Shelter',
    },
    {
      id: 3,
      title: 'Active Kadaknath Birds with Natural Feeders',
      category: 'Kadaknath Flock',
      image: '/images/kadaknath-indoor-flock.png',
      badge: 'Pure Breed Flock',
    },
    {
      id: 4,
      title: 'Kadaknath Farm Flock (Shed View)',
      category: 'Kadaknath Flock',
      image: '/images/kadaknath-farm-shed-flock.jpg',
      badge: 'Farm Flock',
    },
    {
      id: 5,
      title: 'Pure Kadaknath Alpha Rooster (Close-up Portrait)',
      category: 'Kadaknath Flock',
      image: '/images/kadaknath-portrait-closeup.png',
      badge: 'Pure Black',
    },
    {
      id: 6,
      title: 'Kadaknath Feeding in Farm Run',
      category: 'Kadaknath Flock',
      image: '/images/kadaknath-feeding-flock.jpg',
      badge: 'Natural Feeding',
    },
    {
      id: 8,
      title: 'Pure Kadaknath Breeding Pair in Farm Run',
      category: 'Kadaknath Flock',
      image: '/images/farm-kadaknath-pair.jpg',
      badge: 'Breeding Run',
    },
    {
      id: 11,
      title: 'Active Desi Flock in Farmyard',
      category: 'Desi Roosters',
      image: '/images/farm-flock-grazing.jpg',
      badge: 'Free-Range',
    },
    {
      id: 12,
      title: 'Kadaknath Birds in Brooding Shelter',
      category: 'Kadaknath Flock',
      image: '/images/farm-kadaknath-rooster.jpg',
      badge: 'Shelter House',
    },
    {
      id: 13,
      title: 'Daily Fresh Kadaknath Egg Collection',
      category: 'Fresh Eggs',
      image: '/images/kadaknath-eggs.jpg',
      badge: 'Fresh Eggs',
    },
  ];

  const categories = ['All', 'Kadaknath Flock', 'Desi Roosters', 'Farm & Pasture', 'Fresh Eggs'];

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section id="farm-gallery" style={{
      padding: '85px 0',
      background: 'linear-gradient(180deg, #f0f7f3 0%, #ffffff 100%)',
      position: 'relative',
    }}>
      <div className="container">
        {/* Navigation Breadcrumb & Back to Home Button */}
        {onBackToHome && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '32px',
            flexWrap: 'wrap',
            gap: '14px',
            paddingBottom: '16px',
            borderBottom: '1px solid rgba(6, 95, 70, 0.1)',
          }}>
            <button
              onClick={onBackToHome}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 20px',
                borderRadius: 'var(--radius-full)',
                border: '1.5px solid #059669',
                background: '#ffffff',
                color: '#064e3b',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(6, 78, 59, 0.08)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ecfdf5';
                e.currentTarget.style.transform = 'translateX(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <ArrowLeft size={17} color="#059669" />
              <span>← Back to Home / मुख्य पृष्ठ</span>
            </button>

            <div style={{ fontSize: '0.84rem', color: '#4b5563', fontWeight: 600 }}>
              <span
                onClick={onBackToHome}
                style={{ cursor: 'pointer', color: '#059669', textDecoration: 'underline' }}
              >
                Home
              </span>
              {' '} &gt; {' '}
              <span style={{ color: '#111827', fontWeight: 700 }}>Farm Gallery</span>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="section-header">
          <div className="section-subtitle">
            <Camera size={16} color="#059669" />
            <span>AUTHENTIC FARM GLIMPSE • VILL. BANDHWARI</span>
          </div>
          <h2 className="section-title">Our Farm & Pure Flock Gallery</h2>
          <p className="section-description">
            See genuine, unfiltered photographs from our chicken farm in <strong>Vill. Bandhwari, Gurugram</strong>.
            We practice transparent, open-range ethical farming with pure native Kadaknath and Desi country fowl.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '36px',
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                border: selectedCategory === cat ? '1.5px solid #065f46' : '1px solid #d1d5db',
                background: selectedCategory === cat ? '#065f46' : '#ffffff',
                color: selectedCategory === cat ? '#ffffff' : '#374151',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: selectedCategory === cat ? '0 4px 12px rgba(6, 95, 70, 0.2)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid - Pure Image Gallery */}
        <div className="farm-gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
          gap: '24px',
        }}>
          {filteredImages.map((item) => (
            <div
              key={item.id}
              className="farm-gallery-card"
              onClick={() => setActiveImage(item)}
              style={{
                position: 'relative',
                height: 'clamp(230px, 35vw, 310px)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: '#0a100d',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                border: '1.5px solid rgba(6, 95, 70, 0.15)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(6, 78, 59, 0.22)';
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1.08)';
                const overlay = e.currentTarget.querySelector('.zoom-hint-overlay');
                if (overlay) overlay.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.08)';
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
                const overlay = e.currentTarget.querySelector('.zoom-hint-overlay');
                if (overlay) overlay.style.opacity = '0';
              }}
            >
              {/* Pure High-Quality Image */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />

              {/* Hover Zoom Overlay */}
              <div
                className="zoom-hint-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(6, 78, 59, 0.35)',
                  backdropFilter: 'blur(2px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.25s ease',
                }}
              >
                <div style={{
                  background: 'rgba(255, 255, 255, 0.96)',
                  color: '#064e3b',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
                }}>
                  <ZoomIn size={18} color="#059669" />
                  <span>Click to Enlarge</span>
                </div>
              </div>

              {/* Category Badge Top Left */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                background: 'rgba(6, 78, 59, 0.85)',
                color: '#ffffff',
                fontSize: '0.74rem',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                backdropFilter: 'blur(6px)',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.25)',
                pointerEvents: 'none',
              }}>
                <Sparkles size={12} color="#34d399" />
                <span>{item.badge}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Live Farm Visit Invitation Banner */}
        <div style={{
          marginTop: '48px',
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
        }}>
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {onBackToHome && (
              <button
                onClick={onBackToHome}
                style={{
                  padding: '12px 22px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255,255,255,0.15)',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  color: '#ffffff',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
              >
                ← Return to Home Products
              </button>
            )}
            <a
              href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20saw%20your%20farm%20gallery%20and%20want%20to%20visit/order."
              target="_blank"
              rel="noreferrer"
              className="btn btn-accent"
              style={{ padding: '12px 24px', fontSize: '0.92rem' }}
            >
              <MessageCircle size={18} />
              <span>Chat with Farm Manager</span>
            </a>
          </div>
        </div>

        {/* Full Image Lightbox Modal */}
        {activeImage && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.88)',
              zIndex: 10000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              backdropFilter: 'blur(6px)',
            }}
            onClick={() => setActiveImage(null)}
          >
            <div
              className="modal-animate"
              style={{
                position: 'relative',
                maxWidth: 'min(750px, calc(100vw - 32px))',
                width: '100%',
                maxHeight: '92vh',
                background: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                display: 'flex',
                flexDirection: 'column',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 2,
                  background: 'rgba(0, 0, 0, 0.65)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                }}
              >
                <X size={20} />
              </button>

              <div style={{ maxHeight: '60vh', overflow: 'hidden', background: '#0a0f0d' }}>
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  style={{ width: '100%', height: 'auto', maxHeight: '60vh', objectFit: 'contain', display: 'block' }}
                />
              </div>

              <div style={{ maxHeight: '72vh', overflow: 'hidden', background: '#0a0f0d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  style={{ width: '100%', height: 'auto', maxHeight: '72vh', objectFit: 'contain', display: 'block' }}
                />
              </div>

              <div style={{ padding: '18px 24px', background: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{
                        background: '#ecfdf5',
                        color: '#064e3b',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                      }}>
                        {activeImage.badge}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={13} color="#059669" />
                        Vill. Bandhwari, Gurugram
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#064e3b', margin: 0 }}>
                      {activeImage.title}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <a
                      href={`https://wa.me/919773757129?text=Hello%20Kadaknath%20Farm,%20I%20am%20inquiring%20about%20photo:%20*${encodeURIComponent(activeImage.title)}*`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-whatsapp"
                      style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                    >
                      <MessageCircle size={16} />
                      <span>WhatsApp Order / Inquiry</span>
                    </a>
                    <button
                      onClick={() => setActiveImage(null)}
                      className="btn btn-outline"
                      style={{ padding: '10px 16px', fontSize: '0.88rem' }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
