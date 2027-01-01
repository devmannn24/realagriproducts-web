"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ApiClientError,
  DEFAULT_SEED_PHOTO_URL,
  IS_STATIC_PREVIEW,
  archiveAdminProduct,
  fetchAdminDealers,
  fetchAdminProducts,
  fetchAdminQuotes,
  fetchAdminSettings,
  fetchCurrentUser,
  loginAdmin,
  logoutAdmin,
  resetProductPhotoToDefault,
  saveAdminProduct,
  updateAdminDealer,
  updateAdminQuote,
  updateAdminSettings,
  updateProductStock,
  uploadProductPhotoFile,
  uploadProductSpecPdf,
} from "@/lib/api";
import { CATEGORIES, CROPS, catLabel, cropLabel } from "@/lib/constants";
import type {
  AdminDealerApplicationDTO,
  AdminProductDTO,
  AdminQuoteDTO,
  AuthUserDTO,
  BusinessSettingsDTO,
  CropTag,
  DealerStatus,
  PackGeometry,
  ProductCategory,
  QuoteStatus,
  StockStatus,
} from "@/lib/types";
import {
  BoxIcon,
  BrandMark,
  CloseIcon,
  ExternalLinkIcon,
  FileIcon,
  MenuIcon,
  SettingsIcon,
  UploadIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./Icons";

type AdminTab = "catalog" | "quotes" | "dealers" | "settings";

interface EditableVariant {
  variantCode: string;
  label: string;
  shortLabel: string;
  packGeometry: PackGeometry;
  caseMoq: number;
  unitEn: string;
  unitHi: string;
  refPrice: string;
}

interface EditableDosage {
  crop: CropTag;
  enabled: boolean;
  dosageEn: string;
  dosageHi: string;
}

const QUOTE_STATUS_LABELS: Record<QuoteStatus, string> = {
  QUOTE_STATUS_NEW: "New",
  QUOTE_STATUS_QUOTED_WA: "Quoted on WA",
  QUOTE_STATUS_CONVERTED: "Converted",
  QUOTE_STATUS_CLOSED: "Closed",
};

const DEALER_STATUS_LABELS: Record<DealerStatus, string> = {
  DEALER_STATUS_NEW: "New",
  DEALER_STATUS_CONTACTED: "Contacted",
  DEALER_STATUS_APPROVED: "Approved",
  DEALER_STATUS_DECLINED: "Declined",
};

const PACK_GEOMETRIES: { value: PackGeometry; label: string }[] = [
  { value: "PACK_GEOMETRY_BOTTLE", label: "Bottle" },
  { value: "PACK_GEOMETRY_CAN", label: "Can / Drum" },
  { value: "PACK_GEOMETRY_BUCKET", label: "Bucket" },
  { value: "PACK_GEOMETRY_POUCH", label: "Pouch" },
  { value: "PACK_GEOMETRY_BAG", label: "Bag" },
];

const EMPTY_SETTINGS: BusinessSettingsDTO = {
  whatsappNumber: "919826000000",
  callNumber: "+91 98260 00000",
  hoursEn: "Monday to Saturday, 9:30 AM to 6:30 PM IST",
  hoursHi: "सोमवार से शनिवार, सुबह 9:30 से शाम 6:30 IST",
  addressEn: "Sanwer Road Industrial Area, Indore, Madhya Pradesh",
  addressHi: "सांवेर रोड औद्योगिक क्षेत्र, इंदौर, मध्य प्रदेश",
  bannerEnabled: false,
  bannerEn: "",
  bannerHi: "",
};

function formatShortDate(iso: string): string {
  if (!iso) {
    return "—";
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return iso;
  }
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function AdminConsole() {
  const [user, setUser] = useState<AuthUserDTO | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>("catalog");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const [products, setProducts] = useState<AdminProductDTO[]>([]);
  const [quotes, setQuotes] = useState<AdminQuoteDTO[]>([]);
  const [dealers, setDealers] = useState<AdminDealerApplicationDTO[]>([]);
  const [settings, setSettings] = useState<BusinessSettingsDTO>(EMPTY_SETTINGS);

  const [catFilter, setCatFilter] = useState<ProductCategory | "ALL">("ALL");
  const [stockFilter, setStockFilter] = useState<StockStatus | "ALL">("ALL");
  const [prodSearch, setProdSearch] = useState("");
  const [quoteFilter, setQuoteFilter] = useState<QuoteStatus | "ALL">("ALL");
  const [dealerFilter, setDealerFilter] = useState<DealerStatus | "ALL">("ALL");

  const [editingProduct, setEditingProduct] = useState<AdminProductDTO | null>(null);
  const [productDrawerOpen, setProductDrawerOpen] = useState(false);
  const [pfSlug, setPfSlug] = useState("");
  const [pfNameEn, setPfNameEn] = useState("");
  const [pfNameHi, setPfNameHi] = useState("");
  const [pfActiveEn, setPfActiveEn] = useState("");
  const [pfActiveHi, setPfActiveHi] = useState("");
  const [pfSpec, setPfSpec] = useState("");
  const [pfCategory, setPfCategory] = useState<ProductCategory>("PRODUCT_CATEGORY_BIO_FERTILIZER");
  const [pfStock, setPfStock] = useState<StockStatus>("STOCK_STATUS_IN_STOCK");
  const [pfVariants, setPfVariants] = useState<EditableVariant[]>([]);
  const [pfDosages, setPfDosages] = useState<EditableDosage[]>([]);
  const [pfPhotoPreview, setPfPhotoPreview] = useState("");
  const [pfUsingDefaultPhoto, setPfUsingDefaultPhoto] = useState(true);
  const [pfPendingPhoto, setPfPendingPhoto] = useState<File | null>(null);
  const [pfPendingPdf, setPfPendingPdf] = useState<File | null>(null);
  const [pfPdfName, setPfPdfName] = useState("");
  const [pfPhotoNote, setPfPhotoNote] = useState("Auto-resized to 640x426 and saved on VPS disk");
  const [pfError, setPfError] = useState("");
  const [pfBusy, setPfBusy] = useState(false);

  const [activeQuote, setActiveQuote] = useState<AdminQuoteDTO | null>(null);
  const [qdStatus, setQdStatus] = useState<QuoteStatus>("QUOTE_STATUS_NEW");
  const [qdNotes, setQdNotes] = useState("");

  const [activeDealer, setActiveDealer] = useState<AdminDealerApplicationDTO | null>(null);
  const [ddStatus, setDdStatus] = useState<DealerStatus>("DEALER_STATUS_NEW");
  const [ddNotes, setDdNotes] = useState("");

  const [settingsBusy, setSettingsBusy] = useState(false);
  const [settingsError, setSettingsError] = useState("");

  const isAdmin = user?.role === "USER_ROLE_ADMIN";

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? "" : cur)), 2800);
  }, []);

  const loadWorkspace = useCallback(async () => {
    try {
      const [prodRes, quoteRes, dealerRes, settingsRes] = await Promise.all([
        fetchAdminProducts(),
        fetchAdminQuotes(),
        fetchAdminDealers(),
        fetchAdminSettings(),
      ]);
      setProducts(prodRes.products || []);
      setQuotes(quoteRes.quotes || []);
      setDealers(dealerRes.applications || []);
      setSettings(settingsRes);
    } catch (err) {
      if (err instanceof ApiClientError && err.code === "UNAUTHORIZED") {
        setUser(null);
      } else {
        showToast(err instanceof Error ? err.message : "Could not load workspace data");
      }
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((u) => {
        if (active) {
          setUser(u);
        }
      })
      .catch(() => {
        if (active) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setAuthChecking(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (user) {
      loadWorkspace();
    }
  }, [user, loadWorkspace]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginBusy(true);
    try {
      const res = await loginAdmin(loginUser.trim(), loginPass);
      setUser(res.user);
      setLoginPass("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleLogout() {
    await logoutAdmin().catch(() => {});
    setUser(null);
    setProducts([]);
    setQuotes([]);
    setDealers([]);
  }

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== "ALL" && p.category !== catFilter) {
        return false;
      }
      if (stockFilter !== "ALL" && p.stockStatus !== stockFilter) {
        return false;
      }
      if (q) {
        const hay = `${p.nameEn} ${p.nameHi} ${p.specText} ${p.slug}`.toLowerCase();
        if (!hay.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [products, catFilter, stockFilter, prodSearch]);

  const filteredQuotes = useMemo(
    () => quotes.filter((q) => quoteFilter === "ALL" || q.status === quoteFilter),
    [quotes, quoteFilter]
  );

  const filteredDealers = useMemo(
    () => dealers.filter((d) => dealerFilter === "ALL" || d.status === dealerFilter),
    [dealers, dealerFilter]
  );

  function openProductDrawer(existing: AdminProductDTO | null) {
    setEditingProduct(existing);
    setPfError("");
    setPfPendingPhoto(null);
    setPfPendingPdf(null);
    setPfSlug(existing?.slug || "");
    setPfNameEn(existing?.nameEn || "");
    setPfNameHi(existing?.nameHi || "");
    setPfActiveEn(existing?.activeEn || "");
    setPfActiveHi(existing?.activeHi || "");
    setPfSpec(existing?.specText || "");
    setPfCategory(existing?.category || "PRODUCT_CATEGORY_BIO_FERTILIZER");
    setPfStock(existing?.stockStatus || "STOCK_STATUS_IN_STOCK");
    setPfPhotoPreview(existing?.photoUrl || DEFAULT_SEED_PHOTO_URL);
    setPfUsingDefaultPhoto(existing ? existing.usingDefaultPhoto : true);
    setPfPdfName(existing?.specPdfName || "");
    setPfPhotoNote(
      existing && !existing.usingDefaultPhoto
        ? "Custom photo active on VPS disk"
        : "Auto-resized to 640x426 and saved on VPS disk"
    );

    if (existing && existing.variants.length > 0) {
      setPfVariants(
        existing.variants.map((v) => ({
          variantCode: v.variantCode,
          label: v.label,
          shortLabel: v.shortLabel,
          packGeometry: v.packGeometry,
          caseMoq: v.caseMoq,
          unitEn: v.unitEn,
          unitHi: v.unitHi,
          refPrice: v.internalRefPrice?.amount || "",
        }))
      );
    } else {
      setPfVariants([
        {
          variantCode: "500ml",
          label: "500 ml",
          shortLabel: "500ml",
          packGeometry: "PACK_GEOMETRY_BOTTLE",
          caseMoq: 20,
          unitEn: "pcs / case",
          unitHi: "पीस / केस",
          refPrice: "",
        },
      ]);
    }

    setPfDosages(
      CROPS.map((cr) => {
        const matched = existing?.dosages.find((d) => d.crop === cr.key);
        return {
          crop: cr.key,
          enabled: Boolean(matched),
          dosageEn: matched?.dosageEn || "250 ml / acre",
          dosageHi: matched?.dosageHi || "250 मि.ली. / एकड़",
        };
      })
    );
    if (!existing) {
      setPfDosages((prev) =>
        prev.map((d) => (d.crop === "CROP_TAG_SOYBEAN" ? { ...d, enabled: true } : d))
      );
    }
    setProductDrawerOpen(true);
  }

  async function handlePhotoInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    const localUrl = URL.createObjectURL(file);
    setPfPhotoPreview(localUrl);
    setPfPendingPhoto(file);
    setPfPhotoNote(`Selected: ${file.name} (uploads on save or immediately below)`);

    if (editingProduct) {
      setPfBusy(true);
      setPfError("");
      try {
        const res = await uploadProductPhotoFile(editingProduct.id, file);
        setPfPhotoPreview(res.photoUrl);
        setPfUsingDefaultPhoto(false);
        setPfPendingPhoto(null);
        setPfPhotoNote("Photo uploaded to VPS disk and live on public catalog");
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingProduct.id
              ? { ...p, photoUrl: res.photoUrl, thumbUrl: res.thumbUrl, usingDefaultPhoto: false }
              : p
          )
        );
        setEditingProduct((cur) =>
          cur ? { ...cur, photoUrl: res.photoUrl, thumbUrl: res.thumbUrl, usingDefaultPhoto: false } : cur
        );
        showToast("Product photo updated");
      } catch (err) {
        setPfError(err instanceof Error ? err.message : "Photo upload failed");
      } finally {
        setPfBusy(false);
      }
    }
  }

  async function handleResetPhoto() {
    if (!editingProduct) {
      return;
    }
    setPfBusy(true);
    setPfError("");
    try {
      const res = await resetProductPhotoToDefault(editingProduct.id);
      setPfPhotoPreview(res.photoUrl);
      setPfUsingDefaultPhoto(true);
      setPfPendingPhoto(null);
      setPfPhotoNote("Reverted to default seed studio photo");
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, photoUrl: res.photoUrl, thumbUrl: res.thumbUrl, usingDefaultPhoto: true }
            : p
        )
      );
      setEditingProduct((cur) =>
        cur ? { ...cur, photoUrl: res.photoUrl, thumbUrl: res.thumbUrl, usingDefaultPhoto: true } : cur
      );
      showToast("Photo reset to default");
    } catch (err) {
      setPfError(err instanceof Error ? err.message : "Could not reset photo");
    } finally {
      setPfBusy(false);
    }
  }

  async function handleProductSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPfError("");
    const enabledDosages = pfDosages
      .filter((d) => d.enabled)
      .map((d) => ({ crop: d.crop, dosageEn: d.dosageEn.trim(), dosageHi: d.dosageHi.trim() }));
    if (enabledDosages.length === 0) {
      setPfError("Select at least one MP crop dosage");
      return;
    }
    const slug = (pfSlug.trim() || slugify(pfNameEn)).toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setPfError("Slug must contain lowercase letters, numbers, and hyphens only");
      return;
    }

    setPfBusy(true);
    try {
      const saved = await saveAdminProduct(editingProduct?.id || null, {
        slug,
        category: pfCategory,
        stockStatus: pfStock,
        nameEn: pfNameEn.trim(),
        nameHi: pfNameHi.trim(),
        activeEn: pfActiveEn.trim(),
        activeHi: pfActiveHi.trim(),
        specText: pfSpec.trim(),
        variants: pfVariants.map((v) => ({
          variantCode: slugify(v.variantCode || v.shortLabel || v.label) || "pack",
          label: v.label.trim(),
          shortLabel: v.shortLabel.trim(),
          packGeometry: v.packGeometry,
          caseMoq: Math.max(1, Number(v.caseMoq) || 1),
          unitEn: v.unitEn.trim(),
          unitHi: v.unitHi.trim(),
          ...(v.refPrice.trim()
            ? { internalRefPrice: { amount: Number(v.refPrice).toFixed(2), currency: "CURRENCY_INR" as const } }
            : {}),
        })),
        dosages: enabledDosages,
      });

      if (pfPendingPhoto) {
        await uploadProductPhotoFile(saved.id, pfPendingPhoto);
      }
      if (pfPendingPdf) {
        await uploadProductSpecPdf(saved.id, pfPendingPdf);
      }

      await loadWorkspace();
      setProductDrawerOpen(false);
      showToast(editingProduct ? `Saved ${saved.nameEn}` : `Added ${saved.nameEn}`);
    } catch (err) {
      setPfError(err instanceof Error ? err.message : "Could not save formulation");
    } finally {
      setPfBusy(false);
    }
  }

  async function handleStockChange(productId: string, stockStatus: StockStatus) {
    try {
      await updateProductStock(productId, stockStatus);
      setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stockStatus } : p)));
      showToast("Stock status updated");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not update stock status");
    }
  }

  async function handleArchiveProduct() {
    if (!editingProduct) {
      return;
    }
    try {
      await archiveAdminProduct(editingProduct.id);
      await loadWorkspace();
      setProductDrawerOpen(false);
      showToast("Formulation archived");
    } catch (err) {
      setPfError(err instanceof Error ? err.message : "Could not archive formulation");
    }
  }

  async function handleSaveQuoteReview() {
    if (!activeQuote) {
      return;
    }
    try {
      const updated = await updateAdminQuote(activeQuote.refId, qdStatus, qdNotes);
      setQuotes((prev) => prev.map((q) => (q.refId === updated.refId ? updated : q)));
      setActiveQuote(null);
      showToast(`${updated.refId} updated to ${QUOTE_STATUS_LABELS[updated.status]}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not update quote");
    }
  }

  async function handleSaveDealerReview() {
    if (!activeDealer) {
      return;
    }
    try {
      const updated = await updateAdminDealer(activeDealer.refId, ddStatus, ddNotes);
      setDealers((prev) => prev.map((d) => (d.refId === updated.refId ? updated : d)));
      setActiveDealer(null);
      showToast(`${updated.refId} updated to ${DEALER_STATUS_LABELS[updated.status]}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not update wholesale inquiry record");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSettingsBusy(true);
    setSettingsError("");
    try {
      const updated = await updateAdminSettings(settings);
      setSettings(updated);
      showToast("Business settings saved");
    } catch (err) {
      setSettingsError(err instanceof Error ? err.message : "Could not save settings");
    } finally {
      setSettingsBusy(false);
    }
  }

  if (authChecking) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--ivory)" }}>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>Loading operations console</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--slate-deep)", padding: 20 }}>
        <div className="form-card" style={{ width: "min(400px, 100%)", padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <BrandMark className="w-10 h-10 shrink-0" variant="light" />
            <div>
              <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 500, margin: 0, lineHeight: 1.05, letterSpacing: "-0.02em" }}>RealAgri</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <span style={{ display: "inline-block", width: 10, height: 1.5, background: "var(--leaf)", borderRadius: 1 }} aria-hidden="true" />
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", color: "var(--gold-dark)" }}>Solutions</span>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>· /admin</span>
              </div>
            </div>
          </div>

          {IS_STATIC_PREVIEW && (
            <p
              style={{
                fontSize: 12.5,
                lineHeight: 1.5,
                color: "var(--muted)",
                background: "var(--ivory)",
                border: "1px solid var(--warm-line)",
                borderRadius: 8,
                padding: "9px 12px",
                margin: "0 0 14px",
              }}
            >
              Static preview mode · Sign in with admin / admin123 or staff / staff123. Changes stay local to this browser.
            </p>
          )}

          <form id="login-form" onSubmit={handleLogin}>
            {loginError && <div className="form-err">{loginError}</div>}
            <div className="field">
              <label htmlFor="adm-user">Username</label>
              <input
                id="adm-user"
                className="rap-input"
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="adm-pass">Password</label>
              <input
                id="adm-pass"
                className="rap-input"
                type="password"
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-leaf" disabled={loginBusy}>
              Sign in
            </button>
          </form>

          <div style={{ marginTop: 14, textAlign: "center" }}>
            <Link href="/" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "underline" }}>
              Back to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const newQuotesCount = quotes.filter((q) => q.status === "QUOTE_STATUS_NEW").length;
  const newDealersCount = dealers.filter((d) => d.status === "DEALER_STATUS_NEW").length;
  const totalQuoteCases = quotes.reduce((s, q) => s + q.totalCases, 0);
  const inStockCount = products.filter((p) => p.stockStatus === "STOCK_STATUS_IN_STOCK").length;
  const seasonalCount = products.filter((p) => p.stockStatus === "STOCK_STATUS_SEASONAL").length;

  return (
    <div className="adm-shell">
      <div
        className={`drawer-backdrop ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
      <aside className={`adm-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="adm-sb-head">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BrandMark className="w-8 h-8 shrink-0" variant="dark" />
            <div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.02em" }}>RealAgri</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                <span style={{ display: "inline-block", width: 9, height: 1.5, background: "#49A353", borderRadius: 1 }} aria-hidden="true" />
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", color: "var(--gold)" }}>Solutions</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--dark-muted)" }}>· /admin</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="adm-sb-nav" aria-label="Admin sections">
          <button
            type="button"
            className={`adm-sb-link ${tab === "catalog" ? "active" : ""}`}
            onClick={() => { setTab("catalog"); setSidebarOpen(false); }}
          >
            <BoxIcon className="w-4 h-4" />
            <span>Product catalog</span>
            <span className="adm-sb-cnt">{products.length}</span>
          </button>
          <button
            type="button"
            className={`adm-sb-link ${tab === "quotes" ? "active" : ""}`}
            onClick={() => { setTab("quotes"); setSidebarOpen(false); }}
          >
            <FileIcon className="w-4 h-4" />
            <span>Bulk quotes</span>
            <span className="adm-sb-cnt">{newQuotesCount}</span>
          </button>
          <button
            type="button"
            className={`adm-sb-link ${tab === "dealers" ? "active" : ""}`}
            onClick={() => { setTab("dealers"); setSidebarOpen(false); }}
          >
            <UsersIcon className="w-4 h-4" />
            <span>Wholesale inquiries</span>
            <span className="adm-sb-cnt">{newDealersCount}</span>
          </button>
          <button
            type="button"
            className={`adm-sb-link ${tab === "settings" ? "active" : ""}`}
            onClick={() => { setTab("settings"); setSidebarOpen(false); }}
          >
            <SettingsIcon className="w-4 h-4" />
            <span>Business settings</span>
          </button>
        </nav>

        <div className="adm-sb-foot">
          <div style={{ fontSize: 12, color: "var(--dark-muted)" }}>
            Signed in as <strong style={{ color: "var(--dark-ink)", fontWeight: 500 }}>{user.displayName}</strong>
          </div>
          <Link href="/" className="btn-dark-sec" style={{ padding: "8px 12px", fontSize: 13 }}>
            <ExternalLinkIcon className="w-3.5 h-3.5" />
            <span>Open public site</span>
          </Link>
          <button type="button" className="btn-dark-sec" style={{ padding: "8px 12px", fontSize: 13 }} onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              id="btn-menu-toggle"
              className="icon-square-btn adm-menu-btn"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Menu"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 500, margin: 0 }}>
              {tab === "catalog"
                ? "Product catalog"
                : tab === "quotes"
                  ? "Bulk quotes"
                  : tab === "dealers"
                    ? "Wholesale inquiries"
                    : "Business settings"}
            </h1>
            <span className="role-badge">{isAdmin ? "ADMIN" : "STAFF"}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {tab === "catalog" && (
              <>
                <input
                  className="rap-input"
                  style={{ width: 170 }}
                  placeholder="Search SKUs"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                />
                {isAdmin && (
                  <button
                    type="button"
                    id="btn-add-product"
                    className="btn-leaf"
                    style={{ width: "auto", padding: "8px 14px", whiteSpace: "nowrap" }}
                    onClick={() => openProductDrawer(null)}
                  >
                    + Add formulation
                  </button>
                )}
              </>
            )}
            {tab === "quotes" && (
              <a
                href="/api/v1/admin/quotes/export.csv"
                className="btn-ghost"
                style={{ whiteSpace: "nowrap" }}
              >
                Export CSV
              </a>
            )}
          </div>
        </header>

        <main className="adm-content">
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">Active SKUs</div>
              <div className="kpi-val" id="kpi-skus">{products.length}</div>
              <div className="kpi-sub">{inStockCount} in stock · {seasonalCount} seasonal</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">New bulk quotes</div>
              <div className="kpi-val">{newQuotesCount}</div>
              <div className="kpi-sub">{totalQuoteCases} cases · {quotes.length} total</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Wholesale inquiries</div>
              <div className="kpi-val">{newDealersCount}</div>
              <div className="kpi-sub">{dealers.length} total inquiries</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Dispatch desk</div>
              <div className="kpi-val" style={{ fontSize: 16 }}>{settings.callNumber}</div>
              <div className="kpi-sub" id="kpi-banner-sub">Banner: {settings.bannerEnabled ? "Active" : "Off"}</div>
            </div>
          </div>

          {tab === "catalog" && (
            <div className="adm-card">
              <div style={{ padding: 12, borderBottom: "1px solid var(--warm-line)", display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between" }}>
                <div className="pill-scroll">
                  <button type="button" className={`cat-pill ${catFilter === "ALL" ? "active" : ""}`} onClick={() => setCatFilter("ALL")}>
                    All ({products.length})
                  </button>
                  {CATEGORIES.map((c) => (
                    <button key={c.key} type="button" className={`cat-pill ${catFilter === c.key ? "active" : ""}`} onClick={() => setCatFilter(c.key)}>
                      {c.en} ({products.filter((p) => p.category === c.key).length})
                    </button>
                  ))}
                </div>
                <select
                  className="rap-select"
                  style={{ width: "auto" }}
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value as StockStatus | "ALL")}
                >
                  <option value="ALL">All stock states</option>
                  <option value="STOCK_STATUS_IN_STOCK">In stock</option>
                  <option value="STOCK_STATUS_SEASONAL">Seasonal</option>
                  <option value="STOCK_STATUS_OUT_OF_STOCK">Out of stock</option>
                  <option value="STOCK_STATUS_ARCHIVED">Archived</option>
                </select>
              </div>

              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Formulation (EN / हिंदी)</th>
                    <th>Category &amp; crops</th>
                    <th>Pack variants &amp; MOQ</th>
                    <th>Stock status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="catalog-tbody">
                  {filteredProducts.map((p) => {
                    const minMoq = p.variants.length ? Math.min(...p.variants.map((v) => v.caseMoq)) : 0;
                    return (
                      <tr key={p.id}>
                        <td className="no-label">
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div className="pack-thumb">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={p.thumbUrl} alt={p.nameEn} />
                            </div>
                            <div>
                              <div style={{ fontWeight: 500 }}>{p.nameEn}</div>
                              <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{p.nameHi}</div>
                              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--gold-dark)" }}>
                                {p.specText}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td data-label="Category">
                          <div>
                            <div style={{ fontSize: 13, marginBottom: 4 }}>{catLabel(p.category, "en")}</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                              {p.dosages.map((d) => (
                                <span
                                  key={d.crop}
                                  style={{
                                    fontSize: 11.5,
                                    padding: "1px 7px",
                                    borderRadius: 999,
                                    border: "1px solid var(--warm-line)",
                                    background: "var(--ivory)",
                                  }}
                                >
                                  {cropLabel(d.crop, "en")}
                                </span>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td data-label="Packs & MOQ" className="tabular">
                          <div>
                            <div style={{ fontWeight: 500 }}>{p.variants.map((v) => v.label).join(", ")}</div>
                            <div style={{ fontSize: 12, color: "var(--muted)" }}>
                              {p.variants.length} packs · MOQ from {minMoq}
                            </div>
                          </div>
                        </td>
                        <td data-label="Stock">
                          <select
                            className="rap-select"
                            style={{ width: "auto" }}
                            value={p.stockStatus}
                            disabled={!isAdmin}
                            onChange={(e) => handleStockChange(p.id, e.target.value as StockStatus)}
                          >
                            <option value="STOCK_STATUS_IN_STOCK">In stock</option>
                            <option value="STOCK_STATUS_SEASONAL">Seasonal</option>
                            <option value="STOCK_STATUS_OUT_OF_STOCK">Out of stock</option>
                            <option value="STOCK_STATUS_ARCHIVED">Archived</option>
                          </select>
                        </td>
                        <td data-label="Action">
                          <button
                            type="button"
                            className="btn-ghost"
                            data-edit-prod={p.id}
                            disabled={!isAdmin}
                            onClick={() => openProductDrawer(p)}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {tab === "quotes" && (
            <div className="adm-card">
              <div style={{ padding: 12, borderBottom: "1px solid var(--warm-line)" }}>
                <div className="pill-scroll">
                  <button type="button" className={`cat-pill ${quoteFilter === "ALL" ? "active" : ""}`} onClick={() => setQuoteFilter("ALL")}>
                    All ({quotes.length})
                  </button>
                  {(Object.keys(QUOTE_STATUS_LABELS) as QuoteStatus[]).map((st) => (
                    <button key={st} type="button" className={`cat-pill ${quoteFilter === st ? "active" : ""}`} onClick={() => setQuoteFilter(st)}>
                      {QUOTE_STATUS_LABELS[st]} ({quotes.filter((q) => q.status === st).length})
                    </button>
                  ))}
                </div>
              </div>
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Reference &amp; date</th>
                    <th>Firm &amp; buyer</th>
                    <th>District / tehsil</th>
                    <th>Cases / units</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="quotes-tbody">
                  {filteredQuotes.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ color: "var(--muted)", textAlign: "center", padding: 28 }}>
                        No bulk quotes recorded yet
                      </td>
                    </tr>
                  ) : (
                    filteredQuotes.map((q) => (
                      <tr key={q.refId}>
                        <td className="no-label tabular">
                          <div style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>{q.refId}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>{formatShortDate(q.createdAt)}</div>
                        </td>
                        <td data-label="Firm">
                          <div style={{ fontWeight: 500 }}>{q.firmName}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>{q.contactName}</div>
                        </td>
                        <td data-label="Location">{q.tehsil}, {q.district}</td>
                        <td data-label="Volume" className="tabular">{q.totalCases} cases · {q.totalUnits} units</td>
                        <td data-label="Status">{QUOTE_STATUS_LABELS[q.status]}</td>
                        <td data-label="Action">
                          <button
                            type="button"
                            className="btn-ghost"
                            data-open-quote={q.refId}
                            onClick={() => {
                              setActiveQuote(q);
                              setQdStatus(q.status);
                              setQdNotes(q.internalNotes || "");
                            }}
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === "dealers" && (
            <div className="adm-card">
              <div style={{ padding: 12, borderBottom: "1px solid var(--warm-line)" }}>
                <div className="pill-scroll">
                  <button type="button" className={`cat-pill ${dealerFilter === "ALL" ? "active" : ""}`} onClick={() => setDealerFilter("ALL")}>
                    All ({dealers.length})
                  </button>
                  {(Object.keys(DEALER_STATUS_LABELS) as DealerStatus[]).map((st) => (
                    <button key={st} type="button" className={`cat-pill ${dealerFilter === st ? "active" : ""}`} onClick={() => setDealerFilter(st)}>
                      {DEALER_STATUS_LABELS[st]} ({dealers.filter((d) => d.status === st).length})
                    </button>
                  ))}
                </div>
              </div>
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Reference &amp; date</th>
                    <th>Name</th>
                    <th>Location</th>
                    <th>WhatsApp / phone</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="dealers-tbody">
                  {filteredDealers.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ color: "var(--muted)", textAlign: "center", padding: 28 }}>
                        No wholesale inquiries recorded yet
                      </td>
                    </tr>
                  ) : (
                    filteredDealers.map((d) => (
                      <tr key={d.refId}>
                        <td className="no-label tabular">
                          <div style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>{d.refId}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>{formatShortDate(d.createdAt)}</div>
                        </td>
                        <td data-label="Name" style={{ fontWeight: 500 }}>{d.applicantName}</td>
                        <td data-label="Location">{d.location}</td>
                        <td data-label="WhatsApp" className="tabular">{d.whatsappPhone}</td>
                        <td data-label="Status">{DEALER_STATUS_LABELS[d.status]}</td>
                        <td data-label="Action">
                          <button
                            type="button"
                            className="btn-ghost"
                            data-open-dealer={d.refId}
                            onClick={() => {
                              setActiveDealer(d);
                              setDdStatus(d.status);
                              setDdNotes(d.internalNotes || "");
                            }}
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === "settings" && (
            <form className="form-card" onSubmit={handleSaveSettings}>
              {!isAdmin && (
                <div className="privacy-box" style={{ marginTop: 0, marginBottom: 16 }}>
                  STAFF role has read-only access to business settings and catalog mutations.
                </div>
              )}
              {settingsError && <div className="form-err">{settingsError}</div>}

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <div className="field">
                  <label htmlFor="set-wa">WhatsApp number (digits with country code)</label>
                  <input id="set-wa" className="rap-input tabular" value={settings.whatsappNumber} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="set-call">Display call number</label>
                  <input id="set-call" className="rap-input tabular" value={settings.callNumber} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, callNumber: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <div className="field">
                  <label htmlFor="set-hours-en">Dispatch hours (EN)</label>
                  <input id="set-hours-en" className="rap-input" value={settings.hoursEn} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, hoursEn: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="set-hours-hi">Dispatch hours (हिंदी)</label>
                  <input id="set-hours-hi" className="rap-input" value={settings.hoursHi} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, hoursHi: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <div className="field">
                  <label htmlFor="set-addr-en">Address (EN)</label>
                  <input id="set-addr-en" className="rap-input" value={settings.addressEn} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, addressEn: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="set-addr-hi">Address (हिंदी)</label>
                  <input id="set-addr-hi" className="rap-input" value={settings.addressHi} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, addressHi: e.target.value })} />
                </div>
              </div>

              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "8px 0 12px", fontSize: 13.5, fontWeight: 500 }}>
                <input
                  id="set-banner-on"
                  type="checkbox"
                  checked={settings.bannerEnabled}
                  disabled={!isAdmin}
                  onChange={(e) => setSettings({ ...settings, bannerEnabled: e.target.checked })}
                />
                <span>Show seasonal announcement banner on public website</span>
              </label>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <div className="field">
                  <label htmlFor="set-banner-en">Banner text (EN)</label>
                  <input id="set-banner-en" className="rap-input" value={settings.bannerEn} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, bannerEn: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="set-banner-hi">Banner text (हिंदी)</label>
                  <input id="set-banner-hi" className="rap-input" value={settings.bannerHi} disabled={!isAdmin} onChange={(e) => setSettings({ ...settings, bannerHi: e.target.value })} />
                </div>
              </div>

              <button id="btn-save-settings" type="submit" className="btn-leaf" style={{ width: "auto", padding: "10px 20px" }} disabled={!isAdmin || settingsBusy}>
                Save settings
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Product Editor Drawer */}
      <div className={`drawer-backdrop ${productDrawerOpen ? "open" : ""}`} onClick={() => setProductDrawerOpen(false)} aria-hidden="true" />
      <aside className={`drawer-panel ${productDrawerOpen ? "open" : ""}`} style={{ width: "min(560px, 100vw)" }} aria-label="Edit formulation">
        <div className="drawer-head">
          <div>
            <h3>{editingProduct ? "Edit formulation" : "Add formulation"}</h3>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--gold-dark)" }}>
              {editingProduct ? `ID: ${editingProduct.id} · Live sync` : "Saves to MySQL and syncs immediately"}
            </span>
          </div>
          <button type="button" className="icon-square-btn" onClick={() => setProductDrawerOpen(false)}>
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <form id="product-form" onSubmit={handleProductSubmit} style={{ display: "contents" }}>
          <div className="drawer-body">
            {pfError && <div className="form-err">{pfError}</div>}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="field">
                <label htmlFor="pf-name-en">Name (EN)</label>
                <input id="pf-name-en" className="rap-input" value={pfNameEn} onChange={(e) => setPfNameEn(e.target.value)} required />
              </div>
              <div className="field">
                <label htmlFor="pf-name-hi">Name (हिंदी)</label>
                <input id="pf-name-hi" className="rap-input" value={pfNameHi} onChange={(e) => setPfNameHi(e.target.value)} required />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="field">
                <label htmlFor="pf-active-en">Active / composition (EN)</label>
                <input id="pf-active-en" className="rap-input" value={pfActiveEn} onChange={(e) => setPfActiveEn(e.target.value)} required />
              </div>
              <div className="field">
                <label htmlFor="pf-active-hi">Active / composition (हिंदी)</label>
                <input id="pf-active-hi" className="rap-input" value={pfActiveHi} onChange={(e) => setPfActiveHi(e.target.value)} required />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="field">
                <label htmlFor="pf-cat">Product line</label>
                <select id="pf-cat" className="rap-select" value={pfCategory} onChange={(e) => setPfCategory(e.target.value as ProductCategory)}>
                  {CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>{c.en}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="pf-stock">Stock status</label>
                <select id="pf-stock" className="rap-select" value={pfStock} onChange={(e) => setPfStock(e.target.value as StockStatus)}>
                  <option value="STOCK_STATUS_IN_STOCK">In stock</option>
                  <option value="STOCK_STATUS_SEASONAL">Seasonal</option>
                  <option value="STOCK_STATUS_OUT_OF_STOCK">Out of stock</option>
                  <option value="STOCK_STATUS_ARCHIVED">Archived</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="field">
                <label htmlFor="pf-spec">Formulation spec / grade</label>
                <input id="pf-spec" className="rap-input" value={pfSpec} onChange={(e) => setPfSpec(e.target.value)} required />
              </div>
              <div className="field">
                <label htmlFor="pf-slug">Slug (lowercase-hyphens)</label>
                <input id="pf-slug" className="rap-input tabular" value={pfSlug} onChange={(e) => setPfSlug(e.target.value)} placeholder="auto-from-name" disabled={Boolean(editingProduct)} />
              </div>
            </div>

            <div className="field" style={{ border: "1px solid var(--warm-line)", borderRadius: 8, padding: 12, background: "var(--ivory)" }}>
              <label htmlFor="pf-photo" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <UploadIcon className="w-4 h-4" />
                <span>Product photo (raw unbranded material)</span>
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  id="pf-photo-preview"
                  src={pfPhotoPreview}
                  alt="Product photo preview"
                  style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 6, border: "1px solid var(--warm-line)", background: "var(--card)" }}
                />
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  <input id="pf-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoInputChange} />
                  <span style={{ fontSize: 11.5, color: "var(--muted)" }}>{pfPhotoNote}</span>
                  {editingProduct && !pfUsingDefaultPhoto && (
                    <button
                      type="button"
                      id="btn-reset-photo"
                      className="btn-ghost"
                      style={{ width: "fit-content", padding: "5px 10px", fontSize: 12 }}
                      onClick={handleResetPhoto}
                    >
                      Reset to default photo
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="field">
              <label htmlFor="pf-pdf">Technical spec PDF (optional)</label>
              <input id="pf-pdf" type="file" accept=".pdf,application/pdf" onChange={(e) => setPfPendingPdf(e.target.files?.[0] || null)} />
              <span style={{ fontSize: 11.5, color: "var(--muted)" }}>
                {pfPendingPdf ? pfPendingPdf.name : pfPdfName ? `Attached: ${pfPdfName}` : "No PDF attached"}
              </span>
            </div>

            <div className="field">
              <label>MP crops &amp; dosage per acre</label>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {pfDosages.map((d, idx) => (
                  <div key={d.crop} style={{ display: "grid", gridTemplateColumns: "92px 1fr 1fr", gap: 8, alignItems: "center" }}>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                      <input
                        type="checkbox"
                        checked={d.enabled}
                        onChange={(e) => setPfDosages((prev) => prev.map((x, i) => (i === idx ? { ...x, enabled: e.target.checked } : x)))}
                      />
                      <span>{cropLabel(d.crop, "en")}</span>
                    </label>
                    <input
                      className="rap-input"
                      value={d.dosageEn}
                      onChange={(e) => setPfDosages((prev) => prev.map((x, i) => (i === idx ? { ...x, dosageEn: e.target.value } : x)))}
                    />
                    <input
                      className="rap-input"
                      value={d.dosageHi}
                      onChange={(e) => setPfDosages((prev) => prev.map((x, i) => (i === idx ? { ...x, dosageHi: e.target.value } : x)))}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <label>Pack variants (Case MOQ &amp; internal ref)</label>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>Prices are hidden on the public website</div>
                </div>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: "5px 10px", fontSize: 12 }}
                  onClick={() =>
                    setPfVariants((prev) => [
                      ...prev,
                      {
                        variantCode: `pack-${prev.length + 1}`,
                        label: "1 L",
                        shortLabel: "1L",
                        packGeometry: "PACK_GEOMETRY_BOTTLE",
                        caseMoq: 12,
                        unitEn: "pcs / case",
                        unitHi: "पीस / केस",
                        refPrice: "",
                      },
                    ])
                  }
                >
                  + Add pack
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }} id="pf-variants-wrap">
                {pfVariants.map((v, idx) => (
                  <div
                    key={`${idx}-${v.variantCode}`}
                    data-vidx={idx}
                    style={{
                      border: "1px solid var(--warm-line)",
                      borderRadius: 8,
                      padding: 10,
                      background: "var(--ivory)",
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 76px 90px auto",
                      gap: 6,
                      alignItems: "center",
                    }}
                  >
                    <input className="rap-input" value={v.label} placeholder="Label" onChange={(e) => setPfVariants((p) => p.map((x, i) => (i === idx ? { ...x, label: e.target.value, shortLabel: e.target.value.replace(/\s+/g, "").slice(0, 12) } : x)))} />
                    <select className="rap-select" value={v.packGeometry} onChange={(e) => setPfVariants((p) => p.map((x, i) => (i === idx ? { ...x, packGeometry: e.target.value as PackGeometry } : x)))}>
                      {PACK_GEOMETRIES.map((g) => (
                        <option key={g.value} value={g.value}>{g.label}</option>
                      ))}
                    </select>
                    <input className="rap-input tabular" type="number" min={1} data-vf="moq" value={v.caseMoq} onChange={(e) => setPfVariants((p) => p.map((x, i) => (i === idx ? { ...x, caseMoq: Number(e.target.value) } : x)))} />
                    <input className="rap-input tabular" type="number" step="0.01" placeholder="Ref ₹" value={v.refPrice} onChange={(e) => setPfVariants((p) => p.map((x, i) => (i === idx ? { ...x, refPrice: e.target.value } : x)))} />
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ padding: "6px 8px", fontSize: 12 }}
                      disabled={pfVariants.length <= 1}
                      onClick={() => setPfVariants((p) => p.filter((_, i) => i !== idx))}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="drawer-foot">
            <div>
              {editingProduct && (
                <button type="button" className="btn-ghost" style={{ color: "var(--danger)", borderColor: "var(--danger-line)" }} onClick={handleArchiveProduct}>
                  Archive SKU
                </button>
              )}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn-ghost" onClick={() => setProductDrawerOpen(false)}>
                Cancel
              </button>
              <button id="btn-save-product" type="submit" className="btn-leaf" style={{ width: "auto", padding: "9px 16px" }} disabled={pfBusy}>
                Save formulation
              </button>
            </div>
          </div>
        </form>
      </aside>

      {/* Quote Detail Drawer */}
      <div className={`drawer-backdrop ${activeQuote ? "open" : ""}`} onClick={() => setActiveQuote(null)} aria-hidden="true" />
      <aside className={`drawer-panel ${activeQuote ? "open" : ""}`} aria-label="Quote details">
        {activeQuote && (
          <>
            <div className="drawer-head">
              <div>
                <h3 className="tabular">{activeQuote.refId}</h3>
                <span style={{ fontSize: 12.5, color: "var(--gold-dark)" }}>
                  {activeQuote.firmName} · {activeQuote.tehsil}, {activeQuote.district}
                </span>
              </div>
              <button type="button" className="icon-square-btn" onClick={() => setActiveQuote(null)}>
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="drawer-body">
              <div style={{ border: "1px solid var(--warm-line)", borderRadius: 8, padding: 12, background: "var(--ivory)", marginBottom: 14, fontSize: 13 }}>
                <div><strong>Contact:</strong> {activeQuote.contactName}</div>
                <div className="tabular"><strong>Phone:</strong> {activeQuote.phone}</div>
                <div><strong>Volume:</strong> {activeQuote.totalCases} cases · {activeQuote.totalUnits} units</div>
                {activeQuote.buyerNotes && <div><strong>Buyer note:</strong> {activeQuote.buyerNotes}</div>}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                {activeQuote.items.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, borderBottom: "1px solid var(--warm-line)", paddingBottom: 6 }}>
                    <span>{item.productNameEn} ({item.variantLabel})</span>
                    <span className="tabular">{item.cases} cases / {item.units} units</span>
                  </div>
                ))}
              </div>

              <div className="field">
                <label>Quote status</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {(Object.keys(QUOTE_STATUS_LABELS) as QuoteStatus[]).map((st) => (
                    <button key={st} type="button" data-qwf={st} className={`cat-pill ${qdStatus === st ? "active" : ""}`} onClick={() => setQdStatus(st)}>
                      {QUOTE_STATUS_LABELS[st]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="qd-notes">Internal notes</label>
                <textarea id="qd-notes" className="rap-textarea" rows={3} value={qdNotes} onChange={(e) => setQdNotes(e.target.value)} />
              </div>
            </div>
            <div className="drawer-foot">
              <a id="qd-wa-link" href={activeQuote.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
              <button id="btn-save-quote-notes" type="button" className="btn-leaf" style={{ width: "auto", padding: "9px 16px" }} onClick={handleSaveQuoteReview}>
                Save review
              </button>
            </div>
          </>
        )}
      </aside>

      {/* Dealer Detail Drawer */}
      <div className={`drawer-backdrop ${activeDealer ? "open" : ""}`} onClick={() => setActiveDealer(null)} aria-hidden="true" />
      <aside className={`drawer-panel ${activeDealer ? "open" : ""}`} aria-label="Wholesale inquiry details">
        {activeDealer && (
          <>
            <div className="drawer-head">
              <div>
                <h3 className="tabular">{activeDealer.refId}</h3>
                <span style={{ fontSize: 12.5, color: "var(--gold-dark)" }}>
                  {activeDealer.applicantName} · {activeDealer.location}
                </span>
              </div>
              <button type="button" className="icon-square-btn" onClick={() => setActiveDealer(null)}>
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="drawer-body">
              <div style={{ border: "1px solid var(--warm-line)", borderRadius: 8, padding: 12, background: "var(--ivory)", marginBottom: 14, fontSize: 13 }}>
                <div><strong>Name:</strong> {activeDealer.applicantName}</div>
                <div><strong>Location:</strong> {activeDealer.location}</div>
                <div><strong>Submitted:</strong> {formatShortDate(activeDealer.createdAt)}</div>
              </div>
              <div className="field">
                <label htmlFor="dd-phone">WhatsApp / phone</label>
                <input id="dd-phone" className="rap-input tabular" value={activeDealer.whatsappPhone} readOnly />
              </div>
              <div className="field">
                <label>Inquiry status</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {(Object.keys(DEALER_STATUS_LABELS) as DealerStatus[]).map((st) => (
                    <button key={st} type="button" data-dwf={st} className={`cat-pill ${ddStatus === st ? "active" : ""}`} onClick={() => setDdStatus(st)}>
                      {DEALER_STATUS_LABELS[st]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="dd-notes">Internal follow-up notes</label>
                <textarea id="dd-notes" className="rap-textarea" rows={3} value={ddNotes} onChange={(e) => setDdNotes(e.target.value)} />
              </div>
            </div>
            <div className="drawer-foot">
              <a id="dd-wa-link" href={activeDealer.directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
              <button id="btn-save-dealer-notes" type="button" className="btn-leaf" style={{ width: "auto", padding: "9px 16px" }} onClick={handleSaveDealerReview}>
                Save review
              </button>
            </div>
          </>
        )}
      </aside>

      {toast && <div className="adm-toast">{toast}</div>}
    </div>
  );
}
