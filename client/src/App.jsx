import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PosterShowcase } from './components/PosterShowcase';
import { WhyKadaknath } from './components/WhyKadaknath';
import { FarmGallery } from './components/FarmGallery';
import { ProductCatalog } from './components/ProductCatalog';
import { FarmTour } from './components/FarmTour';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CartModal } from './components/CartModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { CallModal } from './components/CallModal';
import { Footer } from './components/Footer';
import { MessageCircle, Phone } from 'lucide-react';

export function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('kadaknath_farm_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('kadaknath_admin_auth') === 'true';
  });

  const checkIsAdminPath = () => {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
    const hash = window.location.hash.toLowerCase().replace(/\/+$/, '');
    return path === '/admin' || hash === '#admin' || hash === '#/admin';
  };

  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    const isAuth = sessionStorage.getItem('kadaknath_admin_auth') === 'true';
    return isAuth && checkIsAdminPath();
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(() => {
    const isAuth = sessionStorage.getItem('kadaknath_admin_auth') === 'true';
    return !isAuth && checkIsAdminPath();
  });

  const [placedOrder, setPlacedOrder] = useState(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  const handleCallClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsCallModalOpen(true);
    try {
      window.location.href = 'tel:+919773757129';
    } catch {
      // ignore if unhandled
    }
  };

  const [currentRoute, setCurrentRoute] = useState(() => {
    const hash = window.location.hash;
    return hash === '#farm-gallery' || hash === '#gallery' ? 'gallery' : 'home';
  });

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('kadaknath_farm_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [cart]);

  // Handle URL routing (/admin, #farm-gallery, browser back/forward)
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.toLowerCase().replace(/\/+$/, '');

      if (checkIsAdminPath()) {
        const isAuth = sessionStorage.getItem('kadaknath_admin_auth') === 'true';
        if (isAuth) {
          setIsAdminOpen(true);
          setIsLoginModalOpen(false);
        } else {
          setIsAdminOpen(false);
          setIsLoginModalOpen(true);
        }
      } else if (hash === '#farm-gallery' || hash === '#gallery') {
        setIsAdminOpen(false);
        setIsLoginModalOpen(false);
        setCurrentRoute('gallery');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setIsAdminOpen(false);
        setIsLoginModalOpen(false);
        setCurrentRoute('home');
        if (hash && hash !== '#') {
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // IntersectionObserver to trigger animations when elements scroll into view
  useEffect(() => {
    const setupObserver = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      const targets = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)');
      targets.forEach((target) => observer.observe(target));
      return observer;
    };

    const obs = setupObserver();
    const timer = setTimeout(setupObserver, 250);

    return () => {
      clearTimeout(timer);
      if (obs) obs.disconnect();
    };
  }, [currentRoute, isAdminOpen]);

  const tickerHighlights = [
    { icon: '🌿', text: '100% Organically Fed' },
    { icon: '💉', text: 'Zero Antibiotics & Hormones' },
    { icon: '🏆', text: 'GI-Tagged Pure Kadaknath' },
    { icon: '🐔', text: 'Free-Range Desi Roosters' },
    { icon: '🥚', text: 'Daily Gathered Medicinal Eggs' },
    { icon: '📍', text: 'Open Pasture Farm in Gurugram' },
    { icon: '🚚', text: 'Direct Farm-to-Home Delivery' },
    { icon: '⭐', text: '4.9 / 5 NCR Customer Rating' },
    { icon: '📞', text: 'Farm Hotline: 9773757129' },
  ];

  const handleNavigate = (route, targetHash = '') => {
    setIsAdminOpen(false);
    setIsLoginModalOpen(false);
    if (window.location.pathname.toLowerCase().startsWith('/admin')) {
      window.history.pushState(null, '', '/');
    }
    if (route === 'gallery') {
      setCurrentRoute('gallery');
      window.location.hash = '#farm-gallery';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentRoute('home');
      if (targetHash) {
        window.location.hash = targetHash;
        setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('kadaknath_admin_auth', 'true');
    setIsLoginModalOpen(false);
    setIsAdminOpen(true);
    if (!window.location.pathname.toLowerCase().startsWith('/admin') && !window.location.hash.toLowerCase().includes('admin')) {
      window.history.pushState(null, '', '/admin');
    }
  };

  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
    if (checkIsAdminPath()) {
      window.history.pushState(null, '', '/');
      setIsAdminOpen(false);
      setCurrentRoute('home');
    }
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (checkIsAdminPath()) {
      window.history.pushState(null, '', '/');
    }
    setCurrentRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('kadaknath_admin_auth');
    setIsAdminOpen(false);
    if (checkIsAdminPath()) {
      window.history.pushState(null, '', '/');
    }
    setCurrentRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add item to cart
  const handleAddToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  // Update item quantity
  const handleUpdateQty = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item._id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  // Remove item
  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item._id !== productId));
  };

  // Clear cart
  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToProducts = () => {
    if (currentRoute !== 'home') {
      handleNavigate('home', '#products');
    } else {
      const el = document.getElementById('products') || document.getElementById('offerings');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdminOpen={isAdminOpen}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onCallClick={handleCallClick}
      />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {isAdminOpen ? (
          <AdminDashboard
            onClose={handleCloseAdmin}
            onLogout={handleLogout}
          />
        ) : currentRoute === 'gallery' ? (
          <FarmGallery onBackToHome={() => handleNavigate('home')} />
        ) : (
          <>
            <Hero onExploreClick={scrollToProducts} onCallClick={handleCallClick} />

            {/* Dynamic Infinite Running Trust Marquee Bar */}
            <div className="marquee-container" aria-label="Key Farm Highlights">
              <div className="marquee-track">
                {[...tickerHighlights, ...tickerHighlights].map((item, idx) => (
                  <span key={idx} className="marquee-item">
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                    <span className="marquee-dot">•</span>
                  </span>
                ))}
              </div>
            </div>

            <PosterShowcase onCallClick={handleCallClick} />
            <WhyKadaknath />
            <ProductCatalog
              onAddToCart={handleAddToCart}
              onOpenCart={() => setIsCartOpen(true)}
              onCallClick={handleCallClick}
            />
            <FarmTour onNavigateToGallery={() => handleNavigate('gallery')} />
            <Testimonials />
            <FaqSection />
            <ContactSection onCallClick={handleCallClick} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onCallClick={handleCallClick} />

      {/* Sticky Floating Quick Contact Actions on Bottom Right */}
      <div
        className="floating-quick-actions"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 990,
        }}
      >
        {/* Call button */}
        <a
          href="tel:+919773757129"
          onClick={handleCallClick}
          title="Call Kadaknath & Desi Chicken Farm Hotline: +91 9773757129"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: '#064e3b',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(6, 78, 59, 0.4)',
            border: '2px solid #34d399',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Phone size={22} color="#fcd34d" />
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20want%20to%20order/enquire."
          target="_blank"
          rel="noreferrer"
          title="Direct WhatsApp Order"
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: '#25D366',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(37, 211, 102, 0.5)',
            textDecoration: 'none',
            transition: 'transform 0.2s ease',
          }}
          className="whatsapp-pulse"
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <MessageCircle size={30} />
        </a>
      </div>

      {/* Admin Login Verification Modal */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={handleCloseLoginModal}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Cart Drawer / Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderSuccess={(order) => setPlacedOrder(order)}
      />

      {/* Order Success Confirmation Modal */}
      <OrderSuccessModal
        order={placedOrder}
        onClose={() => setPlacedOrder(null)}
        onCallClick={handleCallClick}
      />

      {/* Direct Call & Hotline Modal */}
      <CallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
      />
    </div>
  );
}

export default App;
