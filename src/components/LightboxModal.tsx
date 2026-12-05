import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxSlide {
  image: string;
  title: string;
  caption: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  whatsAppHref: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  whatsAppHref,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) return null;

  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl border border-white/10 bg-[#08080c] overflow-hidden shadow-[0_0_60px_rgba(255,30,45,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Lightbox Controls */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <div>
            <h3 className="font-display text-base sm:text-lg font-semibold text-white">
              {current.title}
            </h3>
            <p className="text-xs text-neutral-400">{current.caption}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121218] px-3 py-1.5 text-xs text-neutral-200 hover:border-[#ff1e2d] hover:text-white transition-colors cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              <span>{zoomed ? '100%' : '150%'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#121218] text-neutral-200 hover:border-[#ff1e2d] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Image Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black flex items-center justify-center">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            onClick={() => setZoomed((z) => !z)}
            className={`h-full w-full object-contain transition-transform duration-500 ease-out cursor-zoom-in ${
              zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
            }`}
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-[#ff1e2d] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-[#ff1e2d] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom CTA Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-3.5 bg-[#060609]">
          <span className="font-mono text-xs text-neutral-400 tabular-nums">
            {activeIndex + 1} / {slides.length}
          </span>
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] px-6 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#ff1e2d] transition-colors"
          >
            ORDER NOW ON WHATSAPP
          </a>
        </div>
      </div>
    </div>
  );
};
