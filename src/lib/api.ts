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

export class ApiClientError extends Error {
  public readonly code: string;
  public readonly traceId: string;

  constructor(message: string, code: string, traceId: string) {
    super(message);
    this.code = code;
    this.traceId = traceId;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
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
  return request<{ products: PublicProductDTO[] }>("/api/v1/catalog/products?limit=100");
}

export function fetchPublicSettings(): Promise<BusinessSettingsDTO> {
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
  return request<DealerApplicationResponseDTO>("/api/v1/dealers", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function loginAdmin(username: string, password: string): Promise<LoginResponseDTO> {
  return request<LoginResponseDTO>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function logoutAdmin(): Promise<null> {
  return request<null>("/api/v1/auth/logout", { method: "POST" });
}

export function fetchCurrentUser(): Promise<AuthUserDTO> {
  return request<AuthUserDTO>("/api/v1/auth/me");
}

export function fetchAdminProducts(): Promise<{ products: AdminProductDTO[] }> {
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
  const path = productId ? `/api/v1/admin/products/${encodeURIComponent(productId)}` : "/api/v1/admin/products";
  return request<AdminProductDTO>(path, {
    method: productId ? "PUT" : "POST",
    body: JSON.stringify(input),
  });
}

export function updateProductStock(productId: string, stockStatus: StockStatus): Promise<AdminProductDTO> {
  return request<AdminProductDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/stock`, {
    method: "PATCH",
    body: JSON.stringify({ stockStatus }),
  });
}

export function archiveAdminProduct(productId: string): Promise<null> {
  return request<null>(`/api/v1/admin/products/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  });
}

export function uploadProductPhotoFile(productId: string, file: File): Promise<MediaUploadResponseDTO> {
  const form = new FormData();
  form.append("file", file);
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/photo`, {
    method: "POST",
    body: form,
  });
}

export function resetProductPhotoToDefault(productId: string): Promise<MediaUploadResponseDTO> {
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/photo`, {
    method: "DELETE",
  });
}

export function uploadProductSpecPdf(productId: string, file: File): Promise<MediaUploadResponseDTO> {
  const form = new FormData();
  form.append("file", file);
  return request<MediaUploadResponseDTO>(`/api/v1/admin/products/${encodeURIComponent(productId)}/spec-pdf`, {
    method: "POST",
    body: form,
  });
}

export function fetchAdminQuotes(): Promise<{ quotes: AdminQuoteDTO[] }> {
  return request<{ quotes: AdminQuoteDTO[] }>("/api/v1/admin/quotes?limit=200");
}

export function updateAdminQuote(refId: string, status: QuoteStatus, internalNotes: string): Promise<AdminQuoteDTO> {
  return request<AdminQuoteDTO>(`/api/v1/admin/quotes/${encodeURIComponent(refId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status, internalNotes }),
  });
}

export function fetchAdminDealers(): Promise<{ applications: AdminDealerApplicationDTO[] }> {
  return request<{ applications: AdminDealerApplicationDTO[] }>("/api/v1/admin/dealers?limit=200");
}

export function updateAdminDealer(
  refId: string,
  status: DealerStatus,
  internalNotes: string
): Promise<AdminDealerApplicationDTO> {
  return request<AdminDealerApplicationDTO>(`/api/v1/admin/dealers/${encodeURIComponent(refId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status, internalNotes }),
  });
}

export function fetchAdminSettings(): Promise<BusinessSettingsDTO> {
  return request<BusinessSettingsDTO>("/api/v1/admin/settings");
}

export function updateAdminSettings(settings: BusinessSettingsDTO): Promise<BusinessSettingsDTO> {
  return request<BusinessSettingsDTO>("/api/v1/admin/settings", {
    method: "PUT",
    body: JSON.stringify(settings),
  });
}
