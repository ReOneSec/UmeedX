"use client";

import { SkeletonImage } from "@/components/SkeletonImage";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LayoutGrid,
  MoveHorizontal,
  Pause,
  Play,
  Search,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from "@/data/products";

export type CatalogSortKey = "default" | "moisture-asc" | "name-asc";

interface ProductCatalogSectionProps {
  products: Product[];
  selectedCategory: "All" | ProductCategory;
  onSelectCategory: (cat: "All" | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortKey: CatalogSortKey;
  onSortChange: (sort: CatalogSortKey) => void;
  compareIds: string[];
  comparedProducts: Product[];
  onToggleCompare: (productId: string) => void;
  onClearCompare: () => void;
  onOpenCompare: () => void;
  onOpenProduct: (productId: string) => void;
}

interface CardProps {
  product: Product;
  isCompared: boolean;
  onOpenProduct: (id: string) => void;
  onToggleCompare: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

function ProductCard({
  product,
  isCompared,
  onOpenProduct,
  onToggleCompare,
  className = "",
  style,
}: CardProps) {
  return (
    <article
      style={style}
      className={`rule-sweep group flex flex-col border border-olive-200 bg-white transition-all duration-300 hover:border-olive-400 hover:shadow-[0_18px_40px_-24px_rgba(27,30,16,0.38)] ${
        isCompared ? "bg-olive-50/75" : "hover:bg-parchment/60"
      } ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso">
        <SkeletonImage
          src={product.image}
          alt={`${product.name} from ${product.origin}`}
          fill
          tone="dark"
          loading="lazy"
          decoding="async"
          draggable={false}
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 390px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/10" />
        <span className="absolute left-3.5 top-3.5 bg-obsidian/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-cream transition-colors duration-200 group-hover:bg-brass-600">
          HS {product.hsCode}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl font-medium text-olive-950 transition-colors duration-200 group-hover:text-olive-700">
            {product.name}
          </h3>
          <span className="text-[11px] font-medium text-olive-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brass-600">
            {product.index}
          </span>
        </div>
        <p className="mt-0.5 font-serif text-xs italic text-olive-600">
          {product.botanicalName}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-olive-800">
          {product.description}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-olive-200/80 pt-4 text-xs">
          <div>
            <dt className="text-olive-500">{product.keyMetricLabel}</dt>
            <dd className="mt-0.5 font-semibold text-olive-950">
              {product.keyMetricValue}
            </dd>
          </div>
          <div>
            <dt className="text-olive-500">Moisture</dt>
            <dd className="mt-0.5 font-semibold text-olive-950">
              ≤ {product.moistureMax}%
            </dd>
          </div>
          <div>
            <dt className="text-olive-500">Origin</dt>
            <dd className="mt-0.5 font-medium text-olive-900">
              {product.origin}
            </dd>
          </div>
          <div>
            <dt className="text-olive-500">MOQ</dt>
            <dd className="mt-0.5 font-medium text-olive-900">{product.moq}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-olive-200/80 pt-5">
          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-olive-950 transition-colors hover:text-brass-600"
          >
            <span className="link-slide">Specifications</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-hover/btn:translate-x-1.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-pressed={isCompared}
            className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs font-medium transition-colors ${
              isCompared
                ? "bg-olive-900 text-parchment hover:bg-olive-800"
                : "text-olive-600 hover:bg-cream hover:text-olive-950"
            }`}
          >
            {isCompared && <Check className="h-3 w-3" />}
            {isCompared ? "In compare" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * Interactive Product Catalog featuring a smooth right-to-left sliding rail
 * (auto-glide with hover deceleration, pointer drag, arrow stepping, progress bar)
 * plus a toggleable static 3-column grid view.
 */
export function ProductCatalogSection({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortKey,
  onSortChange,
  compareIds,
  comparedProducts,
  onToggleCompare,
  onClearCompare,
  onOpenCompare,
  onOpenProduct,
}: ProductCatalogSectionProps) {
  const [viewMode, setViewMode] = useState<"rail" | "grid">("rail");
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Motion physics stored in refs for smooth 60fps translateX updates without React re-render overhead
  const offsetRef = useRef(0);
  const nudgeOffsetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragMovedRef = useRef(false);
  const halfWidthRef = useRef(0);
  const hoveredRef = useRef(false);
  const autoPlayRef = useRef(true);
  const countRef = useRef(products.length);

  hoveredRef.current = isHovered;
  autoPlayRef.current = autoPlay;
  countRef.current = products.length;

  const canLoopRail = viewMode === "rail" && products.length >= 2;
  // Duplicate items in rail mode so right-to-left sliding wraps seamlessly with zero blank gaps
  const railItems = canLoopRail ? [...products, ...products] : products;

  // Reset rail position gently when category, search, or sort changes
  useEffect(() => {
    offsetRef.current = 0;
    nudgeOffsetRef.current = null;
    setActiveSlideIdx(0);
    setProgress(0);
    if (trackRef.current) {
      trackRef.current.style.transform = "translate3d(0px, 0, 0)";
    }
  }, [selectedCategory, searchQuery, sortKey, viewMode]);

  useEffect(() => {
    if (!canLoopRail) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setAutoPlay(false);
      autoPlayRef.current = false;
    }

    const measure = () => {
      if (!trackRef.current) return;
      halfWidthRef.current = trackRef.current.scrollWidth / 2;
    };
    measure();

    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportTime = 0;

    const wrap = (val: number, span: number) => {
      if (span <= 0) return 0;
      let r = val % span;
      if (r < 0) r += span;
      return r;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const span = halfWidthRef.current;

      if (span > 0 && trackRef.current) {
        if (!isDraggingRef.current) {
          if (nudgeOffsetRef.current !== null) {
            // Smooth arrow-button step
            const diff = nudgeOffsetRef.current - offsetRef.current;
            if (Math.abs(diff) < 0.75) {
              offsetRef.current = wrap(nudgeOffsetRef.current, span);
              nudgeOffsetRef.current = null;
            } else {
              offsetRef.current += diff * Math.min(1, dt * 7.5);
            }
          } else {
            // Continuous right -> left conveyor glide (decelerates softly on hover!)
            const targetSpeed = autoPlayRef.current && !hoveredRef.current ? 52 : 0;
            velocityRef.current += (targetSpeed - velocityRef.current) * Math.min(1, dt * 4.5);
            offsetRef.current = wrap(offsetRef.current + velocityRef.current * dt, span);
          }
        }

        const displayX = -wrap(offsetRef.current, span);
        trackRef.current.style.transform = `translate3d(${displayX}px, 0, 0)`;

        // Throttle progress/counter updates to ~12 Hz to keep React idle
        if (now - lastReportTime > 85) {
          lastReportTime = now;
          const pct = wrap(offsetRef.current, span) / span;
          setProgress(pct);
          const idx = Math.floor(pct * countRef.current) % Math.max(1, countRef.current);
          setActiveSlideIdx(idx);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [canLoopRail, products]);

  const stepByCard = (dir: 1 | -1) => {
    const span = halfWidthRef.current;
    if (!trackRef.current || span <= 0 || products.length === 0) return;
    const cardStep = span / products.length;
    const base = nudgeOffsetRef.current !== null ? nudgeOffsetRef.current : offsetRef.current;
    nudgeOffsetRef.current = base + dir * cardStep;
  };

  // Drag / swipe handlers (ignores interactive button drags so clicking specs/compare stays crisp)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canLoopRail) return;
    if ((e.target as HTMLElement).closest("button, a, input, select")) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    nudgeOffsetRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || halfWidthRef.current <= 0) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 4) dragMovedRef.current = true;
    const span = halfWidthRef.current;
    let next = (dragStartOffsetRef.current - dx) % span;
    if (next < 0) next += span;
    offsetRef.current = next;
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="products" className="overflow-hidden bg-parchment py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid items-end gap-6 border-b border-olive-200 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
              Product Catalog
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-olive-950 sm:text-4xl">
              Six export commodities
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-olive-700 lg:col-span-5">
            Hover any card to pause the slide, drag or use arrows to browse, and open any line for
            full lab parameters, packaging formats, and 3D form view.
          </p>
        </div>

        {/* Filter tabs + search + sort */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-5 border-b border-olive-200 lg:border-b-0">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`link-slide -mb-px border-b-2 pb-2 text-xs font-semibold transition lg:mb-0 ${
                    active
                      ? "border-olive-900 text-olive-950"
                      : "border-transparent text-olive-500 hover:text-olive-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative block flex-1 sm:w-52 sm:flex-initial">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-olive-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by name, origin, HS"
                className="w-full rounded-sm border border-olive-200 bg-white py-2 pl-9 pr-3 text-xs text-olive-950 placeholder:text-olive-500 transition hover:border-olive-400 focus:border-olive-700 focus:outline-none"
              />
            </label>

            <select
              aria-label="Sort products"
              value={sortKey}
              onChange={(e) => onSortChange(e.target.value as CatalogSortKey)}
              className="rounded-sm border border-olive-200 bg-white px-3 py-2 text-xs font-medium text-olive-900 transition hover:border-olive-400 focus:border-olive-700 focus:outline-none"
            >
              <option value="default">Order: Catalog</option>
              <option value="moisture-asc">Moisture: Low to high</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            <div className="inline-flex rounded-sm border border-olive-200 bg-white p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setViewMode("rail")}
                aria-pressed={viewMode === "rail"}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 transition ${
                  viewMode === "rail"
                    ? "bg-olive-900 text-parchment"
                    : "text-olive-600 hover:text-olive-950"
                }`}
              >
                <MoveHorizontal className="h-3.5 w-3.5" />
                <span>Slide</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 transition ${
                  viewMode === "grid"
                    ? "bg-olive-900 text-parchment"
                    : "text-olive-600 hover:text-olive-950"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide controls bar (visible in Slide mode when 2+ items) */}
        {canLoopRail && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-olive-200/80 py-3">
            <div className="flex items-center gap-3 text-xs text-olive-700">
              <span className="font-semibold text-olive-950">
                {String(activeSlideIdx + 1).padStart(2, "0")} /{" "}
                {String(products.length).padStart(2, "0")}
              </span>
              <div className="relative h-0.5 w-28 overflow-hidden bg-olive-200 sm:w-44">
                <div
                  className="absolute inset-y-0 left-0 bg-brass-500 transition-[width] duration-150"
                  style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
                />
              </div>
              <span className="hidden text-[11px] text-olive-500 sm:inline">
                {isHovered ? "Paused on hover" : autoPlay ? "Sliding right → left" : "Paused"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? "Pause sliding" : "Resume sliding"}
                className="btn-lift inline-flex h-8 items-center gap-1.5 rounded-sm border border-olive-300 bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-olive-900 hover:border-olive-700"
              >
                {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoPlay ? "Pause" : "Play"}</span>
              </button>
              <button
                type="button"
                onClick={() => stepByCard(-1)}
                aria-label="Previous commodity"
                className="btn-lift inline-flex h-8 w-8 items-center justify-center rounded-sm border border-olive-300 bg-white text-olive-900 hover:border-olive-900 hover:bg-olive-900 hover:text-parchment"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepByCard(1)}
                aria-label="Next commodity"
                className="btn-lift inline-flex h-8 w-8 items-center justify-center rounded-sm border border-olive-300 bg-white text-olive-900 hover:border-olive-900 hover:bg-olive-900 hover:text-parchment"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Track (Full-bleed sliding rail OR contained crisp grid) */}
      {products.length === 0 ? (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-olive-200 bg-white px-6 py-16 text-center">
            <p className="text-sm text-olive-800">No commodities match “{searchQuery}”.</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("All");
                onSearchChange("");
              }}
              className="link-slide mt-3 text-xs font-semibold text-olive-950"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : canLoopRail ? (
        <div
          ref={viewportRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            isDraggingRef.current = false;
          }}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative mt-8 cursor-grab select-none overflow-hidden active:cursor-grabbing"
          aria-roledescription="carousel"
          aria-label="Export product catalog sliding from right to left"
        >
          {/* Subtle edge fades echoing print catalog depth */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-14 bg-gradient-to-r from-parchment to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-14 bg-gradient-to-l from-parchment to-transparent sm:block" />

          <div
            ref={trackRef}
            className="flex w-max will-change-transform"
          >
            {railItems.map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="w-[82vw] shrink-0 pr-5 sm:w-[46vw] md:w-[390px] lg:w-[400px]"
              >
                <ProductCard
                  product={product}
                  isCompared={compareIds.includes(product.id)}
                  onOpenProduct={onOpenProduct}
                  onToggleCompare={onToggleCompare}
                  className="h-full"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, idx) => (
              <ProductCard
                key={`${selectedCategory}-${sortKey}-${product.id}`}
                product={product}
                isCompared={compareIds.includes(product.id)}
                onOpenProduct={onOpenProduct}
                onToggleCompare={onToggleCompare}
                className="animate-slide-in-right"
                style={{ animationDelay: `${idx * 65}ms` }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Floating Compare Strip */}
      {compareIds.length > 0 && (
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="sticky bottom-4 z-30 mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3 border border-olive-700 bg-obsidian px-5 py-3 text-cream shadow-xl">
            <span className="text-xs">
              {compareIds.length} selected:{" "}
              <strong className="font-semibold">
                {comparedProducts.map((p) => p.shortName).join(", ")}
              </strong>
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onClearCompare}
                className="link-slide text-xs text-cream/75 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onOpenCompare}
                className="btn-lift rounded-sm bg-cream px-3.5 py-1.5 text-xs font-semibold text-olive-950 hover:bg-white"
              >
                Compare
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
