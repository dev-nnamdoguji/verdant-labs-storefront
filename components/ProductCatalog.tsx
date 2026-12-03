'use client';

import React, { useState } from 'react';
import { Plus, Check, ArrowUpRight } from 'lucide-react';
import {
  PRODUCTS,
  SKIN_CONCERNS,
  type Product,
  type SkinConcern,
  type VolumeSize,
} from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

interface ProductCatalogProps {
  activeConcern: SkinConcern;
  onConcernChange: (concern: SkinConcern) => void;
  onQuickAdd: (product: Product, size: VolumeSize) => void;
  onAddFullRegimen: (size: VolumeSize) => void;
  onInspectProduct: (product: Product, selectedSize: VolumeSize) => void;
}

export function ProductCatalog({
  activeConcern,
  onConcernChange,
  onQuickAdd,
  onAddFullRegimen,
  onInspectProduct,
}: ProductCatalogProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, VolumeSize>>({
    'amino-sage-cleanser': '30ml',
    'niacinamide-moss-serum': '30ml',
    'ceramide-phytosterol-cream': '30ml',
    'cold-pressed-squalane-oil': '30ml',
  });
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [regimenAdded, setRegimenAdded] = useState(false);

  const filteredProducts =
    activeConcern === 'All Formulations'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.concerns.includes(activeConcern));

  const handleSizeToggle = (productId: string, size: VolumeSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleQuickAddClick = (product: Product) => {
    const size = selectedSizes[product.id] || '30ml';
    onQuickAdd(product, size);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  const handleAddRegimen = () => {
    onAddFullRegimen('30ml');
    setRegimenAdded(true);
    window.setTimeout(() => setRegimenAdded(false), 1400);
  };

  return (
    <section
      id="catalog"
      className="py-14 sm:py-20 border-b border-[#E2E4DA] bg-[#FAF9F5]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Skin Concern Filter Controls */}
        <div
          id="by-concern"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#525B53]">
              CORE SYSTEM · STEPS 01 – 04
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-[#141A15]">
              Clinical Botanical Formulations
            </h2>
          </div>

          {/* Interactive Skin Concern Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter formulations by skin concern"
            className="flex flex-wrap items-center gap-1.5 bg-[#F1F2EC] p-1 border border-[#E2E4DA] rounded-sm w-fit"
          >
            {SKIN_CONCERNS.map((concern) => {
              const isActive = activeConcern === concern;
              return (
                <button
                  key={concern}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onConcernChange(concern)}
                  className={`h-9 px-3.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27] ${
                    isActive
                      ? 'bg-[#2D5A27] text-white'
                      : 'text-[#525B53] hover:text-[#141A15] hover:bg-[#FAF9F5]/60'
                  }`}
                >
                  {concern}
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete 4-Step Regimen Bundle Strip */}
        <div
          id="regimens"
          className="mb-8 bg-[#F1F2EC] border border-[#E2E4DA] rounded-sm p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="inline-flex items-center w-fit font-mono text-[11px] tracking-[0.06em] uppercase px-2 py-0.5 bg-[#FAF9F5] border border-[#C82819]/35 text-[#C82819] rounded-none whitespace-nowrap shrink-0">
              SAVE 15% · REGIMEN SET
            </span>
            <div>
              <p className="text-sm font-semibold text-[#141A15]">
                Complete 4-Step Barrier Regimen (4 × 30ml)
              </p>
              <p className="text-xs text-[#525B53]">
                Includes Cleanser, 10% Niacinamide Serum, 5-Ceramide Cream &amp; Cold-Pressed Squalane Oil.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <span className="font-mono text-xs text-[#525B53] line-through tabular-nums mr-2">
                $156
              </span>
              <span className="font-mono text-base font-medium text-[#141A15] tabular-nums">
                $132
              </span>
            </div>
            <button
              type="button"
              onClick={handleAddRegimen}
              className="h-10 px-4 inline-flex items-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27]"
            >
              {regimenAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2]" />
                  <span>Regimen Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[2]" />
                  <span>Add Full Regimen</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4-Column Architectural Hairline Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4DA]">
          {filteredProducts.map((product) => {
            const currentSize = selectedSizes[product.id] || '30ml';
            const currentVariant = product.variants[currentSize];
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="border-r border-b border-[#E2E4DA] bg-[#FAF9F5] hover:bg-[#FFFFFF] transition-colors duration-150 flex flex-col"
              >
                {/* Product Visual */}
                <button
                  type="button"
                  onClick={() => onInspectProduct(product, currentSize)}
                  aria-label={`Inspect clinical specifications for ${product.name}`}
                  className="group relative aspect-[4/5] w-full bg-[#F1F2EC] border-b border-[#E2E4DA] overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2D5A27]"
                >
                  <BotanicalImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    label={product.shortName}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 h-7 px-2.5 inline-flex items-center gap-1 bg-[#FAF9F5]/95 border border-[#E2E4DA] font-mono text-[10px] tracking-[0.06em] uppercase text-[#141A15] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    View Product <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    {/* Monospace Step Badge + pH */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#2D5A27] bg-[#EBF3E6] px-2 py-0.5 rounded-none font-medium">
                        {product.step}
                      </span>
                      <span className="font-mono text-[11px] text-[#525B53] tabular-nums">
                        {product.phLevel}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[15px] font-semibold text-[#141A15] leading-snug">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product, currentSize)}
                        className="text-left hover:text-[#2D5A27] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    {/* Concise Tagline */}
                    <p className="text-[13px] leading-relaxed text-[#525B53]">
                      {product.tagline}
                    </p>

                    {/* Active Ingredient Callout */}
                    <p className="pt-1 font-mono text-[11px] leading-relaxed text-[#141A15] border-t border-[#E2E4DA]">
                      {product.activeCallout}
                    </p>
                  </div>

                  {/* Interactive Size Toggle + Price + Quick Add */}
                  <div className="pt-2 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        role="group"
                        aria-label={`Select volume size for ${product.shortName}`}
                        className="inline-flex border border-[#E2E4DA] rounded-sm bg-[#F1F2EC] p-0.5"
                      >
                        {(['30ml', '50ml'] as VolumeSize[]).map((size) => {
                          const selected = currentSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeToggle(product.id, size)}
                              aria-pressed={selected}
                              className={`h-7 px-2.5 font-mono text-[11px] tabular-nums rounded-none transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'bg-[#FFFFFF] text-[#141A15] font-medium border border-[#E2E4DA]'
                                  : 'text-[#525B53] hover:text-[#141A15] border border-transparent'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>

                      <span className="font-mono text-base font-medium text-[#141A15] tabular-nums">
                        ${currentVariant.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAddClick(product)}
                      className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium tracking-[0.02em] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A27]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2]" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <span>Quick Add</span>
                          <Plus className="w-3.5 h-3.5 stroke-[2]" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
