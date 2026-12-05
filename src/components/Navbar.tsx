import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BigBiteLogo } from './BigBiteLogo';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
  onOpenRegister: () => void;
  whatsAppHref: string;
  isRegistered: boolean;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  cartCount,
  onOpenCart,
  onOpenRegister,
  whatsAppHref,
  isRegistered,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050507]/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Small Big Bite Logo */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1e2d] rounded-md"
          aria-label="Big Bite Fastfood Home"
        >
          <BigBiteLogo className="h-8 w-8" />
        </a>

        {/* Center-Left Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#ff1e2d]'
                    : 'text-neutral-200 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Register, Cart trigger (when needed), and thin red-outlined ORDER NOW */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={onOpenRegister}
            className="hidden md:inline-block text-[13px] font-medium text-neutral-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isRegistered ? 'Account' : 'Register'}
          </button>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#ff1e2d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#ff1e2d]" />
              <span className="font-mono tabular-nums">{cartCount}</span>
            </button>
          )}

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] bg-black/60 px-5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_0_12px_rgba(255,30,45,0.28)] hover:bg-[#ff1e2d] hover:shadow-[0_0_20px_rgba(255,30,45,0.6)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            ORDER NOW
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center p-2 text-neutral-200 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#07070b]/98 px-5 py-4 space-y-3">
          <div className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-sm font-medium ${
                    isActive ? 'text-[#ff1e2d]' : 'text-neutral-200 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRegister();
              }}
              className="py-1.5 text-left text-sm font-medium text-neutral-200 hover:text-white cursor-pointer"
            >
              {isRegistered ? 'Saved Delivery Profile' : 'Register'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              className="py-1.5 text-left text-sm font-medium text-neutral-200 hover:text-white flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#ff1e2d]" />
              <span>View Cart ({cartCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
