'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRODUCTS,
  SKIN_QUIZ_QUESTIONS,
  type Product,
  type SkinConcern,
  type VolumeSize,
} from '@/lib/storefront-data';
import { BotanicalImage } from './BotanicalImage';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRecommended: (products: Product[], size: VolumeSize) => void;
}

export function SkinQuizModal({
  isOpen,
  onClose,
  onAddRecommended,
}: SkinQuizModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Exclude<SkinConcern, 'All Formulations'>[]>([]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const isComplete = stepIndex >= SKIN_QUIZ_QUESTIONS.length;
  const currentQuestion = SKIN_QUIZ_QUESTIONS[stepIndex];

  const handleSelectOption = (concern: Exclude<SkinConcern, 'All Formulations'>) => {
    setAnswers((prev) => [...prev, concern]);
    setStepIndex((prev) => prev + 1);
  };

  const handleReset = () => {
    setStepIndex(0);
    setAnswers([]);
  };

  // Compute dominant skin concern from quiz responses
  const getPrimaryConcern = (): Exclude<SkinConcern, 'All Formulations'> => {
    const counts: Record<Exclude<SkinConcern, 'All Formulations'>, number> = {
      'Barrier Repair': 0,
      Clarifying: 0,
      Hydration: 0,
    };
    for (const a of answers) {
      counts[a] += 1;
    }
    if (counts.Clarifying >= counts['Barrier Repair'] && counts.Clarifying >= counts.Hydration) {
      return 'Clarifying';
    }
    if (counts.Hydration > counts['Barrier Repair']) {
      return 'Hydration';
    }
    return 'Barrier Repair';
  };

  const dominantConcern = getPrimaryConcern();
  const recommendedProducts = PRODUCTS.filter((p) =>
    p.concerns.includes(dominantConcern)
  );
  const regimenTotal = recommendedProducts.reduce(
    (sum, p) => sum + p.variants['30ml'].price,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            aria-label="Clinical Skin Diagnostic Quiz"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-[#FAF9F5] border border-[#E2E4DA] rounded-sm overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 h-14 border-b border-[#E2E4DA] bg-[#FFFFFF] flex items-center justify-between">
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#2D5A27] font-medium">
                BARRIER DIAGNOSTIC · {isComplete ? 'PROTOCOL READY' : currentQuestion.stepLabel}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close skin quiz"
                className="w-8 h-8 inline-flex items-center justify-center text-[#525B53] hover:text-[#141A15] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {!isComplete ? (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl sm:text-3xl tracking-[-0.02em] text-[#141A15] text-balance">
                    {currentQuestion.question}
                  </h2>

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt.targetConcern)}
                        className="w-full p-4 text-left bg-[#FFFFFF] hover:bg-[#EBF3E6]/60 border border-[#E2E4DA] hover:border-[#2D5A27] rounded-sm transition-colors duration-150 cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-[#141A15] group-hover:text-[#2D5A27]">
                            {opt.label}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#525B53] group-hover:text-[#2D5A27] shrink-0" />
                        </div>
                        <p className="mt-1 text-xs text-[#525B53]">{opt.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525B53]">
                      Primary Focus: {dominantConcern}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl tracking-[-0.02em] text-[#141A15]">
                      Your {dominantConcern} Regimen
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-[#525B53] leading-relaxed">
                      Based on your responses, these pH-calibrated botanical steps target your exact lipid and hydration requirements.
                    </p>
                  </div>

                  <div className="divide-y divide-[#E2E4DA] border border-[#E2E4DA] bg-[#FFFFFF]">
                    {recommendedProducts.map((product) => (
                      <div key={product.id} className="p-3.5 flex items-center gap-3.5">
                        <div className="w-12 h-14 bg-[#F1F2EC] border border-[#E2E4DA] shrink-0 overflow-hidden">
                          <BotanicalImage
                            src={product.imageUrl}
                            alt={product.imageAlt}
                            label={product.shortName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-mono text-[10px] text-[#2D5A27] uppercase">
                            {product.step} · 30ml
                          </p>
                          <p className="text-sm font-semibold text-[#141A15] truncate">
                            {product.shortName}
                          </p>
                        </div>
                        <span className="font-mono text-sm tabular-nums text-[#141A15]">
                          ${product.variants['30ml'].price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-11 px-4 inline-flex items-center justify-center gap-2 border border-[#E2E4DA] hover:border-[#141A15] text-xs font-medium text-[#141A15] rounded-sm cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retake Quiz</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onAddRecommended(recommendedProducts, '30ml');
                        onClose();
                      }}
                      className="h-11 px-5 inline-flex items-center justify-center gap-2 bg-[#2D5A27] hover:bg-[#21441D] text-white text-xs font-medium rounded-sm transition-colors cursor-pointer"
                    >
                      <span>Add Protocol to Bag (${regimenTotal})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
