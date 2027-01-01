import { ApiClientError } from "./errors";
import {
  PREVIEW_DEFAULT_PHOTO_URL,
  previewArchiveAdminProduct,
  previewFetchAdminDealers,
  previewFetchAdminProducts,
  previewFetchAdminQuotes,
  previewFetchAdminSettings,
  previewFetchCurrentUser,
  previewFetchPublicProducts,
  previewFetchPublicSettings,
  previewLoginAdmin,
  previewLogoutAdmin,
  previewResetProductPhotoToDefault,
  previewSaveAdminProduct,
  previewSubmitDealerInquiry,
  previewSubmitQuote,
  previewUpdateAdminDealer,
  previewUpdateAdminQuote,
  previewUpdateAdminSettings,
  previewUpdateProductStock,
  previewUploadProductPhotoFile,
  previewUploadProductSpecPdf,
} from "./staticPreview";
import type {
  AdminDealerApplicationDTO,
  AdminProductDTO,
  AdminQuoteDTO,
  ApiResponse,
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
  QuoteResponseDTO,
  QuoteStatus,
  StockStatus,
} from "./types";

export { ApiClientError };

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/+$/, "");

export const IS_STATIC_PREVIEW =
  process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true" && !process.env.NEXT_PUBLIC_API_BASE_URL;

export const DEFAULT_SEED_PHOTO_URL = IS_STATIC_PREVIEW
  ? PREVIEW_DEFAULT_PHOTO_URL
  : "/uploads/products/prod-mycorrhiza.jpg";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !payload || !payload.success) {
    const message = payload?.error?.message || `Request failed (${res.status})`;
    const code = payload?.error?.code || "HTTP_ERROR";
    throw new ApiClientError(message, code, payload?.traceId || "");
  }
  return payload.data as T;
}

export function fetchPublicProducts(): Promise<{ products: PublicProductDTO[] }> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchPublicProducts();
  }
  return request<{ products: PublicProductDTO[] }>("/api/v1/catalog/products?limit=100");
}

export function fetchPublicSettings(): Promise<BusinessSettingsDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchPublicSettings();
  }
  return request<BusinessSettingsDTO>("/api/v1/settings/public");
}

export function submitQuote(body: {
  idempotencyKey: string;
  firmName: string;
  contactName: string;
  phone: string;
  district: string;
  tehsil: string;
  buyerNotes: string;
  items: { productId: string; variantCode: string; cases: number }[];
}): Promise<QuoteResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewSubmitQuote(body);
  }
  return request<QuoteResponseDTO>("/api/v1/quotes", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function submitDealerInquiry(body: {
  idempotencyKey: string;
  applicantName: string;
  whatsappPhone: string;
  location: string;
}): Promise<DealerApplicationResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewSubmitDealerInquiry(body);
  }
  return request<DealerApplicationResponseDTO>("/api/v1/dealers", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function loginAdmin(username: string, password: string): Promise<LoginResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewLoginAdmin(username, password);
  }
  return request<LoginResponseDTO>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function logoutAdmin(): Promise<null> {
  if (IS_STATIC_PREVIEW) {
    return previewLogoutAdmin();
  }
  return request<null>("/api/v1/auth/logout", { method: "POST" });
}

export function fetchCurrentUser(): Promise<AuthUserDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchCurrentUser();
  }
  return request<AuthUserDTO>("/api/v1/auth/me");
}

export function fetchAdminProducts(): Promise<{ products: AdminProductDTO[] }> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchAdminProducts();
  }
  return request<{ products: AdminProductDTO[] }>("/api/v1/admin/products?limit=200");
}

export interface UpsertProductInput {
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

export function saveAdminProduct(productId: string | null, input: UpsertProductInput): Promise<AdminProductDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewSaveAdminProduct(productId, input);
  }
  const path = productId ? `/api/v1/admin/products/${encodeURIComponent(productId)}` : "/api/v1/admin/products";
  return request<AdminProductDTO>(path, {
    method: productId ? "PUT" : "POST",
    body: JSON.stringify(input),
  });
}

export function updateProductStock(productId: string, stockStatus: StockStatus): Promise<AdminProductDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUpdateProductStock(productId, stockStatus);
  }
  return request<AdminProductDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/stock`, {
    method: "PATCH",
    body: JSON.stringify({ stockStatus }),
  });
}

export function archiveAdminProduct(productId: string): Promise<null> {
  if (IS_STATIC_PREVIEW) {
    return previewArchiveAdminProduct(productId);
  }
  return request<null>(`/api/v1/admin/products/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  });
}

export function uploadProductPhotoFile(productId: string, file: File): Promise<MediaUploadResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUploadProductPhotoFile(productId, file);
  }
  const form = new FormData();
  form.append("file", file);
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/photo`, {
    method: "POST",
    body: form,
  });
}

export function resetProductPhotoToDefault(productId: string): Promise<MediaUploadResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewResetProductPhotoToDefault(productId);
  }
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/photo`, {
    method: "DELETE",
  });
}

export function uploadProductSpecPdf(productId: string, file: File): Promise<MediaUploadResponseDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUploadProductSpecPdf(productId, file);
  }
  const form = new FormData();
  form.append("file", file);
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/spec-pdf`, {
    method: "POST",
    body: form,
  });
}

export function fetchAdminQuotes(): Promise<{ quotes: AdminQuoteDTO[] }> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchAdminQuotes();
  }
  return request<{ quotes: AdminQuoteDTO[] }>("/api/v1/admin/quotes?limit=200");
}

export function updateAdminQuote(refId: string, status: QuoteStatus, internalNotes: string): Promise<AdminQuoteDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUpdateAdminQuote(refId, status, internalNotes);
  }
  return request<AdminQuoteDTO>(`/api/v1/admin/quotes/${encodeURIComponent(refId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status, internalNotes }),
  });
}

export function fetchAdminDealers(): Promise<{ applications: AdminDealerApplicationDTO[] }> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchAdminDealers();
  }
  return request<{ applications: AdminDealerApplicationDTO[] }>("/api/v1/admin/dealers?limit=200");
}

export function updateAdminDealer(
  refId: string,
  status: DealerStatus,
  internalNotes: string
): Promise<AdminDealerApplicationDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUpdateAdminDealer(refId, status, internalNotes);
  }
  return request<AdminDealerApplicationDTO>(`/api/v1/admin/dealers/${encodeURIComponent(refId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status, internalNotes }),
  });
}

export function fetchAdminSettings(): Promise<BusinessSettingsDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewFetchAdminSettings();
  }
  return request<BusinessSettingsDTO>("/api/v1/admin/settings");
}

export function updateAdminSettings(settings: BusinessSettingsDTO): Promise<BusinessSettingsDTO> {
  if (IS_STATIC_PREVIEW) {
    return previewUpdateAdminSettings(settings);
  }
  return request<BusinessSettingsDTO>("/api/v1/admin/settings", {
    method: "PUT",
    body: JSON.stringify(settings),
  });
}
