import React from 'react';
import { BUSINESS_INFO } from '../data/menuData';
import { BigBiteLogo } from './BigBiteLogo';

interface FooterProps {
  whatsAppHref: string;
}

export const Footer: React.FC<FooterProps> = ({ whatsAppHref }) => {
  return (
    <footer className="bg-[#030305] border-t border-white/[0.08] py-12">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <BigBiteLogo className="h-9 w-9" />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-neutral-400">
              BIG BITE FASTFOOD — Crafting Midnight Feast Zinger Burgers, Shawarma, Paratha Rolls,
              and Crown Crust Pizzas in Sharaqpur Khurd, Kot Abdul Malik.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="font-semibold text-white uppercase tracking-wider mb-3">Quick Links</div>
            <a href="#home" className="block text-neutral-400 hover:text-white transition-colors">
              Home
            </a>
            <a href="#products" className="block text-neutral-400 hover:text-white transition-colors">
              Products &amp; Menu
            </a>
            <a href="#gallery" className="block text-neutral-400 hover:text-white transition-colors">
              Food Gallery
            </a>
            <a href="#about" className="block text-neutral-400 hover:text-white transition-colors">
              About Us
            </a>
            <a href="#contact" className="block text-neutral-400 hover:text-white transition-colors">
              Contact Us
            </a>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <div className="font-semibold text-white uppercase tracking-wider mb-3">
              Order &amp; Location
            </div>
            <p className="text-neutral-400">{BUSINESS_INFO.address}</p>
            <p className="text-neutral-300 font-mono tabular-nums">
              Phone: {BUSINESS_INFO.phoneDisplay}
            </p>
            <p className="text-neutral-300 font-mono tabular-nums">
              WhatsApp: {BUSINESS_INFO.whatsappDisplay}
            </p>
            <div className="pt-2">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] px-5 py-2 text-[11px] font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#ff1e2d] transition-colors"
              >
                ORDER NOW
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} BIG BITE FASTFOOD. All rights reserved.</p>
          <p>Main Bazar, Sharaqpur Khurd, Kot Abdul Malik, Pakistan</p>
        </div>
      </div>
    </footer>
  );
};
