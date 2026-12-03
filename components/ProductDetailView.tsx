'use client';

import React, { useState } from 'react';
import { ArrowLeft, Plus, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DELIVERY_CADENCES,
  PRODUCTS,
  type DeliveryCadence,
  type Product,
  type PurchaseType,
  type VolumeSize,
} from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

interface ProductDetailViewProps {
  product: Product;
  initialSize: VolumeSize;
  onBackToFormulations: () => void;
  onSelectProduct: (product: Product, size: VolumeSize) => void;
  onAddToBag: (
    product: Product,
    size: VolumeSize,
    purchaseType: PurchaseType,
    cadence?: DeliveryCadence
  ) => void;
}

export function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function ProductDetailView({
  product,
  initialSize,
  onBackToFormulations,
  onSelectProduct,
  onAddToBag,
}: ProductDetailViewProps) {
  const [selectedSize, setSelectedSize] = useState<VolumeSize>(initialSize);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [purchaseType, setPurchaseType] = useState<PurchaseType>('one-time');
  const [cadence, setCadence] = useState<DeliveryCadence>('Every 30 Days');
  const [openAccordion, setOpenAccordion] = useState<string>('efficacy');
  const [justAdded, setJustAdded] = useState(false);

  const variant = product.variants[selectedSize];
  const oneTimePrice = variant.price;
  const subscribePrice = Number((oneTimePrice * 0.85).toFixed(2));
  const activePrice = purchaseType === 'subscribe' ? subscribePrice : oneTimePrice;

  const gallery = product.gallery;
  const activeMedia = gallery[activeImageIdx] || gallery[0];

  const companionProducts = PRODUCTS.filter((p) => p.id !== product.id);

  const accordions = [
    {
      id: 'efficacy',
      index: '01',
      title: 'Clinical Formulation & Barrier Efficacy',
      content: (
        <div className="space-y-3 text-xs sm:text-[13px] text-[#525B53] leading-relaxed">
          <p>{product.clinicalSummary}</p>
          <div className="grid grid-cols-2 gap-3 bg-[#F1F2EC] border border-[#E2E4DA] p-3 rounded-sm">
            <div>
              <span className="block font-mono text-[10px] uppercase text-[#525B53]">
                Active Concentration
              </span>
              <span className="mt-0.5 block font-mono font-medium text-[#141A15]">
                {product.concentrationTag}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-[#525B53]">
                Extraction Standard
              </span>
              <span className="mt-0.5 block font-medium text-[#141A15]">
                {product.extractionMethod}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'protocol',
      index: '02',
      title: 'Application Protocol & Layering',
      content: (
        <div className="space-y-2 text-xs sm:text-[13px] text-[#525B53] leading-relaxed">
          <p>{product.usageProtocol}</p>
          <p className="font-mono text-[11px] text-[#2D5A27]">
            Sequence: {product.step} of 04 · Compatible with retinoids and azelaic acid
          </p>
        </div>
      ),
    },
    {
      id: 'inci',
      index: '03',
      title: 'Full INCI Composition & Lab Batching',
      content: (
        <div className="space-y-2 text-xs leading-relaxed">
          <p className="font-mono text-[11px] text-[#141A15]">{product.inciList}</p>
          <p className="text-[#525B53]">
            Free from synthetic fragrance, essential oils, drying alcohols, parabens, and silicones. Formulated in small climate-controlled batches.
          </p>
        </div>
      ),
    },
  ];

  const handleAddClick = () => {
    onAddToBag(
      product,
      selectedSize,
      purchaseType,
      purchaseType === 'subscribe' ? cadence : undefined
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section className="bg-[#FAF9F5] border-b border-[#E2E4DA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Top Breadcrumb Bar */}
        <div className="pb-6 mb-8 border-b border-[#E2E4DA] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToFormulations}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] uppercase text-[#141A15] hover:text-[#2D5A27] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A27]"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Back to Formulations</span>
          </button>

          <p className="font-mono text-[11px] text-[#525B53] tracking-[0.06em] uppercase">
            {product.step} · {variant.sku} · {product.phLevel}
          </p>
        </div>

        {/* Main 2-Column Contiguous PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (7/12): Sticky Multi-Thumbnail Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-3">
            <div className="relative aspect-[4/4] sm:aspect-[5/4] w-full bg-[#F1F2EC] border border-[#E2E4DA] overflow-hidden">
              <BotanicalImage
                src={activeMedia.url}
                alt={activeMedia.alt}
                priority
                label={product.shortName}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 bg-[#FAF9F5]/95 border border-[#E2E4DA] px-3 py-1.5 rounded-none">
                <p className="font-mono text-[11px] text-[#141A15]">
                  {activeMedia.caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div
              role="group"
              aria-label="Product gallery thumbnails"
              className="grid grid-cols-3 gap-3"
            >
              {gallery.map((thumb, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${thumb.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-pressed={isSelected}
                    aria-label={`View ${thumb.caption}`}
                    className={`group relative aspect-[4/3] bg-[#F1F2EC] border transition-colors overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27] ${
                      isSelected
                        ? 'border-[#2D5A27]'
                        : 'border-[#E2E4DA] hover:border-[#141A15]'
                    }`}
                  >
                    <BotanicalImage
                      src={thumb.url}
                      alt={thumb.alt}
                      label={thumb.caption}
                      className={`w-full h-full object-cover transition-opacity ${
                        isSelected ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column (5/12): Contiguous Purchase Module & Clinical Accordions */}
          <div className="lg:col-span-5 space-y-6">
            {/* Title & Clinical Context */}
            <div className="space-y-3 pb-5 border-b border-[#E2E4DA]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#2D5A27] bg-[#EBF3E6] px-2 py-0.5 font-medium">
                  {product.step}
                </span>
                <span className="font-mono text-[11px] text-[#525B53]">
                  {product.concerns.join(' · ')}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.06] text-[#141A15]">
                {product.shortName}
              </h1>

              <p className="text-sm leading-relaxed text-[#525B53]">
                {product.tagline}
              </p>

              <div className="pt-1 flex items-center gap-2 text-xs text-[#141A15]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#67B22F] shrink-0"
                />
                <span className="font-mono text-[11px]">{product.trialMetric}</span>
              </div>
            </div>

            {/* 30ml / 50ml Volume Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#525B53]">
                  Select Volume
                </span>
                <span className="font-mono text-[11px] text-[#141A15]">
                  {variant.sku}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {(['30ml', '50ml'] as VolumeSize[]).map((size) => {
                  const isSelected = selectedSize === size;
                  const sizeVariant = product.variants[size];
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`h-12 px-4 flex items-center justify-between border rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A27] ${
                        isSelected
                          ? 'bg-[#FFFFFF] border-[#2D5A27] text-[#141A15]'
                          : 'bg-[#F1F2EC] border-[#E2E4DA] text-[#525B53] hover:border-[#141A15]'
                      }`}
                    >
                      <span className="font-mono text-xs font-medium">{size}</span>
                      <span className="font-mono text-xs tabular-nums">
                        ${sizeVariant.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* One-Time Purchase vs. Subscribe & Save 15% Toggle Box */}
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[#525B53]">
                Purchase Frequency
              </span>

              <div className="border border-[#E2E4DA] rounded-sm divide-y divide-[#E2E4DA] bg-[#FFFFFF]">
                {/* Option 1: One-Time Purchase */}
                <button
                  type="button"
                  onClick={() => setPurchaseType('one-time')}
                  aria-pressed={purchaseType === 'one-time'}
                  className={`w-full p-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    purchaseType === 'one-time' ? 'bg-[#FFFFFF]' : 'bg-[#FAF9F5] hover:bg-[#F1F2EC]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        purchaseType === 'one-time'
                          ? 'border-[#2D5A27]'
                          : 'border-[#525B53]/50'
                      }`}
                    >
                      {purchaseType === 'one-time' && (
                        <span className="w-2 h-2 rounded-full bg-[#2D5A27]" />
                      )}
                    </span>
                    <div>
                      <span className="block text-sm font-medium text-[#141A15]">
                        One-Time Purchase
                      </span>
                      <span className="block text-xs text-[#525B53]">
                        Single temperature-controlled batch dispatch
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#141A15]">
                    {formatPrice(oneTimePrice)}
                  </span>
                </button>

                {/* Option 2: Subscribe & Save 15% */}
                <div
                  className={`transition-colors ${
                    purchaseType === 'subscribe' ? 'bg-[#EBF3E6]/35' : 'bg-[#FAF9F5] hover:bg-[#F1F2EC]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPurchaseType('subscribe')}
                    aria-pressed={purchaseType === 'subscribe'}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          purchaseType === 'subscribe'
                            ? 'border-[#2D5A27]'
                            : 'border-[#525B53]/50'
                        }`}
                      >
                        {purchaseType === 'subscribe' && (
                          <span className="w-2 h-2 rounded-full bg-[#2D5A27]" />
                        )}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#141A15]">
                            Subscribe &amp; Save 15%
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.06em] uppercase px-1.5 py-0.5 bg-[#FAF9F5] border border-[#C82819]/35 text-[#C82819]">
                            Save 15%
                          </span>
                        </div>
                        <span className="block text-xs text-[#525B53] mt-0.5">
                          Cancel, pause, or skip refills anytime
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-xs text-[#525B53] line-through tabular-nums mr-1.5">
                        {formatPrice(oneTimePrice)}
                      </span>
                      <span className="font-mono text-sm font-medium tabular-nums text-[#2D5A27]">
                        {formatPrice(subscribePrice)}
                      </span>
                    </div>
                  </button>

                  {purchaseType === 'subscribe' && (
                    <div className="px-4 pb-4 pl-11">
                      <label
                        htmlFor="delivery-cadence"
                        className="block font-mono text-[10px] tracking-[0.08em] uppercase text-[#525B53] mb-1.5"
                      >
                        Replenishment Interval
                      </label>
                      <select
                        id="delivery-cadence"
                        value={cadence}
                        onChange={(e) => setCadence(e.target.value as DeliveryCadence)}
                        className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#E2E4DA] rounded-sm font-mono text-xs text-[#141A15] focus:outline-none focus:border-[#2D5A27]"
                      >
                        {DELIVERY_CADENCES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Primary Add to Bag CTA */}
            <button
              type="button"
              onClick={handleAddClick}
              className="w-full h-12 px-6 inline-flex items-center justify-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A27]"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[2]" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <span>
                    Add to Bag · {formatPrice(activePrice)}
                  </span>
                  <Plus className="w-4 h-4 stroke-[2]" />
                </>
              )}
            </button>

            {/* Clinical Accordions */}
            <div className="pt-2 border-t border-[#E2E4DA] divide-y divide-[#E2E4DA]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((curr) => (curr === acc.id ? '' : acc.id))
                      }
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-3 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-[#2D5A27] tabular-nums">
                          {acc.index}
                        </span>
                        <span className="text-sm font-semibold text-[#141A15] group-hover:text-[#2D5A27] transition-colors">
                          {acc.title}
                        </span>
                      </span>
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
                          <div className="pb-4 pl-7">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Companion Regimen Steps Strip */}
        <div className="mt-16 pt-10 border-t border-[#E2E4DA]">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-serif text-2xl tracking-[-0.02em] text-[#141A15]">
              Complete the 4-Step Barrier System
            </h2>
            <button
              type="button"
              onClick={onBackToFormulations}
              className="font-mono text-xs text-[#2D5A27] hover:underline cursor-pointer"
            >
              View All Steps
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#E2E4DA]">
            {companionProducts.map((comp) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => onSelectProduct(comp, '30ml')}
                className="border-r border-b border-[#E2E4DA] bg-[#FAF9F5] hover:bg-[#FFFFFF] p-4 flex items-center gap-4 text-left transition-colors cursor-pointer group"
              >
                <div className="w-16 h-20 bg-[#F1F2EC] border border-[#E2E4DA] shrink-0 overflow-hidden">
                  <BotanicalImage
                    src={comp.imageUrl}
                    alt={comp.imageAlt}
                    label={comp.shortName}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#2D5A27]">
                    {comp.step} · {comp.phLevel}
                  </span>
                  <p className="text-sm font-semibold text-[#141A15] group-hover:text-[#2D5A27] truncate mt-0.5">
                    {comp.shortName}
                  </p>
                  <p className="font-mono text-xs text-[#525B53] tabular-nums mt-1">
                    From ${comp.variants['30ml'].price}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
