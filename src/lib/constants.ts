import type { CropTag, ProductCategory } from "./types";

export const CATEGORIES: { key: ProductCategory; en: string; hi: string; shortEn: string }[] = [
  { key: "PRODUCT_CATEGORY_BIO_FERTILIZER", en: "Bio-Fertilizers", hi: "जैव-उर्वरक", shortEn: "Bio-Fertilizers" },
  { key: "PRODUCT_CATEGORY_BIO_PESTICIDE", en: "Bio-Pesticides", hi: "जैव-कीटनाशक", shortEn: "Bio-Pesticides" },
  { key: "PRODUCT_CATEGORY_PESTICIDE", en: "Pesticides", hi: "कीटनाशक", shortEn: "Pesticides" },
  { key: "PRODUCT_CATEGORY_PGR", en: "PGR", hi: "पीजीआर", shortEn: "PGR" },
  {
    key: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
    en: "Water-Soluble Fertilizers",
    hi: "जल में घुलनशील उर्वरक",
    shortEn: "Water-Soluble",
  },
];

export const CROPS: { key: CropTag; en: string; hi: string }[] = [
  { key: "CROP_TAG_SOYBEAN", en: "Soybean", hi: "सोयाबीन" },
  { key: "CROP_TAG_WHEAT", en: "Wheat", hi: "गेहूँ" },
  { key: "CROP_TAG_CHANA", en: "Chana", hi: "चना" },
  { key: "CROP_TAG_COTTON", en: "Cotton", hi: "कपास" },
  { key: "CROP_TAG_MOONG", en: "Moong", hi: "मूंग" },
  { key: "CROP_TAG_CHILLI", en: "Chilli", hi: "मिर्च" },
];

export const MP_DISTRICTS: [string, string][] = [
  ["Indore", "इंदौर"],
  ["Ujjain", "उज्जैन"],
  ["Bhopal", "भोपाल"],
  ["Dewas", "देवास"],
  ["Sehore", "सीहोर"],
  ["Vidisha", "विदिशा"],
  ["Sagar", "सागर"],
  ["Jabalpur", "जबलपुर"],
  ["Ratlam", "रतलाम"],
  ["Dhar", "धार"],
  ["Khargone", "खरगोन"],
  ["Khandwa", "खंडवा"],
  ["Chhindwara", "छिंदवाड़ा"],
  ["Narmadapuram", "नर्मदापुरम"],
  ["Gwalior", "ग्वालियर"],
  ["Rewa", "रीवा"],
  ["Satna", "सतना"],
  ["Neemuch", "नीमच"],
  ["Mandsaur", "मंदसौर"],
  ["Other MP District", "अन्य म.प्र. जिला"],
];

export function catLabel(cat: ProductCategory, lang: "en" | "hi"): string {
  const found = CATEGORIES.find((c) => c.key === cat);
  if (!found) {
    return "Wholesale";
  }
  return lang === "hi" ? found.hi : found.en;
}

export function cropLabel(crop: CropTag, lang: "en" | "hi"): string {
  const found = CROPS.find((c) => c.key === crop);
  if (!found) {
    return crop;
  }
  return lang === "hi" ? found.hi : found.en;
}
