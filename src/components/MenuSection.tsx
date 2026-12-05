import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  CartItem,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menuData';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem, size?: 'M' | 'L') => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onOpenCart: () => void;
  onPreviewImage: (image: string, title: string, caption: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
  onPreviewImage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [pizzaSizes, setPizzaSizes] = useState<Record<string, 'M' | 'L'>>({});

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getPizzaSize = (id: string): 'M' | 'L' => pizzaSizes[id] || 'M';

  return (
    <section
      id="products"
      className="relative bg-[#07070a] py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-white/[0.08]"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#ff1e2d] uppercase">
              Big Bite Fastfood Menu
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Crafted Hot &amp; Fresh to Order
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-400">
              Select your favorites, choose Medium or Large crusts on specialty pizzas, and send your
              complete order straight to our WhatsApp kitchen.
            </p>
          </div>

          {/* Search & Cart Trigger */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, pizza, deals..."
                aria-label="Search menu items"
                className="w-full sm:w-64 rounded-full border border-white/10 bg-[#0d0d13] pl-10 pr-4 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ff1e2d] bg-[#ff1e2d]/10 px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#ff1e2d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="font-mono tabular-nums">
                Cart ({cartCount}) {cartCount > 0 ? `· Rs. ${cartTotal}` : ''}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#ff1e2d] text-white shadow-[0_0_18px_rgba(255,30,45,0.45)]'
                    : 'bg-[#101016] text-neutral-300 border border-white/[0.08] hover:border-[#ff1e2d]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#0c0c11] p-12 text-center">
            <p className="text-base font-medium text-white">No matching dishes found</p>
            <p className="mt-1 text-sm text-neutral-400">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 rounded-full border border-[#ff1e2d] px-6 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#ff1e2d] transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const activeSize = item.sizes ? getPizzaSize(item.id) : undefined;
              const activePrice = item.sizes
                ? item.sizes[activeSize || 'M']
                : item.price || 0;
              const cartKey = activeSize ? `${item.id}-${activeSize}` : item.id;
              const inCart = cart.find((c) => c.cartKey === cartKey);

              const quickWhatsApp = buildWhatsAppOrderUrl([
                {
                  cartKey,
                  id: item.id,
                  name: item.name,
                  category: item.category,
                  size: activeSize,
                  unitPrice: activePrice,
                  quantity: 1,
                  image: item.image,
                },
              ]);

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0c12] hover:border-[#ff1e2d]/45 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-12px_rgba(255,30,45,0.22)]"
                >
                  <div>
                    {/* Food Image with Hover Zoom + Lightbox Trigger */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#08080c]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c12] via-transparent to-black/25"
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        onClick={() => onPreviewImage(item.image, item.name, item.description)}
                        aria-label={`Zoom in on ${item.name}`}
                        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-neutral-200 border border-white/15 opacity-85 hover:opacity-100 hover:border-[#ff1e2d] hover:text-white transition-all cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3 text-xs text-neutral-400">
                        <span>{item.category}</span>
                        {item.sizes ? (
                          <span className="font-mono tabular-nums text-neutral-300">
                            M {item.sizes.M} / L {item.sizes.L}
                          </span>
                        ) : (
                          <span className="font-mono tabular-nums text-neutral-300">
                            Rs. {activePrice}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-400 line-clamp-2">
                        {item.description}
                      </p>

                      {/* Pizza Size Toggle (Medium / Large) */}
                      {item.sizes && (
                        <div className="mt-4 flex items-center gap-2">
                          {(['M', 'L'] as const).map((sz) => {
                            const selected = activeSize === sz;
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setPizzaSizes((prev) => ({ ...prev, [item.id]: sz }))
                                }
                                className={`flex-1 rounded-lg py-1.5 px-3 text-xs font-medium font-mono tabular-nums transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#ff1e2d]/15 text-white border border-[#ff1e2d]'
                                    : 'bg-[#12121a] text-neutral-400 border border-white/[0.08] hover:text-white'
                                }`}
                              >
                                {sz === 'M' ? `Medium · Rs. ${item.sizes!.M}` : `Large · Rs. ${item.sizes!.L}`}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Price + Add to Cart / Quantity + Direct ORDER NOW */}
                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-5 py-3.5 bg-[#0a0a0f]">
                    <div className="font-mono text-base font-semibold text-white tabular-nums">
                      Rs. {activePrice}
                    </div>

                    <div className="flex items-center gap-2">
                      {inCart ? (
                        <div className="inline-flex items-center rounded-full border border-white/15 bg-[#12121a]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(cartKey, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-2 text-neutral-300 hover:text-white cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2 font-mono text-xs font-semibold tabular-nums text-white">
                            {inCart.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(cartKey, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-2 text-neutral-300 hover:text-white cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item, activeSize)}
                          className="rounded-full border border-white/15 bg-[#12121a] px-3.5 py-1.5 text-xs font-medium text-neutral-100 hover:border-[#ff1e2d] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          + Add
                        </button>
                      )}

                      <a
                        href={quickWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#ff1e2d] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white uppercase hover:bg-[#ff1e2d] transition-colors whitespace-nowrap shrink-0"
                      >
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
