'use client';

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { type SkinConcern } from '@/lib/storefront-data';

interface StoreFooterProps {
  onFilterConcern: (concern: SkinConcern) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenQuiz: () => void;
  onOpenSearch: () => void;
}

export function StoreFooter({
  onFilterConcern,
  onNavigateSection,
  onOpenQuiz,
  onOpenSearch,
}: StoreFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FAF9F5] text-[#141A15]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#E2E4DA]">
          {/* Newsletter Block */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-sans font-semibold text-sm tracking-[0.18em] text-[#141A15]">
              VERDANT LABS
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl tracking-[-0.02em] text-[#141A15] max-w-[26ch] text-balance">
              Receive clinical formulation notes &amp; 10% off your first order
            </h2>

            {subscribed ? (
              <div className="p-4 bg-[#EBF3E6] border border-[#2D5A27]/30 rounded-sm flex items-start gap-3 max-w-md">
                <Check className="w-4 h-4 text-[#2D5A27] mt-0.5 shrink-0" />
                <div className="text-xs text-[#141A15] leading-relaxed">
                  <p className="font-semibold">Formulation Dispatch Confirmed.</p>
                  <p className="mt-0.5 text-[#525B53]">
                    Apply code <span className="font-mono text-[#2D5A27] font-medium">VERDANT10</span> at checkout for 10% off your initial batch.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg pt-1"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#E2E4DA] focus:border-[#2D5A27] rounded-sm text-sm text-[#141A15] placeholder:text-[#525B53]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full h-11 px-5 inline-flex items-center justify-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium border border-[#E2E4DA] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* 3 Clean Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#525B53] mb-4">
                Formulations
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#catalog"
                    onClick={() => onFilterConcern('All Formulations')}
                    className="text-[#141A15] hover:text-[#2D5A27] transition-colors"
                  >
                    Shop All Formulations
                  </a>
                </li>
                <li>
                  <a
                    href="#catalog"
                    onClick={() => onFilterConcern('Barrier Repair')}
                    className="text-[#141A15] hover:text-[#2D5A27] transition-colors"
                  >
                    Barrier Repair
                  </a>
                </li>
                <li>
                  <a
                    href="#catalog"
                    onClick={() => onFilterConcern('Clarifying')}
                    className="text-[#141A15] hover:text-[#2D5A27] transition-colors"
                  >
                    Clarifying System
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('regimens')}
                    className="text-left text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer"
                  >
                    4-Step Regimen Set
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#525B53] mb-4">
                Clinical Standards
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('clinical-standards')}
                    className="text-left text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer"
                  >
                    Cold-Press Extraction
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('clinical-standards')}
                    className="text-left text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer"
                  >
                    Ingredient Transparency
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenQuiz}
                    className="text-left text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer"
                  >
                    Barrier Skin Quiz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="text-left text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer"
                  >
                    INCI Index Search
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#525B53] mb-4">
                Client Care
              </p>
              <ul className="space-y-2.5 text-sm text-[#525B53]">
                <li>Express Cold-Chain Dispatch</li>
                <li>30-Day Barrier Guarantee</li>
                <li>Dermatologist Consults</li>
                <li className="font-mono text-xs text-[#141A15] pt-1">
                  care@verdantlabs.co
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#525B53]">
          <p className="font-mono text-[11px]">
            © 2026 VERDANT LABS · Clinical Botanical Skincare
          </p>
          <p className="font-mono text-[11px]">
            pH-Balanced · Dermatologist Validated · Cruelty-Free
          </p>
        </div>
      </div>
    </footer>
  );
}
