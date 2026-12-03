'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroModelImg from '@/src/assets/images/hero_model_serum_1796310343240.jpg';
import { BotanicalImage } from './BotanicalImage';

interface HeroSectionProps {
  onShopRegimen: () => void;
  onTakeQuiz: () => void;
}

export function HeroSection({ onShopRegimen, onTakeQuiz }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E2E4DA] bg-[#FAF9F5]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column (60% -> 7/12): Editorial Copy & CTAs */}
          <div className="lg:col-span-7 py-10 sm:py-14 lg:py-20 lg:pr-12 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#2D5A27] font-medium">
                CLINICAL BOTANICAL FORMULATIONS
              </p>

              <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.03] tracking-[-0.02em] text-[#141A15] text-balance max-w-[18ch]">
                Barrier-first skincare backed by cold-pressed actives.
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.65] text-[#525B53] max-w-[52ch]">
                Small-batch botanical emulsions engineered to match skin pH and lamellar lipid architecture—without essential oils, synthetic fragrance, or harsh surfactants.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onShopRegimen}
                  className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2.5 bg-[#2D5A27] hover:bg-[#21441D] text-white text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A27]"
                >
                  <span>Shop The Regimen</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </button>

                <button
                  type="button"
                  onClick={onTakeQuiz}
                  className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center bg-transparent hover:bg-[#F1F2EC] text-[#141A15] text-sm font-medium border border-[#141A15]/25 hover:border-[#141A15] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A27]"
                >
                  Take Skin Quiz
                </button>
              </div>
            </div>

            {/* Clean Architectural Clinical Spec Strip */}
            <div className="pt-6 border-t border-[#E2E4DA] grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-mono text-xs sm:text-sm font-medium text-[#141A15] tabular-nums">
                  pH 5.1 – 5.4
                </p>
                <p className="mt-1 text-xs text-[#525B53]">Acid-mantle calibrated</p>
              </div>
              <div className="border-l border-[#E2E4DA] pl-4 sm:pl-6">
                <p className="font-mono text-xs sm:text-sm font-medium text-[#141A15] tabular-nums">
                  &lt; 38°C Press
                </p>
                <p className="mt-1 text-xs text-[#525B53]">Cold-chain phytonutrients</p>
              </div>
              <div className="border-l border-[#E2E4DA] pl-4 sm:pl-6">
                <p className="font-mono text-xs sm:text-sm font-medium text-[#141A15] tabular-nums">
                  0% Fragrance
                </p>
                <p className="mt-1 text-xs text-[#525B53]">Dermatologist tested</p>
              </div>
            </div>
          </div>

          {/* Right Column (40% -> 5/12): Full-Height Editorial Application Showcase */}
          <div className="lg:col-span-5 lg:border-l border-[#E2E4DA] relative aspect-[3/4] lg:aspect-auto lg:min-h-[620px] bg-[#F1F2EC] overflow-hidden">
            <BotanicalImage
              src={heroModelImg.src}
              alt="Young woman applying Verdant Labs cold-pressed botanical serum dropper onto her cheekbone in morning studio light"
              priority
              label="Clinical Botanical Application"
              className="w-full h-full object-cover object-[50%_18%] lg:absolute lg:inset-0"
            />

            {/* Floating 1px-Bordered Clinical Spec Card */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#FAF9F5]/95 backdrop-blur-sm border border-[#E2E4DA] p-4 sm:p-5 rounded-sm">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-2 h-2 rounded-full bg-[#67B22F] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-medium text-[#141A15] leading-snug">
                    94% reported calmer skin barrier in 14 days · pH 5.2 Balanced
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#525B53] tabular-nums">
                    Clinical Cohort Assay · n = 128 · Independent Dermatology Lab
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
