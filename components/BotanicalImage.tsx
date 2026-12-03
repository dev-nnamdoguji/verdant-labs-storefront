'use client';

import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  label?: string;
}

export function BotanicalImage({
  src,
  alt,
  className = '',
  priority = false,
  label,
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F1F2EC] border border-[#E2E4DA] text-[#525B53] p-6 text-center ${className}`}
      >
        <FlaskConical className="w-7 h-7 text-[#2D5A27] mb-3 stroke-[1.5]" />
        <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#141A15]">
          VERDANT LABS
        </span>
        {label && (
          <span className="mt-1 text-xs text-[#525B53] max-w-[18ch]">{label}</span>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
