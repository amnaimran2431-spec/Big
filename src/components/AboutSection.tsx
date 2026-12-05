import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGES } from '../data/menuData';

interface AboutSectionProps {
  whatsAppHref: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ whatsAppHref }) => {
  return (
    <section
      id="about"
      className="bg-[#08080c] py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c12]"
          >
            <img
              src={IMAGES.burgers}
              alt="Freshly grilled burgers and crispy zingers prepared at Big Bite Fastfood"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full min-h-[300px] w-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#ff1e2d] uppercase">
              About Big Bite Fastfood
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Sharaqpur Khurd&apos;s Late-Night Flavor Destination
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-neutral-300">
              Located in the heart of Main Bazar, Sharaqpur Khurd, Kot Abdul Malik,{' '}
              <strong className="font-semibold text-white">BIG BITE FASTFOOD</strong> brings
              high-heat grill craft, crispy golden zinger fillets, flaky stuffed paratha rolls, and
              oven-baked Crown Crust pizzas together under one roof.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-400">
              Every burger patty, shami kabab, shawarma wrap, and malai boti pizza is prepared fresh
              on order — balancing bold Pakistani spice blends with crisp textures and molten
              cheddar &amp; mozzarella.
            </p>

            {/* Clean Typographic Highlights (No pill spam) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">25+</div>
                <div className="mt-1 text-xs text-neutral-400">Fresh Burgers, Wraps &amp; Deals</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  Rs. 140
                </div>
                <div className="mt-1 text-xs text-neutral-400">Starting Everyday Value</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  2:00 AM
                </div>
                <div className="mt-1 text-xs text-neutral-400">Midnight Kitchen Service</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] bg-black/60 px-7 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_16px_rgba(255,30,45,0.3)] hover:bg-[#ff1e2d] transition-all duration-200"
              >
                ORDER NOW
              </a>
              <span className="text-xs text-neutral-400">{BUSINESS_INFO.hours}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
