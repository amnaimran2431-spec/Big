import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { CustomerProfile } from '../data/menuData';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfile;
  onSaveCustomer: (profile: CustomerProfile) => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSaveCustomer,
}) => {
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [address, setAddress] = useState(customer.address);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCustomer({ name: name.trim(), phone: phone.trim(), address: address.trim() });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Register Customer Delivery Profile"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#09090f] p-6 sm:p-7 text-white shadow-[0_0_50px_rgba(255,30,45,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#ff1e2d] uppercase">
              Big Bite Express Profile
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">
              Register for Faster Checkout
            </h2>
            <p className="mt-1 text-xs text-neutral-400">
              Save your name and address once so your WhatsApp orders pre-fill automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#121218] text-neutral-300 hover:border-[#ff1e2d] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs text-neutral-300 mb-1.5">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Usman Tariq"
              className="w-full rounded-lg border border-white/10 bg-[#111118] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-phone" className="block text-xs text-neutral-300 mb-1.5">
              WhatsApp / Mobile Number
            </label>
            <input
              id="reg-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX-XXXXXXX"
              className="w-full rounded-lg border border-white/10 bg-[#111118] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-address" className="block text-xs text-neutral-300 mb-1.5">
              Delivery Address
            </label>
            <input
              id="reg-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street / Mohalla, Sharaqpur Khurd, Kot Abdul Malik"
              className="w-full rounded-lg border border-white/10 bg-[#111118] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#ff1e2d] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-[#ff1e2d] bg-[#ff1e2d] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_20px_rgba(255,30,45,0.4)] hover:bg-[#e01624] transition-all cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Profile Saved</span>
              </>
            ) : (
              <span>Save Profile</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
