'use client';

import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface StoreHeaderProps {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onSelectNavConcern: () => void;
  onNavigateHome: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Shop All', sectionId: 'catalog' },
  { label: 'By Concern', sectionId: 'by-concern', triggerConcern: true },
  { label: 'Clinical Standards', sectionId: 'clinical-standards' },
  { label: 'Regimens', sectionId: 'regimens' },
];

export function StoreHeader({
  cartCount,
  onOpenSearch,
  onOpenCart,
  onSelectNavConcern,
  onNavigateHome,
}: StoreHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#141A15] text-[#FAF9F5] border-b border-[#2A332B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center text-center">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.04em] truncate">
            Complimentary Botanical Sample Duo on orders over $75 · Free Express Shipping
          </p>
        </div>
      </div>

      {/* 2. Sticky Minimalist Header (3-Zone Top Bar Contract) */}
      <header className="bg-[#FAF9F5]/95 backdrop-blur-sm border-b border-[#E2E4DA]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            className="font-sans font-semibold text-sm sm:text-base tracking-[0.18em] text-[#141A15] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A27]"
          >
            VERDANT LABS
          </button>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.triggerConcern) {
                    onSelectNavConcern();
                  }
                  onNavigateHome(item.sectionId);
                }}
                className="text-[13px] font-medium text-[#525B53] hover:text-[#141A15] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A27]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search + Cart Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search formulations"
              className="h-10 px-2.5 sm:px-3 inline-flex items-center gap-2 text-[#141A15] hover:bg-[#F1F2EC] border border-transparent hover:border-[#E2E4DA] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27]"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
              <span className="hidden lg:inline text-[13px] font-medium">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="h-10 px-3 inline-flex items-center gap-2 bg-[#F1F2EC] hover:bg-[#EBF3E6] text-[#141A15] border border-[#E2E4DA] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27]"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.75] text-[#2D5A27]" />
              <span className="text-[13px] font-medium">Bag</span>
              <span className="font-mono text-xs tabular-nums text-[#2D5A27] font-medium">
                ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden h-10 w-10 inline-flex items-center justify-center text-[#141A15] hover:bg-[#F1F2EC] border border-[#E2E4DA] rounded-sm cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 stroke-[1.75]" />
              ) : (
                <Menu className="w-4 h-4 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile Navigation"
              className="md:hidden border-t border-[#E2E4DA] bg-[#FAF9F5] px-4 py-3 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (item.triggerConcern) onSelectNavConcern();
                    setMobileMenuOpen(false);
                    onNavigateHome(item.sectionId);
                  }}
                  className="py-2.5 px-2 text-left text-sm font-medium text-[#141A15] hover:bg-[#F1F2EC] rounded-sm transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
