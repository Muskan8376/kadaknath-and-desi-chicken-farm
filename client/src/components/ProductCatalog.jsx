import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, MessageCircle, Star, Info, Check, Search, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchProducts } from '../services/api';

export const ProductCatalog = ({ onAddToCart, onOpenCart, onCallClick }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedItemName, setAddedItemName] = useState('');
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categories = ['All', 'Live Birds', 'Fresh Meat', 'Farm Fresh Eggs'];

  const checkScrollButtons = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 330;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollButtons, 350);
    }
  };

  const loadProducts = async (cat) => {
    setLoading(true);
    const data = await fetchProducts(cat);
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts(activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [products, searchQuery]);

  const filteredProducts = products.filter((p) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      (p.hindiName && p.hindiName.includes(query)) ||
      (p.shortDesc && p.shortDesc.toLowerCase().includes(query))
    );
  });

  const handleAdd = (product) => {
    onAddToCart(product);
    setAddedItemName(product.name);
    setTimeout(() => setAddedItemName(''), 2200);
  };

  return (
    <section id="products" style={{
      padding: '90px 0',
      background: 'linear-gradient(180deg, #f8faf8 0%, #f0f4f1 100%)',
    }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal-on-scroll">
          <div className="section-subtitle">
            <span>OUR PRODUCTS • हमारे उत्पाद</span>
          </div>
          <h2 className="section-title">Farm-Fresh Kadaknath & Desi Products</h2>
          <p className="section-description">
            Directly from Kadaknath and Desi Chicken Farm. Choose between live birds for genuine authenticity,
            freshly dressed cuts, or daily gathered medicinal eggs.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '36px',
        }} className="catalog-controls">
          {/* Category Tabs */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
          }} className="catalog-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-full)',
                  border: activeCategory === cat ? '1px solid #065f46' : '1px solid #e2e8e3',
                  background: activeCategory === cat ? '#065f46' : '#ffffff',
                  color: activeCategory === cat ? '#ffffff' : '#374151',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: activeCategory === cat ? '0 4px 12px rgba(6, 95, 70, 0.25)' : 'none',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '300px',
          }} className="catalog-search">
            <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '14px', top: '12px' }} />
            <input
              type="text"
              placeholder="Search eggs, rooster, meat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 16px 10px 42px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid #d1d5db',
                background: '#ffffff',
                fontSize: '0.9rem',
                outline: 'none',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              }}
            />
          </div>
        </div>

        {/* Added to cart toast notification */}
        {addedItemName && (
          <div style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#064e3b',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: 9999,
            fontSize: '0.9rem',
            fontWeight: 600,
          }}>
            <Check size={18} color="#34d399" />
            <span>Added "{addedItemName}" to Cart!</span>
            <button
              onClick={onOpenCart}
              style={{
                background: '#f59e0b',
                color: '#111827',
                border: 'none',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              View Cart
            </button>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#065f46' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Loading farm-fresh offerings...</div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#6b7280' }}>
            <p>No products matched your search. Try another category.</p>
          </div>
        ) : (
          <div style={{ position: 'relative' }} className="products-carousel-wrapper">
            {/* Top Navigation Row: Arrow Controls */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginBottom: '16px',
              padding: '0 4px',
            }}>
              {/* Arrow navigation buttons */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleScroll('left')}
                  disabled={!canScrollLeft}
                  aria-label="Scroll left"
                  title="Previous Products"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid #d1d5db',
                    background: canScrollLeft ? '#ffffff' : '#f3f4f6',
                    color: canScrollLeft ? '#064e3b' : '#9ca3af',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: canScrollLeft ? 'pointer' : 'default',
                    boxShadow: canScrollLeft ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  onClick={() => handleScroll('right')}
                  disabled={!canScrollRight}
                  aria-label="Scroll right"
                  title="Next Products"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid #064e3b',
                    background: canScrollRight ? '#064e3b' : '#f3f4f6',
                    color: canScrollRight ? '#ffffff' : '#9ca3af',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: canScrollRight ? 'pointer' : 'default',
                    boxShadow: canScrollRight ? '0 4px 12px rgba(6, 78, 59, 0.25)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            {/* Single Row Swipe Track */}
            <div 
              ref={sliderRef}
              onScroll={checkScrollButtons}
              className="products-swipe-track"
              style={{
                display: 'flex',
                gap: '22px',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                paddingBottom: '20px',
                paddingTop: '6px',
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="product-swipe-card"
                  style={{
                    flex: '0 0 310px',
                    width: '310px',
                    scrollSnapAlign: 'start',
                    background: '#ffffff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #e5e7eb',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(6, 78, 59, 0.12)';
                    e.currentTarget.style.borderColor = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = '#e5e7eb';
                  }}
                >
                {/* Product Image - Compact */}
                <div style={{ position: 'relative', height: '165px', overflow: 'hidden', background: '#0e1713' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />

                  {/* Badge */}
                  {product.badge && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: 'rgba(6, 78, 59, 0.92)',
                      color: '#a7f3d0',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backdropFilter: 'blur(4px)',
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                    }}>
                      {product.badge}
                    </div>
                  )}

                  {/* Rating Pill */}
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    background: 'rgba(0, 0, 0, 0.72)',
                    color: '#ffffff',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    backdropFilter: 'blur(4px)',
                  }}>
                    <Star size={12} fill="#f59e0b" color="#f59e0b" />
                    <span>{product.rating}</span>
                    <span style={{ opacity: 0.65 }}>({product.reviewCount})</span>
                  </div>
                </div>

                {/* Product Content - Compact */}
                <div className="product-card-body" style={{ padding: '16px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Category & Hindi Name */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {product.category}
                    </span>
                    {product.hindiName && (
                      <span style={{ fontSize: '0.76rem', color: '#b45309', fontWeight: 600 }}>
                        {product.hindiName}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <h3 className="product-card-title" style={{ fontSize: '1.06rem', color: '#13201a', fontWeight: 700, marginBottom: '5px', lineHeight: 1.25 }}>
                    {product.name}
                  </h3>

                  {/* Short Description */}
                  <p className="product-card-desc" style={{
                    fontSize: '0.82rem',
                    color: '#566860',
                    marginBottom: '10px',
                    lineHeight: 1.4,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    flexGrow: 1,
                  }}>
                    {product.shortDesc}
                  </p>

                  {/* Key Benefits snippet - Streamlined */}
                  {product.benefits && product.benefits.length > 0 && (
                    <div className="product-card-benefit" style={{
                      background: '#f8faf8',
                      borderRadius: '6px',
                      padding: '7px 10px',
                      marginBottom: '12px',
                      border: '1px solid #edf2ee',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.78rem',
                      color: '#2d3748',
                    }}>
                      <Check size={14} color="#10b981" style={{ flexShrink: 0 }} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {product.benefits[0]}
                      </span>
                    </div>
                  )}

                  {/* Price & Actions */}
                  <div className="product-card-price-row" style={{
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: '10px',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: '12px',
                  }}>
                    <div>
                      <span className="product-card-price" style={{ fontSize: '1.32rem', fontWeight: 800, color: '#064e3b' }}>
                        ₹{product.price}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#6b7280', marginLeft: '3px' }}>
                        /{product.unit}
                      </span>
                    </div>

                    <button
                      className="product-card-info-btn"
                      onClick={() => setSelectedProduct(product)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#059669',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 4px',
                      }}
                    >
                      <Info size={13} />
                      <span>Nutritional Facts</span>
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="product-card-btn-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <button
                      onClick={() => handleAdd(product)}
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', fontSize: '0.82rem', padding: '8px 10px' }}
                    >
                      <ShoppingCart size={14} />
                      <span>Add to Cart</span>
                    </button>

                    <a
                      href={`https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20want%20to%20order:%20*${encodeURIComponent(product.name)}*%20(Price:%20₹${product.price})`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-whatsapp btn-sm"
                      style={{ width: '100%', fontSize: '0.82rem', padding: '8px 10px' }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}

        {/* Nutritional Facts Modal */}
        {selectedProduct && (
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
            }}
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="modal-animate"
              style={{
                background: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                maxWidth: 'min(560px, calc(100vw - 32px))',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: 'clamp(20px, 4vw, 32px)',
                boxShadow: 'var(--shadow-lg)',
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: '#f3f4f6',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  fontSize: '16px',
                }}
              >
                ✕
              </button>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }}
                />
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: '#064e3b', fontWeight: 800 }}>
                    {selectedProduct.name}
                  </h3>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f59e0b' }}>
                    ₹{selectedProduct.price} <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>/{selectedProduct.unit}</span>
                  </div>
                </div>
              </div>

              <p style={{ color: '#4b5563', fontSize: '0.92rem', marginBottom: '20px', lineHeight: 1.6 }}>
                {selectedProduct.description}
              </p>

              {/* Nutrition breakdown cards */}
              {selectedProduct.nutrition && (
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111827', marginBottom: '12px' }}>
                    Certified Nutritional Breakdown:
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                    <div style={nutriCard}>
                      <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>Protein Content</span>
                      <strong style={{ fontSize: '1.1rem', color: '#065f46' }}>{selectedProduct.nutrition.protein}</strong>
                    </div>
                    <div style={nutriCard}>
                      <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>Fat (Low Lipids)</span>
                      <strong style={{ fontSize: '1.1rem', color: '#065f46' }}>{selectedProduct.nutrition.fat}</strong>
                    </div>
                    <div style={nutriCard}>
                      <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>Cholesterol</span>
                      <strong style={{ fontSize: '1.1rem', color: '#059669' }}>{selectedProduct.nutrition.cholesterol}</strong>
                    </div>
                    <div style={nutriCard}>
                      <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>Iron Content</span>
                      <strong style={{ fontSize: '1.1rem', color: '#d97706' }}>{selectedProduct.nutrition.iron}</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Health Benefits List */}
              {selectedProduct.benefits && (
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111827', marginBottom: '10px' }}>
                    Health & Medicinal Advantages:
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedProduct.benefits.map((b, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#374151' }}>
                        <Check size={16} color="#10b981" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button
                  onClick={() => {
                    handleAdd(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  <ShoppingCart size={16} />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={`https://wa.me/919773757129?text=Hello%20Kadaknath%20Farm,%20I%20want%20to%20order%20${encodeURIComponent(selectedProduct.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                  style={{ flex: 1 }}
                >
                  <MessageCircle size={16} />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              <div style={{ marginTop: '14px', textAlign: 'center' }}>
                <a
                  href="tel:+919773757129"
                  onClick={(e) => {
                    if (onCallClick) {
                      setSelectedProduct(null);
                      onCallClick(e);
                    }
                  }}
                  style={{
                    color: '#065f46',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    padding: '4px 8px',
                    borderRadius: '6px',
                  }}
                >
                  <Phone size={14} color="#d97706" />
                  <span>Have questions? Call Farm Hotline (+91 9773757129)</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .products-swipe-track {
          scrollbar-width: thin;
          scrollbar-color: #10b981 #f1f5f9;
        }
        .products-swipe-track::-webkit-scrollbar {
          height: 6px;
        }
        .products-swipe-track::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 9999px;
        }
        .products-swipe-track::-webkit-scrollbar-thumb {
          background: #10b981;
          border-radius: 9999px;
        }
        .product-swipe-card {
          flex: 0 0 310px !important;
          width: 310px !important;
          min-width: 310px !important;
        }
        @media (max-width: 640px) {
          /* Compact card size for mobile view */
          .product-swipe-card {
            flex: 0 0 215px !important;
            width: 215px !important;
            min-width: 215px !important;
            max-width: 230px !important;
            border-radius: 14px !important;
          }
          .product-card-img-wrap {
            height: 115px !important;
          }
          .product-card-body {
            padding: 10px !important;
          }
          .product-card-title {
            font-size: 0.88rem !important;
            margin-bottom: 4px !important;
            line-height: 1.25 !important;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          /* Remove unnecessary bulky items inside cards on mobile */
          .product-card-desc,
          .product-card-benefit {
            display: none !important;
          }

          .product-card-price-row {
            padding-top: 6px !important;
            margin-bottom: 8px !important;
          }
          .product-card-price {
            font-size: 1.15rem !important;
          }
          .product-card-info-btn {
            font-size: 0.68rem !important;
          }

          /* Compact Buttons on Mobile */
          .product-card-btn-grid {
            gap: 6px !important;
          }
          .product-card-btn-grid .btn {
            padding: 7px 4px !important;
            font-size: 0.72rem !important;
            min-height: 32px !important;
            border-radius: 8px !important;
          }
          .product-card-btn-grid svg {
            width: 13px !important;
            height: 13px !important;
          }

          .products-swipe-track {
            gap: 12px !important;
            padding-bottom: 12px !important;
          }

          .catalog-controls {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 10px !important;
            margin-bottom: 18px !important;
          }
          .catalog-search {
            max-width: 100% !important;
            width: 100% !important;
          }
          .catalog-search input {
            padding: 8px 12px 8px 36px !important;
            font-size: 0.82rem !important;
          }
          .catalog-tabs {
            overflow-x: auto;
            flex-wrap: nowrap !important;
            padding-bottom: 4px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .catalog-tabs::-webkit-scrollbar {
            display: none;
          }
          .catalog-tabs button {
            white-space: nowrap;
            padding: 6px 14px !important;
            font-size: 0.78rem !important;
          }
        }
      `}</style>
    </section>
  );
};

const nutriCard = {
  background: '#f8faf8',
  border: '1px solid #e2e8e3',
  borderRadius: '10px',
  padding: '12px',
  display: 'flex',
  flexDirection: 'column',
};
