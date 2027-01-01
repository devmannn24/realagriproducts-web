export type Lang = "en" | "hi";

export type ProductCategory =
  | "PRODUCT_CATEGORY_BIO_FERTILIZER"
  | "PRODUCT_CATEGORY_BIO_PESTICIDE"
  | "PRODUCT_CATEGORY_PESTICIDE"
  | "PRODUCT_CATEGORY_PGR"
  | "PRODUCT_CATEGORY_WATER_SOLUBLE_FERTILIZER";

export type StockStatus =
  | "STOCK_STATUS_IN_STOCK"
  | "STOCK_STATUS_SEASONAL"
  | "STOCK_STATUS_OUT_OF_STOCK"
  | "STOCK_STATUS_ARCHIVED";

export type PackGeometry =
  | "PACK_GEOMETRY_BOTTLE"
  | "PACK_GEOMETRY_CAN"
  | "PACK_GEOMETRY_BUCKET"
  | "PACK_GEOMETRY_POUCH"
  | "PACK_GEOMETRY_BAG";

export type CropTag =
  | "CROP_TAG_SOYBEAN"
  | "CROP_TAG_WHEAT"
  | "CROP_TAG_CHANA"
  | "CROP_TAG_COTTON"
  | "CROP_TAG_MOONG"
  | "CROP_TAG_CHILLI";

export type QuoteStatus =
  | "QUOTE_STATUS_NEW"
  | "QUOTE_STATUS_QUOTED_WA"
  | "QUOTE_STATUS_CONVERTED"
  | "QUOTE_STATUS_CLOSED";

export type DealerStatus =
  | "DEALER_STATUS_NEW"
  | "DEALER_STATUS_CONTACTED"
  | "DEALER_STATUS_APPROVED"
  | "DEALER_STATUS_DECLINED";

export type UserRole = "USER_ROLE_ADMIN" | "USER_ROLE_STAFF" | "USER_ROLE_DEALER";

export interface ApiFieldViolation {
  field: string;
  message: string;
}

export interface ApiError {
  code: string;
  message: string;
  violations?: ApiFieldViolation[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
  traceId: string;
}

export interface PageInfo {
  limit: number;
  offset: number;
  totalCount: string | number;
}

export interface MoneyDTO {
  amount: string;
  currency: "CURRENCY_INR";
}

export interface CropDosageDTO {
  crop: CropTag;
  dosageEn: string;
  dosageHi: string;
}

export interface PublicVariantDTO {
  variantCode: string;
  label: string;
  shortLabel: string;
  packGeometry: PackGeometry;
  caseMoq: number;
  unitEn: string;
  unitHi: string;
}

export interface PublicProductDTO {
  id: string;
  slug: string;
  category: ProductCategory;
  stockStatus: StockStatus;
  nameEn: string;
  nameHi: string;
  activeEn: string;
  activeHi: string;
  specText: string;
  photoUrl: string;
  thumbUrl: string;
  specPdfUrl?: string;
  specPdfName?: string;
  usingDefaultPhoto: boolean;
  variants: PublicVariantDTO[];
  dosages: CropDosageDTO[];
}

export interface AdminVariantDTO extends PublicVariantDTO {
  internalRefPrice?: MoneyDTO;
}

export interface AdminProductDTO {
  id: string;
  slug: string;
  category: ProductCategory;
  stockStatus: StockStatus;
  nameEn: string;
  nameHi: string;
  activeEn: string;
  activeHi: string;
  specText: string;
  photoUrl: string;
  thumbUrl: string;
  specPdfUrl?: string;
  specPdfName?: string;
  usingDefaultPhoto: boolean;
  updatedAt: string;
  variants: AdminVariantDTO[];
  dosages: CropDosageDTO[];
}

export interface MediaUploadResponseDTO {
  productId: string;
  photoUrl: string;
  thumbUrl: string;
  specPdfUrl: string;
  specPdfName: string;
  usingDefaultPhoto: boolean;
}

export interface QuoteItemDTO {
  productId: string;
  productNameEn: string;
  variantCode: string;
  variantLabel: string;
  cases: number;
  units: number;
}

export interface QuoteResponseDTO {
  refId: string;
  status: QuoteStatus;
  totalCases: number;
  totalUnits: number;
  whatsappDraft: string;
  whatsappUrl: string;
  createdAt: string;
}

export interface AdminQuoteDTO {
  refId: string;
  firmName: string;
  contactName: string;
  phone: string;
  district: string;
  tehsil: string;
  status: QuoteStatus;
  totalCases: number;
  totalUnits: number;
  buyerNotes?: string;
  internalNotes?: string;
  whatsappDraft: string;
  whatsappUrl: string;
  items: QuoteItemDTO[];
  createdAt: string;
  updatedAt: string;
}

export interface DealerApplicationResponseDTO {
  refId: string;
  status: DealerStatus;
  whatsappDraft: string;
  whatsappUrl: string;
  createdAt: string;
}

export interface AdminDealerApplicationDTO {
  refId: string;
  applicantName: string;
  whatsappPhone: string;
  location: string;
  status: DealerStatus;
  internalNotes?: string;
  whatsappDraft: string;
  directWhatsappUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessSettingsDTO {
  whatsappNumber: string;
  callNumber: string;
  hoursEn: string;
  hoursHi: string;
  addressEn: string;
  addressHi: string;
  bannerEnabled: boolean;
  bannerEn: string;
  bannerHi: string;
  updatedAt?: string;
}

export interface AuthUserDTO {
  userId: string;
  username: string;
  displayName: string;
  role: UserRole;
}

export interface LoginResponseDTO {
  user: AuthUserDTO;
  accessToken: string;
  expiresInSeconds: number | string;
}
