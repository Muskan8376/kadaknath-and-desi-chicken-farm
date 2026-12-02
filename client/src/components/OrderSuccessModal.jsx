import React from 'react';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';

export const OrderSuccessModal = ({ order, onClose, onCallClick }) => {
  if (!order) return null;

  const handleWhatsAppNotify = () => {
    const text = `*Order Confirmation - ${order.orderId}*\n\n` +
      `Hello Kadaknath and Desi Chicken Farm, I have placed an order on your website.\n` +
      `*Order ID:* ${order.orderId}\n` +
      `*Name:* ${order.customerName}\n` +
      `*Total:* ₹${order.totalAmount}\n` +
      `*Address:* ${order.address}, ${order.city}\n\n` +
      `Please confirm dispatch time. Thank you!`;

    window.open(`https://wa.me/919773757129?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.75)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backdropFilter: 'blur(5px)',
      }}
      onClick={onClose}
    >
      <div
        className="modal-animate"
        style={{
          background: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          maxWidth: 'min(520px, calc(100vw - 28px))',
          width: '100%',
          padding: 'clamp(20px, 4vw, 36px)',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'center',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6b7280',
          }}
        >
          <X size={20} />
        </button>

        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: '#ecfdf5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 18px',
          boxShadow: '0 0 25px rgba(16, 185, 129, 0.3)',
        }}>
          <CheckCircle2 size={38} color="#059669" />
        </div>

        <span style={{
          background: '#fef3c7',
          color: '#b45309',
          padding: '4px 14px',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.8rem',
          fontWeight: 800,
          letterSpacing: '0.05em',
          display: 'inline-block',
          marginBottom: '8px',
        }}>
          ORDER CONFIRMED • ID: {order.orderId}
        </span>

        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#064e3b', marginBottom: '8px' }}>
          Thank You, {order.customerName}!
        </h3>

        <p style={{ color: '#4b5563', fontSize: '0.92rem', marginBottom: '24px', lineHeight: 1.5 }}>
          Your order has been recorded into our farm dispatch system. 
          Our farm coordinator will call you to confirm the fresh cut/dressing and transit schedule.
        </p>

        {/* Order Details Mini Card */}
        <div style={{
          background: '#f8faf8',
          border: '1px solid #e2e8e3',
          borderRadius: '14px',
          padding: '18px',
          textAlign: 'left',
          marginBottom: '24px',
          fontSize: '0.88rem',
          color: '#334155',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Total Amount:</span>
            <strong style={{ color: '#064e3b', fontSize: '1.05rem' }}>₹{order.totalAmount}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Payment Mode:</span>
            <span>{order.paymentMethod}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Preferred Slot:</span>
            <span>{order.preferredDeliveryDate}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#64748b' }}>Delivery Address:</span>
            <span style={{ maxWidth: '240px', textAlign: 'right' }}>{order.address}, {order.city}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={handleWhatsAppNotify}
            className="btn btn-whatsapp"
            style={{ width: '100%', padding: '14px' }}
          >
            <MessageCircle size={18} />
            <span>Send Order Summary to Farm on WhatsApp</span>
          </button>

          <a
            href="tel:+919773757129"
            onClick={onCallClick}
            className="btn btn-outline"
            title="Call Farm Hotline: +91 9773757129"
            style={{ width: '100%', cursor: 'pointer' }}
          >
            <Phone size={16} />
            <span>Call Hotline: +91 9773757129</span>
          </a>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#059669',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              marginTop: '8px',
            }}
          >
            Back to Storefront
          </button>
        </div>
      </div>
    </div>
  );
};
