import React from 'react';
import { motion } from 'motion/react';
import { ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/menuData';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  return (
    <section
      id="gallery"
      className="bg-[#050507] py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#ff1e2d] uppercase">
              Visual Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              The Midnight Food Gallery
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-400">
            Click any photograph to open our full-screen zoom lightbox and inspect every crispy
            layer up close.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item: GalleryItem, idx: number) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => onOpenLightbox(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b10] text-left hover:border-[#ff1e2d]/60 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1e2d]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <ZoomIn className="h-4 w-4 text-[#ff1e2d]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#ff1e2d] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-300 line-clamp-2">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
