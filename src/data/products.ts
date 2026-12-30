export type ProductCategory =
  | "Spices & Rhizomes"
  | "Lotus Seeds"
  | "Natural Fibers"
  | "Oilseeds & Coconut";

export type SpecimenKind =
  | "ginger"
  | "jute"
  | "makhana"
  | "haldi"
  | "coconut"
  | "sesame";

export interface ProductSpecRow {
  label: string;
  value: string;
  detail?: string;
}

export interface Product {
  id: string;
  index: string;
  name: string;
  shortName: string;
  botanicalName: string;
  localName: string;
  category: ProductCategory;
  specimen: SpecimenKind;
  hsCode: string;
  hsNote: string;
  origin: string;
  harvestSeason: string;
  image: string;
  accentHex: string;
  description: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  moistureMax: number;
  secondaryNote: string;
  moq: string;
  shelfLife: string;
  forms: string[];
  grades: string[];
  applications: string[];
  specs: ProductSpecRow[];
  packaging: ProductSpecRow[];
  compliance: string[];
  containerLoad: string;
  leadTime: string;
  compareSummary: {
    activeGrade: string;
    moisture: string;
    purityOrStrength: string;
    packaging: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: "aromatic-ginger",
    index: "01",
    name: "Aromatic Ginger",
    shortName: "Aromatic Ginger",
    botanicalName: "Kaempferia galanga / Alpinia galanga",
    localName: "Kachri / Galangal",
    category: "Spices & Rhizomes",
    specimen: "ginger",
    hsCode: "1211.9042",
    hsNote: "Galangal rhizomes and roots (dried common ginger: 0910.1110)",
    origin: "Assam, Meghalaya & Kerala",
    harvestSeason: "Nov – Feb",
    image: "/images/product-aromatic-ginger.webp",
    accentHex: "#a17d3e",
    description:
      "Sun- and kiln-dried aromatic ginger rhizomes supplied whole, sliced, or milled for essential oil distillation, seasoning blends, and botanical extracts.",
    keyMetricLabel: "Volatile oil",
    keyMetricValue: "2.5–3.8%",
    moistureMax: 10,
    secondaryNote: "Extraneous matter ≤ 1.0%",
    moq: "2 MT",
    shelfLife: "24 months",
    forms: ["Whole Dried Rhizomes", "Uniform Slices", "Coarse Cut", "Ground Powder"],
    grades: ["FAQ Whole", "Hand-Selected Slices", "High-Oil Extraction Grade"],
    applications: [
      "Essential Oils & Fragrance",
      "Spice Blends & Extracts",
      "Nutraceuticals",
      "Food & Beverage",
    ],
    specs: [
      { label: "Volatile essential oil", value: "2.5% – 3.8% v/w", detail: "Steam-distilled assay" },
      { label: "Moisture content", value: "≤ 10.0%" },
      { label: "Extraneous matter", value: "≤ 1.0%", detail: "Destoned and air-cleaned" },
      { label: "Total ash / acid insoluble", value: "≤ 6.5% / ≤ 1.2%" },
      { label: "Total aflatoxin", value: "< 10 ppb", detail: "Batch lab report" },
    ],
    packaging: [
      { label: "Bulk sacks", value: "25 kg / 50 kg breathable jute or PP bags" },
      { label: "Extraction grade", value: "20 kg inner foil liner in export cartons" },
      { label: "Container load", value: "13–14 MT (20ft FCL) · 24–26 MT (40ft HC)" },
    ],
    compliance: ["Spices Board RCMC", "APEDA", "Phytosanitary Certificate", "FSSAI", "ISO 22000 Lab CoA"],
    containerLoad: "13–14 MT / 20ft FCL",
    leadTime: "10–14 working days",
    compareSummary: {
      activeGrade: "2.5–3.8% volatile oil",
      moisture: "≤ 10%",
      purityOrStrength: "98.5%+ clean rhizome",
      packaging: "25/50 kg jute or PP",
    },
  },
  {
    id: "jute",
    index: "02",
    name: "Jute",
    shortName: "Jute",
    botanicalName: "Corchorus capsularis & C. olitorius",
    localName: "Braided Jute / Hessian",
    category: "Natural Fibers",
    specimen: "jute",
    hsCode: "5303.1010",
    hsNote: "Raw or retted jute; woven hessian and sacking under 5310.10",
    origin: "West Bengal & Bihar",
    harvestSeason: "Jul – Oct",
    image: "/images/product-jute.webp",
    accentHex: "#b08234",
    description:
      "Water-retted tossa and white jute fibers supplied as thick braided jute plaits, raw pressed bales, and vegetable-oil-treated hessian cloth for packaging and natural textiles.",
    keyMetricLabel: "Grade",
    keyMetricValue: "TD-2 / TD-3",
    moistureMax: 16,
    secondaryNote: "Hydrocarbon-free (VOT)",
    moq: "10 MT",
    shelfLife: "36+ months (dry)",
    forms: ["Braided Jute", "Pressed Raw Bales (180 kg)", "Hessian Cloth Rolls", "Sacking Bags"],
    grades: ["TD-2 Tossa", "TD-3 Standard", "W-2 White Jute", "Food-Grade VOT Hessian"],
    applications: [
      "Eco-Packaging & Textiles",
      "Wholesale Importers",
      "Private Label Retail",
    ],
    specs: [
      { label: "Standard grades", value: "TD-2, TD-3, W-2", detail: "BIS / IJO sorting norms" },
      { label: "Moisture regain", value: "≤ 16.0%" },
      { label: "Root cuttings", value: "≤ 5% (TD-2)" },
      { label: "Hessian cloth weight", value: "180 – 340 GSM", detail: "Widths up to 210 cm" },
      { label: "Batching oil", value: "Vegetable-oil treated", detail: "No mineral oil residue" },
    ],
    packaging: [
      { label: "Raw fiber bales", value: "180 kg iron-hooped pressed bales in jute wrap" },
      { label: "Hessian & bags", value: "Hydraulic bales of 500–1,000 bags or wrapped rolls" },
      { label: "Container load", value: "12–15 MT (20ft) · 25–28 MT (40ft HC)" },
    ],
    compliance: ["Jute Commissioner Norms", "Phytosanitary Cert", "Certificate of Origin", "IJIRA Strength Test"],
    containerLoad: "25–28 MT / 40ft HC",
    leadTime: "14–21 working days",
    compareSummary: {
      activeGrade: "TD-2 / TD-3 tossa",
      moisture: "≤ 16%",
      purityOrStrength: "Hydrocarbon-free (VOT)",
      packaging: "180 kg pressed bales",
    },
  },
  {
    id: "makhana",
    index: "03",
    name: "Makhana",
    shortName: "Makhana",
    botanicalName: "Euryale ferox",
    localName: "Phool Makhana / Fox Nuts",
    category: "Lotus Seeds",
    specimen: "makhana",
    hsCode: "2008.1921",
    hsNote: "Popped unflavored Makhana (roasted/flavored: 2008.1929)",
    origin: "Darbhanga & Madhubani, Bihar",
    harvestSeason: "Aug – Nov",
    image: "/images/product-makhana.webp",
    accentHex: "#b8ac8e",
    description:
      "Popped wetland lotus seeds from Bihar’s Mithila region, graded by Sutta diameter and packed under nitrogen flush to preserve crispness in sea transit.",
    keyMetricLabel: "Caliber",
    keyMetricValue: "5–7 Sutta",
    moistureMax: 4,
    secondaryNote: "Broken / spots < 2.0%",
    moq: "1 MT",
    shelfLife: "12 months (N₂)",
    forms: ["Raw Popped Whole", "Roasted & Seasoned", "Makhana Flour"],
    grades: ["7 Sutta (22 mm+)", "6 Sutta (19–22 mm)", "5 Sutta (16–19 mm)", "4 Sutta Commercial"],
    applications: [
      "Nutraceuticals",
      "Bakery & Confectionery",
      "Private Label Retail",
      "Food & Beverage",
    ],
    specs: [
      { label: "Size grading (Sutta)", value: "5+ / 6+ / 7 Sutta", detail: "16 mm to 22 mm+" },
      { label: "Moisture content", value: "≤ 3.5% – 4.0%" },
      { label: "Broken / dark spots", value: "< 2.0%", detail: "Manual + optical sort" },
      { label: "Protein", value: "~9.7 g / 100 g", detail: "Naturally gluten-free" },
      { label: "Bulk density", value: "85–110 g/L" },
    ],
    packaging: [
      { label: "Bulk cartons", value: "8–10 kg N₂-flushed poly bags in 5-ply cartons" },
      { label: "Retail pouches", value: "25 g / 100 g / 250 g stand-up zipper pouches" },
      { label: "Container load", value: "3.2–3.8 MT (20ft) · 7.0–8.5 MT (40ft HC)" },
    ],
    compliance: ["APEDA RCMC", "FSSAI Export", "GI Region Traceable", "NABL Microbial CoA", "HACCP Partner Unit"],
    containerLoad: "7–8.5 MT / 40ft HC",
    leadTime: "7–12 working days",
    compareSummary: {
      activeGrade: "5–7 Sutta (16–22 mm+)",
      moisture: "≤ 4%",
      purityOrStrength: "< 2% broken/spots",
      packaging: "N₂ flush cartons",
    },
  },
  {
    id: "haldi",
    index: "04",
    name: "Haldi (Turmeric)",
    shortName: "Haldi",
    botanicalName: "Curcuma longa",
    localName: "Haldi",
    category: "Spices & Rhizomes",
    specimen: "haldi",
    hsCode: "0910.3010",
    hsNote: "Whole fingers (0910.3010) · Ground turmeric powder (0910.3020)",
    origin: "Erode, Sangli & Kandhamal",
    harvestSeason: "Jan – Apr",
    image: "/images/product-haldi.webp",
    accentHex: "#c2861e",
    description:
      "Steam-cured, solar-dried whole turmeric fingers and ground powder from Tamil Nadu, Maharashtra, and Odisha, screened for curcumin content and zero lead chromate.",
    keyMetricLabel: "Curcumin",
    keyMetricValue: "3.0–5.5%",
    moistureMax: 10,
    secondaryNote: "Lead chromate negative",
    moq: "5 MT",
    shelfLife: "24 months",
    forms: ["Polished Fingers", "Bulbs", "Ground Powder (60–80 mesh)", "Oleoresin Grade"],
    grades: ["Alleppey Finger (5%+)", "Erode / Salem (3.5–4.2%)", "Rajapuri Bold", "Organic Kandhamal"],
    applications: [
      "Spice Blends & Extracts",
      "Nutraceuticals",
      "Food & Beverage",
      "Wholesale Importers",
    ],
    specs: [
      { label: "Curcumin content", value: "3.0% – 5.5%", detail: "HPLC verified per batch" },
      { label: "Moisture content", value: "≤ 10.0%" },
      { label: "Lead chromate / dyes", value: "Negative (0 ppm)" },
      { label: "Volatile oil", value: "3.0% – 4.5%" },
      { label: "Powder fineness", value: "60 – 80 mesh", detail: "Custom milling available" },
    ],
    packaging: [
      { label: "Whole fingers", value: "25 kg / 50 kg lined jute gunny bags" },
      { label: "Ground powder", value: "25 kg multi-wall kraft or foil-lined bags" },
      { label: "Container load", value: "18–19 MT (20ft FCL) · 27 MT (40ft HC)" },
    ],
    compliance: ["Spices Board RCMC", "FSSAI", "Phytosanitary Cert", "Heavy Metals CoA", "NPOP/NOP (optional)"],
    containerLoad: "18–19 MT / 20ft FCL",
    leadTime: "10–15 working days",
    compareSummary: {
      activeGrade: "3.0–5.5% curcumin",
      moisture: "≤ 10%",
      purityOrStrength: "0 ppm lead chromate",
      packaging: "25/50 kg lined jute",
    },
  },
  {
    id: "coconut-flesh",
    index: "05",
    name: "Coconut Flesh",
    shortName: "Coconut Flesh",
    botanicalName: "Cocos nucifera",
    localName: "Copra / Desiccated Coconut",
    category: "Oilseeds & Coconut",
    specimen: "coconut",
    hsCode: "0801.1100",
    hsNote: "Desiccated coconut (0801.1100) · Dried copra halves (0801.1920)",
    origin: "Pollachi, Kerala & Karnataka",
    harvestSeason: "Year-round",
    image: "/images/product-coconut-flesh.webp",
    accentHex: "#7a8962",
    description:
      "Pared, steam-blanched, and low-temperature dried coconut kernel supplied as fine/medium desiccated cuts, flakes, and edible cup or ball copra.",
    keyMetricLabel: "Oil content",
    keyMetricValue: "60–68%",
    moistureMax: 3,
    secondaryNote: "FFA ≤ 0.3% · sulfite-free",
    moq: "5 MT",
    shelfLife: "12–18 months",
    forms: ["Fine & Medium Desiccated", "Flakes / Chips", "Edible Ball Copra", "Low-Fat Grade"],
    grades: ["High-Fat (65%+ Oil)", "Standard (60–63% Oil)", "Unsweetened SO₂-Free", "Edible Cup Copra"],
    applications: [
      "Bakery & Confectionery",
      "Food & Beverage",
      "Private Label Retail",
      "Wholesale Importers",
    ],
    specs: [
      { label: "Natural fat / oil", value: "60% – 68%" },
      { label: "Moisture content", value: "≤ 3.0%" },
      { label: "Free fatty acid (FFA)", value: "≤ 0.3%" },
      { label: "Color / SO₂", value: "White · Sulfite-free" },
      { label: "Salmonella / E. coli", value: "Negative in 25 g", detail: "Steam-pasteurized" },
    ],
    packaging: [
      { label: "Desiccated cuts", value: "25 kg / 50 lb 4-ply kraft bag with LDPE liner" },
      { label: "Edible copra", value: "25 kg export cartons or breathable gunny bags" },
      { label: "Container load", value: "12–13 MT (20ft) · 25–26 MT (40ft HC)" },
    ],
    compliance: ["Coconut Development Board", "APEDA / FSSAI", "Phytosanitary Cert", "SO₂-Free & Micro CoA"],
    containerLoad: "12–13 MT / 20ft FCL",
    leadTime: "10–14 working days",
    compareSummary: {
      activeGrade: "60–68% natural oil",
      moisture: "≤ 3%",
      purityOrStrength: "FFA ≤ 0.3% · white",
      packaging: "25 kg 4-ply kraft",
    },
  },
  {
    id: "sesame",
    index: "06",
    name: "Sesame Seeds",
    shortName: "Sesame",
    botanicalName: "Sesamum indicum",
    localName: "Til",
    category: "Oilseeds & Coconut",
    specimen: "sesame",
    hsCode: "1207.4090",
    hsNote: "Natural white, black, brown, and mechanically hulled sesame seeds",
    origin: "Gujarat & Rajasthan",
    harvestSeason: "Oct–Dec & Apr–Jun",
    image: "/images/product-sesame.webp",
    accentHex: "#9e8558",
    description:
      "Color-sorted natural white, mechanically hulled, and black sesame seeds processed to 99.95–99.98% purity with ETO-free and Salmonella-negative certification.",
    keyMetricLabel: "Optical purity",
    keyMetricValue: "99.98%",
    moistureMax: 5.5,
    secondaryNote: "ETO-free · Salmonella (−)",
    moq: "5 MT",
    shelfLife: "18–24 months",
    forms: ["Natural White", "Mechanically Hulled", "Jet Black", "Oil Pressing Grade"],
    grades: ["99.98% Sortex", "99.95% Bakery Grade", "99/1 Natural White", "Tahini Hulled"],
    applications: [
      "Bakery & Confectionery",
      "Food & Beverage",
      "Wholesale Importers",
      "Private Label Retail",
    ],
    specs: [
      { label: "Sortex purity", value: "99.95% – 99.98%" },
      { label: "Oil content", value: "48% – 52%" },
      { label: "Moisture content", value: "≤ 5.0% – 5.5%" },
      { label: "FFA (as oleic acid)", value: "≤ 1.5%" },
      { label: "EU safety screening", value: "ETO-free · Salmonella (−/25 g)" },
    ],
    packaging: [
      { label: "Standard export", value: "25 kg / 50 lb multi-wall kraft or PP woven bags" },
      { label: "Bulk industrial", value: "1 MT food-grade FIBC jumbo bags" },
      { label: "Container load", value: "19 MT (20ft FCL) · 27 MT (40ft HC)" },
    ],
    compliance: ["IOPEPC RCMC", "APEDA", "EU Health Certificate", "ETO-Free Report", "NABL CoA"],
    containerLoad: "19 MT / 20ft FCL",
    leadTime: "7–12 working days",
    compareSummary: {
      activeGrade: "99.95–99.98% sortex",
      moisture: "≤ 5.5%",
      purityOrStrength: "ETO-free · 48–52% oil",
      packaging: "25 kg kraft / 1 MT FIBC",
    },
  },
];

export const PRODUCT_CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Spices & Rhizomes",
  "Lotus Seeds",
  "Natural Fibers",
  "Oilseeds & Coconut",
];
