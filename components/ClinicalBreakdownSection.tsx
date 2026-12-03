'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BOTANICAL_TEXTURE_MEDIA,
  CLINICAL_INGREDIENTS,
} from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

export function ClinicalBreakdownSection() {
  const [openIngredientId, setOpenIngredientId] = useState<string>(
    CLINICAL_INGREDIENTS[0].id
  );

  const toggleIngredient = (id: string) => {
    setOpenIngredientId((curr) => (curr === id ? '' : id));
  };

  return (
    <section
      id="clinical-standards"
      className="py-14 sm:py-20 border-b border-[#E2E4DA] bg-[#FAF9F5]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#E2E4DA] bg-[#FAF9F5]">
          {/* Left 50%: Editorial Botanical Texture Visual */}
          <div className="relative min-h-[340px] sm:min-h-[440px] lg:min-h-[560px] bg-[#141A15] border-b lg:border-b-0 lg:border-r border-[#E2E4DA] overflow-hidden">
            <BotanicalImage
              src={BOTANICAL_TEXTURE_MEDIA.imageUrl}
              alt={BOTANICAL_TEXTURE_MEDIA.imageAlt}
              label="Cold-Extracted Botanical Actives"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141A15]/85 via-[#141A15]/40 to-transparent p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#FAF9F5]/80">
                COLD-EXTRACTION PROTOCOL · BATCH VERIFIED
              </p>
              <p className="mt-1.5 text-sm text-[#FAF9F5] max-w-[42ch] leading-relaxed">
                Every botanical extract is cold-processed below 38°C to preserve delicate triterpenes, polyphenols, and essential fatty acids.
              </p>
            </div>
          </div>

          {/* Right 50%: Expandable Active Ingredients Accordion */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#2D5A27]">
                INGREDIENT TRANSPARENCY
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.08] tracking-[-0.02em] text-[#141A15] text-balance">
                Clinical concentrations, disclosed down to the origin.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525B53] max-w-[54ch]">
                Inspect the verified sourcing origin, standardized percentage, and peer-reviewed barrier function for our three foundational actives.
              </p>
            </div>

            <div className="border-t border-[#E2E4DA] divide-y divide-[#E2E4DA]">
              {CLINICAL_INGREDIENTS.map((item) => {
                const isOpen = openIngredientId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27]"
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span className="font-mono text-xs text-[#2D5A27] shrink-0 tabular-nums">
                          {item.index}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[15px] sm:text-base font-semibold text-[#141A15] group-hover:text-[#2D5A27] transition-colors">
                            {item.name}
                          </span>
                          <span className="block font-mono text-[11px] text-[#525B53] mt-0.5 truncate">
                            {item.concentration} · {item.origin}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-4 h-4 text-[#525B53] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2D5A27]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-7 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F1F2EC] border border-[#E2E4DA] p-3.5 rounded-sm">
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#525B53]">
                                  Sourcing Origin
                                </p>
                                <p className="mt-0.5 text-xs font-medium text-[#141A15]">
                                  {item.origin}
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#525B53]">
                                  Concentration
                                </p>
                                <p className="mt-0.5 font-mono text-xs font-medium text-[#2D5A27]">
                                  {item.concentration}
                                </p>
                              </div>
                            </div>

                            <p className="text-[13px] leading-relaxed text-[#525B53]">
                              {item.clinicalFunction}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-[#141A15]">
                              <span>{item.studyMetric}</span>
                              <span className="text-[#2D5A27]">{item.pairedStep}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
