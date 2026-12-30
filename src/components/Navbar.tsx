"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/trade";

interface NavbarProps {
  compareCount: number;
  onOpenCompare: () => void;
  onJumpToQuote: () => void;
}

const NAV_LINKS = [
  { href: "#products", label: "Products" },
  { href: "#process", label: "Quality" },
  { href: "#applications", label: "Applications" },
  { href: "#routes", label: "Export Routes" },
  { href: "#faq", label: "FAQ" },
];

export function UmeedXMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${inverted ? "text-brass-400" : "text-olive-700"}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 18C5 11.5 9.8 6.5 16.5 6.5C17.8 6.5 18.9 6.7 19.6 7C19.2 13.8 14.5 19 7.8 19.2C6.7 19.2 5.7 19 5 18.8V18Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M6.2 19.8C9.6 15.2 13.4 11.7 18.4 8.7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-base font-semibold tracking-tight ${
          inverted ? "text-cream" : "text-olive-950"
        }`}
      >
        {SITE_CONFIG.brand}
      </span>
    </span>
  );
}

export function Navbar({ compareCount, onOpenCompare, onJumpToQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Primary"
        className={`transition-colors duration-200 ${
          scrolled
            ? "border-b border-olive-200 bg-parchment/95 backdrop-blur-sm"
            : "border-b border-cream/15 bg-obsidian/55 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="group inline-flex transition-opacity hover:opacity-85 focus-visible:outline-offset-4">
            <UmeedXMark inverted={!scrolled} />
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`link-slide text-[13px] font-medium transition-colors ${
                  scrolled
                    ? "text-olive-800 hover:text-olive-950"
                    : "text-cream/85 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {compareCount > 0 && (
              <button
                type="button"
                onClick={onOpenCompare}
                className={`text-xs font-semibold underline underline-offset-4 transition-colors ${
                  scrolled
                    ? "text-olive-900 hover:text-brass-600"
                    : "text-cream hover:text-brass-400"
                }`}
              >
                Compare ({compareCount})
              </button>
            )}

            <button
              type="button"
              onClick={onJumpToQuote}
              className={`btn-lift hidden rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] sm:inline-flex ${
                scrolled
                  ? "bg-olive-900 text-parchment hover:bg-olive-800"
                  : "bg-cream text-olive-950 hover:bg-white"
              }`}
            >
              Inquiry
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-sm md:hidden ${
                scrolled ? "text-olive-950" : "text-cream"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-olive-200 bg-parchment px-4 pb-6 pt-3 md:hidden">
            <div className="flex flex-col divide-y divide-olive-200/70">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium text-olive-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToQuote();
              }}
              className="mt-4 w-full rounded-sm bg-olive-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-parchment"
            >
              Request Quotation
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
