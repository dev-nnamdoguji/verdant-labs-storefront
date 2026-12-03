'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS, type Product, type VolumeSize } from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickAdd: (product: Product, size: VolumeSize) => void;
}

const SUGGESTED_TERMS = ['Niacinamide', 'Ceramide', 'Barrier Repair', 'Squalane', 'pH 5.2'];

export function SearchModal({ isOpen, onClose, onQuickAdd }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.tagline.toLowerCase().includes(normalized) ||
          p.activeCallout.toLowerCase().includes(normalized) ||
          p.inciList.toLowerCase().includes(normalized) ||
          p.concerns.some((c) => c.toLowerCase().includes(normalized))
      )
    : PRODUCTS;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141A15]/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Formulations"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF9F5] border border-[#E2E4DA] rounded-sm overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 h-14 border-b border-[#E2E4DA] bg-[#FFFFFF]">
              <Search className="w-4 h-4 text-[#525B53] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by ingredient, step, or concern (e.g. Niacinamide, Ceramide)..."
                className="flex-1 bg-transparent text-sm text-[#141A15] placeholder:text-[#525B53]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 inline-flex items-center justify-center text-[#525B53] hover:text-[#141A15] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Term Filters */}
            <div className="px-5 py-3 bg-[#F1F2EC] border-b border-[#E2E4DA] flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#525B53] mr-1">
                Index:
              </span>
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="font-mono text-[11px] px-2 py-0.5 bg-[#FAF9F5] hover:bg-[#EBF3E6] text-[#141A15] hover:text-[#2D5A27] border border-[#E2E4DA] rounded-none transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="ml-auto font-mono text-[11px] text-[#525B53] hover:text-[#141A15] underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E2E4DA]">
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#525B53]">
                  No clinical formulations matched &ldquo;{query}&rdquo;. Try searching for Centella, Squalane, or Barrier Repair.
                </div>
              ) : (
                results.map((product) => (
                  <div
                    key={product.id}
                    className="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[#FFFFFF] transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-16 bg-[#F1F2EC] border border-[#E2E4DA] shrink-0 overflow-hidden">
                        <BotanicalImage
                          src={product.imageUrl}
                          alt={product.imageAlt}
                          label={product.shortName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#2D5A27]">
                          {product.step} · {product.phLevel}
                        </p>
                        <h3 className="text-sm font-semibold text-[#141A15] truncate">
                          {product.name}
                        </h3>
                        <p className="font-mono text-[11px] text-[#525B53] truncate mt-0.5">
                          {product.activeCallout}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-sm font-medium tabular-nums text-[#141A15]">
                        ${product.variants['30ml'].price}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onQuickAdd(product, '30ml');
                          onClose();
                        }}
                        className="h-9 px-3 inline-flex items-center gap-1.5 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Add 30ml</span>
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
