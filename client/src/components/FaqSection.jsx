import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FaqSection = () => {
  return (
    <section id="faq" style={{
      padding: '80px 0',
      backgroundColor: '#f8faf8',
    }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <div className="section-header">
          <div className="section-subtitle">
            <HelpCircle size={16} color="#059669" />
            <span>COMMONLY ASKED QUESTIONS</span>
          </div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-description">
            Everything you need to know about Kadaknath breed, delivery in Gurgaon, cooking methods, and ordering.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, index) => (
            <details
              key={index}
              name="kadaknath-faq"
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8e3',
                borderRadius: 'var(--radius-md)',
                padding: '20px 24px',
                boxShadow: 'var(--shadow-sm)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <summary style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#064e3b',
                listStyle: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                userSelect: 'none',
              }}>
                <span>{faq.q}</span>
                <span className="faq-icon" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#ecfdf5',
                  color: '#059669',
                  flexShrink: 0,
                  marginLeft: '12px',
                  transition: 'transform 0.3s ease',
                }}>
                  <ChevronDown size={16} />
                </span>
              </summary>
              <div style={{
                marginTop: '14px',
                paddingTop: '14px',
                borderTop: '1px solid #f1f5f9',
                color: '#4b5563',
                fontSize: '0.94rem',
                lineHeight: 1.6,
              }}>
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      <style>{`
        details summary::-webkit-details-marker {
          display: none;
        }
        details[open] {
          border-color: #10b981 !important;
          box-shadow: 0 4px 15px rgba(6, 95, 70, 0.08) !important;
        }
        details[open] .faq-icon {
          transform: rotate(180deg);
          background: #064e3b !important;
          color: #ffffff !important;
        }
      `}</style>
    </section>
  );
};

const faqs = [
  {
    q: 'Why is Kadaknath chicken meat, bone, and organs black in color?',
    a: 'Kadaknath has a high deposition of natural melanin pigment, known as fibromelanosis. This melanin is a strong natural antioxidant that protects against cellular damage and gives the entire bird its distinctive black hue, including the tongue, skin, meat, and bones.',
  },
  {
    q: 'How can I place an order for Gurugram & Delhi NCR delivery?',
    a: 'You can order directly through our website checkout, or click the WhatsApp / Call button (9773757129). We deliver live birds, freshly dressed meat, and farm fresh eggs directly to your doorstep in Gurugram, South Delhi, Noida, and Faridabad.',
  },
  {
    q: 'Is the chicken delivered live or dressed / cleaned?',
    a: 'We offer both options! You can order live roosters to inspect health and purity yourself, or choose cleanly dressed meat which is hygienically processed upon order and packed in cold temperature-controlled bags.',
  },
  {
    q: 'What is the difference between Kadaknath and commercial Broiler chicken?',
    a: 'Commercial broilers are engineered for quick weight gain (35-40 days) with high subcutaneous fat (13-25%) and low protein (18%). Kadaknath is an indigenous breed taking 6-8 months of organic pasture roaming to mature, containing 25.4% protein, less than 1% fat, high iron, and 0.73% cholesterol.',
  },
  {
    q: 'How should Kadaknath meat be cooked?',
    a: 'Because Kadaknath is lean muscle without artificial water retention or fat, it is best cooked slow on medium flame in an earthen handi or pressure cooked for 4-5 whistles in a traditional desi spice gravy (ginger, garlic, whole garam masalas) for an exquisite rich broth.',
  },
  {
    q: 'Can I purchase Day-Old Kadaknath chicks or breeding pairs for farming?',
    a: 'Yes, we provide certified Day-1 vaccinated Kadaknath chicks and mature breeding pairs with free brooding guidelines and disease prevention charts for hobbyists and commercial farmers across India.',
  },
];
