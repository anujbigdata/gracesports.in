import { useRef } from 'react';
import { Glass } from 'glisse';
import { FileText, Lock, RotateCcw, X } from 'lucide-react';
import { useBodyScrollLock, useEscapeKey, useFocusTrap } from '../lib/useDialog';
import { FACTORY_ADDRESS, OFFICIAL_EMAIL } from '../lib/site';

export type PolicyKind = 'terms' | 'refund' | 'privacy';

interface PolicyModalProps {
  policy: PolicyKind | null;
  onClose: () => void;
}

const TITLES: Record<PolicyKind, string> = {
  terms: 'Terms & Conditions',
  refund: 'Refund & Returns',
  privacy: 'Privacy Policy',
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = Boolean(policy);

  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  useFocusTrap(open, dialogRef);

  if (!policy) return null;

  return (
    <div
      className="dialog-backdrop fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <Glass
        ref={dialogRef}
        variant="regular"
        tabIndex={-1}
        className="modal-glass flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden animate-fade-in"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <span className="glass-inset flex h-10 w-10 items-center justify-center rounded-full text-brand">
              {policy === 'privacy' && <Lock className="h-5 w-5" aria-hidden="true" />}
              {policy === 'refund' && <RotateCcw className="h-5 w-5" aria-hidden="true" />}
              {policy === 'terms' && <FileText className="h-5 w-5" aria-hidden="true" />}
            </span>
            <div>
              <h2 id="policy-title" className="text-lg font-bold text-white">
                {TITLES[policy]}
              </h2>
              <p className="text-xs text-slate-400">Grace Sport · Effective 1 May 2025</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/[0.07] hover:text-white"
            data-autofocus
            aria-label="Close policy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="modal-scroll space-y-4 overflow-y-auto overscroll-contain p-4 text-sm leading-relaxed text-slate-300 sm:p-6">
          {policy === 'terms' && (
            <>
              <h3 className="font-semibold text-white">1. Acceptance of terms</h3>
              <p>
                By browsing this catalogue, requesting a quotation, or placing an order by WhatsApp
                or telephone, you accept these terms and conditions.
              </p>
              <h3 className="font-semibold text-white">2. Orders and dispatch</h3>
              <p>
                All orders are subject to stock availability and manufacturing schedules. Quotations
                are prepared directly by our factory. Freight for heavy table tennis tables is
                calculated separately and confirmed before dispatch.
              </p>
              <h3 className="font-semibold text-white">3. Intellectual property</h3>
              <p>
                Brand marks, product certifications, photographs and model names are the property of
                Grace Sport, Meerut.
              </p>
              <h3 className="font-semibold text-white">4. Governing law</h3>
              <p>These terms are governed by the laws of Meerut, Uttar Pradesh, India.</p>
            </>
          )}

          {policy === 'refund' && (
            <>
              <h3 className="font-semibold text-white">1. Returns and exchanges</h3>
              <p>
                Every table, net and ball pack is inspected before packing. If a consignment arrives
                damaged, report it within 7 days with photos or video to {OFFICIAL_EMAIL} or on
                WhatsApp.
              </p>
              <h3 className="font-semibold text-white">2. Transit damage and replacement</h3>
              <p>
                For defective or transit-damaged items, Grace Sport will arrange replacement
                components at no extra cost.
              </p>
              <h3 className="font-semibold text-white">3. Return address</h3>
              <p>
                Returns must be shipped in original packaging to: <strong>{FACTORY_ADDRESS}</strong>
              </p>
            </>
          )}

          {policy === 'privacy' && (
            <>
              <h3 className="font-semibold text-white">1. Information we collect</h3>
              <p>
                We only collect details you choose to share when requesting a quotation or contacting
                us, such as your name, academy location and phone number.
              </p>
              <h3 className="font-semibold text-white">2. Payment data</h3>
              <p>
                This website does not process payments and does not store card or bank credentials.
                Transactions are completed through direct invoicing.
              </p>
              <h3 className="font-semibold text-white">3. Contact</h3>
              <p>For privacy questions, contact {OFFICIAL_EMAIL}.</p>
            </>
          )}
        </div>

        <div className="flex shrink-0 justify-end border-t border-white/[0.08] bg-white/[0.02] p-4 backdrop-blur-md">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Close
          </button>
        </div>
      </Glass>
    </div>
  );
}
