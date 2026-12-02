import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { submitInquiry } from '../services/api';

export const ContactSection = ({ onCallClick }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    inquiryType: 'Bulk Chicken Order',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number.');
      return;
    }

    setSubmitting(true);
    const result = await submitInquiry(formData);
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        inquiryType: 'Bulk Chicken Order',
        message: '',
      });
    }
  };

  return (
    <section id="contact" style={{
      padding: '85px 0',
      backgroundColor: '#ffffff',
    }}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <Phone size={16} color="#059669" />
            <span>CONNECT WITH US</span>
          </div>
          <h2 className="section-title">For Orders & Enquiries</h2>
          <p className="section-description">
            Have questions about Kadaknath availability, bulk pricing, or delivery schedules in Gurugram? 
            Contact us directly on WhatsApp or submit your inquiry below.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '40px',
        }} className="contact-grid reveal-on-scroll">
          
          {/* Left Column: Direct Contact Info from Flyer */}
          <div style={{
            background: 'linear-gradient(145deg, #064e3b 0%, #043828 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(24px, 4vw, 36px)',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 18px 40px rgba(6, 78, 59, 0.22)',
            border: '1px solid rgba(52, 211, 153, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Top decorative gradient glow */}
            <div style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div>
              {/* Header Badge & Title */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(52, 211, 153, 0.15)',
                color: '#a7f3d0',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                marginBottom: '12px',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
                Direct Farm Contact
              </div>

              <h3 style={{
                fontSize: '1.42rem',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '8px',
                fontFamily: 'var(--font-heading)',
                lineHeight: 1.25,
              }}>
                Get in Touch with Our Farm Team
              </h3>
              <p style={{
                fontSize: '0.88rem',
                color: '#a7f3d0',
                lineHeight: 1.5,
                marginBottom: '20px',
                opacity: 0.9,
              }}>
                Speak directly with our Gurugram farm team for fresh bird orders, custom cuts, or farm visit bookings.
              </p>

              {/* Contact Channels Tiles */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                {/* Tile 1: Phone Hotline */}
                <div 
                  onClick={onCallClick}
                  style={contactTileStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(52, 211, 153, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  }}
                >
                  <div style={tileIconBg}>
                    <Phone size={17} color="#fcd34d" />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                      Direct Phone Hotline
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <a 
                        href="tel:+919773757129" 
                        onClick={onCallClick}
                        style={{ color: '#ffffff', fontSize: '1.02rem', fontWeight: 700, textDecoration: 'none' }}
                      >
                        +91 97737 57129
                      </a>
                      <span style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: 700, background: 'rgba(52, 211, 153, 0.16)', padding: '2px 8px', borderRadius: '4px' }}>
                        Call Now
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tile 2: WhatsApp */}
                <a 
                  href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20want%20to%20order/enquire."
                  target="_blank"
                  rel="noreferrer"
                  style={{ ...contactTileStyle, textDecoration: 'none' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(37, 211, 102, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  }}
                >
                  <div style={{ ...tileIconBg, background: 'rgba(37, 211, 102, 0.2)', borderColor: 'rgba(37, 211, 102, 0.35)' }}>
                    <MessageCircle size={17} color="#25D366" />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                      Instant WhatsApp
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span style={{ color: '#ffffff', fontSize: '0.94rem', fontWeight: 700 }}>
                        Chat on WhatsApp
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#25D366', fontWeight: 700, background: 'rgba(37, 211, 102, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                        ● Fast Reply
                      </span>
                    </div>
                  </div>
                </a>

                {/* Tile 3: Farm Location */}
                <div style={contactTileStyle}>
                  <div style={tileIconBg}>
                    <MapPin size={17} color="#34d399" />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                      Farm Location (Visits Welcome)
                    </div>
                    <div style={{ color: '#ffffff', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.35 }}>
                      Vill. Bandhwari, Gurugram, Haryana - 122101
                    </div>
                  </div>
                </div>

                {/* Tile 4: Operating Hours */}
                <div style={contactTileStyle}>
                  <div style={tileIconBg}>
                    <Clock size={17} color="#34d399" />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                      Farm Hours & Availability
                    </div>
                    <div style={{ color: '#ffffff', fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{
                        background: '#10b981',
                        color: '#064e3b',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        letterSpacing: '0.04em'
                      }}>
                        OPEN 24/7
                      </span>
                      <span>Monday to Sunday (Round the Clock)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Area with Trust Strip and WhatsApp CTA */}
            <div style={{ marginTop: '22px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                color: '#a7f3d0',
                marginBottom: '14px',
              }}>
                <ShieldCheck size={16} color="#34d399" style={{ flexShrink: 0 }} />
                <span>100% Pure Breed • Same-Day Gurugram & Delhi NCR Delivery</span>
              </div>

              <a
                href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20want%20to%20order/enquire."
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{
                  width: '100%',
                  padding: '13px 20px',
                  fontSize: '0.96rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  borderRadius: '12px',
                  boxShadow: '0 8px 22px rgba(37, 211, 102, 0.35)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <MessageCircle size={19} />
                <span>Message on WhatsApp Now</span>
              </a>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div style={{
            background: '#f8faf8',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(20px, 4vw, 36px)',
            border: '1px solid #e2e8e3',
          }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#064e3b', marginBottom: '8px' }}>
              Send an Online Inquiry
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '24px' }}>
              Fill in your contact details and our team will get in touch with you via call or WhatsApp.
            </p>

            {submitted ? (
              <div style={{
                background: '#ecfdf5',
                border: '1px solid #34d399',
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'center',
                color: '#064e3b',
              }}>
                <CheckCircle2 size={42} color="#059669" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '6px' }}>
                  Inquiry Received!
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#047857' }}>
                  Thank you! Our farm team will contact you at your phone number shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: '16px' }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-row">
                  <div>
                    <label style={labelStyle}>Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9811223344"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-row">
                  <div>
                    <label style={labelStyle}>Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. vikram@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Inquiry Type</label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      style={inputStyle}
                    >
                      <option value="Bulk Chicken Order">Bulk Chicken Order</option>
                      <option value="Live Birds Purchase">Live Birds Purchase</option>
                      <option value="Fresh Kadaknath Eggs">Fresh Kadaknath Eggs</option>
                      <option value="Farming & Chicks Consultation">Farming & Chicks Consultation</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Your Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Flat/Plot No., Sector/Colony, City (Gurugram/NCR)"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Message / Requirement Details *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you are looking for (e.g. number of live birds, clean cut meat delivery in Gurgaon, or egg requirements)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '14px' }}
                >
                  <Send size={18} />
                  <span>{submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

const labelStyle = {
  display: 'block',
  fontSize: '0.85rem',
  fontWeight: 700,
  color: '#374151',
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: '8px',
  border: '1px solid #d1d5db',
  fontSize: '0.92rem',
  background: '#ffffff',
  outline: 'none',
  fontFamily: 'inherit',
};

const contactTileStyle = {
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '12px',
  padding: '11px 14px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  transition: 'all 0.2s ease',
  cursor: 'pointer',
};

const tileIconBg = {
  width: '38px',
  height: '38px',
  borderRadius: '10px',
  background: 'rgba(52, 211, 153, 0.15)',
  border: '1px solid rgba(52, 211, 153, 0.25)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
};
