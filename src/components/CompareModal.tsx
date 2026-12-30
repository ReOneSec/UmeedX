"use client";

import { SkeletonImage } from "@/components/SkeletonImage";
import { useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import type { Product } from "@/data/products";

interface CompareModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onSelectForQuote: (productIds: string[]) => void;
}

const COMPARE_ROWS: Array<{
  label: string;
  render: (p: Product) => string;
}> = [
  { label: "HS Code", render: (p) => p.hsCode },
  { label: "Origin", render: (p) => p.origin },
  { label: "Harvest", render: (p) => p.harvestSeason },
  { label: "Grade / active spec", render: (p) => p.compareSummary.activeGrade },
  { label: "Max moisture", render: (p) => p.compareSummary.moisture },
  { label: "Purity / standard", render: (p) => p.compareSummary.purityOrStrength },
  { label: "MOQ", render: (p) => p.moq },
  { label: "Container load", render: (p) => p.containerLoad },
  { label: "Packaging", render: (p) => p.compareSummary.packaging },
  { label: "Lead time", render: (p) => p.leadTime },
  { label: "Shelf life", render: (p) => p.shelfLife },
];

export function CompareModal({
  open,
  products,
  onClose,
  onRemove,
  onSelectForQuote,
}: CompareModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close comparison"
        className="fixed inset-0 bg-obsidian/65"
      />

      <div className="animate-modal relative z-10 flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden border border-olive-200 bg-parchment">
        <div className="flex items-center justify-between border-b border-olive-200 bg-white px-6 py-4">
          <div>
            <h2 id="compare-modal-title" className="font-serif text-xl font-medium text-olive-950">
              Commodity comparison
            </h2>
            <p className="text-xs text-olive-600">Up to 3 SKUs side by side</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison modal"
            className="flex h-8 w-8 items-center justify-center rounded-sm text-olive-900 hover:bg-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {products.length === 0 ? (
            <p className="py-12 text-center text-sm text-olive-700">
              Select up to 3 products from the catalog to compare their specifications.
            </p>
          ) : (
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-olive-300">
                  <th className="w-40 pb-4 pr-4 align-bottom text-[11px] font-semibold uppercase tracking-[0.1em] text-olive-600">
                    Parameter
                  </th>
                  {products.map((p) => (
                    <th key={p.id} className="min-w-[170px] px-3 pb-4 align-top">
                      <div className="relative mb-2.5 h-24 w-full overflow-hidden bg-cream">
                        <SkeletonImage
                          src={p.image}
                          alt={p.name}
                          fill
                          tone="light"
                          loading="lazy"
                          decoding="async"
                          sizes="240px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-olive-950">{p.shortName}</p>
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          className="text-[11px] font-medium text-olive-600 underline underline-offset-2 hover:text-olive-950"
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-olive-200">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="transition-colors hover:bg-cream/65">
                    <td className="py-3 pr-4 text-xs font-medium text-olive-700">{row.label}</td>
                    {products.map((p) => (
                      <td key={p.id} className="px-3 py-3 text-xs font-medium text-olive-950">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {products.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-olive-200 bg-white px-6 py-4">
            <span className="text-xs text-olive-700">
              Combined FCL or LCL quotation for all {products.length} items.
            </span>
            <button
              type="button"
              onClick={() => onSelectForQuote(products.map((p) => p.id))}
              className="btn-lift group inline-flex items-center gap-2 rounded-sm bg-olive-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-parchment hover:bg-olive-800"
            >
              <span>Quote selected</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
