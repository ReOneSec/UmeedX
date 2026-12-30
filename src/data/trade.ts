export interface TradePort {
  id: string;
  city: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  transitDays: string;
  portName: string;
  topCommodities: string[];
  incoterms: string;
}

export interface ApplicationSector {
  id: string;
  name: string;
  description: string;
  iconName:
    | "utensils"
    | "flask"
    | "flame"
    | "leaf"
    | "croissant"
    | "droplets"
    | "ship"
    | "shopping-bag";
  matchedProducts: string[];
}

export interface SupplyStep {
  id: string;
  step: string;
  title: string;
  location: string;
  summary: string;
  checkpoint: string;
  metric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brand: "UmeedX",
  tagline: "Indian Agricultural Commodity Exports",
  email: "exports@umeedx.com",
  phone: "+91 22 4000 0000",
  hubs: "Mumbai · Kolkata · Darbhanga",
  address: "Navi Mumbai Export Zone, Maharashtra 400703, India",
  notice:
    "Reference specifications reflect standard Indian export grades. Request a live quote for current crop pricing and batch CoAs.",
};

export const INDIA_ORIGIN = {
  lat: 21.15,
  lng: 79.09,
};

export const TRADE_PORTS: TradePort[] = [
  {
    id: "rotterdam",
    city: "Rotterdam",
    country: "Netherlands",
    region: "Europe",
    lat: 51.92,
    lng: 4.48,
    transitDays: "22–28 days",
    portName: "Port of Rotterdam",
    topCommodities: ["Sesame Seeds (ETO-Free)", "Haldi Fingers", "Jute"],
    incoterms: "FOB / CIF / DDP",
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    region: "North America",
    lat: 40.71,
    lng: -74.0,
    transitDays: "26–32 days",
    portName: "Port of NY / NJ",
    topCommodities: ["Makhana", "Haldi Powder", "Coconut Flesh"],
    incoterms: "FOB / CIF",
  },
  {
    id: "dubai",
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    lat: 25.27,
    lng: 55.29,
    transitDays: "4–7 days",
    portName: "Jebel Ali Port",
    topCommodities: ["Haldi", "Coconut Flesh", "Sesame Seeds", "Makhana"],
    incoterms: "FOB / CIF",
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    region: "Southeast Asia",
    lat: 1.35,
    lng: 103.82,
    transitDays: "8–12 days",
    portName: "PSA Singapore",
    topCommodities: ["Aromatic Ginger", "Sesame Seeds", "Coconut Flesh"],
    incoterms: "FOB / CIF",
  },
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    region: "East Asia",
    lat: 35.68,
    lng: 139.77,
    transitDays: "18–22 days",
    portName: "Port of Tokyo",
    topCommodities: ["Sortex Sesame", "Aromatic Ginger", "Jute Yarn"],
    incoterms: "CIF / CFR",
  },
  {
    id: "hamburg",
    city: "Hamburg",
    country: "Germany",
    region: "Europe",
    lat: 53.55,
    lng: 9.99,
    transitDays: "24–29 days",
    portName: "Port of Hamburg",
    topCommodities: ["Food-Grade Jute", "Haldi", "Aromatic Ginger"],
    incoterms: "FOB / CIF",
  },
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    region: "Oceania",
    lat: -33.87,
    lng: 151.21,
    transitDays: "20–26 days",
    portName: "Port Botany",
    topCommodities: ["Makhana", "Coconut Flesh", "Haldi"],
    incoterms: "FOB / CIF",
  },
];

export const APPLICATION_SECTORS: ApplicationSector[] = [
  {
    id: "food-beverage",
    name: "Food & Beverage",
    description: "Beverage mixes, coconut ingredients, seasoning bases, and savory snacks.",
    iconName: "utensils",
    matchedProducts: ["haldi", "aromatic-ginger", "coconut-flesh", "makhana", "sesame"],
  },
  {
    id: "nutraceuticals",
    name: "Nutraceuticals",
    description: "Curcumin extracts, botanical powders, and roasted lotus-seed snacks.",
    iconName: "flask",
    matchedProducts: ["haldi", "makhana", "aromatic-ginger"],
  },
  {
    id: "spice-extracts",
    name: "Spice Blends & Extracts",
    description: "Oleoresins, dry rubs, curry formulations, and bulk grinding.",
    iconName: "flame",
    matchedProducts: ["haldi", "aromatic-ginger"],
  },
  {
    id: "eco-packaging",
    name: "Eco-Packaging & Textiles",
    description: "Coffee and cocoa sacks, hessian cloth, upholstery backing, and twine.",
    iconName: "leaf",
    matchedProducts: ["jute"],
  },
  {
    id: "bakery",
    name: "Bakery & Confectionery",
    description: "Seed toppings, tahini paste, desiccated coconut fillings, and crisps.",
    iconName: "croissant",
    matchedProducts: ["sesame", "coconut-flesh", "makhana"],
  },
  {
    id: "essential-oils",
    name: "Essential Oils & Fragrance",
    description: "Steam-distilled rhizome oils and aromatic raw inputs.",
    iconName: "droplets",
    matchedProducts: ["aromatic-ginger"],
  },
  {
    id: "importers",
    name: "Wholesale Importers",
    description: "Mixed-commodity container loading from JNPT and Kolkata.",
    iconName: "ship",
    matchedProducts: ["haldi", "jute", "coconut-flesh", "sesame"],
  },
  {
    id: "retail",
    name: "Private Label Retail",
    description: "Nitrogen-flushed pouches and bulk retail cartons.",
    iconName: "shopping-bag",
    matchedProducts: ["makhana", "coconut-flesh", "sesame", "jute"],
  },
];

export const SUPPLY_CHAIN_STEPS: SupplyStep[] = [
  {
    id: "sourcing",
    step: "01",
    title: "Regional sourcing",
    location: "6 growing belts",
    summary:
      "Procured directly from producer groups in Bihar, Assam, Erode, Pollachi, Gujarat, and the Hooghly belt.",
    checkpoint: "Lot tagging by region and harvest window",
    metric: "Origin documented",
  },
  {
    id: "drying",
    step: "02",
    title: "Drying and grading",
    location: "Packhouse processing",
    summary:
      "Controlled dehydration, Sutta sizing for Makhana, water-retting for Jute, and optical color sorting for Sesame.",
    checkpoint: "Moisture target check and foreign-matter removal",
    metric: "Up to 99.98% sortex",
  },
  {
    id: "testing",
    step: "03",
    title: "Lab analysis",
    location: "Pre-dispatch QC",
    summary:
      "Third-party NABL testing for curcumin HPLC, volatile oil %, FFA, lead chromate, ETO residue, and Salmonella.",
    checkpoint: "Signed Certificate of Analysis issued per batch",
    metric: "Batch CoA",
  },
  {
    id: "packing",
    step: "04",
    title: "Export packing",
    location: "Bulk & retail lines",
    summary:
      "Kraft moisture-barrier bags, N₂-flushed Makhana cartons, lined jute gunny bags, and 180 kg hydraulic jute bales.",
    checkpoint: "Palletizing and container desiccant prep",
    metric: "Custom pack sizes",
  },
  {
    id: "freight",
    step: "05",
    title: "Port clearance",
    location: "JNPT & Kolkata",
    summary:
      "Phytosanitary certificates, Certificate of Origin, commercial invoices, packing lists, and Bill of Lading.",
    checkpoint: "FCL and mixed-SKU LCL consolidation",
    metric: "FOB / CIF / CFR",
  },
];

export const CERTIFICATIONS = [
  { code: "APEDA", desc: "Agricultural & Processed Food Export Authority" },
  { code: "Spices Board", desc: "Turmeric & Aromatic Rhizome RCMC" },
  { code: "IOPEPC", desc: "Oilseeds & Sesame Export Council" },
  { code: "FSSAI", desc: "Food Safety & Export Licensing" },
  { code: "ISO 22000", desc: "Laboratory & Food Safety Standards" },
  { code: "ETO-Free", desc: "EU / US Pesticide Residue Screening" },
  { code: "Phytosanitary", desc: "Plant Quarantine Inspection" },
  { code: "Jute VOT", desc: "Vegetable-Oil Treated Food-Grade" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can we combine multiple products in a single container?",
    answer:
      "Yes. From our Mumbai (JNPT) and Kolkata hubs, we arrange mixed-commodity LCL and 20ft/40ft FCL loads with separated palletization and odor barriers where required.",
  },
  {
    question: "Are lab analysis reports provided before shipment?",
    answer:
      "Each lot undergoes NABL-accredited third-party testing before dispatch. Reports cover moisture %, curcumin HPLC (Haldi), volatile oil (Aromatic Ginger), oil % and FFA (Coconut Flesh), Salmonella and ETO checks (Sesame), and Sutta sizing (Makhana).",
  },
  {
    question: "Which HS codes are used on commercial invoices?",
    answer:
      "Standard ITC-HS codes applied: Aromatic Ginger (1211.9042 / 0910.1110), Raw Jute (5303.1010 / Hessian 5310.10), Popped Makhana (2008.1921), Haldi Whole/Powder (0910.3010 / 0910.3020), Desiccated Coconut / Copra (0801.1100 / 0801.1920), and Sesame Seeds (1207.4090).",
  },
  {
    question: "Can we order evaluation samples before an FCL booking?",
    answer:
      "Samples (250 g to 1 kg per commodity) ship by air courier within 3–5 working days along with spec sheets and current lot photos.",
  },
  {
    question: "Do you handle private label retail packaging?",
    answer:
      "Yes, for Makhana, Haldi powder, Desiccated Coconut, and Sesame we offer printed stand-up pouches, kraft bags, and retail cartons in addition to bulk 25/50 kg export bags and 180 kg jute bales.",
  },
  {
    question: "Which Incoterms and payment terms apply?",
    answer:
      "We quote FOB (Indian port), CFR, CIF, and selected DDP destinations. Standard payment terms are irrevocable LC at sight or agreed T/T schedules.",
  },
];
