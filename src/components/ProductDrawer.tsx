"use client";

import dynamic from "next/dynamic";
import { SkeletonImage } from "@/components/SkeletonImage";
import { useEffect, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import type { Product } from "@/data/products";

const ProductSpecimenCanvas = dynamic(
  () =>
    import("@/components/three/ProductSpecimenCanvas").then(
      (mod) => mod.ProductSpecimenCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-64 items-center justify-center bg-espresso sm:h-72"
        aria-label="Loading 3D form"
      >
        <div className="relative h-36 w-36 rounded-full border border-cream/10">
          <div className="skeleton-dark absolute inset-3 rounded-full opacity-75" />
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-cream/10" />
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-cream/10" />
        </div>
      </div>
    ),
  }
);

interface ProductDrawerProps {
  product: Product | null;
  onClose: () => void;
  isCompared: boolean;
  onToggleCompare: (productId: string) => void;
  onRequestQuote: (productId: string) => void;
}

type DrawerTab = "specs" | "logistics" | "compliance";
type MediaMode = "photo" | "model";

export function ProductDrawer({
  product,
  onClose,
  isCompared,
  onToggleCompare,
  onRequestQuote,
}: ProductDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("specs");
  const [mediaMode, setMediaMode] = useState<MediaMode>("photo");

  useEffect(() => {
    setActiveTab("specs");
    setMediaMode("photo");
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
    >
      <button
        type="button"
        aria-label="Close specification sheet"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/65"
      />

      <div className="animate-drawer relative z-10 flex h-full w-full max-w-xl flex-col overflow-hidden border-l border-olive-200 bg-parchment">
        {/* Media Header: defaults to real macro photo, toggle to draggable 3D form */}
        <div className="relative shrink-0 bg-espresso text-cream">
          <div className="relative h-64 w-full sm:h-72">
            {mediaMode === "photo" ? (
              <SkeletonImage
                src={product.image}
                alt={`${product.name} — ${product.origin}`}
                fill
                tone="dark"
                loading="lazy"
                decoding="async"
                sizes="576px"
                className="object-cover"
              />
            ) : (
              <ProductSpecimenCanvas kind={product.specimen} />
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-obsidian/65 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-obsidian/65 to-transparent" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4">
              <span className="text-[11px] font-medium tracking-[0.08em] text-cream/90 uppercase">
                HS {product.hsCode}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specification sheet"
                className="flex h-8 w-8 items-center justify-center rounded-sm bg-obsidian/65 text-cream transition hover:bg-obsidian"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-5">
              <div className="inline-flex rounded-sm border border-cream/25 bg-obsidian/65 p-0.5 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setMediaMode("photo")}
                  className={`px-2.5 py-1 transition ${
                    mediaMode === "photo" ? "bg-cream text-olive-950" : "text-cream/85 hover:text-white"
                  }`}
                >
                  Photo
                </button>
                <button
                  type="button"
                  onClick={() => setMediaMode("model")}
                  className={`px-2.5 py-1 transition ${
                    mediaMode === "model" ? "bg-cream text-olive-950" : "text-cream/85 hover:text-white"
                  }`}
                >
                  3D Form
                </button>
              </div>
              {mediaMode === "model" && (
                <span className="text-[11px] text-cream/80">Drag to rotate</span>
              )}
            </div>
          </div>
        </div>

        {/* Specification Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-olive-200 pb-5">
            <div>
              <p className="text-xs italic font-serif text-olive-600">{product.botanicalName}</p>
              <h2
                id="drawer-product-title"
                className="mt-1 font-serif text-3xl font-medium tracking-tight text-olive-950"
              >
                {product.name}
              </h2>
              <p className="mt-1.5 text-xs text-olive-700">
                {product.origin} &middot; Harvest {product.harvestSeason}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition ${
                isCompared
                  ? "border-olive-900 bg-olive-900 text-parchment"
                  : "border-olive-300 bg-transparent text-olive-900 hover:border-olive-700"
              }`}
            >
              {isCompared && <Check className="h-3.5 w-3.5" />}
              {isCompared ? "Selected" : "Compare"}
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-olive-800">{product.description}</p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-olive-200 py-4 text-xs">
            <div>
              <dt className="text-olive-600">{product.keyMetricLabel}</dt>
              <dd className="mt-1 font-semibold text-olive-950">{product.keyMetricValue}</dd>
            </div>
            <div>
              <dt className="text-olive-600">Max moisture</dt>
              <dd className="mt-1 font-semibold text-olive-950">≤ {product.moistureMax}%</dd>
            </div>
            <div>
              <dt className="text-olive-600">MOQ</dt>
              <dd className="mt-1 font-semibold text-olive-950">{product.moq}</dd>
            </div>
          </dl>

          {/* Underline tabs */}
          <div className="mt-6 flex gap-6 border-b border-olive-200">
            {(
              [
                { id: "specs", label: "Specifications" },
                { id: "logistics", label: "Packaging" },
                { id: "compliance", label: "Compliance" },
              ] as const
            ).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`-mb-px border-b-2 pb-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  activeTab === id
                    ? "border-olive-900 text-olive-950"
                    : "border-transparent text-olive-500 hover:text-olive-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5">
            {activeTab === "specs" && (
              <div className="space-y-6">
                <dl className="divide-y divide-olive-200/80">
                  {product.specs.map((row) => (
                    <div key={row.label} className="-mx-2 flex items-start justify-between gap-4 px-2 py-3 text-sm transition-colors hover:bg-cream/65">
                      <div>
                        <dt className="font-medium text-olive-900">{row.label}</dt>
                        {row.detail && <dd className="mt-0.5 text-xs text-olive-600">{row.detail}</dd>}
                      </div>
                      <dd className="shrink-0 text-right font-semibold text-olive-950">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-olive-600">
                    Available forms
                  </h3>
                  <p className="mt-2 text-sm text-olive-900">{product.forms.join(" · ")}</p>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-olive-600">
                    Commercial grades
                  </h3>
                  <p className="mt-2 text-sm text-olive-900">{product.grades.join(" · ")}</p>
                </div>
              </div>
            )}

            {activeTab === "logistics" && (
              <div className="space-y-5">
                <dl className="divide-y divide-olive-200/80">
                  {product.packaging.map((row) => (
                    <div key={row.label} className="py-3">
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-olive-600">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm text-olive-950">{row.value}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-olive-700">Dispatch lead time</dt>
                    <dd className="font-semibold text-olive-950">{product.leadTime}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-olive-700">Shelf life</dt>
                    <dd className="font-semibold text-olive-950">{product.shelfLife}</dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-olive-600">
                  HS classification note: {product.hsNote}.
                </p>
              </div>
            )}

            {activeTab === "compliance" && (
              <div className="space-y-5">
                <ul className="divide-y divide-olive-200/80">
                  {product.compliance.map((cert) => (
                    <li key={cert} className="flex items-center justify-between py-3 text-sm text-olive-950">
                      <span>{cert}</span>
                      <span className="text-xs text-olive-600">Available</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-olive-600">
                  Batch-level NABL laboratory Certificates of Analysis and custom destination residue
                  panels are issued prior to container sealing.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 border-t border-olive-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => onRequestQuote(product.id)}
            className="btn-lift group flex w-full items-center justify-center gap-2 rounded-sm bg-olive-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-parchment hover:bg-olive-800"
          >
            <span>Request quote for {product.shortName}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
