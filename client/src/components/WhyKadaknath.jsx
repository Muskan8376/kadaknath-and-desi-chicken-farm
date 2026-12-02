import React from 'react';
import { Award, Zap, HeartPulse, ShieldCheck, Flame, CheckCircle2 } from 'lucide-react';

export const WhyKadaknath = () => {
  return (
    <section id="why-kadaknath" style={{
      padding: '80px 0',
      backgroundColor: '#ffffff',
    }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <Award size={16} color="#059669" />
            <span>NUTRITIONAL & MEDICINAL SUPREMACY</span>
          </div>
          <h2 className="section-title">Why Choose Us & Why Kadaknath?</h2>
          <p className="section-description">
            Kadaknath (also known as 'Kali Masi') is one of India's rare GI-tagged indigenous breeds. 
            It is scientifically proven to offer multiple times more protein and iron with practically zero cholesterol.
          </p>
        </div>

        {/* 5 Reasons from Poster: WHY CHOOSE US? */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
          gap: '20px',
          marginBottom: '56px',
        }} className="why-benefits-grid">
          {posterBenefits.map((item, idx) => (
            <div
              key={idx}
              className={`reveal-on-scroll stagger-${(idx % 5) + 1} why-benefit-card`}
              style={{
                background: '#f8faf8',
                borderRadius: 'var(--radius-lg)',
                padding: '24px 20px',
                border: '1px solid #e2e8e3',
                transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = '#10b981';
                e.currentTarget.style.boxShadow = '0 12px 24px rgba(16, 185, 129, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e2e8e3';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="why-card-icon" style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: item.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                {item.icon}
              </div>
              <h3 className="why-card-title" style={{ fontSize: '1.1rem', color: '#064e3b', marginBottom: '8px', fontWeight: 700 }}>
                {item.title}
              </h3>
              <p className="why-card-desc" style={{ fontSize: '0.88rem', color: '#4b5563', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Scientific Comparison Table: Kadaknath vs Broiler Chicken */}
        <div style={{
          background: 'linear-gradient(135deg, #062f23 0%, #064e3b 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
          color: '#ffffff',
          boxShadow: '0 20px 45px rgba(6, 78, 59, 0.25)',
          border: '1px solid rgba(52, 211, 153, 0.3)',
        }} className="comparison-box reveal-on-scroll">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{
              display: 'inline-block',
              background: 'rgba(245, 158, 11, 0.2)',
              color: '#fcd34d',
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}>
              LABORATORY ANALYSIS
            </span>
            <h3 style={{ fontSize: '1.9rem', color: '#ffffff', fontWeight: 800 }}>
              Kadaknath Black Meat vs Regular White Broiler
            </h3>
            <p style={{ color: '#a7f3d0', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
              Scientific values based on Indian Veterinary Research Institute (IVRI) nutritional benchmark data.
            </p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.95rem',
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(255, 255, 255, 0.15)' }}>
                  <th style={{ padding: '14px 16px', color: '#cbd5e1' }}>Nutritional Component</th>
                  <th style={{ padding: '14px 16px', color: '#fcd34d', fontWeight: 800 }}>
                    Kadaknath Black Meat (Our Farm)
                  </th>
                  <th style={{ padding: '14px 16px', color: '#cbd5e1' }}>Pure Desi Country</th>
                  <th style={{ padding: '14px 16px', color: '#94a3b8' }}>Commercial Broiler</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr 
                    key={index}
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                      backgroundColor: index % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '16px', fontWeight: 600, color: '#f1f5f9' }}>
                      {row.nutrient}
                    </td>
                    <td style={{ padding: '16px', color: '#34d399', fontWeight: 700 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <CheckCircle2 size={16} color="#34d399" />
                        {row.kadaknath}
                      </span>
                    </td>
                    <td style={{ padding: '16px', color: '#e2e8f0' }}>{row.desi}</td>
                    <td style={{ padding: '16px', color: '#ef4444' }}>{row.broiler}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Doctor / Fitness recommendation quote */}
          <div style={{
            marginTop: '32px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.06)',
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid #f59e0b',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <HeartPulse size={32} color="#f59e0b" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fef3c7' }}>
                "Kadaknath contains natural melanin, high linoleic acid, and 18 essential amino acids."
              </div>
              <div style={{ fontSize: '0.82rem', color: '#a7f3d0', marginTop: '2px' }}>
                Recommended by clinical dieticians for cardiac health, anemia prevention, muscle recovery, and post-viral stamina.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .comparison-box {
            padding: 20px 14px !important;
          }
          .comparison-box th, .comparison-box td {
            padding: 10px 8px !important;
            font-size: 0.85rem !important;
          }
        }
        @media (max-width: 640px) {
          .why-benefits-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
            margin-bottom: 24px !important;
          }
          .why-benefit-card {
            padding: 10px 8px !important;
            border-radius: 12px !important;
          }
          .why-card-icon {
            width: 28px !important;
            height: 28px !important;
            border-radius: 8px !important;
            margin-bottom: 6px !important;
          }
          .why-card-icon svg {
            width: 14px !important;
            height: 14px !important;
          }
          .why-card-title {
            font-size: 0.82rem !important;
            margin-bottom: 3px !important;
            line-height: 1.2 !important;
          }
          .why-card-desc {
            font-size: 0.72rem !important;
            line-height: 1.35 !important;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .comparison-box {
            padding: 14px 10px !important;
            border-radius: 14px !important;
          }
          .comparison-box th, .comparison-box td {
            padding: 8px 6px !important;
            font-size: 0.72rem !important;
          }
        }
      `}</style>
    </section>
  );
};

const posterBenefits = [
  {
    title: 'Farm Fresh & Pure',
    desc: 'Bred in the open pastures of Gurugram. Direct from farm to kitchen within hours.',
    icon: <CheckCircle2 size={24} color="#059669" />,
    bg: '#ecfdf5',
  },
  {
    title: 'High Protein & Nutrient Rich',
    desc: 'More than 25% protein density with vital amino acids that boost muscle tone and vigor.',
    icon: <Zap size={24} color="#d97706" />,
    bg: '#fef3c7',
  },
  {
    title: 'Good for Immunity',
    desc: 'Dense iron content and antioxidants rejuvenate haemoglobin levels and ward off fatigue.',
    icon: <ShieldCheck size={24} color="#0284c7" />,
    bg: '#e0f2fe',
  },
  {
    title: 'Tasty & Healthy Meat',
    desc: 'Distinctive earthy aroma, tender texture, and delicious flavor without chemical foul smell.',
    icon: <Flame size={24} color="#dc2626" />,
    bg: '#fee2e2',
  },
  {
    title: 'Hygienic & Ethical Farming',
    desc: 'Cages-free environment, fresh well water, zero force-feeding, and humane handling.',
    icon: <Award size={24} color="#7c3aed" />,
    bg: '#f5f3ff',
  },
];

const comparisonData = [
  {
    nutrient: 'Protein Content',
    kadaknath: '25.4% (Highest among all poultry)',
    desi: '21.5%',
    broiler: '18.2%',
  },
  {
    nutrient: 'Fat Percentage',
    kadaknath: '0.73% - 1.03% (Leanest Meat)',
    desi: '3.2%',
    broiler: '13.0% - 25.0%',
  },
  {
    nutrient: 'Cholesterol Level',
    kadaknath: '0.73% - 1.05% (Near Zero)',
    desi: '2.5% - 4.0%',
    broiler: '13.0% - 21.8%',
  },
  {
    nutrient: 'Iron Content (mg/100g)',
    kadaknath: '24.3 mg (Super-rich in Iron)',
    desi: '4.8 mg',
    broiler: '1.8 mg',
  },
  {
    nutrient: 'Melanin Pigment & Linoleic Acid',
    kadaknath: 'Abundant (Natural Antioxidant)',
    desi: 'Moderate',
    broiler: 'Negligible / None',
  },
];
