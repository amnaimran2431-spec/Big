/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxModal, LightboxSlide } from './components/LightboxModal';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { RegisterModal } from './components/RegisterModal';
import {
  buildWhatsAppOrderUrl,
  CartItem,
  CustomerProfile,
  GALLERY_ITEMS,
  MenuItem,
} from './data/menuData';

const CART_STORAGE_KEY = 'bigbite_cart_v1';
const CUSTOMER_STORAGE_KEY = 'bigbite_customer_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerProfile>(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      return raw
        ? (JSON.parse(raw) as CustomerProfile)
        : { name: '', phone: '', address: '' };
    } catch {
      return { name: '', phone: '', address: '' };
    }
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  // Track active nav section while scrolling
  useEffect(() => {
    const sections = ['home', 'products', 'about', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (item: MenuItem, size?: 'M' | 'L') => {
    const unitPrice = item.sizes ? item.sizes[size || 'M'] : item.price || 0;
    const cartKey = size ? `${item.id}-${size}` : item.id;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: item.id,
          name: item.name,
          category: item.category,
          size,
          unitPrice,
          quantity: 1,
          image: item.image,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const handleOpenGalleryLightbox = (index: number) => {
    setLightboxSlides(
      GALLERY_ITEMS.map((g) => ({
        image: g.image,
        title: g.title,
        caption: g.caption,
      }))
    );
    setLightboxIndex(index);
  };

  const handlePreviewSingleImage = (image: string, title: string, caption: string) => {
    setLightboxSlides([{ image, title, caption }]);
    setLightboxIndex(0);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const globalWhatsAppHref = useMemo(
    () => buildWhatsAppOrderUrl(cart, customer),
    [cart, customer]
  );

  const isRegistered = Boolean(customer.name || customer.phone);

  return (
    <div className="min-h-screen bg-[#050507] text-white">
      <Navbar
        activeSection={activeSection}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        whatsAppHref={globalWhatsAppHref}
        isRegistered={isRegistered}
      />

      <main>
        <HeroSection whatsAppHref={globalWhatsAppHref} />

        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenCart={() => setIsCartOpen(true)}
          onPreviewImage={handlePreviewSingleImage}
        />

        <GallerySection onOpenLightbox={handleOpenGalleryLightbox} />

        <AboutSection whatsAppHref={globalWhatsAppHref} />

        <ContactSection />
      </main>

      <Footer whatsAppHref={globalWhatsAppHref} />

      {/* Compact Floating Order Button when items are in Cart */}
      {cartCount > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open order cart"
          className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#ff1e2d] bg-[#0a0a0f]/95 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,45,0.45)] hover:bg-[#ff1e2d] transition-all cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 text-[#ff1e2d] group-hover:text-white" />
          <span className="font-mono tabular-nums">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'} · Rs. {cartSubtotal}
          </span>
        </button>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        customer={customer}
        onUpdateCustomer={setCustomer}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        customer={customer}
        onSaveCustomer={setCustomer}
      />

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        whatsAppHref={globalWhatsAppHref}
      />
    </div>
  );
}
