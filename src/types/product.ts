export type FinishId = "obsidian" | "silver" | "midnight";

export interface ProductFinish {
  id: FinishId;
  name: string;
  tagline: string;
  description: string;
  swatchHex: string;
  shellHex: string;
  yokeHex: string;
  cushionHex: string;
  accentHex: string;
  metalness: number;
  roughness: number;
}

export interface ExplodedPartCallout {
  id: string;
  index: string;
  title: string;
  description: string;
  meshNames: string[];
}

export interface SpecItem {
  label: string;
  value: string;
  detail: string;
}
