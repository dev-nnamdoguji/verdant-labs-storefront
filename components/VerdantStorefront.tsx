'use client';

import React, { useState } from 'react';
import {
  PRODUCTS,
  type DeliveryCadence,
  type Product,
  type PurchaseType,
  type SkinConcern,
  type VolumeSize,
} from '@/lib/storefront-data';
import { StoreHeader } from './StoreHeader';
import { HeroSection } from './HeroSection';
import { ProductCatalog } from './ProductCatalog';
import { ClinicalBreakdownSection } from './ClinicalBreakdownSection';
import { StoreFooter } from './StoreFooter';
import { CartDrawer, type CartItem } from './CartDrawer';
import { SearchModal } from './SearchModal';
import { SkinQuizModal } from './SkinQuizModal';
import { ProductDetailView } from './ProductDetailView';

export function VerdantStorefront() {
  const [activeConcern, setActiveConcern] = useState<SkinConcern>('All Formulations');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [activePdp, setActivePdp] = useState<{
    product: Product;
    size: VolumeSize;
  } | null>(null);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddItem = (
    product: Product,
    size: VolumeSize,
    openDrawer = true,
    purchaseType: PurchaseType = 'one-time',
    cadence?: DeliveryCadence
  ) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.purchaseType === purchaseType
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + 1,
          cadence: cadence ?? next[idx].cadence,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          size,
          purchaseType,
          cadence,
          quantity: 1,
        },
      ];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const handleAddProductsBatch = (products: Product[], size: VolumeSize) => {
    setCartItems((prev) => {
      const next = [...prev];
      for (const product of products) {
        const idx = next.findIndex(
          (item) =>
            item.productId === product.id &&
            item.size === size &&
            item.purchaseType === 'one-time'
        );
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            productId: product.id,
            size,
            purchaseType: 'one-time',
            quantity: 1,
          });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    size: VolumeSize,
    purchaseType: PurchaseType,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.size === size &&
            item.purchaseType === purchaseType
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (
    productId: string,
    size: VolumeSize,
    purchaseType: PurchaseType
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.purchaseType === purchaseType
          )
      )
    );
  };

  const handleOpenPdp = (product: Product, size: VolumeSize) => {
    setActivePdp({ product, size });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setActivePdp(null);
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleShopRegimen = () => {
    const el = document.getElementById('regimens') || document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectNavConcern = () => {
    setActiveConcern('Barrier Repair');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#141A15]">
      <StoreHeader
        cartCount={totalCartCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectNavConcern={handleSelectNavConcern}
        onNavigateHome={handleNavigateHome}
      />

      <main className="flex-1">
        {activePdp ? (
          <ProductDetailView
            key={`${activePdp.product.id}-${activePdp.size}`}
            product={activePdp.product}
            initialSize={activePdp.size}
            onBackToFormulations={() => handleNavigateHome('catalog')}
            onSelectProduct={handleOpenPdp}
            onAddToBag={(product, size, purchaseType, cadence) =>
              handleAddItem(product, size, true, purchaseType, cadence)
            }
          />
        ) : (
          <>
            <HeroSection
              onShopRegimen={handleShopRegimen}
              onTakeQuiz={() => setIsQuizOpen(true)}
            />

            <ProductCatalog
              activeConcern={activeConcern}
              onConcernChange={setActiveConcern}
              onQuickAdd={(product, size) => handleAddItem(product, size, true)}
              onAddFullRegimen={(size) => handleAddProductsBatch(PRODUCTS, size)}
              onInspectProduct={handleOpenPdp}
            />

            <ClinicalBreakdownSection />
          </>
        )}
      </main>

      <StoreFooter
        onFilterConcern={(concern) => {
          setActiveConcern(concern);
          handleNavigateHome('catalog');
        }}
        onNavigateSection={(sectionId) => handleNavigateHome(sectionId)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Interactive Overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddUpsell={(product, size) => handleAddItem(product, size, false)}
        onClearCart={() => setCartItems([])}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onQuickAdd={(product, size) => handleAddItem(product, size, true)}
      />

      <SkinQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddRecommended={(products, size) =>
          handleAddProductsBatch(products, size)
        }
      />
    </div>
  );
}
