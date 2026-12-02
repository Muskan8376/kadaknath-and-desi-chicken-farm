import React from 'react';
import { Star, CheckCircle2, Heart } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#ffffff',
    }}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <Heart size={16} color="#059669" />
            <span>REAL STORIES • TRUSTED IN NCR</span>
          </div>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-description">
            Loved by fitness professionals, doctors, and health-conscious families across Gurugram and Delhi NCR.
          </p>
        </div>

        <div className="testimonials-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '24px',
        }}>
          {reviews.map((rev, index) => (
            <div
              key={index}
              className={`reveal-on-scroll stagger-${index + 1} testimonial-card`}
              style={{
                background: '#f8faf8',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(20px, 4vw, 30px)',
                border: '1px solid #e2e8e3',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 14px 28px rgba(6, 78, 59, 0.1)';
                e.currentTarget.style.borderColor = '#34d399';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e2e8e3';
              }}
            >
              <div>
                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>

                {/* Review Text */}
                <p style={{
                  fontSize: '0.94rem',
                  color: '#334155',
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                  marginBottom: '20px',
                }}>
                  "{rev.text}"
                </p>
              </div>

              {/* Author footer */}
              <div style={{
                borderTop: '1px solid #e2e8e3',
                paddingTop: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#064e3b', fontSize: '0.95rem' }}>
                    {rev.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    {rev.location} • {rev.productBought}
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#059669',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                }}>
                  <CheckCircle2 size={14} />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const reviews = [
  {
    name: 'Dr. Anand Mehta',
    location: 'Sector 54, Gurugram',
    productBought: 'Kadaknath Dressed Meat',
    text: 'I frequently recommend pure Kadaknath to my patients suffering from chronic anemia and post-viral lethargy. The high iron and protein density makes a real clinical difference. Truly genuine birds.',
  },
  {
    name: 'Rajesh Chaudhary',
    location: 'DLF Phase 4, Gurgaon',
    productBought: 'Kadaknath Roosters (Live)',
    text: 'Best natural protein source in Delhi NCR! 25%+ protein with virtually negligible fat. Since switching from regular broiler chicken to Kadaknath, my lean muscle recovery and digestion improved dramatically.',
  },
  {
    name: 'Sunita Rao',
    location: 'South City 2, Gurugram',
    productBought: 'Kadaknath Eggs (Pack of 30)',
    text: 'The eggs have such deep rich golden yolks and great natural taste. So reassuring to know that our kids are eating food free from artificial hormones, pesticides, and forced antibiotics.',
  },
];
