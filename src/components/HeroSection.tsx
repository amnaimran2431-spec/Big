import React from 'react';
import { IMAGES } from '../data/menuData';

interface HeroSectionProps {
  whatsAppHref: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ whatsAppHref }) => {
  return (
    <section
      id="home"
      className="relative min-h-[620px] lg:min-h-[92vh] w-full overflow-hidden bg-[#050507] pt-14 flex items-center"
    >
      {/* Architectural dark charcoal wall & neon red strip on the left matching reference */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Subtle dark architectural panel geometry */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 48%, rgba(255, 30, 45, 0.14) 0%, rgba(16, 16, 22, 0.9) 46%, #050507 100%)',
          }}
        />

        {/* Horizontal glowing crimson neon light bar on left recessed wall */}
        <div
          className="animate-neon-pulse absolute left-0 top-[30%] hidden sm:block h-[3px] w-[42%] lg:w-[38%]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,30,45,0.95) 0%, rgba(255,30,45,0.85) 75%, rgba(255,30,45,0) 100%)',
            boxShadow:
              '0 0 18px 3px rgba(255, 30, 45, 0.85), 0 0 54px 10px rgba(255, 30, 45, 0.35)',
          }}
        />
        {/* Subtle vertical neon corner accent */}
        <div
          className="absolute left-[26%] top-[14%] hidden lg:block h-[16%] w-[1px] opacity-35"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,30,45,0) 0%, rgba(255,30,45,0.7) 100%)',
          }}
        />

        {/* Glossy dark tabletop surface along bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[23%] sm:h-[24%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 17, 22, 0.88) 0%, #09090d 45%, #040406 100%)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: 'inset 0 24px 60px -20px rgba(255, 30, 45, 0.18)',
          }}
        />
        {/* Dark tabletop front chamfer & crimson under-glow */}
        <div
          className="absolute bottom-0 right-0 h-[14%] w-[24%] hidden lg:block"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 30, 45, 0.45) 0%, rgba(160, 10, 22, 0.12) 60%, transparent 100%)',
            clipPath: 'polygon(100% 0, 0 100%, 100% 100%)',
          }}
        />
      </div>

      {/* RIGHT SIDE: Large Cinematic Black-Bun Burger with Neon Red Trails + Smooth Zoom */}
      <div className="pointer-events-none absolute inset-0 flex justify-end items-center">
        <div className="relative h-full w-full lg:w-[74%] overflow-hidden animate-hero-zoom">
          <div className="relative h-full w-full animate-burger-breath">
            <img
              src={IMAGES.hero}
              alt="The Midnight Feast charcoal black-bun gourmet burger wrapped in neon red light trails"
              referrerPolicy="no-referrer"
              className="hero-burger-mask h-full w-full object-cover object-right lg:object-[86%_center] select-none"
            />
          </div>

          {/* Animated SVG Neon Light Trails overlay enhancing the swirling red glow */}
          <svg
            viewBox="0 0 800 600"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
            aria-hidden="true"
          >
            <path
              d="M360 390 C 310 470, 490 500, 620 350 C 710 245, 690 120, 775 110"
              stroke="#ff1e2d"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="animate-neon-trail"
              style={{ filter: 'drop-shadow(0 0 10px #ff1e2d)' }}
            />
            <path
              d="M420 205 C 520 140, 705 215, 650 320"
              stroke="#ff4b58"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="animate-neon-trail"
              style={{ filter: 'drop-shadow(0 0 8px #ff1e2d)', animationDelay: '-3s' }}
            />
          </svg>

          {/* Subtle floating ingredient accents around right-side burger */}
          <div
            className="animate-float-slow absolute right-[36%] top-[18%] hidden md:block h-4 w-4 rounded-full bg-gradient-to-br from-lime-400/70 to-emerald-700/80 blur-[0.5px] shadow-[0_0_12px_rgba(132,204,22,0.35)]"
            aria-hidden="true"
          />
          <div
            className="animate-float-reverse absolute right-[10%] top-[24%] hidden md:block h-3 w-6 rounded-full bg-gradient-to-r from-amber-500/75 to-orange-700/70 rotate-12 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
            aria-hidden="true"
          />
          <div
            className="animate-float-slow absolute right-[40%] bottom-[28%] hidden md:block h-2.5 w-2.5 rounded-full bg-[#ff1e2d] shadow-[0_0_14px_4px_rgba(255,30,45,0.8)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Mobile bottom readability scrim so left text remains sharp on small screens */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-transparent lg:via-[#050507]/45 lg:w-[58%]"
        aria-hidden="true"
      />

      {/* LEFT SIDE: Stacked Headline, Short Description, and Thin Red-Outlined ORDER NOW CTA */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-14 py-20 lg:py-24">
        <div className="max-w-[440px]">
          <h1 className="font-display text-white leading-[1.05] tracking-[-0.01em] text-left">
            <span className="block text-[2.25rem] sm:text-[2.75rem] lg:text-[3.15rem] font-normal text-white/95">
              The
            </span>
            <span className="block text-[2.65rem] sm:text-[3.35rem] lg:text-[3.85rem] font-semibold tracking-[0.03em] uppercase">
              MIDNIGHT
            </span>
            <span className="block text-[2.65rem] sm:text-[3.35rem] lg:text-[3.85rem] font-semibold tracking-[0.03em] uppercase">
              FEAST
            </span>
          </h1>

          <p className="mt-5 max-w-[360px] text-[13.5px] sm:text-[14.5px] leading-[1.65] text-neutral-300 font-normal">
            Indulge in the ultimate burger experience at Big Bite Fastfood, where every bite is
            crafted fresh with the finest ingredients.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] bg-black/55 px-8 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_18px_rgba(255,30,45,0.34)] hover:bg-[#ff1e2d] hover:shadow-[0_0_26px_rgba(255,30,45,0.68)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1e2d]"
            >
              ORDER NOW
            </a>
            <a
              href="#products"
              className="text-xs font-medium tracking-[0.08em] text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-[#ff1e2d] transition-colors"
            >
              Explore Full Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
