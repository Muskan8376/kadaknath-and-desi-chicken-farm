import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { createOrder } from '../services/api';

export const CartModal = ({ isOpen, onClose, cart, onUpdateQty, onRemoveItem, onClearCart, onOrderSuccess }) => {
  const [checkoutMode, setCheckoutMode] = useState('review'); // 'review' | 'details'
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Gurugram',
    pincode: '',
    deliverySlot: 'Morning Slot (8 AM - 11 AM)',
    paymentMethod: 'Cash on Delivery / Pay on Inspection',
    notes: '',
  });

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Generate WhatsApp order message
  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let text = `*New Order - Kadaknath and Desi Chicken Farm*\n\n`;
    text += `*Items Ordered:*\n`;
    cart.forEach((item, i) => {
      text += `${i + 1}. ${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });
    text += `\n*Total Amount:* ₹${totalAmount}\n`;
    if (customer.name) text += `*Customer:* ${customer.name}\n`;
    if (customer.phone) text += `*Phone:* ${customer.phone}\n`;
    if (customer.address) text += `*Address:* ${customer.address}, ${customer.city}\n`;
    text += `\nPlease confirm availability and delivery slot.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919773757129?text=${encoded}`, '_blank');
  };

  // Submit to MongoDB backend
  const handleDirectOrder = async (e) => {
    e.preventDefault();
    if (!customer.name || !customer.phone || !customer.address) {
      alert('Please fill in your name, phone number, and address.');
      return;
    }

    setLoading(true);

    const orderPayload = {
      customerName: customer.name,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      pincode: customer.pincode,
      items: cart.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        unit: item.unit || 'unit',
        image: item.image,
      })),
      totalAmount,
      paymentMethod: customer.paymentMethod,
      preferredDeliveryDate: customer.deliverySlot,
      orderNotes: customer.notes,
    };

    const res = await createOrder(orderPayload);
    setLoading(false);

    if (res.success) {
      onClearCart();
      onClose();
      onOrderSuccess(res.data);
    } else {
      alert(res.message || 'Failed to place order.');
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
        background: 'rgba(0, 0, 0, 0.65)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backdropFilter: 'blur(4px)',
      }}
      onClick={onClose}
    >
      <div
        className="modal-animate"
        style={{
          background: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          maxWidth: 'min(580px, calc(100vw - 28px))',
          width: '100%',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#f8faf8',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: '#065f46',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ShoppingBag size={18} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#064e3b', margin: 0 }}>
                {checkoutMode === 'review' ? 'Your Farm Basket' : 'Checkout & Delivery Details'}
              </h3>
              <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                {cart.length} item(s) • Direct from Gurugram Farm
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6b7280',
              padding: '6px',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', overflowY: 'auto', flexGrow: 1 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#6b7280' }}>
              <ShoppingBag size={48} color="#d1d5db" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151' }}>
                Your farm basket is empty.
              </p>
              <p style={{ fontSize: '0.88rem' }}>
                Select pure Kadaknath roosters, fresh eggs, or country chickens from our offerings.
              </p>
            </div>
          ) : checkoutMode === 'review' ? (
            <div>
              {/* Item List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                {cart.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: '#f8faf8',
                      padding: '14px',
                      borderRadius: '12px',
                      border: '1px solid #e5e7eb',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src={item.image || '/images/kadaknath-rooster.jpg'}
                        alt={item.name}
                        style={{ width: '52px', height: '52px', borderRadius: '8px', objectFit: 'cover' }}
                      />
                      <div>
                        <h4 style={{ fontSize: '0.94rem', fontWeight: 700, color: '#111827', margin: 0 }}>
                          {item.name}
                        </h4>
                        <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600 }}>
                          ₹{item.price} <span style={{ color: '#6b7280', fontWeight: 400 }}>/{item.unit || 'unit'}</span>
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {/* Qty controller */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: '#ffffff',
                        border: '1px solid #d1d5db',
                        borderRadius: 'var(--radius-full)',
                        padding: '3px 8px',
                      }}>
                        <button
                          onClick={() => onUpdateQty(item._id, item.quantity - 1)}
                          style={qtyBtnStyle}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontSize: '0.88rem', fontWeight: 700, minWidth: '18px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item._id, item.quantity + 1)}
                          style={qtyBtnStyle}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => onRemoveItem(item._id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '4px' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Total breakdown */}
              <div style={{
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '20px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem', color: '#064e3b' }}>
                  <span>Farm Subtotal:</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem', color: '#064e3b' }}>
                  <span>Gurugram / NCR Delivery:</span>
                  <span style={{ fontWeight: 700, color: '#059669' }}>Standard Free Delivery Available</span>
                </div>
                <div style={{
                  borderTop: '1px solid #a7f3d0',
                  paddingTop: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  color: '#064e3b',
                }}>
                  <span>Total Payable:</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>

              {/* Checkout CTA Choices */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  onClick={() => setCheckoutMode('details')}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '14px' }}
                >
                  <span>Proceed to Online Checkout</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="btn btn-whatsapp"
                  style={{ width: '100%', padding: '14px' }}
                >
                  <MessageCircle size={18} />
                  <span>Instant 1-Click WhatsApp Order (9773757129)</span>
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Details Form */
            <form onSubmit={handleDirectOrder} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={formLabel}>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    style={formInput}
                  />
                </div>

                <div>
                  <label style={formLabel}>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9812345678"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    style={formInput}
                  />
                </div>
              </div>

              <div>
                <label style={formLabel}>Delivery Street Address *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="House/Flat No., Society/Locality, Landmark..."
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  style={{ ...formInput, resize: 'none' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={formLabel}>City / Area</label>
                  <input
                    type="text"
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    style={formInput}
                  />
                </div>

                <div>
                  <label style={formLabel}>Pincode</label>
                  <input
                    type="text"
                    placeholder="e.g. 122101"
                    value={customer.pincode}
                    onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                    style={formInput}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '12px' }}>
                <div>
                  <label style={formLabel}>Preferred Time Slot</label>
                  <select
                    value={customer.deliverySlot}
                    onChange={(e) => setCustomer({ ...customer, deliverySlot: e.target.value })}
                    style={formInput}
                  >
                    <option value="Morning Slot (8 AM - 11 AM)">Morning Slot (8 AM - 11 AM)</option>
                    <option value="Afternoon Slot (1 PM - 4 PM)">Afternoon Slot (1 PM - 4 PM)</option>
                    <option value="Evening Slot (5 PM - 8 PM)">Evening Slot (5 PM - 8 PM)</option>
                  </select>
                </div>

                <div>
                  <label style={formLabel}>Payment Mode</label>
                  <select
                    value={customer.paymentMethod}
                    onChange={(e) => setCustomer({ ...customer, paymentMethod: e.target.value })}
                    style={formInput}
                  >
                    <option value="Cash on Delivery / Pay on Inspection">Cash on Delivery / Inspection</option>
                    <option value="UPI / Online at Delivery">UPI / QR Code on Delivery</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={formLabel}>Special Cooking / Dressing Instructions (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Skinless cut, Live bird, or call before dispatch..."
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  style={formInput}
                />
              </div>

              <div style={{
                background: '#f8faf8',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                fontSize: '0.85rem',
                color: '#064e3b',
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 700,
              }}>
                <span>Total Payable upon Delivery:</span>
                <span>₹{totalAmount}</span>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setCheckoutMode('review')}
                  className="btn btn-outline"
                  style={{ flex: 1 }}
                >
                  Back to Basket
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ flex: 2 }}
                >
                  <CheckCircle size={18} />
                  <span>{loading ? 'Confirming Order...' : 'Confirm Order (Pay on Delivery)'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const qtyBtnStyle = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#064e3b',
  padding: '2px',
};

const formLabel = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 700,
  color: '#374151',
  marginBottom: '4px',
};

const formInput = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: '8px',
  border: '1px solid #d1d5db',
  fontSize: '0.88rem',
  background: '#ffffff',
  outline: 'none',
};
