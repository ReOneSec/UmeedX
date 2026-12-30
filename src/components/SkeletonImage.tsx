"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

interface SkeletonImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  /** Shimmer surface tone matching the surrounding section */
  tone?: "light" | "dark";
  /** Optional class applied to the skeleton overlay while loading */
  skeletonClassName?: string;
}

/**
 * Lazy-loaded Next.js Image wrapped with a matching shimmer skeleton.
 * Handles already-cached images on mount so placeholders never get stuck.
 */
export function SkeletonImage({
  tone = "dark",
  skeletonClassName = "",
  className = "",
  loading = "lazy",
  decoding = "async",
  alt,
  ...props
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  // Reset state if src swaps (e.g. switching products inside drawer)
  const prevSrcRef = useRef(props.src);
  useEffect(() => {
    if (prevSrcRef.current !== props.src) {
      prevSrcRef.current = props.src;
      const el = imgRef.current;
      if (el && el.complete && el.naturalWidth > 0) {
        setLoaded(true);
        setFailed(false);
      } else {
        setLoaded(false);
        setFailed(false);
      }
    }
  }, [props.src]);

  return (
    <>
      {!loaded && !failed && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300 ${
            tone === "light" ? "skeleton-light" : "skeleton-dark"
          } ${skeletonClassName}`}
        />
      )}
      {failed && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 z-[1] flex items-center justify-center text-[11px] font-medium ${
            tone === "light"
              ? "bg-cream text-olive-600"
              : "bg-espresso text-cream/60"
          }`}
        >
          Image unavailable
        </span>
      )}
      <Image
        {...props}
        ref={imgRef}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(false);
        }}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
