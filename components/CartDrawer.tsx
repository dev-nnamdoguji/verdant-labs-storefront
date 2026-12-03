'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, Check, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  PRODUCTS,
  type DeliveryCadence,
  type Product,
  type PurchaseType,
  type VolumeSize,
} from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

export interface CartItem {
  productId: string;
  size: VolumeSize;
  purchaseType: PurchaseType;
  cadence?: DeliveryCadence;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (
    productId: string,
    size: VolumeSize,
    purchaseType: PurchaseType,
    delta: number
  ) => void;
  onRemoveItem: (
    productId: string,
    size: VolumeSize,
    purchaseType: PurchaseType
  ) => void;
  onAddUpsell: (product: Product, size: VolumeSize) => void;
  onClearCart: () => void;
}

function formatMoney(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onAddUpsell,
  onClearCart,
}: CartDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants[item.size];
      const unitPrice =
        item.purchaseType === 'subscribe'
          ? Number((variant.price * 0.85).toFixed(2))
          : variant.price;
      return {
        ...item,
        product,
        variant,
        unitPrice,
        lineTotal: Number((unitPrice * item.quantity).toFixed(2)),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const rawSubtotal = Number(
    resolvedItems.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2)
  );

  // Check if all 4 distinct steps are in cart for 15% Regimen Savings (applies on one-time items)
  const distinctProductIds = new Set(resolvedItems.map((i) => i.productId));
  const qualifiesForRegimenDiscount = distinctProductIds.size === PRODUCTS.length;
  const oneTimeSubtotal = resolvedItems
    .filter((i) => i.purchaseType === 'one-time')
    .reduce((sum, i) => sum + i.lineTotal, 0);
  const regimenDiscount = qualifiesForRegimenDiscount
    ? Number((oneTimeSubtotal * 0.15).toFixed(2))
    : 0;
  const subtotalAfterDiscount = Number((rawSubtotal - regimenDiscount).toFixed(2));

  const qualifiesFreeShipping = subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD;
  const amountRemaining = Number(
    Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount).toFixed(2)
  );
  const progressRatio = Math.min(1, subtotalAfterDiscount / FREE_SHIPPING_THRESHOLD);

  const shippingCost =
    resolvedItems.length === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const estimatedTotal = Number((subtotalAfterDiscount + shippingCost).toFixed(2));

  // Pick a complementary product not currently in the bag for inline 1-click upsell
  const upsellProduct =
    PRODUCTS.find((p) => !distinctProductIds.has(p.id)) || PRODUCTS[3];

  const handleCheckout = () => {
    const totalQty = resolvedItems.reduce((sum, i) => sum + i.quantity, 0);
    setOrderConfirmed({
      orderNumber: `VL-${Math.floor(4000 + (subtotalAfterDiscount * 17) % 5000)}`,
      total: estimatedTotal,
      itemCount: totalQty,
    });
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setOrderConfirmed(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-[#141A15]/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Slide-Out Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF9F5] border-l border-[#E2E4DA] h-full flex flex-col"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 h-16 border-b border-[#E2E4DA] flex items-center justify-between shrink-0">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-2xl tracking-[-0.02em] text-[#141A15]">
                  Your Bag
                </h2>
                <span className="font-mono text-xs text-[#525B53] tabular-nums">
                  ({resolvedItems.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close bag"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#E2E4DA] hover:border-[#141A15] rounded-sm text-[#141A15] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>

            {/* Live Free Shipping & Sample Progress Bar */}
            {!orderConfirmed && (
              <div className="px-5 sm:px-6 py-4 bg-[#F1F2EC] border-b border-[#E2E4DA] shrink-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#141A15]">
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      qualifiesFreeShipping ? 'bg-[#67B22F]' : 'bg-[#2D5A27]'
                    }`}
                  />
                  {qualifiesFreeShipping ? (
                    <span>
                      Unlocked: Complimentary Botanical Sample Duo + Free Express Shipping
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <span className="font-mono tabular-nums font-semibold text-[#2D5A27]">
                        {formatMoney(amountRemaining)}
                      </span>{' '}
                      for Complimentary Sample Duo &amp; Free Express Shipping
                    </span>
                  )}
                </div>

                <div className="mt-2.5 h-1.5 w-full bg-[#E2E4DA] overflow-hidden">
                  <div
                    className="h-full bg-[#2D5A27] origin-left transition-transform duration-300"
                    style={{ transform: `scaleX(${progressRatio})` }}
                  />
                </div>
              </div>
            )}

            {/* Main Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {orderConfirmed ? (
                <div className="my-6 border border-[#E2E4DA] bg-[#FFFFFF] p-6 rounded-sm space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 inline-flex items-center justify-center bg-[#EBF3E6] text-[#2D5A27] rounded-none">
                      <Check className="w-4 h-4 stroke-[2]" />
                    </span>
                    <p className="font-mono text-xs tracking-[0.08em] uppercase text-[#2D5A27] font-medium">
                      Order {orderConfirmed.orderNumber} Confirmed
                    </p>
                  </div>

                  <h3 className="font-serif text-2xl text-[#141A15] tracking-[-0.02em]">
                    Preparing your cold-batch dispatch.
                  </h3>

                  <p className="text-sm text-[#525B53] leading-relaxed">
                    Your {orderConfirmed.itemCount}-item formulation order (
                    <span className="font-mono text-[#141A15] tabular-nums">
                      {formatMoney(orderConfirmed.total)}
                    </span>
                    ) has been queued for temperature-controlled fulfillment. Complimentary Botanical Sample Duo is included in your parcel.
                  </p>

                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="w-full h-11 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium rounded-sm transition-colors cursor-pointer"
                  >
                    Continue Exploring Formulations
                  </button>
                </div>
              ) : resolvedItems.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <p className="font-serif text-2xl text-[#141A15]">
                    Your regimen bag is empty.
                  </p>
                  <p className="text-sm text-[#525B53] max-w-[30ch] mx-auto">
                    Begin with our pH-balanced Amino-Sage Gel Cleanser or explore a tailored barrier routine.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="h-10 px-5 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium rounded-sm transition-colors cursor-pointer"
                  >
                    Browse Formulations
                  </button>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <ul className="divide-y divide-[#E2E4DA] border-b border-[#E2E4DA]">
                    {resolvedItems.map((item) => (
                      <li
                        key={`${item.productId}-${item.size}-${item.purchaseType}`}
                        className="py-4 flex gap-4"
                      >
                        <div className="w-20 h-24 bg-[#F1F2EC] border border-[#E2E4DA] shrink-0 overflow-hidden">
                          <BotanicalImage
                            src={item.product.imageUrl}
                            alt={item.product.imageAlt}
                            label={item.product.shortName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#2D5A27]">
                                {item.product.step} · {item.size}
                              </p>
                              <h3 className="text-sm font-semibold text-[#141A15] truncate mt-0.5">
                                {item.product.shortName}
                              </h3>
                              <p className="font-mono text-[11px] text-[#525B53] mt-0.5">
                                {item.purchaseType === 'subscribe'
                                  ? `Auto-Refill (-15%) · ${item.cadence || 'Every 30 Days'}`
                                  : item.variant.sku}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                onRemoveItem(
                                  item.productId,
                                  item.size,
                                  item.purchaseType
                                )
                              }
                              aria-label={`Remove ${item.product.shortName} ${item.size}`}
                              className="p-1 text-[#525B53] hover:text-[#C82819] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 stroke-[1.5]" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center border border-[#E2E4DA] bg-[#FFFFFF] rounded-sm">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity(
                                    item.productId,
                                    item.size,
                                    item.purchaseType,
                                    -1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="w-8 h-8 inline-flex items-center justify-center text-[#141A15] hover:bg-[#F1F2EC] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center font-mono text-xs tabular-nums text-[#141A15]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity(
                                    item.productId,
                                    item.size,
                                    item.purchaseType,
                                    1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="w-8 h-8 inline-flex items-center justify-center text-[#141A15] hover:bg-[#F1F2EC] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-medium tabular-nums text-[#141A15]">
                              {formatMoney(item.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Inline Complete Your Routine 1-Click Upsell */}
                  {!qualifiesForRegimenDiscount && (
                    <div className="bg-[#F1F2EC] border border-[#E2E4DA] p-4 rounded-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#2D5A27] font-medium">
                          COMPLETE YOUR ROUTINE
                        </p>
                        <span className="font-mono text-[10px] text-[#525B53]">
                          Pair with Step {upsellProduct.step.replace('STEP ', '')}
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-16 bg-[#FAF9F5] border border-[#E2E4DA] shrink-0 overflow-hidden">
                          <BotanicalImage
                            src={upsellProduct.imageUrl}
                            alt={upsellProduct.imageAlt}
                            label={upsellProduct.shortName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#141A15] truncate">
                            {upsellProduct.shortName}
                          </p>
                          <p className="font-mono text-[11px] text-[#525B53] mt-0.5 tabular-nums">
                            30ml · ${upsellProduct.variants['30ml'].price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddUpsell(upsellProduct, '30ml')}
                          className="h-9 px-3 bg-[#FFFFFF] hover:bg-[#2D5A27] text-[#141A15] hover:text-white border border-[#E2E4DA] hover:border-[#2D5A27] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add +
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {resolvedItems.length > 0 && !orderConfirmed && (
              <div className="px-5 sm:px-6 py-5 bg-[#FFFFFF] border-t border-[#E2E4DA] space-y-3.5 shrink-0">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#525B53]">
                    <span>Formulations Subtotal</span>
                    <span className="font-mono tabular-nums text-[#141A15]">
                      {formatMoney(rawSubtotal)}
                    </span>
                  </div>

                  {regimenDiscount > 0 && (
                    <div className="flex items-center justify-between text-[#C82819]">
                      <span>4-Step Regimen Savings (15%)</span>
                      <span className="font-mono tabular-nums">
                        -{formatMoney(regimenDiscount)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[#525B53]">
                    <span>Express Cold-Chain Shipping</span>
                    <span className="font-mono tabular-nums text-[#141A15]">
                      {shippingCost === 0 ? 'Complimentary' : formatMoney(shippingCost)}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E4DA] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#141A15]">
                    Estimated Total
                  </span>
                  <span className="font-mono text-lg font-medium tabular-nums text-[#141A15]">
                    {formatMoney(estimatedTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A27]"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
