"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Reusable image component with graceful fallback for missing or broken assets.
 * Guarantees zero layout shift by preserving aspect ratio.
 *
 * @param {Object} props
 * @param {string} [props.src] - Image path from public folder or URL.
 * @param {string} props.alt - Accessible description for the image.
 * @param {string} [props.fallbackText] - Text or initials to render if image fails.
 * @param {React.ReactNode} [props.fallbackIcon] - Optional icon component for fallback.
 * @param {string} [props.aspectRatio] - Tailwind aspect ratio class, defaults to "aspect-square".
 * @param {string} [props.className] - Additional classes for the outer container.
 * @param {string} [props.imageClassName] - Additional classes for the img element.
 * @param {boolean} [props.priority] - High-priority above-the-fold loading.
 * @param {number} [props.parallaxSpeed] - Optional scroll parallax speed.
 * @param {number} [props.parallaxMax] - Maximum vertical parallax offset.
 * @param {number} [props.width] - Optional intrinsic width.
 * @param {number} [props.height] - Optional intrinsic height.
 */
export default function SafeImage({
  src,
  alt,
  fallbackText,
  fallbackIcon,
  aspectRatio = "aspect-square",
  className = "",
  imageClassName = "",
  priority = false,
  parallaxSpeed,
  parallaxMax,
  width = 400,
  height = 400,
}) {
  const [hasError, setHasError] = useState(false);

  const shouldShowFallback = !src || hasError;

  if (shouldShowFallback) {
    return (
      <div
        data-parallax={parallaxSpeed}
        data-parallax-max={parallaxMax}
        className={`flex items-center justify-center bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/80 select-none overflow-hidden ${aspectRatio} ${className} ${parallaxSpeed !== undefined ? "will-change-transform" : ""}`}
        aria-label={alt}
        role="img"
      >
        {fallbackIcon && (
          <span className="text-zinc-500 dark:text-zinc-400" aria-hidden="true">
            {fallbackIcon}
          </span>
        )}
        {fallbackText && (
          <span className="font-bold tracking-tight text-xl sm:text-2xl">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-parallax={parallaxSpeed}
      data-parallax-max={parallaxMax}
      className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 ${aspectRatio} ${className} ${parallaxSpeed !== undefined ? "will-change-transform" : ""}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${imageClassName}`}
      />
    </div>
  );
}
