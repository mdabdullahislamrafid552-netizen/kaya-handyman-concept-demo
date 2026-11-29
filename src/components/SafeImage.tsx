"use client";

import React, { useState } from "react";
import { assetPath } from "@/lib/utils";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

const FALLBACK_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#EEEDE9"/>
    <rect x="48" y="48" width="704" height="504" rx="16" stroke="#1C1C1C" stroke-opacity="0.14" stroke-width="2" stroke-dasharray="8 8"/>
    <path d="M260 390L400 260L540 390" stroke="#0D2446" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M300 354V430H500V354" stroke="#0D2446" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="374" y="378" width="52" height="52" stroke="#1E5AA8" stroke-width="2.5"/>
  </svg>`
)}`;

export function SafeImage({
  src,
  alt,
  className,
  fallbackLabel,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = hasError
    ? FALLBACK_SVG
    : src.startsWith("data:") || src.startsWith("http")
      ? src
      : assetPath(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedSrc}
      alt={alt || fallbackLabel || "Kaya Handyman LLC project photo"}
      className={className}
      onError={() => {
        if (!hasError) setHasError(true);
      }}
      {...props}
    />
  );
}
