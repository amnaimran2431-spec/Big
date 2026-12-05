import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  CartItem,
  CustomerProfile,
} from '../data/menuData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  customer: CustomerProfile;
  onUpdateCustomer: (profile: CustomerProfile) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  customer,
  onUpdateCustomer,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const whatsAppOrderUrl = buildWhatsAppOrderUrl(cart, customer, notes);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Big Bite Order Cart"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#08080d] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#ff1e2d]" />
            <h2 className="font-display text-lg font-semibold">Your Order</h2>
          </div>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs text-neutral-400 hover:text-[#ff1e2d] transition-colors cursor-pointer mr-2"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#121219] text-neutral-300 hover:border-[#ff1e2d] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cart Items + Customer Delivery Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-base font-medium text-white">Your order cart is empty</p>
              <p className="mt-1.5 text-sm text-neutral-400">
                Browse our Zinger Burgers, Shawarma, Paratha Rolls, and Pizzas to add items.
              </p>
              <a
                href="#products"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-[#ff1e2d] px-6 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#ff1e2d] transition-colors"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#0e0e15] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-white">
                        {item.name}
                        {item.size ? ` (${item.size})` : ''}
                      </h3>
                      <p className="font-mono text-xs text-neutral-400 tabular-nums">
                        Rs. {item.unitPrice} each
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-white/15 bg-[#14141d]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="p-1.5 text-neutral-300 hover:text-white cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 font-mono text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="p-1.5 text-neutral-300 hover:text-white cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-white tabular-nums">
                            Rs. {item.unitPrice * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-neutral-500 hover:text-[#ff1e2d] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Details */}
              <div className="space-y-3 border-t border-white/[0.08] pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  Delivery Details (Optional for Takeaway)
                </h3>
                <input
                  type="text"
                  value={customer.name}
                  onChange={(e) =>
                    onUpdateCustomer({ ...customer, name: e.target.value })
                  }
                  placeholder="Your Name"
                  aria-label="Customer Name"
                  className="w-full rounded-lg border border-white/10 bg-[#101018] px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
                />
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) =>
                    onUpdateCustomer({ ...customer, phone: e.target.value })
                  }
                  placeholder="Phone Number (e.g. 0303-XXXXXXX)"
                  aria-label="Customer Phone Number"
                  className="w-full rounded-lg border border-white/10 bg-[#101018] px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
                />
                <input
                  type="text"
                  value={customer.address}
                  onChange={(e) =>
                    onUpdateCustomer({ ...customer, address: e.target.value })
                  }
                  placeholder="Delivery Address (Sharaqpur Khurd / Kot Abdul Malik)"
                  aria-label="Delivery Address"
                  className="w-full rounded-lg border border-white/10 bg-[#101018] px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
                />
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Special instructions (extra mayo, spicy, etc.)"
                  aria-label="Special instructions"
                  className="w-full rounded-lg border border-white/10 bg-[#101018] px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Subtotal + Send to WhatsApp */}
        <div className="border-t border-white/[0.08] bg-[#06060a] px-6 py-5 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-400">Order Total</span>
            <span className="font-mono text-lg font-semibold text-white tabular-nums">
              Rs. {subtotal}
            </span>
          </div>
          <a
            href={whatsAppOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-full border border-[#ff1e2d] bg-[#ff1e2d] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_22px_rgba(255,30,45,0.45)] hover:bg-[#e01624] transition-all"
          >
            ORDER NOW VIA WHATSAPP
          </a>
        </div>
      </div>
    </div>
  );
};
