import { useRef, useState } from 'react';
import { Glass, Input } from 'glisse';
import {
  ClipboardList,
  MapPin,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useBodyScrollLock, useEscapeKey, useFocusTrap } from '../lib/useDialog';
import { formatINR } from '../lib/format';
import { createBulkInquiryWhatsAppUrl } from '../lib/site';
import type { InquiryItem } from '../types';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateQuantity: (itemKey: string, quantity: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearAll: () => void;
}

export function InquiryDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}: InquiryDrawerProps) {
  const [customNotes, setCustomNotes] = useState('');
  const drawerRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);
  useFocusTrap(isOpen, drawerRef);

  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + (item.variation?.price ?? item.product.price) * item.quantity,
    0,
  );
  const whatsappUrl = createBulkInquiryWhatsAppUrl(items, customNotes);

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <div className="dialog-backdrop absolute inset-0" onClick={onClose} aria-hidden="true" />

      <Glass
        ref={drawerRef}
        variant="regular"
        tabIndex={-1}
        className="drawer-glass flex w-full flex-col overflow-hidden animate-slide-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-4 backdrop-blur-md sm:px-5">
          <div className="flex items-center gap-3">
            <span className="glass-inset flex h-10 w-10 items-center justify-center rounded-full text-brand">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="inquiry-title" className="text-lg font-bold text-white">
                Quotation list
              </h2>
              <p className="text-xs text-slate-400">
                {items.length} {items.length === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-red-300"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/[0.07] hover:text-white"
              data-autofocus
              aria-label="Close quotation list"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="modal-scroll flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="glass-inset flex h-14 w-14 items-center justify-center rounded-full text-slate-400">
                <ClipboardList className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">Your list is empty</h3>
              <p className="mt-1 max-w-xs text-sm text-slate-400">
                Add products with the + button to build an academy quotation.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const itemKey = item.variation
                  ? `${item.product.id}-${item.variation.id}`
                  : item.product.id;
                const unitPrice = item.variation?.price ?? item.product.price;
                return (
                  <li key={itemKey} className="glass-inset flex gap-3 p-3">
                    <img
                      src={item.product.image}
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-xl border border-white/10 bg-black/25 object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-white">
                        {item.product.name}
                      </p>
                      {item.variation && (
                        <p className="text-[11px] text-slate-400">{item.variation.name}</p>
                      )}
                      <p className="mt-0.5 text-xs text-red-300">{formatINR(unitPrice)} each</p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="glass-inset flex items-center rounded-full p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(itemKey, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(itemKey, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-xs font-semibold text-white">
                            {formatINR(unitPrice * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(itemKey)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="shrink-0 space-y-3 border-t border-white/[0.08] bg-white/[0.02] p-4 backdrop-blur-md sm:p-5">
            <div>
              <label
                htmlFor="inquiry-notes"
                className="mb-1.5 block text-xs font-semibold text-slate-400"
              >
                Delivery city or academy name (optional)
              </label>
              <Input
                id="inquiry-notes"
                value={customNotes}
                onValueChange={setCustomNotes}
                icon={<MapPin className="h-4 w-4" />}
                placeholder="e.g. Delhi TT Academy"
                className="drawer-input"
                aria-label="Delivery city or academy name"
              />
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <span className="block text-xs text-slate-400">Estimated total</span>
                <span className="text-[11px] text-slate-400">Excluding freight and GST</span>
              </div>
              <span className="text-2xl font-extrabold text-white">{formatINR(totalAmount)}</span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <MessageCircle className="h-4 w-4" />
              Send quotation on WhatsApp
            </a>
            <a href="tel:+918791864565" className="btn btn-secondary w-full">
              <PhoneCall className="h-4 w-4" />
              Call for a verbal quote
            </a>
          </div>
        )}
      </Glass>
    </div>
  );
}
