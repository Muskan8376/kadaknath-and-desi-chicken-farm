import React, { useState, useEffect } from 'react';
import { Phone, PhoneCall, MessageCircle, Copy, Check, Clock, MapPin, X, ShieldCheck } from 'lucide-react';

export const CallModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '+919773757129';
  const displayPhone = '+91 97737 57129';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(phoneNumber);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = phoneNumber;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Copy failed:', err);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.72)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backdropFilter: 'blur(6px)',
      }}
      onClick={onClose}
    >
      <div
        className="modal-animate"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          maxWidth: 'min(480px, calc(100vw - 32px))',
          width: '100%',
          padding: 'clamp(24px, 5vw, 36px)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(6, 78, 59, 0.12)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Top Accent Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'linear-gradient(90deg, #064e3b 0%, #10b981 50%, #f59e0b 100%)',
          }}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Call Dialog"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4b5563',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#e5e7eb';
            e.currentTarget.style.color = '#111827';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#f3f4f6';
            e.currentTarget.style.color = '#4b5563';
          }}
        >
          <X size={18} />
        </button>

        {/* Header Icon & Title */}
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '14px',
              boxShadow: '0 10px 24px rgba(6, 78, 59, 0.25)',
              border: '3px solid #a7f3d0',
            }}
          >
            <PhoneCall size={30} color="#fcd34d" />
          </div>

          <h3
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              color: '#064e3b',
              margin: '0 0 6px 0',
              fontFamily: 'var(--font-heading)',
            }}
          >
            Farm Hotline & Orders
          </h3>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
            Kadaknath and Desi Chicken Farm • Gurugram
          </p>
        </div>

        {/* Highlighted Phone Number Display */}
        <div
          style={{
            background: 'linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 100%)',
            border: '2px solid #a7f3d0',
            borderRadius: '16px',
            padding: '18px 20px',
            textAlign: 'center',
            marginBottom: '20px',
            position: 'relative',
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
            Direct Hotline Number
          </div>
          <div
            style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#064e3b',
              letterSpacing: '0.04em',
              fontFamily: 'var(--font-heading)',
              userSelect: 'all',
            }}
          >
            {displayPhone}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#047857', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
            Lines are open right now (24/7)
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
          {/* Direct Call Button */}
          <a
            href={`tel:${phoneNumber}`}
            className="btn btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '14px 20px',
              fontSize: '1.02rem',
              fontWeight: 700,
              borderRadius: '14px',
              textDecoration: 'none',
              background: '#064e3b',
              color: '#ffffff',
              boxShadow: '0 6px 18px rgba(6, 78, 59, 0.28)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#043d2e')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#064e3b')}
          >
            <Phone size={19} color="#fcd34d" />
            <span>Call Now: {displayPhone}</span>
          </a>

          {/* Secondary Buttons Row: Copy Number & WhatsApp */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 14px',
                borderRadius: '12px',
                border: copied ? '1px solid #10b981' : '1px solid #d1d5db',
                background: copied ? '#ecfdf5' : '#f9fafb',
                color: copied ? '#065f46' : '#374151',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
              <span>{copied ? 'Copied!' : 'Copy Number'}</span>
            </button>

            <a
              href={`https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20called%20and%20would%20like%20to%20enquire/order.`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 14px',
                borderRadius: '12px',
                border: 'none',
                background: '#25D366',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.88rem',
                textDecoration: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)',
                transition: 'all 0.2s ease',
              }}
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Farm Availability & Info Badges */}
        <div
          style={{
            borderTop: '1px solid #f1f5f9',
            paddingTop: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontSize: '0.84rem',
            color: '#4b5563',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={15} color="#059669" style={{ flexShrink: 0 }} />
            <span><strong>Available 24/7 (Round the Clock)</strong> for calls & inquiries</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={15} color="#059669" style={{ flexShrink: 0 }} />
            <span>Farm located in Gurugram • Delivery across Delhi NCR</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={15} color="#059669" style={{ flexShrink: 0 }} />
            <span>Direct consultation for Live Roosters, Clean Cuts & Eggs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

