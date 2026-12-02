import React, { useState, useEffect } from 'react';
import { Phone, ShoppingCart, ShieldCheck, Menu, X } from 'lucide-react';

export const Navbar = ({
  cartCount,
  onOpenCart,
  isAdminOpen = false,
  currentRoute = 'home',
  onNavigate,
  onCallClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash;
    if (hash === '#farm-gallery' || hash === '#gallery') return 'gallery';
    if (hash === '#products') return 'products';
    if (hash === '#why-kadaknath') return 'why-kadaknath';
    if (hash === '#contact') return 'contact';
    return 'home';
  });

  const handleNavClick = (e, targetHash) => {
    e.preventDefault();
    if (mobileMenuOpen) setMobileMenuOpen(false);

    let nextSection = 'home';
    if (targetHash === '#products') nextSection = 'products';
    else if (targetHash === '#why-kadaknath') nextSection = 'why-kadaknath';
    else if (targetHash === '#farm-gallery') nextSection = 'gallery';
    else if (targetHash === '#contact') nextSection = 'contact';

    setActiveSection(nextSection);

    if (onNavigate) {
      if (targetHash === '#farm-gallery') {
        onNavigate('gallery');
      } else {
        onNavigate('home', targetHash);
      }
    } else {
      window.location.hash = targetHash;
    }
  };

  // Sync active section with route changes and scrolling
  useEffect(() => {
    if (currentRoute === 'gallery') {
      setActiveSection('gallery');
      return;
    }

    const handleScroll = () => {
      if (currentRoute !== 'home' || isAdminOpen) return;

      const scrollY = window.scrollY;
      if (scrollY < 200) {
        setActiveSection('home');
        return;
      }

      const sections = [
        { id: 'contact', name: 'contact' },
        { id: 'why-kadaknath', name: 'why-kadaknath' },
        { id: 'products', name: 'products' },
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 150) {
            setActiveSection(sec.name);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute, isAdminOpen]);

  const getNavLinkStyle = (sectionKey) => {
    const isActive = !isAdminOpen && activeSection === sectionKey;
    return {
      ...navLinkStyle,
      color: isActive ? '#059669' : '#2d3748',
      fontWeight: isActive ? 700 : 600,
      borderBottom: isActive ? '2.5px solid #059669' : '2.5px solid transparent',
      paddingBottom: '4px',
      transition: 'all 0.2s ease',
    };
  };

  const getMobileNavLinkStyle = (sectionKey) => {
    const isActive = !isAdminOpen && activeSection === sectionKey;
    return {
      ...mobileNavLinkStyle,
      color: isActive ? '#059669' : '#1a202c',
      fontWeight: isActive ? 700 : 600,
      background: isActive ? '#ecfdf5' : 'transparent',
      borderRadius: '8px',
      padding: '8px 14px',
      borderLeft: isActive ? '3px solid #059669' : '3px solid transparent',
      transition: 'all 0.2s ease',
    };
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, width: '100%' }}>
      {/* Top Banner Bar */}
      <div style={{
        background: 'linear-gradient(90deg, #064e3b 0%, #065f46 50%, #047857 100%)',
        color: '#e6f4ea',
        padding: '8px 16px',
        fontSize: '0.82rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={15} color="#34d399" />
              <strong>100% PURE DESI & KADAKNATH BREED</strong> • Raised with Natural Feed • 🕒 Open 24/7
            </span>
            <span style={{ opacity: 0.8, display: 'none', md: 'inline' }} className="hide-mobile">
              📍 Farm Fresh Delivery in Gurugram & Delhi NCR
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a
              href="tel:+919773757129"
              onClick={onCallClick}
              title="Call Farm Hotline: +91 9773757129"
              style={{ color: '#fef3c7', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}
            >
              <Phone size={14} color="#f59e0b" />
              <span>Orders: 9773757129</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="glass-panel" style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
        borderBottom: '1px solid rgba(6, 95, 70, 0.1)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '76px'
        }}>
          {/* Logo with Kadaknath Face Image */}
          {/* Logo with Kadaknath Face Image */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '')}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            <div
              className="navbar-logo-img"
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#0a0f0d',
                boxShadow: '0 4px 12px rgba(6, 78, 59, 0.35)',
                border: '2.5px solid #10b981',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/images/kadaknath-rooster.jpg"
                alt="Kadaknath Rooster Face Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '64% 18%',
                  transform: 'scale(1.22)',
                  display: 'block',
                }}
              />
            </div>
            <div>
              <div
                className="navbar-logo-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.18rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#064e3b',
                  lineHeight: 1.15
                }}
              >
                KADAKNATH & DESI
              </div>
              <div
                className="navbar-logo-sub"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#f59e0b',
                  textTransform: 'uppercase'
                }}
              >
                CHICKEN FARM • 100% PURE
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px'
          }} className="desktop-nav">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '')}
              style={getNavLinkStyle('home')}
            >
              Home
            </a>
            <a
              href="#products"
              onClick={(e) => handleNavClick(e, '#products')}
              style={getNavLinkStyle('products')}
            >
              Products
            </a>
            <a
              href="#why-kadaknath"
              onClick={(e) => handleNavClick(e, '#why-kadaknath')}
              style={getNavLinkStyle('why-kadaknath')}
            >
              Why Kadaknath?
            </a>
            <a
              href="#farm-gallery"
              onClick={(e) => handleNavClick(e, '#farm-gallery')}
              style={{
                ...navLinkStyle,
                color: !isAdminOpen && activeSection === 'gallery' ? '#059669' : '#2d3748',
                fontWeight: !isAdminOpen && activeSection === 'gallery' ? 800 : 600,
                background: !isAdminOpen && activeSection === 'gallery' ? '#ecfdf5' : 'transparent',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: !isAdminOpen && activeSection === 'gallery' ? '1px solid #a7f3d0' : '1px solid transparent',
                transition: 'all 0.2s ease',
              }}
            >
              Farm Gallery
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              style={getNavLinkStyle('contact')}
            >
              Contact
            </a>
          </div>

          {/* Actions: Cart, Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1.5px solid #d1fae5',
                background: '#ecfdf5',
                color: '#065f46',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              aria-label="View shopping cart"
            >
              <ShoppingCart size={20} color="#065f46" />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#f59e0b',
                  color: '#111827',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                }}>
                  {cartCount}
                </span>
              )}
            </button>


            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#065f46'
              }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div style={{
            background: '#ffffff',
            padding: '16px 24px',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '')}
              style={getMobileNavLinkStyle('home')}
            >
              Home
            </a>
            <a href="#products" onClick={(e) => handleNavClick(e, '#products')} style={getMobileNavLinkStyle('products')}>Products</a>
            <a href="#why-kadaknath" onClick={(e) => handleNavClick(e, '#why-kadaknath')} style={getMobileNavLinkStyle('why-kadaknath')}>Why Kadaknath?</a>
            <a
              href="#farm-gallery"
              onClick={(e) => handleNavClick(e, '#farm-gallery')}
              style={{
                ...mobileNavLinkStyle,
                color: !isAdminOpen && activeSection === 'gallery' ? '#059669' : '#1a202c',
                fontWeight: !isAdminOpen && activeSection === 'gallery' ? 800 : 600,
                background: !isAdminOpen && activeSection === 'gallery' ? '#ecfdf5' : 'transparent',
                padding: '8px 12px',
                borderRadius: '8px',
                borderLeft: !isAdminOpen && activeSection === 'gallery' ? '3px solid #059669' : '3px solid transparent',
              }}
            >
              Farm Gallery
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} style={getMobileNavLinkStyle('contact')}>Contact Us</a>
            <a
              href="tel:+919773757129"
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onCallClick) onCallClick(e);
              }}
              style={{
                ...mobileNavLinkStyle,
                color: '#064e3b',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ecfdf5',
                padding: '10px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                marginTop: '4px',
              }}
            >
              <Phone size={16} color="#059669" />
              <span>Call Hotline: +91 9773757129</span>
            </a>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 992px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hide-mobile { display: none !important; }
        }
        @media (max-width: 520px) {
          .navbar-logo-img { width: 40px !important; height: 40px !important; }
          .navbar-logo-title { font-size: 1.02rem !important; }
          .navbar-logo-sub { font-size: 0.62rem !important; letter-spacing: 0.08em !important; }
        }
      `}</style>
    </header>
  );
};

const navLinkStyle = {
  fontFamily: 'var(--font-heading)',
  fontSize: '0.94rem',
  fontWeight: 600,
  color: '#2d3748',
  textDecoration: 'none',
  padding: '6px 0',
  position: 'relative',
  transition: 'color 0.2s ease',
};

const mobileNavLinkStyle = {
  fontSize: '1rem',
  fontWeight: 600,
  color: '#1a202c',
  textDecoration: 'none',
  padding: '8px 0',
};
