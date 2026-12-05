import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

export const ContactSection: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [inquiryText, setInquiryText] = useState('');

  const inquiryLines = [
    'Assalam-o-Alaikum *BIG BITE FASTFOOD*!',
    senderName.trim() ? `From: ${senderName.trim()}` : '',
    inquiryText.trim() || 'I would like to place an order / ask about delivery.',
  ].filter(Boolean);

  const whatsAppInquiryUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    inquiryLines.join('\n')
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_INFO.address
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#050507] py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#ff1e2d] uppercase">
            Contact &amp; Location
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Visit Us or Order Direct on WhatsApp
          </h2>
          <p className="mt-2 text-sm text-neutral-400">
            Serving hot takeaway and fast local delivery across Sharaqpur Khurd and Kot Abdul
            Malik.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Business Details */}
          <div className="lg:col-span-6 space-y-5 rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider">Phone</div>
                <a
                  href="tel:+923034920820"
                  className="mt-0.5 block font-mono text-base font-semibold text-white hover:text-[#ff1e2d] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/[0.06] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider">WhatsApp</div>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block font-mono text-base font-semibold text-white hover:text-[#ff1e2d] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/[0.06] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider">Address</div>
                <p className="mt-0.5 text-sm sm:text-base text-white">{BUSINESS_INFO.address}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#ff1e2d] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/[0.06] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider">Opening Hours</div>
                <p className="mt-0.5 text-sm text-neutral-200">{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp Order / Message Form */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Quick WhatsApp Message
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400">
                Need catering, bulk pizza deals, or custom delivery instructions? Message our
                counter directly.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-neutral-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ali Raza"
                    className="w-full rounded-lg border border-white/10 bg-[#111118] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-neutral-300 mb-1.5"
                  >
                    Order Details or Inquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={inquiryText}
                    onChange={(e) => setInquiryText(e.target.value)}
                    placeholder="e.g. 2 Zinger Burgers and 1 Large Crown Crust Pizza for Main Bazar delivery..."
                    className="w-full rounded-lg border border-white/10 bg-[#111118] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-neutral-400 font-mono tabular-nums">
                WhatsApp: {BUSINESS_INFO.whatsappDisplay}
              </span>
              <a
                href={whatsAppInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#ff1e2d] bg-black/60 px-7 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_16px_rgba(255,30,45,0.3)] hover:bg-[#ff1e2d] transition-all"
              >
                ORDER NOW ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
