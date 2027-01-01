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
const STORAGE_KEY = "ras_static_preview_state_v2";
const SESSION_KEY = "ras_static_preview_user_v2";
const SEED_UPDATED_AT = "2026-12-20T09:30:00Z";

export const PREVIEW_DEFAULT_PHOTO_URL = `${BASE_PATH}/preview-products/seed-rhizoplus.jpg`;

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
  rhizoplus: {
    photoUrl: previewPhotoUrl("seed-rhizoplus.jpg"),
    thumbUrl: previewPhotoUrl("seed-rhizoplus-thumb.jpg"),
  },
  ksolub: {
    photoUrl: previewPhotoUrl("seed-ksolub.jpg"),
    thumbUrl: previewPhotoUrl("seed-ksolub-thumb.jpg"),
  },
  azadineem: {
    photoUrl: previewPhotoUrl("seed-azadineem.jpg"),
    thumbUrl: previewPhotoUrl("seed-azadineem-thumb.jpg"),
  },
  trichoshield: {
    photoUrl: previewPhotoUrl("seed-trichoshield.jpg"),
    thumbUrl: previewPhotoUrl("seed-trichoshield-thumb.jpg"),
  },
  lambdaforce: {
    photoUrl: previewPhotoUrl("seed-lambdaforce.jpg"),
    thumbUrl: previewPhotoUrl("seed-lambdaforce-thumb.jpg"),
  },
  propicomax: {
    photoUrl: previewPhotoUrl("seed-propicomax.jpg"),
    thumbUrl: previewPhotoUrl("seed-propicomax-thumb.jpg"),
  },
  aminoyield: {
    photoUrl: previewPhotoUrl("seed-aminoyield.jpg"),
    thumbUrl: previewPhotoUrl("seed-aminoyield-thumb.jpg"),
  },
  gibbagro: {
    photoUrl: previewPhotoUrl("seed-gibbagro.jpg"),
    thumbUrl: previewPhotoUrl("seed-gibbagro-thumb.jpg"),
  },
  npk191919: {
    photoUrl: previewPhotoUrl("seed-ksolub.jpg"),
    thumbUrl: previewPhotoUrl("seed-ksolub-thumb.jpg"),
  },
  calnitrate: {
    photoUrl: previewPhotoUrl("seed-rhizoplus.jpg"),
    thumbUrl: previewPhotoUrl("seed-rhizoplus-thumb.jpg"),
  },
};

function defaultMediaForCategory(category: ProductCategory): { photoUrl: string; thumbUrl: string } {
  switch (category) {
    case "PRODUCT_CATEGORY_BIO_FERTILIZER":
      return DEFAULT_SEED_PHOTOS.rhizoplus;
    case "PRODUCT_CATEGORY_BIO_PESTICIDE":
      return DEFAULT_SEED_PHOTOS.azadineem;
    case "PRODUCT_CATEGORY_PESTICIDE":
      return DEFAULT_SEED_PHOTOS.lambdaforce;
    case "PRODUCT_CATEGORY_PGR":
      return DEFAULT_SEED_PHOTOS.aminoyield;
    case "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER":
      return DEFAULT_SEED_PHOTOS.ksolub;
    default:
      return {
        photoUrl: PREVIEW_DEFAULT_PHOTO_URL,
        thumbUrl: previewPhotoUrl("seed-rhizoplus-thumb.jpg"),
      };
  }
}

function createSeedProducts(): AdminProductDTO[] {
  return [
    {
      id: "rhizoplus",
      slug: "rhizoplus",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "RhizoPlus Liquid Bio-Consortium",
      nameHi: "राइज़ोप्लस लिक्विड बायो-कंसोर्टियम",
      activeEn: "Azotobacter + PSB + KMB liquid blend",
      activeHi: "एज़ोटोबैक्टर + PSB + KMB तरल मिश्रण",
      specText: "Liquid consortium · 1×10⁹ CFU/ml",
      photoUrl: DEFAULT_SEED_PHOTOS.rhizoplus.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.rhizoplus.thumbUrl,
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
          internalRefPrice: { amount: "340.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "640.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5l",
          label: "5 L Can",
          shortLabel: "5L",
          packGeometry: "PACK_GEOMETRY_CAN",
          caseMoq: 4,
          unitEn: "cans / case",
          unitHi: "कैन / केस",
          internalRefPrice: { amount: "2950.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "350 ml / acre", dosageHi: "350 मि.ली. / एकड़" },
      ],
    },
    {
      id: "ksolub",
      slug: "ksolub",
      category: "PRODUCT_CATEGORY_BIO_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "K-Solub Potash Bio-Granules",
      nameHi: "के-सोल्यूब पोटाश बायो-ग्रेन्यूल्स",
      activeEn: "Potash mobilizing bacteria + zinc carrier",
      activeHi: "पोटाश घुलनशील जीवाणु + जिंक वाहक",
      specText: "Granular bio-fertilizer grade",
      photoUrl: DEFAULT_SEED_PHOTOS.ksolub.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.ksolub.thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "4kg",
          label: "4 kg Bucket",
          shortLabel: "4kg",
          packGeometry: "PACK_GEOMETRY_BUCKET",
          caseMoq: 6,
          unitEn: "buckets / lot",
          unitHi: "बाल्टी / लॉट",
          internalRefPrice: { amount: "580.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / 100 kg",
          unitHi: "बोरी / 100 कि.ग्रा.",
          internalRefPrice: { amount: "3100.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "5 kg / acre", dosageHi: "5 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "4 kg / acre", dosageHi: "4 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "azadineem",
      slug: "azadineem",
      category: "PRODUCT_CATEGORY_BIO_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "AzadiNeem 1500 PPM Botanical EC",
      nameHi: "आज़ादीनीम 1500 PPM बॉटनिकल EC",
      activeEn: "Azadirachtin 0.15% EC neem kernel extract",
      activeHi: "एज़ाडायरेक्टिन 0.15% EC नीम अर्क",
      specText: "0.15% w/w EC · Botanical formulation",
      photoUrl: DEFAULT_SEED_PHOTOS.azadineem.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.azadineem.thumbUrl,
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
          internalRefPrice: { amount: "410.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "780.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5l",
          label: "5 L Drum",
          shortLabel: "5L",
          packGeometry: "PACK_GEOMETRY_CAN",
          caseMoq: 4,
          unitEn: "drums / case",
          unitHi: "ड्रम / केस",
          internalRefPrice: { amount: "3650.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_COTTON", dosageEn: "400 ml / acre", dosageHi: "400 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
      ],
    },
    {
      id: "trichoshield",
      slug: "trichoshield",
      category: "PRODUCT_CATEGORY_BIO_PESTICIDE",
      stockStatus: "STOCK_STATUS_SEASONAL",
      nameEn: "TrichoShield WP (Trichoderma 1.5%)",
      nameHi: "ट्राइकोशील्ड WP (ट्राइकोडर्मा 1.5%)",
      activeEn: "Trichoderma viride 1.5% WP soil protectant",
      activeHi: "ट्राइकोडर्मा विरिडी 1.5% WP मृदा रक्षक",
      specText: "1.5% WP · Soil application grade",
      photoUrl: DEFAULT_SEED_PHOTOS.trichoshield.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.trichoshield.thumbUrl,
      usingDefaultPhoto: true,
      updatedAt: SEED_UPDATED_AT,
      variants: [
        {
          variantCode: "1kg",
          label: "1 kg Pouch",
          shortLabel: "1kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 20,
          unitEn: "pouches / carton",
          unitHi: "पाउच / कार्टन",
          internalRefPrice: { amount: "260.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5kg",
          label: "5 kg Pack",
          shortLabel: "5kg",
          packGeometry: "PACK_GEOMETRY_POUCH",
          caseMoq: 6,
          unitEn: "packs / carton",
          unitHi: "पैक / कार्टन",
          internalRefPrice: { amount: "1180.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_CHANA", dosageEn: "500 g / acre", dosageHi: "500 ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "500 g / acre", dosageHi: "500 ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "lambdaforce",
      slug: "lambdaforce",
      category: "PRODUCT_CATEGORY_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "LambdaForce 4.9% CS Insecticide",
      nameHi: "लैम्बडाफोर्स 4.9% CS कीटनाशक",
      activeEn: "Lambda-Cyhalothrin 4.9% capsule suspension",
      activeHi: "लैम्बडा-सायहैलोथ्रिन 4.9% CS",
      specText: "4.9% CS · Capsule suspension",
      photoUrl: DEFAULT_SEED_PHOTOS.lambdaforce.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.lambdaforce.thumbUrl,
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
          internalRefPrice: { amount: "295.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "560.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "1080.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_COTTON", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "150 ml / acre", dosageHi: "150 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
      ],
    },
    {
      id: "propicomax",
      slug: "propicomax",
      category: "PRODUCT_CATEGORY_PESTICIDE",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "PropicoMax 25% EC Fungicide",
      nameHi: "प्रोपिकोमैक्स 25% EC फफूंदनाशक",
      activeEn: "Propiconazole 25% EC systemic fungicide",
      activeHi: "प्रोपिकोनाज़ोल 25% EC फफूंदनाशक",
      specText: "25% EC · Systemic concentrate",
      photoUrl: DEFAULT_SEED_PHOTOS.propicomax.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.propicomax.thumbUrl,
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
          internalRefPrice: { amount: "690.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "1320.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_WHEAT", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
      ],
    },
    {
      id: "aminoyield",
      slug: "aminoyield",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "AminoYield Seaweed + Humic 12%",
      nameHi: "अमीनोयील्ड सीवीड + ह्यूमिक 12%",
      activeEn: "Ascophyllum extract + potassium humate",
      activeHi: "एस्कोफाइलम अर्क + पोटैशियम ह्यूमेट",
      specText: "12% liquid · Foliar & drip grade",
      photoUrl: DEFAULT_SEED_PHOTOS.aminoyield.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.aminoyield.thumbUrl,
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
          internalRefPrice: { amount: "480.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "910.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "5l",
          label: "5 L Can",
          shortLabel: "5L",
          packGeometry: "PACK_GEOMETRY_CAN",
          caseMoq: 4,
          unitEn: "cans / case",
          unitHi: "कैन / केस",
          internalRefPrice: { amount: "4250.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "350 ml / acre", dosageHi: "350 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "300 ml / acre", dosageHi: "300 मि.ली. / एकड़" },
      ],
    },
    {
      id: "gibbagro",
      slug: "gibbagro",
      category: "PRODUCT_CATEGORY_PGR",
      stockStatus: "STOCK_STATUS_SEASONAL",
      nameEn: "GibbaGro 0.001% L Promoter",
      nameHi: "गिब्बाग्रो 0.001% L ग्रोथ प्रमोटर",
      activeEn: "Gibberellic acid 0.001% L foliar tonic",
      activeHi: "जिबरेलिक एसिड 0.001% L टॉनिक",
      specText: "0.001% L · Liquid growth promoter",
      photoUrl: DEFAULT_SEED_PHOTOS.gibbagro.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.gibbagro.thumbUrl,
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
          internalRefPrice: { amount: "360.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "1l",
          label: "1 L",
          shortLabel: "1L",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 12,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          internalRefPrice: { amount: "680.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_COTTON", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "250 ml / acre", dosageHi: "250 मि.ली. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "200 ml / acre", dosageHi: "200 मि.ली. / एकड़" },
      ],
    },
    {
      id: "npk191919",
      slug: "npk191919",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "SolubleNPK 19:19:19",
      nameHi: "सॉल्यूबल एनपीके 19:19:19",
      activeEn: "NPK 19-19-19 100% water-soluble crystalline powder",
      activeHi: "एनपीके 19-19-19 100% जल में घुलनशील पाउडर",
      specText: "WSF Grade · 100% Water Soluble",
      photoUrl: DEFAULT_SEED_PHOTOS.npk191919.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.npk191919.thumbUrl,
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
          internalRefPrice: { amount: "280.00", currency: "CURRENCY_INR" },
        },
        {
          variantCode: "25kg",
          label: "25 kg Bag",
          shortLabel: "25kg",
          packGeometry: "PACK_GEOMETRY_BAG",
          caseMoq: 4,
          unitEn: "bags / lot",
          unitHi: "बैग / लॉट",
          internalRefPrice: { amount: "6400.00", currency: "CURRENCY_INR" },
        },
      ],
      dosages: [
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_CHANA", dosageEn: "750 g / acre", dosageHi: "750 ग्रा. / एकड़" },
        { crop: "CROP_TAG_COTTON", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
      ],
    },
    {
      id: "calnitrate",
      slug: "calnitrate",
      category: "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER",
      stockStatus: "STOCK_STATUS_IN_STOCK",
      nameEn: "CalNitro Soluble Ca-N",
      nameHi: "कैलनाइट्रो घुलनशील कैल्शियम-नाइट्रेट",
      activeEn: "Calcium Nitrate 15.5% N + 18.8% Ca water-soluble",
      activeHi: "कैल्शियम नाइट्रेट 15.5% N + 18.8% Ca घुलनशील",
      specText: "WSF Grade · Drip & Foliar Grade",
      photoUrl: DEFAULT_SEED_PHOTOS.calnitrate.photoUrl,
      thumbUrl: DEFAULT_SEED_PHOTOS.calnitrate.thumbUrl,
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
          internalRefPrice: { amount: "210.00", currency: "CURRENCY_INR" },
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
        { crop: "CROP_TAG_COTTON", dosageEn: "2 kg / acre", dosageHi: "2 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_SOYBEAN", dosageEn: "1 kg / acre", dosageHi: "1 कि.ग्रा. / एकड़" },
        { crop: "CROP_TAG_WHEAT", dosageEn: "1.5 kg / acre", dosageHi: "1.5 कि.ग्रा. / एकड़" },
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
      productId: "rhizoplus",
      productNameEn: "RhizoPlus Liquid Bio-Consortium",
      variantCode: "1l",
      variantLabel: "1 L",
      cases: 10,
      units: 120,
    },
    {
      productId: "propicomax",
      productNameEn: "PropicoMax 25% EC Fungicide",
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
    200
  );

  const items2: QuoteItemDTO[] = [
    {
      productId: "aminoyield",
      productNameEn: "AminoYield Seaweed + Humic 12%",
      variantCode: "5l",
      variantLabel: "5 L Can",
      cases: 6,
      units: 24,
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
    6,
    24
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
      totalUnits: 200,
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
      totalCases: 6,
      totalUnits: 24,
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
