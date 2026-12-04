import type { ExplodedPartCallout, ProductFinish, SpecItem } from "@/types/product";

export const BRAND = {
  name: "SONARA",
  product: "SONARA ONE",
  tagline: "HEAR BEYOND LIMITS.",
  supportingLine: "An entirely new dimension of listening.",
  conceptPrice: "USD $399",
  disclaimer:
    "SONARA and SONARA ONE are fictional concept designs created for portfolio demonstration. Specifications, pricing, and performance figures are illustrative placeholders, not verified claims about a real product.",
} as const;

export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Technology", href: "#engineering" },
  { label: "Specifications", href: "#performance" },
] as const;

export const PRODUCT_FINISHES: ProductFinish[] = [
  {
    id: "obsidian",
    name: "Obsidian",
    tagline: "Anodized Matte Charcoal",
    description:
      "Bead-blasted dark aluminium cups paired with low-sheen graphite acoustic rings and charcoal memory foam.",
    swatchHex: "#1B1F27",
    shellHex: "#1E222B",
    yokeHex: "#2F3542",
    cushionHex: "#12141A",
    accentHex: "#477DFF",
    metalness: 0.78,
    roughness: 0.34,
  },
  {
    id: "silver",
    name: "Silver",
    tagline: "Brushed Raw Aluminium",
    description:
      "Precision-machined silver alloy housing with titanium-toned yokes and soft slate acoustic cushions.",
    swatchHex: "#C4CBD6",
    shellHex: "#B8C0CC",
    yokeHex: "#D7DDE6",
    cushionHex: "#2B303A",
    accentHex: "#477DFF",
    metalness: 0.88,
    roughness: 0.22,
  },
  {
    id: "midnight",
    name: "Midnight",
    tagline: "Deep Cobalt Alloy",
    description:
      "Deep nocturnal navy anodization with dark steel hardware and subtle electric-blue acoustic accents.",
    swatchHex: "#152544",
    shellHex: "#14264A",
    yokeHex: "#223A69",
    cushionHex: "#0E1626",
    accentHex: "#6B98FF",
    metalness: 0.82,
    roughness: 0.28,
  },
];

export const EXPLODED_PARTS: ExplodedPartCallout[] = [
  {
    id: "headband",
    index: "01",
    title: "Spring-Steel Headband",
    description:
      "Balanced clamping geometry wrapped in breathable acoustic textile for all-day weight distribution.",
    meshNames: ["Headband", "HeadbandPad"],
  },
  {
    id: "ear-cup",
    index: "02",
    title: "Machined Ear Cup",
    description:
      "CNC-milled aluminium housing engineered to eliminate resonance and house the six-mic array.",
    meshNames: ["LeftEarCup", "RightEarCup"],
  },
  {
    id: "driver",
    index: "03",
    title: "40mm Planar Driver",
    description:
      "Custom beryllium-coated diaphragm delivering ultra-low distortion across 4 Hz–40 kHz.",
    meshNames: ["LeftDriver", "RightDriver"],
  },
  {
    id: "electronics",
    index: "04",
    title: "Spatial DSP Module",
    description:
      "Dedicated dual-core acoustic processor handling head-tracked spatial rendering and adaptive ANC.",
    meshNames: ["LeftElectronics", "RightElectronics"],
  },
  {
    id: "cushion",
    index: "05",
    title: "Memory-Foam Cushion",
    description:
      "Viscoelastic acoustic seal that adapts to facial contours for passive isolation before ANC engages.",
    meshNames: ["LeftCushion", "RightCushion"],
  },
];

export const PERFORMANCE_SPECS: SpecItem[] = [
  {
    label: "Battery Life (Concept)",
    value: "60 Hours",
    detail: "Continuous wireless spatial playback with Adaptive ANC active.",
  },
  {
    label: "Wireless Architecture",
    value: "Bluetooth 5.4",
    detail: "Ultra-low-latency lossless audio transport and multipoint pairing.",
  },
  {
    label: "Fast Charging",
    value: "USB-C",
    detail: "10 minutes of charging yields up to 8 hours of conceptual playback.",
  },
  {
    label: "Acoustic Sensing",
    value: "6-Mic Array",
    detail: "Four external beamforming mics plus two internal feedback sensors.",
  },
];
