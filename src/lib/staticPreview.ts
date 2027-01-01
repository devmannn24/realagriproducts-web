import { ApiClientError } from "./errors";
import type {
  AdminDealerApplicationDTO,
  AdminProductDTO,
  AdminQuoteDTO,
  AuthUserDTO,
  BusinessSettingsDTO,
  CropTag,
  DealerApplicationResponseDTO,
  DealerStatus,
  LoginResponseDTO,
  MediaUploadResponseDTO,
  PackGeometry,
  ProductCategory,
  PublicProductDTO,
  QuoteItemDTO,
  QuoteResponseDTO,
  QuoteStatus,
  StockStatus,
} from "./types";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const STORAGE_KEY = "ras_static_preview_state_v3";
const SESSION_KEY = "ras_static_preview_user_v3";
const SEED_UPDATED_AT = "2026-12-20T09:30:00Z";

export const PREVIEW_DEFAULT_PHOTO_URL = `${BASE_PATH}/preview-products/prod-mycorrhiza.jpg`;

function previewPhotoUrl(filename: string): string {
  return `${BASE_PATH}/preview-products/${filename}`;
}

export interface PreviewUpsertProductInput {
  slug: string;
  category: ProductCategory;
  stockStatus: StockStatus;
  nameEn: string;
  nameHi: string;
  activeEn: string;
  activeHi: string;
  specText: string;
  variants: {
    variantCode: string;
    label: string;
    shortLabel: string;
    packGeometry: PackGeometry;
    caseMoq: number;
    unitEn: string;
    unitHi: string;
    internalRefPrice?: { amount: string; currency: "CURRENCY_INR" };
  }[];
  dosages: { crop: CropTag; dosageEn: string; dosageHi: string }[];
}

interface PreviewState {
  settings: BusinessSettingsDTO;
  products: AdminProductDTO[];
  quotes: AdminQuoteDTO[];
  dealers: AdminDealerApplicationDTO[];
  quoteIdempMap: Record<string, string>;
  dealerIdempMap: Record<string, string>;
  nextQuoteNum: number;
  nextDealerNum: number;
}

const DEFAULT_SEED_SETTINGS: BusinessSettingsDTO = {
  whatsappNumber: "919826000000",
  callNumber: "+91 98260 00000",
  hoursEn: "Monday to Saturday, 9:30 AM to 6:30 PM IST",
  hoursHi: "सोमवार से शनिवार, सुबह 9:30 से शाम 6:30 IST",
  addressEn: "Sanwer Road Industrial Area, Indore, Madhya Pradesh",
  addressHi: "सांवेर रोड औद्योगिक क्षेत्र, इंदौर, मध्य प्रदेश",
  bannerEnabled: false,
  bannerEn: "Rabi wheat and chana bulk dispatch active across Madhya Pradesh",
  bannerHi: "मध्य प्रदेश में रबी गेहूँ और चना थोक डिस्पैच चालू है",
  updatedAt: SEED_UPDATED_AT,
};

const DEFAULT_SEED_PHOTOS: Record<string, { photoUrl: string; thumbUrl: string }> = {
  "bio-larvicide": {
    photoUrl: previewPhotoUrl("prod-bio-larvicide.jpg"),
    thumbUrl: previewPhotoUrl("prod-bio-larvicide-thumb.jpg"),
  },
  "sucking-pest-bio": {
    photoUrl: previewPhotoUrl("prod-sucking-pest-bio.jpg"),
    thumbUrl: previewPhotoUrl("prod-sucking-pest-bio-thumb.jpg"),
  },
  "white-grub-control": {
    photoUrl: previewPhotoUrl("prod-white-grub-control.jpg"),
    thumbUrl: previewPhotoUrl("prod-white-grub-control-thumb.jpg"),
  },
  "mycorrhiza": {
    photoUrl: previewPhotoUrl("prod-mycorrhiza.jpg"),
    thumbUrl: previewPhotoUrl("prod-mycorrhiza-thumb.jpg"),
  },
  "soil-conditioner": {
    photoUrl: previewPhotoUrl("prod-soil-conditioner.jpg"),
    thumbUrl: previewPhotoUrl("prod-soil-conditioner-thumb.jpg"),
  },
  "carbon-enrich-fertilizer": {
    photoUrl: previewPhotoUrl("prod-carbon-enrich-fertilizer.jpg"),
    thumbUrl: previewPhotoUrl("prod-carbon-enrich-fertilizer-thumb.jpg"),
  },
  "pdm-potash": {
    photoUrl: previewPhotoUrl("prod-pdm-potash.jpg"),
    thumbUrl: previewPhotoUrl("prod-pdm-potash-thumb.jpg"),
  },
  "humic-acid-flakes": {
    photoUrl: previewPhotoUrl("prod-humic-acid-flakes.jpg"),
    thumbUrl: previewPhotoUrl("prod-humic-acid-flakes-thumb.jpg"),
  },
  "humic-acid-liquid": {
    photoUrl: previewPhotoUrl("prod-humic-acid-liquid.jpg"),
    thumbUrl: previewPhotoUrl("prod-humic-acid-liquid-thumb.jpg"),
  },
  "humic-amino-liquid": {
    photoUrl: previewPhotoUrl("prod-humic-amino-liquid.jpg"),
    thumbUrl: previewPhotoUrl("prod-humic-amino-liquid-thumb.jpg"),
  },
  "cytokinin": {
    photoUrl: previewPhotoUrl("prod-cytokinin.jpg"),
    thumbUrl: previewPhotoUrl("prod-cytokinin-thumb.jpg"),
  },
  "flowering-fruiting-agent": {
    photoUrl: previewPhotoUrl("prod-flowering-fruiting-agent.jpg"),
    thumbUrl: previewPhotoUrl("prod-flowering-fruiting-agent-thumb.jpg"),
  },
  "amino-acid": {
    photoUrl: previewPhotoUrl("prod-amino-acid.jpg"),
    thumbUrl: previewPhotoUrl("prod-amino-acid-thumb.jpg"),
  },
  "seaweed-zyme": {
    photoUrl: previewPhotoUrl("prod-seaweed-zyme.jpg"),
    thumbUrl: previewPhotoUrl("prod-seaweed-zyme-thumb.jpg"),
  },
  "silicon-pgr": {
    photoUrl: previewPhotoUrl("prod-silicon-pgr.jpg"),
    thumbUrl: previewPhotoUrl("prod-silicon-pgr-thumb.jpg"),
  },
  "calcium-nitrate": {
    photoUrl: previewPhotoUrl("prod-calcium-nitrate.jpg"),
    thumbUrl: previewPhotoUrl("prod-calcium-nitrate-thumb.jpg"),
  },
  "npk-19-19-19": {
    photoUrl: previewPhotoUrl("prod-npk-19-19-19.jpg"),
    thumbUrl: previewPhotoUrl("prod-npk-19-19-19-thumb.jpg"),
  },
  "npk-0-52-34": {
    photoUrl: previewPhotoUrl("prod-npk-0-52-34.jpg"),
    thumbUrl: previewPhotoUrl("prod-npk-0-52-34-thumb.jpg"),
  },
  "npk-12-61-0": {
    photoUrl: previewPhotoUrl("prod-npk-12-61-0.jpg"),
    thumbUrl: previewPhotoUrl("prod-npk-12-61-0-thumb.jpg"),
  },
};

function defaultMediaForCategory(category: ProductCategory): { photoUrl: string; thumbUrl: string } {
  switch (category) {
    case "PRODUCT_CATEGORY_BIO_FERTILIZER":
      return DEFAULT_SEED_PHOTOS["mycorrhiza"];
    case "PRODUCT_CATEGORY_BIO_PESTICIDE":
      return DEFAULT_SEED_PHOTOS["bio-larvicide"];
    case "PRODUCT_CATEGORY_PESTICIDE":
      return DEFAULT_SEED_PHOTOS["white-grub-control"];
    case "PRODUCT_CATEGORY_PGR":
      return DEFAULT_SEED_PHOTOS["amino-acid"];
    case "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER":
      return DEFAULT_SEED_PHOTOS["npk-19-19-19"];
    default:
      return {
        photoUrl: PREVIEW_DEFAULT_PHOTO_URL,
        thumbUrl: previewPhotoUrl("prod-mycorrhiza-thumb.jpg"),
      };
  }
}

function createSeedProducts(): AdminProductDTO[] {
  return [
    {
      id: "bio-larvicide",
      slug: "bio-larvicide",
      category: "PRODUCT_CATEGORY_BIO_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Bio Larvicide",
      nameHi: "बायो लार्वीसाइड",
      activeEn: "Botanical & microbial larvicide formulation",
      activeHi: "वानस्पतिक एवं सूक्ष्मजीवी इल्ली नियंत्रण",
      specText: "Bio-Pesticide · Broad-spectrum larval control",
      photoUrl: DEFAULT_SEED_PHOTOS["bio-larvicide"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["bio-larvicide"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "260.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "490.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "940.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_MOONG", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
      ],
    },
    {
      id: "sucking-pest-bio",
      slug: "sucking-pest-bio",
      category: "PRODUCT_CATEGORY_BIO_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Sucking Pest Control",
      nameHi: "रस चूसक कीट नियंत्रण",
      activeEn: "Thrips, Aphid, Jassid & Mites botanical extract",
      activeHi: "थ्रिप्स, एफिड, जैसिड एवं माइट्स वानस्पतिक अर्क",
      specText: "Bio-Pesticide · Sucking pest control",
      photoUrl: DEFAULT_SEED_PHOTOS["sucking-pest-bio"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["sucking-pest-bio"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "280.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "520.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "990.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_CHILLI", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
        { crop: "CROP_TAG_MOONG", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
      ],
    },
    {
      id: "white-grub-control",
      slug: "white-grub-control",
      category: "PRODUCT_CATEGORY_BIO_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "White Grub Control",
      nameHi: "सफेद लट नियंत्रण",
      activeEn: "Biological & chemical dual-action white grub control",
      activeHi: "जैविक एवं रासायनिक सफेद लट नियंत्रण",
      specText: "Bio-Pesticide · Soil drench & granule options",
      photoUrl: DEFAULT_SEED_PHOTOS["white-grub-control"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["white-grub-control"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "500ml",
          label: "500 ml Liquid",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "420.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1kg",
          label: "1 kg Granule",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "360.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5kg",
          label: "5 kg Bucket",
          shortLabel: "5kg",
          packGeometry: "PACK_GEOMETRY_BUCKET",
          caseMoq: 4,
          unitEn: "buckets / lot",
          unitHi: "बाल्टी / लॉट",
          internalRefPrice: { amount: "1650.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "mycorrhiza",
      slug: "mycorrhiza",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Mycorrhiza",
      nameHi: "माइकोराइजा",
      activeEn: "Vesicular Arbuscular Mycorrhiza root-zone bio-fertilizer",
      activeHi: "माइकोराइजा जड़ विकास जैव-उर्वरक",
      specText: "Bio-Fertilizer · Granular carrier",
      photoUrl: DEFAULT_SEED_PHOTOS["mycorrhiza"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["mycorrhiza"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "240.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "4kg",
          label: "4 kg Bucket",
          shortLabel: "4kg",
          packGeometry: "PACK_GEOMETRY_BUCKET",
          caseMoq: 4,
          unitEn: "buckets / lot",
          unitHi: "बाल्टी / लॉट",
          internalRefPrice: { amount: "880.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "soil-conditioner",
      slug: "soil-conditioner",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Soil Conditioner",
      nameHi: "सॉइल कंडीशनर",
      activeEn: "Mineral-organic soil structure & porosity conditioner",
      activeHi: "खनिज-जैविक मिट्टी संरचना सुधारक",
      specText: "Bio-Fertilizer · Soil health granules",
      photoUrl: DEFAULT_SEED_PHOTOS["soil-conditioner"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["soil-conditioner"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "5kg",
          label: "5 kg Pouch",
          shortLabel: "5kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 10,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "390.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "1650.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "10 kg / acre", dosageHi: "10 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "10 kg / acre", dosageHi: "10 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "15 kg / acre", dosageHi: "15 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "carbon-enrich-fertilizer",
      slug: "carbon-enrich-fertilizer",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Carbon Enrich Fertilizer",
      nameHi: "कार्बन एनरिच उर्वरक",
      activeEn: "Organic carbon-enriched soil micro-pellets",
      activeHi: "जैविक कार्बन-समृद्ध दानेदार उर्वरक",
      specText: "Bio-Fertilizer · High organic carbon",
      photoUrl: DEFAULT_SEED_PHOTOS["carbon-enrich-fertilizer"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["carbon-enrich-fertilizer"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "5kg",
          label: "5 kg Pouch",
          shortLabel: "5kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 10,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "420.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "1780.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "10 kg / acre", dosageHi: "10 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "10 kg / acre", dosageHi: "10 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "8 kg / acre", dosageHi: "8 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "pdm-potash",
      slug: "pdm-potash",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "PDM Potash",
      nameHi: "पीडीएम पोटाश",
      activeEn: "Potash Derived from Molasses organic bio-potash",
      activeHi: "मोलासेस आधारित जैविक पोटाश (PDM)",
      specText: "Bio-Fertilizer · Organic potassium granules",
      photoUrl: DEFAULT_SEED_PHOTOS["pdm-potash"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["pdm-potash"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "950.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "50kg",
          label: "50 kg Bag",
          shortLabel: "50kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 2,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "1820.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "25 kg / acre", dosageHi: "25 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "25 kg / acre", dosageHi: "25 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "25 kg / acre", dosageHi: "25 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "20 kg / acre", dosageHi: "20 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "humic-acid-flakes",
      slug: "humic-acid-flakes",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Humic Acid Flakes",
      nameHi: "ह्यूमिक एसिड फ्लेक्स",
      activeEn: "Potassium humate shiny soluble flakes",
      activeHi: "पोटैशियम ह्यूमेट घुलनशील फ्लेक्स",
      specText: "PGR · Water-soluble flakes",
      photoUrl: DEFAULT_SEED_PHOTOS["humic-acid-flakes"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["humic-acid-flakes"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "500g",
          label: "500 g Pouch",
          shortLabel: "500g",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 24,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "260.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "490.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "500 g / acre", dosageHi: "500 ग्राम / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "500 g / acre", dosageHi: "500 ग्राम / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "500 g / acre", dosageHi: "500 ग्राम / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "250 g / acre", dosageHi: "250 ग्राम / एकड़" },
      ],
    },
    {
      id: "humic-acid-liquid",
      slug: "humic-acid-liquid",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Humic Acid Liquid",
      nameHi: "ह्यूमिक एसिड लिक्विड",
      activeEn: "Liquid humic acid soil & root stimulant",
      activeHi: "तरल ह्यूमिक एसिड जड़ व मिट्टी उत्तेजक",
      specText: "PGR · Liquid concentrate",
      photoUrl: DEFAULT_SEED_PHOTOS["humic-acid-liquid"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["humic-acid-liquid"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "220.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "410.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5l",
          label: "5 L Can",
          shortLabel: "5L",
          packGeometry: "PACK_GEOMETRY_CAN",
          caseMoq: 4,
          unitEn: "cans / case",
          unitHi: "कैन / केस",
          internalRefPrice: { amount: "1900.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "500 ml / acre", dosageHi: "500 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "500 ml / acre", dosageHi: "500 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "500 ml / acre", dosageHi: "500 मि.ली. / एकड़" },
      ],
    },
    {
      id: "humic-amino-liquid",
      slug: "humic-amino-liquid",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Humic Amino Liquid Solution",
      nameHi: "ह्यूमिक अमीनो लिक्विड सॉल्यूशन",
      activeEn: "Dual humic acid & L-amino acid liquid blend",
      activeHi: "ह्यूमिक एसिड और अमीनो एसिड तरल मिश्रण",
      specText: "PGR · Liquid formulation",
      photoUrl: DEFAULT_SEED_PHOTOS["humic-amino-liquid"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["humic-amino-liquid"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "270.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "510.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5l",
          label: "5 L Can",
          shortLabel: "5L",
          packGeometry: "PACK_GEOMETRY_CAN",
          caseMoq: 4,
          unitEn: "cans / case",
          unitHi: "कैन / केस",
          internalRefPrice: { amount: "2350.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "400 ml / acre", dosageHi: "400 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "500 ml / acre", dosageHi: "500 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "400 ml / acre", dosageHi: "400 मि.ली. / एकड़" },
      ],
    },
    {
      id: "cytokinin",
      slug: "cytokinin",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Cytokinin",
      nameHi: "साइटोकाइनिन",
      activeEn: "Plant cell-division & branching promoter",
      activeHi: "कोशिका विभाजन व शाखा विकास प्रमोटर",
      specText: "PGR · Liquid hormone formulation",
      photoUrl: DEFAULT_SEED_PHOTOS["cytokinin"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["cytokinin"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "100ml",
          label: "100 ml",
          shortLabel: "100ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 50,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "180.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "410.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "780.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_COTTON", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
      ],
    },
    {
      id: "flowering-fruiting-agent",
      slug: "flowering-fruiting-agent",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Flowering & Fruiting Agent",
      nameHi: "फ्लावरिंग एवं फ्रूटिंग एजेंट",
      activeEn: "Brassinolide + plant hormone complex",
      activeHi: "ब्रासिनोलाइड + हार्मोन कॉम्प्लेक्स",
      specText: "PGR · Brassinolide + Hormone",
      photoUrl: DEFAULT_SEED_PHOTOS["flowering-fruiting-agent"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["flowering-fruiting-agent"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "100ml",
          label: "100 ml",
          shortLabel: "100ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 50,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "240.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "560.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "1060.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_CHILLI", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
        { crop: "CROP_TAG_MOONG", dosageEn: "100 ml / acre", dosageHi: "100 मि.ली. / एकड़" },
      ],
    },
    {
      id: "amino-acid",
      slug: "amino-acid",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Amino Acid",
      nameHi: "अमीनो एसिड",
      activeEn: "Hydrolyzed vegetable amino acid complex",
      activeHi: "वनस्पति आधारित अमीनो एसिड कॉम्प्लेक्स",
      specText: "PGR · Foliar nutrition & stress relief",
      photoUrl: DEFAULT_SEED_PHOTOS["amino-acid"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["amino-acid"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "210.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "390.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "740.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
      ],
    },
    {
      id: "seaweed-zyme",
      slug: "seaweed-zyme",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Seaweed (Zyme)",
      nameHi: "सीवीड (ज़ाइम)",
      activeEn: "Marine seaweed extract — flakes & liquid formulations",
      activeHi: "समुद्री शैवाल अर्क — फ्लेक्स एवं तरल",
      specText: "PGR · Flakes & Liquid formulations",
      photoUrl: DEFAULT_SEED_PHOTOS["seaweed-zyme"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["seaweed-zyme"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "500g",
          label: "500 g Flakes",
          shortLabel: "500g",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 24,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "310.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1kg",
          label: "1 kg Flakes",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "580.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L Liquid",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "540.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 g / acre", dosageHi: "250 ग्राम / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
      ],
    },
    {
      id: "silicon-pgr",
      slug: "silicon-pgr",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Silicon",
      nameHi: "सिलिकॉन",
      activeEn: "Orthosilicic / organosilicon liquid enhancer",
      activeHi: "तरल सिलिकॉन (नारंगी सॉल्यूशन)",
      specText: "PGR · Orange liquid · Transparent bottle",
      photoUrl: DEFAULT_SEED_PHOTOS["silicon-pgr"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["silicon-pgr"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "250ml",
          label: "250 ml",
          shortLabel: "250ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 40,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "260.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "490.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "920.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "150 ml / acre", dosageHi: "150 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "150 ml / acre", dosageHi: "150 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "150 ml / acre", dosageHi: "150 मि.ली. / एकड़" },
      ],
    },
    {
      id: "calcium-nitrate",
      slug: "calcium-nitrate",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "Calcium Nitrate",
      nameHi: "कैल्शियम नाइट्रेट",
      activeEn: "Calcium Nitrate 15.5% N + 18.8% Ca water-soluble",
      activeHi: "कैल्शियम नाइट्रेट 15.5% N + 18.8% Ca घुलनशील",
      specText: "WSF Grade · Drip & Foliar",
      photoUrl: DEFAULT_SEED_PHOTOS["calcium-nitrate"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["calcium-nitrate"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "145.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "2250.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_COTTON", dosageEn: "2 kg / acre", dosageHi: "2 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "npk-19-19-19",
      slug: "npk-19-19-19",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "NPK 19:19:19",
      nameHi: "एनपीके 19:19:19",
      activeEn: "Balanced 19-19-19 100% water-soluble fertilizer",
      activeHi: "संतुलित 19-19-19 100% जल में घुलनशील उर्वरक",
      specText: "WSF Grade · 100% Water Soluble",
      photoUrl: DEFAULT_SEED_PHOTOS["npk-19-19-19"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["npk-19-19-19"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "195.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "3250.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "750 g / acre", dosageHi: "750 ग्राम / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "npk-0-52-34",
      slug: "npk-0-52-34",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "NPK 0:52:34 (MKP)",
      nameHi: "एनपीके 0:52:34 (MKP)",
      activeEn: "Mono Potassium Phosphate 0-52-34 water-soluble",
      activeHi: "मोनो पोटैशियम फॉस्फेट 0-52-34 घुलनशील",
      specText: "WSF Grade · Flowering & grain filling",
      photoUrl: DEFAULT_SEED_PHOTOS["npk-0-52-34"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["npk-0-52-34"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "265.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "4950.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHILLI", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "npk-12-61-0",
      slug: "npk-12-61-0",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "NPK 12:61:0 (MAP)",
      nameHi: "एनपीके 12:61:0 (MAP)",
      activeEn: "Mono Ammonium Phosphate 12-61-0 water-soluble",
      activeHi: "मोनो अमोनियम फॉस्फेट 12-61-0 घुलनशील",
      specText: "WSF Grade · Starter & root nutrition",
      photoUrl: DEFAULT_SEED_PHOTOS["npk-12-61-0"].photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS["npk-12-61-0"].thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "245.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "4650.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_MOONG", dosageEn: "750 g / acre", dosageHi: "750 ग्राम / एकड़" },
      ],
    },
  ];
}

function normalizeIndiaPhone(raw: string): string {
  const digits = (raw || "").replace(/\D/g, "");
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

function buildWhatsAppUrl(targetNumberDigits: string, draftText: string): string {
  const digits = normalizeIndiaPhone(targetNumberDigits);
  const encoded = encodeURIComponent(draftText);
  return `https://wa.me/${digits}?text=${encoded}`;
}

function buildQuoteDraft(
  refId: string,
  firmName: string,
  contactName: string,
  phone: string,
  district: string,
  tehsil: string,
  buyerNotes: string,
  items: QuoteItemDTO[],
  totalCases: number,
  totalUnits: number
): string {
  const lines = [
    "Real Agri Solutions Bulk Quote Request",
    `Ref: ${refId}`,
    `Firm: ${firmName}`,
    `Contact: ${contactName}`,
    `Phone: ${phone}`,
    `Location: ${tehsil}, ${district}, MP`,
    "",
    "Requested items (wholesale rates requested):",
  ];
  for (const item of items) {
    lines.push(
      `- ${item.productNameEn} (${item.variantLabel}): ${item.cases} case(s) / ${item.units} units`
    );
  }
  lines.push("");
  lines.push(`Total cases: ${totalCases}`);
  lines.push(`Total units: ${totalUnits}`);
  if (buyerNotes && buyerNotes.trim()) {
    lines.push(`Notes: ${buyerNotes.trim()}`);
  }
  return lines.join("\n").trim();
}

function buildDealerDraft(
  refId: string,
  applicantName: string,
  whatsappPhone: string,
  location: string
): string {
  return [
    "Real Agri Solutions Wholesale Inquiry",
    `Ref: ${refId}`,
    `Name: ${applicantName}`,
    `WhatsApp: ${whatsappPhone}`,
    `Location: ${location}`,
    "",
    "Interested in wholesale supply / inquiry. Please reach out offline.",
  ].join("\n");
}

function createSeedQuotes(whatsappNumber: string): AdminQuoteDTO[] {
  const items1: QuoteItemDTO[] = [
    {
      productId: "mycorrhiza",
      productNameEn: "Mycorrhiza",
      variantCode: "1kg",
      variantLabel: "1 kg Pouch",
      cases: 10,
      units: 200,
    },
    {
      productId: "bio-larvicide",
      productNameEn: "Bio Larvicide",
      variantCode: "500ml",
      variantLabel: "500 ml",
      cases: 4,
      units: 80,
    },
  ];
  const draft1 = buildQuoteDraft(
    "RAS-Q-2401",
    "Shree Malwa Krishi Kendra",
    "Ramesh Patidar",
    "9826100112",
    "Ujjain",
    "Nagda",
    "Dispatch via Indore transport yard",
    items1,
    14,
    280
  );

  const items2: QuoteItemDTO[] = [
    {
      productId: "silicon-pgr",
      productNameEn: "Silicon",
      variantCode: "500ml",
      variantLabel: "500 ml",
      cases: 6,
      units: 120,
    },
    {
      productId: "npk-19-19-19",
      productNameEn: "NPK 19:19:19",
      variantCode: "25kg",
      variantLabel: "25 kg Bag",
      cases: 2,
      units: 8,
    },
  ];
  const draft2 = buildQuoteDraft(
    "RAS-Q-2402",
    "Narmada Agro Traders",
    "Mahesh Verma",
    "9893000224",
    "Dewas",
    "Sonkatch",
    "",
    items2,
    8,
    128
  );

  return [
    {
      refId: "RAS-Q-2401",
      firmName: "Shree Malwa Krishi Kendra",
      contactName: "Ramesh Patidar",
      phone: "9826100112",
      district: "Ujjain",
      tehsil: "Nagda",
      status: "QUOTE_STATUS_NEW",
      totalCases: 14,
      totalUnits: 280,
      buyerNotes: "Dispatch via Indore transport yard",
      internalNotes: "",
      whatsappDraft: draft1,
      whatsappUrl: buildWhatsAppUrl(whatsappNumber, draft1),
      items: items1,
      createdAt: "2026-12-27T08:15:00Z",
      updatedAt: "2026-12-27T08:15:00Z",
    },
    {
      refId: "RAS-Q-2402",
      firmName: "Narmada Agro Traders",
      contactName: "Mahesh Verma",
      phone: "9893000224",
      district: "Dewas",
      tehsil: "Sonkatch",
      status: "QUOTE_STATUS_QUOTED_WA",
      totalCases: 8,
      totalUnits: 128,
      buyerNotes: "",
      internalNotes: "Shared net wholesale rate on WhatsApp",
      whatsappDraft: draft2,
      whatsappUrl: buildWhatsAppUrl(whatsappNumber, draft2),
      items: items2,
      createdAt: "2026-12-26T11:40:00Z",
      updatedAt: "2026-12-26T13:10:00Z",
    },
  ];
}

function createSeedDealers(): AdminDealerApplicationDTO[] {
  const draft1 = buildDealerDraft("RAS-D-1101", "Vikram Agro Center", "9826200331", "Mhow, Indore");
  const draft2 = buildDealerDraft("RAS-D-1102", "Kisan Seva Kendra", "9425000442", "Ashta, Sehore");

  return [
    {
      refId: "RAS-D-1101",
      applicantName: "Vikram Agro Center",
      whatsappPhone: "9826200331",
      location: "Mhow, Indore",
      status: "DEALER_STATUS_NEW",
      internalNotes: "",
      whatsappDraft: draft1,
      directWhatsappUrl: buildWhatsAppUrl("9826200331", "Hello Vikram Agro Center, following up on Real Agri Solutions inquiry RAS-D-1101."),
      createdAt: "2026-12-27T10:05:00Z",
      updatedAt: "2026-12-27T10:05:00Z",
    },
    {
      refId: "RAS-D-1102",
      applicantName: "Kisan Seva Kendra",
      whatsappPhone: "9425000442",
      location: "Ashta, Sehore",
      status: "DEALER_STATUS_CONTACTED",
      internalNotes: "Offline call completed for rabi season lots",
      whatsappDraft: draft2,
      directWhatsappUrl: buildWhatsAppUrl("9425000442", "Hello Kisan Seva Kendra, following up on Real Agri Solutions inquiry RAS-D-1102."),
      createdAt: "2026-12-25T15:20:00Z",
      updatedAt: "2026-12-26T09:00:00Z",
    },
  ];
}

function createInitialState(): PreviewState {
  const settings = { ...DEFAULT_SEED_SETTINGS };
  return {
    settings,
    products: createSeedProducts(),
    quotes: createSeedQuotes(settings.whatsappNumber),
    dealers: createSeedDealers(),
    quoteIdempMap: {},
    dealerIdempMap: {},
    nextQuoteNum: 2403,
    nextDealerNum: 1103,
  };
}

let memoryState: PreviewState | null = null;
let memoryUser: AuthUserDTO | null = null;

function loadState(): PreviewState {
  if (typeof window === "undefined") {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PreviewState>;
      if (parsed && Array.isArray(parsed.products) && parsed.settings) {
        memoryState = {
          settings: parsed.settings,
          products: parsed.products,
          quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
          dealers: Array.isArray(parsed.dealers) ? parsed.dealers : [],
          quoteIdempMap: parsed.quoteIdempMap || {},
          dealerIdempMap: parsed.dealerIdempMap || {},
          nextQuoteNum: typeof parsed.nextQuoteNum === "number" ? parsed.nextQuoteNum : 2403,
          nextDealerNum: typeof parsed.nextDealerNum === "number" ? parsed.nextDealerNum : 1103,
        };
        return memoryState;
      }
    }
  } catch {
    // Ignore storage read errors and fall back to memory state.
  }
  if (!memoryState) {
    memoryState = createInitialState();
  }
  return memoryState;
}

function saveState(state: PreviewState): void {
  memoryState = state;
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Keep changes in memory when storage is unavailable or full.
  }
}

function loadSessionUser(): AuthUserDTO | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      memoryUser = JSON.parse(raw) as AuthUserDTO;
      return memoryUser;
    }
  } catch {
    // Ignore sessionStorage errors and fall back to memoryUser.
  }
  return memoryUser;
}

function saveSessionUser(user: AuthUserDTO | null): void {
  memoryUser = user;
  if (typeof window === "undefined") {
    return;
  }
  try {
    if (user) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore sessionStorage errors.
  }
}

function unauthorizedError(message = "Authentication required"): ApiClientError {
  return new ApiClientError(message, "UNAUTHORIZED", "preview");
}

function requirePreviewUser(): AuthUserDTO {
  const user = loadSessionUser();
  if (!user) {
    throw unauthorizedError();
  }
  return user;
}

function toPublicProduct(product: AdminProductDTO): PublicProductDTO {
  return {
    id: product.id,
    slug: product.slug,
    category: product.category,
    stockStatus: product.stockStatus,
    nameEn: product.nameEn,
    nameHi: product.nameHi,
    activeEn: product.activeEn,
    activeHi: product.activeHi,
    specText: product.specText,
    photoUrl: product.photoUrl,
    thumbUrl: product.thumbUrl,
    specPdfUrl: product.specPdfUrl,
    specPdfName: product.specPdfName,
    usingDefaultPhoto: product.usingDefaultPhoto,
    variants: product.variants.map((v) => ({
      variantCode: v.variantCode,
      label: v.label,
      shortLabel: v.shortLabel,
      packGeometry: v.packGeometry,
      caseMoq: v.caseMoq,
      unitEn: v.unitEn,
      unitHi: v.unitHi,
    })),
    dosages: product.dosages,
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new ApiClientError("Could not read file", "FILE_READ_ERROR", "preview"));
    reader.readAsDataURL(file);
  });
}

export async function previewFetchPublicProducts(): Promise<{ products: PublicProductDTO[] }> {
  const state = loadState();
  const products = state.products
    .filter((p) => p.stockStatus !== "STOCK_STATUS_ARCHIVED")
    .map(toPublicProduct);
  return { products };
}

export async function previewFetchPublicSettings(): Promise<BusinessSettingsDTO> {
  const state = loadState();
  return { ...state.settings };
}

export async function previewSubmitQuote(body: {
  idempotencyKey: string;
  firmName: string;
  contactName: string;
  phone: string;
  district: string;
  tehsil: string;
  buyerNotes: string;
  items: { productId: string; variantCode: string; cases: number }[];
}): Promise<QuoteResponseDTO> {
  const state = loadState();
  const existingRef = state.quoteIdempMap[body.idempotencyKey];
  if (existingRef) {
    const existing = state.quotes.find((q) => q.refId === existingRef);
    if (existing) {
      return {
        refId: existing.refId,
        status: existing.status,
        totalCases: existing.totalCases,
        totalUnits: existing.totalUnits,
        whatsappDraft: existing.whatsappDraft,
        whatsappUrl: existing.whatsappUrl,
        createdAt: existing.createdAt,
      };
    }
  }

  if (!body.items || body.items.length === 0) {
    throw new ApiClientError("Add at least one formulation to the quote basket.", "VALIDATION_ERROR", "preview");
  }

  const resolvedItems: QuoteItemDTO[] = [];
  let totalCases = 0;
  let totalUnits = 0;

  for (const reqItem of body.items) {
    const product = state.products.find((p) => p.id === reqItem.productId);
    const variant = product?.variants.find((v) => v.variantCode === reqItem.variantCode);
    if (!product || !variant) {
      continue;
    }
    const cases = Math.max(1, Math.floor(Number(reqItem.cases) || 1));
    const units = cases * variant.caseMoq;
    totalCases += cases;
    totalUnits += units;
    resolvedItems.push({
      productId: product.id,
      productNameEn: product.nameEn,
      variantCode: variant.variantCode,
      variantLabel: variant.label,
      cases,
      units,
    });
  }

  if (resolvedItems.length === 0) {
    throw new ApiClientError("No valid formulations found in quote basket.", "VALIDATION_ERROR", "preview");
  }

  const refId = `RAS-Q-${state.nextQuoteNum}`;
  state.nextQuoteNum += 1;
  const now = new Date().toISOString();
  const draft = buildQuoteDraft(
    refId,
    body.firmName,
    body.contactName,
    body.phone,
    body.district,
    body.tehsil,
    body.buyerNotes,
    resolvedItems,
    totalCases,
    totalUnits
  );
  const whatsappUrl = buildWhatsAppUrl(state.settings.whatsappNumber, draft);

  const record: AdminQuoteDTO = {
    refId,
    firmName: body.firmName,
    contactName: body.contactName,
    phone: body.phone,
    district: body.district,
    tehsil: body.tehsil,
    status: "QUOTE_STATUS_NEW",
    totalCases,
    totalUnits,
    buyerNotes: body.buyerNotes,
    internalNotes: "",
    whatsappDraft: draft,
    whatsappUrl,
    items: resolvedItems,
    createdAt: now,
    updatedAt: now,
  };

  state.quotes.unshift(record);
  state.quoteIdempMap[body.idempotencyKey] = refId;
  saveState(state);

  return {
    refId,
    status: record.status,
    totalCases,
    totalUnits,
    whatsappDraft: draft,
    whatsappUrl,
    createdAt: now,
  };
}

export async function previewSubmitDealerInquiry(body: {
  idempotencyKey: string;
  applicantName: string;
  whatsappPhone: string;
  location: string;
}): Promise<DealerApplicationResponseDTO> {
  const state = loadState();
  const existingRef = state.dealerIdempMap[body.idempotencyKey];
  if (existingRef) {
    const existing = state.dealers.find((d) => d.refId === existingRef);
    if (existing) {
      return {
        refId: existing.refId,
        status: existing.status,
        whatsappDraft: existing.whatsappDraft,
        whatsappUrl: buildWhatsAppUrl(state.settings.whatsappNumber, existing.whatsappDraft),
        createdAt: existing.createdAt,
      };
    }
  }

  const refId = `RAS-D-${state.nextDealerNum}`;
  state.nextDealerNum += 1;
  const now = new Date().toISOString();
  const draft = buildDealerDraft(refId, body.applicantName, body.whatsappPhone, body.location);
  const whatsappUrl = buildWhatsAppUrl(state.settings.whatsappNumber, draft);

  const record: AdminDealerApplicationDTO = {
    refId,
    applicantName: body.applicantName,
    whatsappPhone: body.whatsappPhone,
    location: body.location,
    status: "DEALER_STATUS_NEW",
    internalNotes: "",
    whatsappDraft: draft,
    directWhatsappUrl: buildWhatsAppUrl(
      body.whatsappPhone,
      `Hello ${body.applicantName}, following up on Real Agri Solutions inquiry ${refId}.`
    ),
    createdAt: now,
    updatedAt: now,
  };

  state.dealers.unshift(record);
  state.dealerIdempMap[body.idempotencyKey] = refId;
  saveState(state);

  return {
    refId,
    status: record.status,
    whatsappDraft: draft,
    whatsappUrl,
    createdAt: now,
  };
}

export async function previewLoginAdmin(username: string, password: string): Promise<LoginResponseDTO> {
  const u = username.trim().toLowerCase();
  let user: AuthUserDTO | null = null;
  if (u === "admin" && password === "admin123") {
    user = {
      userId: "preview-admin",
      username: "admin",
      displayName: "Real Agri Solutions Admin",
      role: "USER_ROLE_ADMIN",
    };
  } else if (u === "staff" && password === "staff123") {
    user = {
      userId: "preview-staff",
      username: "staff",
      displayName: "MP Dispatch Staff",
      role: "USER_ROLE_STAFF",
    };
  }
  if (!user) {
    throw unauthorizedError("Invalid preview credentials. Use admin / admin123 or staff / staff123.");
  }
  saveSessionUser(user);
  return {
    user,
    accessToken: "static-preview-token",
    expiresInSeconds: 86400,
  };
}

export async function previewLogoutAdmin(): Promise<null> {
  saveSessionUser(null);
  return null;
}

export async function previewFetchCurrentUser(): Promise<AuthUserDTO> {
  const user = loadSessionUser();
  if (!user) {
    throw unauthorizedError("Not signed in");
  }
  return user;
}

export async function previewFetchAdminProducts(): Promise<{ products: AdminProductDTO[] }> {
  requirePreviewUser();
  const state = loadState();
  return { products: state.products };
}

export async function previewSaveAdminProduct(
  productId: string | null,
  input: PreviewUpsertProductInput
): Promise<AdminProductDTO> {
  requirePreviewUser();
  const state = loadState();
  const now = new Date().toISOString();

  if (productId) {
    const idx = state.products.findIndex((p) => p.id === productId);
    if (idx === -1) {
      throw new ApiClientError("Product not found", "NOT_FOUND", "preview");
    }
    const updated: AdminProductDTO = {
      ...state.products[idx],
      slug: input.slug,
      category: input.category,
      stockStatus: input.stockStatus,
      nameEn: input.nameEn,
      nameHi: input.nameHi,
      activeEn: input.activeEn,
      activeHi: input.activeHi,
      specText: input.specText,
      variants: input.variants,
      dosages: input.dosages,
      updatedAt: now,
    };
    state.products[idx] = updated;
    saveState(state);
    return updated;
  }

  const id = input.slug || `prod-${Date.now()}`;
  const defaultMedia = DEFAULT_SEED_PHOTOS[id] || defaultMediaForCategory(input.category);
  const created: AdminProductDTO = {
    id,
    slug: input.slug,
    category: input.category,
    stockStatus: input.stockStatus,
    nameEn: input.nameEn,
    nameHi: input.nameHi,
    activeEn: input.activeEn,
    activeHi: input.activeHi,
    specText: input.specText,
    photoUrl: defaultMedia.photoUrl,
    thumbUrl: defaultMedia.thumbUrl,
    usingDefaultPhoto: true,
    updatedAt: now,
    variants: input.variants,
    dosages: input.dosages,
  };
  state.products.unshift(created);
  saveState(state);
  return created;
}

export async function previewUpdateProductStock(
  productId: string,
  stockStatus: StockStatus
): Promise<AdminProductDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.products.findIndex((p) => p.id === productId);
  if (idx === -1) {
    throw new ApiClientError("Product not found", "NOT_FOUND", "preview");
  }
  const updated: AdminProductDTO = {
    ...state.products[idx],
    stockStatus,
    updatedAt: new Date().toISOString(),
  };
  state.products[idx] = updated;
  saveState(state);
  return updated;
}

export async function previewArchiveAdminProduct(productId: string): Promise<null> {
  requirePreviewUser();
  await previewUpdateProductStock(productId, "STOCK_STATUS_ARCHIVED");
  return null;
}

export async function previewUploadProductPhotoFile(
  productId: string,
  file: File
): Promise<MediaUploadResponseDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.products.findIndex((p) => p.id === productId);
  if (idx === -1) {
    throw new ApiClientError("Product not found", "NOT_FOUND", "preview");
  }
  const dataUrl = await readFileAsDataUrl(file);
  const current = state.products[idx];
  const updated: AdminProductDTO = {
    ...current,
    photoUrl: dataUrl,
    thumbUrl: dataUrl,
    usingDefaultPhoto: false,
    updatedAt: new Date().toISOString(),
  };
  state.products[idx] = updated;
  saveState(state);
  return {
    productId,
    photoUrl: updated.photoUrl,
    thumbUrl: updated.thumbUrl,
    specPdfUrl: updated.specPdfUrl || "",
    specPdfName: updated.specPdfName || "",
    usingDefaultPhoto: false,
  };
}

export async function previewResetProductPhotoToDefault(productId: string): Promise<MediaUploadResponseDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.products.findIndex((p) => p.id === productId);
  if (idx === -1) {
    throw new ApiClientError("Product not found", "NOT_FOUND", "preview");
  }
  const current = state.products[idx];
  const defaults = DEFAULT_SEED_PHOTOS[productId] || defaultMediaForCategory(current.category);
  const updated: AdminProductDTO = {
    ...current,
    photoUrl: defaults.photoUrl,
    thumbUrl: defaults.thumbUrl,
    usingDefaultPhoto: true,
    updatedAt: new Date().toISOString(),
  };
  state.products[idx] = updated;
  saveState(state);
  return {
    productId,
    photoUrl: updated.photoUrl,
    thumbUrl: updated.thumbUrl,
    specPdfUrl: updated.specPdfUrl || "",
    specPdfName: updated.specPdfName || "",
    usingDefaultPhoto: true,
  };
}

export async function previewUploadProductSpecPdf(
  productId: string,
  file: File
): Promise<MediaUploadResponseDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.products.findIndex((p) => p.id === productId);
  if (idx === -1) {
    throw new ApiClientError("Product not found", "NOT_FOUND", "preview");
  }
  const dataUrl = await readFileAsDataUrl(file);
  const current = state.products[idx];
  const updated: AdminProductDTO = {
    ...current,
    specPdfUrl: dataUrl,
    specPdfName: file.name,
    updatedAt: new Date().toISOString(),
  };
  state.products[idx] = updated;
  saveState(state);
  return {
    productId,
    photoUrl: updated.photoUrl,
    thumbUrl: updated.thumbUrl,
    specPdfUrl: dataUrl,
    specPdfName: file.name,
    usingDefaultPhoto: updated.usingDefaultPhoto,
  };
}

export async function previewFetchAdminQuotes(): Promise<{ quotes: AdminQuoteDTO[] }> {
  requirePreviewUser();
  const state = loadState();
  return { quotes: state.quotes };
}

export async function previewUpdateAdminQuote(
  refId: string,
  status: QuoteStatus,
  internalNotes: string
): Promise<AdminQuoteDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.quotes.findIndex((q) => q.refId === refId);
  if (idx === -1) {
    throw new ApiClientError("Quote not found", "NOT_FOUND", "preview");
  }
  const updated: AdminQuoteDTO = {
    ...state.quotes[idx],
    status,
    internalNotes,
    updatedAt: new Date().toISOString(),
  };
  state.quotes[idx] = updated;
  saveState(state);
  return updated;
}

export async function previewFetchAdminDealers(): Promise<{ applications: AdminDealerApplicationDTO[] }> {
  requirePreviewUser();
  const state = loadState();
  return { applications: state.dealers };
}

export async function previewUpdateAdminDealer(
  refId: string,
  status: DealerStatus,
  internalNotes: string
): Promise<AdminDealerApplicationDTO> {
  requirePreviewUser();
  const state = loadState();
  const idx = state.dealers.findIndex((d) => d.refId === refId);
  if (idx === -1) {
    throw new ApiClientError("Wholesale inquiry not found", "NOT_FOUND", "preview");
  }
  const updated: AdminDealerApplicationDTO = {
    ...state.dealers[idx],
    status,
    internalNotes,
    updatedAt: new Date().toISOString(),
  };
  state.dealers[idx] = updated;
  saveState(state);
  return updated;
}

export async function previewFetchAdminSettings(): Promise<BusinessSettingsDTO> {
  requirePreviewUser();
  const state = loadState();
  return { ...state.settings };
}

export async function previewUpdateAdminSettings(
  settings: BusinessSettingsDTO
): Promise<BusinessSettingsDTO> {
  const user = requirePreviewUser();
  if (user.role !== "USER_ROLE_ADMIN") {
    throw new ApiClientError("Admin role required to update settings", "FORBIDDEN", "preview");
  }
  const state = loadState();
  const updated: BusinessSettingsDTO = {
    ...settings,
    updatedAt: new Date().toISOString(),
  };
  state.settings = updated;
  saveState(state);
  return updated;
}
