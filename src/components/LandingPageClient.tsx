"use client";

import dynamic from "next/dynamic";
import { SkeletonImage } from "@/components/SkeletonImage";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Croissant,
  Droplets,
  Flame,
  FlaskConical,
  Leaf,
  Ship,
  ShoppingBag,
  Utensils,
} from "lucide-react";
import { Navbar, UmeedXMark } from "@/components/Navbar";
import { ProductDrawer } from "@/components/ProductDrawer";
import { CompareModal } from "@/components/CompareModal";
import {
  ProductCatalogSection,
  type CatalogSortKey,
} from "@/components/ProductCatalogSection";
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
} from "@/data/products";
import {
  APPLICATION_SECTORS,
  CERTIFICATIONS,
  FAQ_ITEMS,
  SITE_CONFIG,
  SUPPLY_CHAIN_STEPS,
  TRADE_PORTS,
  type ApplicationSector,
} from "@/data/trade";

const HeroBotanicalScene = dynamic(
  () =>
    import("@/components/three/HeroBotanicalScene").then(
      (mod) => mod.HeroBotanicalScene
    ),
  { ssr: false }
);

const GlobalTradeGlobe = dynamic(
  () =>
    import("@/components/three/GlobalTradeGlobe").then(
      (mod) => mod.GlobalTradeGlobe
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[340px] items-center justify-center bg-[#191c14] sm:h-[420px] lg:h-[460px]"
        aria-label="Loading export route map"
      >
        <div className="relative h-56 w-56 rounded-full border border-cream/10 sm:h-64 sm:w-64">
          <div className="skeleton-dark absolute inset-2 rounded-full opacity-80" />
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-cream/10" />
          <div className="absolute inset-y-4 left-1/2 w-[38%] -translate-x-1/2 rounded-full border border-cream/10" />
          <div className="absolute inset-y-4 left-1/2 w-[72%] -translate-x-1/2 rounded-full border border-cream/10" />
        </div>
      </div>
    ),
  }
);

function SectorIcon({ name }: { name: ApplicationSector["iconName"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (name) {
    case "utensils":
      return <Utensils className={cls} />;
    case "flask":
      return <FlaskConical className={cls} />;
    case "flame":
      return <Flame className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
    case "croissant":
      return <Croissant className={cls} />;
    case "droplets":
      return <Droplets className={cls} />;
    case "ship":
      return <Ship className={cls} />;
    case "shopping-bag":
      return <ShoppingBag className={cls} />;
  }
}

type SortKey = CatalogSortKey;

export function LandingPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("default");
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [activeSectorId, setActiveSectorId] = useState<string>("spice-extracts");
  const [selectedPortId, setSelectedPortId] = useState<string>("rotterdam");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [heroPreviewId, setHeroPreviewId] = useState<string>("haldi");
  const globeWrapRef = useRef<HTMLDivElement | null>(null);
  const [globeReady, setGlobeReady] = useState(false);

  // Lazy-mount the heavy 3D globe + Natural Earth cartography when scrolled near
  useEffect(() => {
    const el = globeWrapRef.current;
    if (!el || globeReady) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGlobeReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [globeReady]);

  // Inquiry form state
  const quoteRef = useRef<HTMLElement | null>(null);
  const [rfqProducts, setRfqProducts] = useState<string[]>(["haldi", "makhana"]);
  const [rfqVolume, setRfqVolume] = useState("1 × 20ft FCL");
  const [rfqIncoterm, setRfqIncoterm] = useState("CIF");
  const [rfqName, setRfqName] = useState("");
  const [rfqCompany, setRfqCompany] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqPort, setRfqPort] = useState("");
  const [rfqNotes, setRfqNotes] = useState("");
  const [rfqError, setRfqError] = useState<string | null>(null);
  const [rfqSubmitting, setRfqSubmitting] = useState(false);
  const [rfqSubmittedRef, setRfqSubmittedRef] = useState<string | null>(null);

  const activeProduct: Product | null = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) ?? null,
    [activeProductId]
  );

  const comparedProducts = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.localName.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.hsCode.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (sortKey === "moisture-asc") {
      return [...list].sort((a, b) => a.moistureMax - b.moistureMax);
    }
    if (sortKey === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, searchQuery, sortKey]);

  const activeSector = useMemo(
    () => APPLICATION_SECTORS.find((s) => s.id === activeSectorId) ?? APPLICATION_SECTORS[0],
    [activeSectorId]
  );

  const selectedPort = useMemo(
    () => TRADE_PORTS.find((p) => p.id === selectedPortId) ?? TRADE_PORTS[0],
    [selectedPortId]
  );

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 3) return [...prev.slice(1), productId];
      return [...prev, productId];
    });
  };

  const scrollToQuote = (preselectIds?: string[]) => {
    if (preselectIds && preselectIds.length > 0) {
      setRfqProducts((prev) => Array.from(new Set([...preselectIds, ...prev])).slice(0, 6));
      setRfqSubmittedRef(null);
    }
    quoteRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleRfqProduct = (productId: string) => {
    setRfqProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleRfqSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!rfqName.trim() || !rfqEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rfqEmail)) {
      setRfqError("Enter your name and a valid business email address.");
      return;
    }
    if (rfqProducts.length === 0) {
      setRfqError("Select at least one commodity.");
      return;
    }

    setRfqError(null);
    setRfqSubmitting(true);

    const selectedDetails = rfqProducts
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    const commodityNames = selectedDetails.map((p) => p.shortName).join(", ");
    const commodityLines = selectedDetails.map((p) => `${p.name} (HS ${p.hsCode})`).join(", ");
    const refCode = `UX-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const formData = new FormData(e.currentTarget);
    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "e6488ad7-f73d-43c8-81b4-c9d9f5610e64"
    );
    formData.append("subject", `UmeedX Export Inquiry [${refCode}] — ${commodityNames}`);
    formData.append("from_name", "UmeedX Website Inquiry");
    formData.set("name", rfqName.trim());
    formData.set("email", rfqEmail.trim());
    formData.set("company", rfqCompany.trim() || "—");
    formData.set("commodities", commodityLines);
    formData.set("volume", rfqVolume);
    formData.set("incoterm", rfqIncoterm);
    formData.set("destination_port", rfqPort.trim() || "—");
    formData.set("reference_id", refCode);
    formData.set(
      "message",
      [
        `Reference: ${refCode}`,
        `Commodities: ${commodityLines}`,
        `Volume: ${rfqVolume}`,
        `Incoterm: ${rfqIncoterm}`,
        `Company: ${rfqCompany.trim() || "—"}`,
        `Destination Port: ${rfqPort.trim() || "—"}`,
        "",
        `Grade / Packing Notes:`,
        rfqNotes.trim() || "None provided",
      ].join("\n")
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        setRfqError(
          data.message || `Submission failed. Please email us directly at ${SITE_CONFIG.email}.`
        );
        return;
      }

      setRfqSubmittedRef(refCode);
      setRfqName("");
      setRfqCompany("");
      setRfqEmail("");
      setRfqPort("");
      setRfqNotes("");
    } catch {
      setRfqError(
        `Network error while sending inquiry. Please try again or email ${SITE_CONFIG.email}.`
      );
    } finally {
      setRfqSubmitting(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-parchment text-olive-950">
      <Navbar
        compareCount={compareIds.length}
        onOpenCompare={() => setCompareOpen(true)}
        onJumpToQuote={() => scrollToQuote()}
      />

      <main>
        {/* ---------------------------------------------------------------- */}
        {/* 1. HERO                                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-obsidian pt-16 lg:min-h-screen">
          {/* Macro photo left-weighted so ginger, haldi, makhana, sesame & jute stay unobstructed */}
          <SkeletonImage
            src="/images/hero-spices.webp"
            alt="Haldi turmeric fingers, sliced aromatic ginger, popped makhana, sesame seeds, and jute cord on dark slate"
            fill
            tone="dark"
            loading="lazy"
            decoding="async"
            sizes="100vw"
            className="object-cover object-[24%_center] sm:object-left lg:object-center"
          />

          {/* Mobile dark scrim for legibility; desktop fades only over right-side negative space */}
          <div className="pointer-events-none absolute inset-0 bg-obsidian/70 lg:bg-transparent lg:bg-gradient-to-l lg:from-[#14120d] lg:via-[#14120d]/78 lg:to-[#14120d]/15" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#14120d]/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#14120d] via-[#14120d]/75 to-transparent" />

          {/* Subtle ambient Three.js depth dust */}
          <HeroBotanicalScene />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid w-full items-center gap-10 lg:grid-cols-12">
              {/* Open left showcase space lets macro photography breathe on desktop */}
              <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />

              {/* Right editorial lockup sitting over the photo's calm dark space */}
              <div className="lg:col-span-6 lg:pl-8 xl:pl-12">
                <div className="flex items-center justify-between border-b border-cream/25 pb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-cream/80">
                  <span>{SITE_CONFIG.tagline}</span>
                  <span className="hidden text-brass-400 sm:inline">Est. India</span>
                </div>

                <h1 className="mt-7 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.02em] text-cream sm:text-5xl lg:text-[3.7rem] xl:text-[4.25rem]">
                  Indian commodities, graded for export.
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/80 sm:text-[15px]">
                  Direct-origin Aromatic Ginger, Jute, Makhana, Haldi, Coconut Flesh, and Sesame
                  Seeds supplied with ITC-HS classification, packaging specs, and batch lab
                  reports.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#products"
                    className="btn-lift group inline-flex items-center gap-2 rounded-sm bg-cream px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-olive-950 hover:bg-white"
                  >
                    <span>Explore catalog</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToQuote()}
                    className="btn-lift rounded-sm border border-cream/40 bg-obsidian/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-cream backdrop-blur-xs hover:border-cream hover:bg-white/15"
                  >
                    Request quotation
                  </button>
                </div>

                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-cream/20 pt-5 text-xs sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-cream/55">Ports</dt>
                    <dd className="mt-1 font-medium text-cream">JNPT &middot; Kolkata</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-cream/55">Quality</dt>
                    <dd className="mt-1 font-medium text-cream">Batch NABL CoA</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-cream/55">Terms</dt>
                    <dd className="mt-1 font-medium text-cream">FOB / CIF / CFR</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-cream/55">Orders</dt>
                    <dd className="mt-1 font-medium text-cream">Sample to FCL</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Interactive 6-commodity index bar pinned to bottom of hero */}
          <div className="relative z-10 border-t border-cream/15 bg-[#14120d]/85 backdrop-blur-sm">
            {(() => {
              const preview = PRODUCTS.find((item) => item.id === heroPreviewId) ?? PRODUCTS[0];
              return (
                <div className="mx-auto hidden max-w-7xl items-center justify-between gap-4 border-b border-cream/10 px-6 py-2 text-xs text-cream/75 md:flex lg:px-8">
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-brass-400">
                      {preview.index} / {preview.name}
                    </span>
                    <span className="text-cream/40">&mdash;</span>
                    <span>{preview.origin}</span>
                    <span className="text-cream/40">&middot;</span>
                    <span>
                      {preview.keyMetricLabel}:{" "}
                      <strong className="font-medium text-cream">{preview.keyMetricValue}</strong>
                    </span>
                    <span className="text-cream/40">&middot;</span>
                    <span>Moisture ≤ {preview.moistureMax}%</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProductId(preview.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 font-medium text-cream transition hover:text-brass-400"
                  >
                    <span>Open specification sheet</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              );
            })()}

            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-cream/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {PRODUCTS.map((p) => {
                const active = p.id === heroPreviewId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onMouseEnter={() => setHeroPreviewId(p.id)}
                    onFocus={() => setHeroPreviewId(p.id)}
                    onClick={() => setActiveProductId(p.id)}
                    className={`group relative px-4 py-3.5 text-left transition ${
                      active ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-0.5 transition-opacity ${
                        active ? "bg-brass-400 opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="block text-[10px] font-medium tracking-[0.12em] text-cream/55">
                      {p.index} &middot; {p.hsCode}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs font-semibold transition ${
                        active ? "text-brass-400" : "text-cream group-hover:text-brass-400"
                      }`}
                    >
                      {p.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <ProductCatalogSection
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortKey={sortKey}
          onSortChange={setSortKey}
          compareIds={compareIds}
          comparedProducts={comparedProducts}
          onToggleCompare={toggleCompare}
          onClearCompare={() => setCompareIds([])}
          onOpenCompare={() => setCompareOpen(true)}
          onOpenProduct={(id) => setActiveProductId(id)}
        />

        {/* ---------------------------------------------------------------- */}
        {/* 3. ORIGIN SPLIT (Quiet Editorial Note Echoing Sample)            */}
        {/* ---------------------------------------------------------------- */}
        <section className="border-y border-olive-200 bg-cream py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="group relative aspect-[4/3] overflow-hidden bg-espresso lg:col-span-5">
              <SkeletonImage
                src="/images/product-haldi.webp"
                alt="Dried turmeric fingers and ground powder on dark slate"
                fill
                tone="dark"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
                Sourcing Basis
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-olive-950 sm:text-4xl">
                Direct regional procurement, verified per shipment.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-olive-800 sm:text-base">
                Each line comes from its primary Indian belt: Assam and Meghalaya for aromatic
                ginger, the Hooghly belt for jute, Mithila (Bihar) for makhana, Erode, Sangli, and
                Kandhamal for haldi, Pollachi and Kerala for coconut flesh, and Gujarat for sesame.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-olive-700">
                Shipments leave from Nhava Sheva (JNPT) and Kolkata with moisture-barrier packing,
                third-party laboratory reports, and complete customs documentation aligned to your
                destination country.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 4. QUALITY PROCESS LEDGER (Clean Hairline Rows)                  */}
        {/* ---------------------------------------------------------------- */}
        <section id="process" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 border-b border-olive-300 pb-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
                  Process &amp; Quality Control
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-olive-950 sm:text-4xl">
                  From harvest belt to port clearance
                </h2>
              </div>
              <p className="text-sm text-olive-700 md:col-span-6">
                Five standard control points executed before every container leaves India.
              </p>
            </div>

            <div className="divide-y divide-olive-200">
              {SUPPLY_CHAIN_STEPS.map((s) => (
                <div
                  key={s.id}
                  className="group grid gap-3 border-l-2 border-transparent px-3 py-6 transition-all duration-200 hover:border-brass-500 hover:bg-cream/65 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4"
                >
                  <span className="font-serif text-lg font-medium text-olive-500 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brass-600 md:col-span-1">
                    {s.step}
                  </span>
                  <div className="md:col-span-3">
                    <h3 className="text-sm font-semibold text-olive-950 transition-colors group-hover:text-olive-800">
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-olive-600">{s.location}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-olive-800 md:col-span-5">
                    {s.summary}
                  </p>
                  <div className="md:col-span-3 md:text-right">
                    <p className="text-xs font-semibold text-olive-950">{s.metric}</p>
                    <p className="mt-0.5 text-xs text-olive-600">{s.checkpoint}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5. APPLICATIONS MATRIX                                           */}
        {/* ---------------------------------------------------------------- */}
        <section id="applications" className="bg-parchment py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-sans text-4xl font-semibold lowercase tracking-tight text-olive-800 sm:text-6xl">
                applications
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-olive-700">
                Select an industry to see the matching commodities in our catalog.
              </p>
            </div>

            <div className="mt-12 grid border-l border-t border-olive-200 sm:grid-cols-2 lg:grid-cols-4">
              {APPLICATION_SECTORS.map((sector) => {
                const active = activeSectorId === sector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setActiveSectorId(sector.id)}
                    className={`rule-sweep group flex items-center gap-3 border-b border-r border-olive-200 px-5 py-5 text-left transition-all duration-200 ${
                      active
                        ? "bg-olive-800 text-cream"
                        : "bg-chip text-olive-950 hover:bg-white hover:pl-6"
                    }`}
                  >
                    <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                      <SectorIcon name={sector.iconName} />
                    </span>
                    <span className="text-sm font-medium">{sector.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-4 border-x border-b border-olive-200 bg-white px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-olive-600">
                  {activeSector.name}
                </p>
                <p className="mt-1 text-sm text-olive-800">{activeSector.description}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                {activeSector.matchedProducts.map((pid) => {
                  const p = PRODUCTS.find((item) => item.id === pid);
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setActiveProductId(pid)}
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-olive-950 transition-colors hover:text-brass-600"
                    >
                      <span className="link-slide">{p.shortName}</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 6. EXPORT ROUTES (Real Natural Earth 110m 3D Globe)              */}
        {/* ---------------------------------------------------------------- */}
        <section id="routes" className="bg-espresso py-20 text-cream sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div ref={globeWrapRef} className="overflow-hidden border border-cream/10 bg-[#191c14]">
                  {globeReady ? (
                    <GlobalTradeGlobe
                      ports={TRADE_PORTS}
                      selectedPortId={selectedPortId}
                      onSelectPort={setSelectedPortId}
                    />
                  ) : (
                    <div
                      className="flex h-[340px] items-center justify-center bg-[#191c14] sm:h-[420px] lg:h-[460px]"
                      aria-label="Export route map loading"
                    >
                      <div className="relative h-56 w-56 rounded-full border border-cream/10 sm:h-64 sm:w-64">
                        <div className="skeleton-dark absolute inset-2 rounded-full opacity-80" />
                        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-cream/10" />
                        <div className="absolute inset-y-4 left-1/2 w-[38%] -translate-x-1/2 rounded-full border border-cream/10" />
                        <div className="absolute inset-y-4 left-1/2 w-[72%] -translate-x-1/2 rounded-full border border-cream/10" />
                      </div>
                    </div>
                  )}
                </div>
                <p className="mt-2.5 text-[11px] text-cream/55">
                  Drag globe or click a port row to inspect transit benchmarks from India (JNPT /
                  Kolkata).
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-400">
                  Export Routes
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-cream sm:text-4xl">
                  Key destination ports
                </h2>

                <div className="mt-6 divide-y divide-cream/15 border-y border-cream/15">
                  {TRADE_PORTS.map((port) => {
                    const active = port.id === selectedPortId;
                    return (
                      <button
                        key={port.id}
                        type="button"
                        onClick={() => setSelectedPortId(port.id)}
                        className={`group flex w-full items-center justify-between border-l-2 py-3 pl-3 pr-2 text-left text-sm transition-all duration-200 ${
                          active
                            ? "border-brass-400 bg-white/5 text-brass-400"
                            : "border-transparent text-cream/80 hover:border-cream/35 hover:bg-white/[0.03] hover:pl-4 hover:text-white"
                        }`}
                      >
                        <span className="font-medium">
                          {port.city}, {port.country}
                        </span>
                        <span className="text-xs opacity-80 transition-opacity group-hover:opacity-100">
                          {port.transitDays}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 text-xs leading-relaxed text-cream/80">
                  <p className="font-semibold text-cream">
                    {selectedPort.portName} ({selectedPort.incoterms})
                  </p>
                  <p className="mt-1">
                    Commonly shipped: {selectedPort.topCommodities.join(", ")}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 7. DOCUMENTATION & COMPLIANCE LEDGER                             */}
        {/* ---------------------------------------------------------------- */}
        <section className="border-b border-olive-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
              Registrations &amp; Documentation
            </p>
            <div className="mt-6 grid border-l border-t border-olive-200 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.code}
                  className="rule-sweep group border-b border-r border-olive-200 p-5 transition-colors duration-200 hover:bg-parchment"
                >
                  <p className="text-sm font-semibold text-olive-950 transition-colors group-hover:text-olive-700">
                    {c.code}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-olive-600">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 8. FAQ                                                           */}
        {/* ---------------------------------------------------------------- */}
        <section id="faq" className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
              Frequently Asked
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-olive-950 sm:text-4xl">
              Trade &amp; documentation FAQ
            </h2>

            <div className="mt-10 divide-y divide-olive-300/70 border-y border-olive-300/70">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center justify-between gap-4 px-3 py-5 text-left text-sm font-semibold text-olive-950 transition-colors hover:bg-white/60"
                    >
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-olive-600 transition-transform duration-200 group-hover:text-brass-600 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm leading-relaxed text-olive-800">{item.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 9. INQUIRY / QUOTATION DESK                                      */}
        {/* ---------------------------------------------------------------- */}
        <section ref={quoteRef} id="quote" className="scroll-mt-16 bg-parchment py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-600">
                Export Inquiry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-olive-950 sm:text-4xl">
                Request pricing or trial samples
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-olive-800">
                Share the commodities, approximate volume, and destination port. We respond with
                current lot availability, reference CoAs, and FOB/CIF terms.
              </p>

              <dl className="mt-8 space-y-3 border-t border-olive-200 pt-6 text-sm text-olive-800">
                <div>
                  <dt className="text-xs text-olive-500">Email</dt>
                  <dd className="font-medium text-olive-950">
                    <a href={`mailto:${SITE_CONFIG.email}`} className="link-slide hover:text-olive-700">
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-olive-500">Telephone</dt>
                  <dd className="font-medium text-olive-950">{SITE_CONFIG.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-olive-500">Dispatch hubs</dt>
                  <dd className="font-medium text-olive-950">{SITE_CONFIG.hubs}</dd>
                </div>
              </dl>
            </div>

            <div className="border border-olive-200 bg-white p-6 sm:p-8 lg:col-span-7">
              {rfqSubmittedRef ? (
                <div className="py-10 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">
                    Inquiry sent
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-olive-950">
                    Reference {rfqSubmittedRef}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-olive-700">
                    Your inquiry for{" "}
                    {rfqProducts
                      .map((id) => PRODUCTS.find((p) => p.id === id)?.shortName)
                      .filter(Boolean)
                      .join(", ")}{" "}
                    ({rfqVolume}, {rfqIncoterm}) has been submitted to{" "}
                    <span className="font-medium text-olive-950">{SITE_CONFIG.email}</span>. We
                    will reply with availability, specifications, and pricing.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRfqSubmittedRef(null)}
                    className="btn-lift mt-6 rounded-sm bg-olive-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-parchment hover:bg-olive-800"
                  >
                    New inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRfqSubmit} className="space-y-5" noValidate>
                  {/* Web3Forms spam honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-olive-900">Commodities</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PRODUCTS.map((p) => {
                        const selected = rfqProducts.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => toggleRfqProduct(p.id)}
                            className={`btn-lift rounded-sm border px-3 py-1.5 text-xs font-medium ${
                              selected
                                ? "border-olive-900 bg-olive-900 text-parchment hover:bg-olive-800"
                                : "border-olive-200 bg-parchment text-olive-800 hover:border-olive-700 hover:bg-white"
                            }`}
                          >
                            {p.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rfq-volume" className="block text-xs font-semibold text-olive-900">
                        Volume
                      </label>
                      <select
                        id="rfq-volume"
                        value={rfqVolume}
                        onChange={(e) => setRfqVolume(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 focus:border-olive-700 focus:outline-none"
                      >
                        <option>Trial sample (250 g – 1 kg)</option>
                        <option>LCL (1–5 MT)</option>
                        <option>1 × 20ft FCL</option>
                        <option>1 × 40ft HC FCL</option>
                        <option>Recurring contract</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rfq-incoterm" className="block text-xs font-semibold text-olive-900">
                        Incoterm
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={rfqIncoterm}
                        onChange={(e) => setRfqIncoterm(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 focus:border-olive-700 focus:outline-none"
                      >
                        <option value="FOB">FOB (JNPT / Kolkata)</option>
                        <option value="CIF">CIF</option>
                        <option value="CFR">CFR</option>
                        <option value="DDP">DDP</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-semibold text-olive-900">
                        Name *
                      </label>
                      <input
                        id="rfq-name"
                        name="name"
                        type="text"
                        required
                        value={rfqName}
                        onChange={(e) => setRfqName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 placeholder:text-olive-400 focus:border-olive-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-semibold text-olive-900">
                        Company
                      </label>
                      <input
                        id="rfq-company"
                        name="company"
                        type="text"
                        value={rfqCompany}
                        onChange={(e) => setRfqCompany(e.target.value)}
                        placeholder="Company name"
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 placeholder:text-olive-400 focus:border-olive-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-semibold text-olive-900">
                        Email *
                      </label>
                      <input
                        id="rfq-email"
                        name="email"
                        type="email"
                        required
                        value={rfqEmail}
                        onChange={(e) => setRfqEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 placeholder:text-olive-400 focus:border-olive-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-port" className="block text-xs font-semibold text-olive-900">
                        Destination port
                      </label>
                      <input
                        id="rfq-port"
                        name="destination_port"
                        type="text"
                        value={rfqPort}
                        onChange={(e) => setRfqPort(e.target.value)}
                        placeholder="Port, country"
                        className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 placeholder:text-olive-400 focus:border-olive-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-notes" className="block text-xs font-semibold text-olive-900">
                      Grade or packing requirements
                    </label>
                    <textarea
                      id="rfq-notes"
                      name="message"
                      rows={2}
                      value={rfqNotes}
                      onChange={(e) => setRfqNotes(e.target.value)}
                      placeholder="Optional specifications, target moisture, bag size, certifications"
                      className="mt-1.5 w-full rounded-sm border border-olive-200 bg-parchment px-3 py-2.5 text-sm text-olive-950 placeholder:text-olive-400 focus:border-olive-700 focus:outline-none"
                    />
                  </div>

                  {rfqError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {rfqError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={rfqSubmitting}
                    className="btn-lift group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-olive-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-parchment hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>{rfqSubmitting ? "Sending inquiry…" : "Send inquiry"}</span>
                    {!rfqSubmitting && (
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ---------------------------------------------------------------- */}
      {/* 10. FOOTER                                                       */}
      {/* ---------------------------------------------------------------- */}
      <footer className="overflow-hidden bg-[#1d2116] text-cream">
        {/* Top closing CTA band */}
        <div className="border-b border-cream/15">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-400">
                Trade Desk &middot; India
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-cream sm:text-4xl">
                Request current crop pricing or a trial sample dispatch.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-sm font-medium text-cream/85 underline decoration-cream/30 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={() => scrollToQuote()}
                className="btn-lift group inline-flex items-center gap-2 rounded-sm bg-cream px-5 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-olive-950 hover:bg-white"
              >
                <span>Request quotation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Structured 12-column directory */}
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <UmeedXMark inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Export supplier of six Indian agricultural commodity lines with batch-verified lab
              specifications and container consolidation.
            </p>
            <dl className="mt-6 space-y-2 text-xs text-cream/75">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{SITE_CONFIG.address}</dd>
              </div>
              <div>
                <dt className="sr-only">Telephone</dt>
                <dd>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-white"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </dd>
              </div>
              <div className="pt-1 text-cream/55">{SITE_CONFIG.hubs}</div>
            </dl>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-400">
              Commodities (HS)
            </h3>
            <ul className="mt-4 divide-y divide-cream/10 border-t border-cream/10">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setActiveProductId(p.id)}
                    className="group flex w-full items-center justify-between py-2.5 text-left text-xs text-cream/85 transition-all duration-200 hover:pl-1.5 hover:text-white"
                  >
                    <span>{p.shortName}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-cream/50 transition-colors group-hover:text-brass-400">
                      {p.hsCode}
                      <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-400">
              Directory
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-cream/80">
              <li>
                <a href="#products" className="link-slide inline-block transition hover:text-white">
                  Product Catalog
                </a>
              </li>
              <li>
                <a href="#process" className="link-slide inline-block transition hover:text-white">
                  Quality Control &amp; Process
                </a>
              </li>
              <li>
                <a href="#applications" className="link-slide inline-block transition hover:text-white">
                  Buyer Applications
                </a>
              </li>
              <li>
                <a href="#routes" className="link-slide inline-block transition hover:text-white">
                  Export Routes &amp; Ports
                </a>
              </li>
              <li>
                <a href="#faq" className="link-slide inline-block transition hover:text-white">
                  Trade &amp; Documentation FAQ
                </a>
              </li>
              <li>
                <a href="#quote" className="link-slide inline-block transition hover:text-white">
                  Inquiry Desk
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-400">
              Trade Terms
            </h3>
            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="text-cream/50">Incoterms</dt>
                <dd className="mt-0.5 text-cream/85">FOB &middot; CIF &middot; CFR &middot; DDP</dd>
              </div>
              <div>
                <dt className="text-cream/50">Load Ports</dt>
                <dd className="mt-0.5 text-cream/85">JNPT &middot; Kolkata / Haldia</dd>
              </div>
              <div>
                <dt className="text-cream/50">Shipments</dt>
                <dd className="mt-0.5 text-cream/85">Air samples, LCL, 20/40ft FCL</dd>
              </div>
              <div>
                <dt className="text-cream/50">Settlement</dt>
                <dd className="mt-0.5 text-cream/85">LC at sight &middot; T/T</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Editorial oversized footer wordmark */}
        <div
          aria-hidden="true"
          className="mx-auto max-w-7xl select-none px-4 pt-2 sm:px-6 lg:px-8"
        >
          <p className="-mb-[0.18em] font-serif text-[clamp(4.5rem,16vw,13.5rem)] font-medium leading-[0.82] tracking-[-0.04em] text-cream/[0.06]">
            {SITE_CONFIG.brand}
          </p>
        </div>

        {/* Legal & return-to-top bar */}
        <div className="relative border-t border-cream/15 bg-[#191d13]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-[11px] text-cream/65 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <span className="font-medium text-cream/85">
                &copy; {new Date().getFullYear()} {SITE_CONFIG.brand}
              </span>
              <span className="hidden text-cream/30 sm:inline">|</span>
              <span>{SITE_CONFIG.notice}</span>
            </div>
            <a
              href="#top"
              aria-label="Back to top"
              className="group inline-flex shrink-0 items-center gap-1.5 font-medium uppercase tracking-[0.1em] text-cream/85 transition hover:text-brass-400"
            >
              <span className="link-slide">Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </footer>

      <ProductDrawer
        product={activeProduct}
        onClose={() => setActiveProductId(null)}
        isCompared={activeProduct ? compareIds.includes(activeProduct.id) : false}
        onToggleCompare={toggleCompare}
        onRequestQuote={(id) => {
          setActiveProductId(null);
          scrollToQuote([id]);
        }}
      />

      <CompareModal
        open={compareOpen}
        products={comparedProducts}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onSelectForQuote={(ids) => {
          setCompareOpen(false);
          scrollToQuote(ids);
        }}
      />
    </div>
  );
}
