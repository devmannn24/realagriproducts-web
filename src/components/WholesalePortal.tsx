"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ApiClientError,
  fetchPublicProducts,
  fetchPublicSettings,
  submitDealerInquiry,
  submitQuote,
} from "@/lib/api";
import { CATEGORIES, CROPS, MP_DISTRICTS, catLabel, cropLabel } from "@/lib/constants";
import { I18N } from "@/lib/i18n";
import type {
  BusinessSettingsDTO,
  CropTag,
  DealerApplicationResponseDTO,
  Lang,
  ProductCategory,
  PublicProductDTO,
  PublicVariantDTO,
  QuoteResponseDTO,
} from "@/lib/types";
import {
  CatalogAmbientBackdrop,
  DealerAmbientBackdrop,
  FooterAmbientBackdrop,
  HeroBreezeBack,
  HeroBreezeFront,
} from "./AmbientBackdrop";
import { EmptyCrateSvg } from "./EmptyCrateSvg";
import { HeroSceneSvg } from "./HeroSceneSvg";
import {
  BoxIcon,
  BrandMark,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  FileIcon,
  GridIcon,
  PhoneIcon,
  SearchIcon,
  SliderIcon,
  WhatsAppIcon,
} from "./Icons";

interface BasketItem {
  key: string;
  productId: string;
  variantCode: string;
  cases: number;
}

const DEFAULT_SETTINGS: BusinessSettingsDTO = {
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

function makeIdempKey(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function WholesalePortal() {
  const [lang, setLang] = useState<Lang>("en");
  const [products, setProducts] = useState<PublicProductDTO[]>([]);
  const [settings, setSettings] = useState<BusinessSettingsDTO>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [category, setCategory] = useState<ProductCategory | "ALL">("ALL");
  const [crop, setCrop] = useState<CropTag | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"slider" | "grid">("slider");
  const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>({});
  const [slideIndex, setSlideIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBreezeBackRef = useRef<HTMLDivElement | null>(null);
  const heroBreezeFrontRef = useRef<HTMLDivElement | null>(null);
  const heroParallaxRef = useRef<HTMLDivElement | null>(null);
  const dealerSectionRef = useRef<HTMLElement | null>(null);
  const syncAmbientRef = useRef<() => void>(() => {});

  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [quoteIdempKey, setQuoteIdempKey] = useState(() => makeIdempKey("q"));
  const [qFirm, setQFirm] = useState("");
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qDistrict, setQDistrict] = useState("Indore");
  const [qTehsil, setQTehsil] = useState("");
  const [qNotes, setQNotes] = useState("");
  const [qSubmitting, setQSubmitting] = useState(false);
  const [qError, setQError] = useState("");
  const [qResult, setQResult] = useState<QuoteResponseDTO | null>(null);
  const [qCopied, setQCopied] = useState(false);

  const [dealerIdempKey, setDealerIdempKey] = useState(() => makeIdempKey("d"));
  const [dName, setDName] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dLocation, setDLocation] = useState("");
  const [dSubmitting, setDSubmitting] = useState(false);
  const [dError, setDError] = useState("");
  const [dResult, setDResult] = useState<DealerApplicationResponseDTO | null>(null);
  const [dCopied, setDCopied] = useState(false);

  const t = (key: string) => I18N[lang][key] || key;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    const breezeBack = heroBreezeBackRef.current;
    const breezeFront = heroBreezeFrontRef.current;
    const parallaxEl = heroParallaxRef.current;
    const dealerEl = dealerSectionRef.current;
    const ivoryContours = document.querySelectorAll<HTMLElement>(".ivory-contours");

    const prefersReduced = () =>
      document.documentElement.dataset.motion !== "force" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let heroHeight = heroEl ? Math.max(heroEl.offsetHeight, 1) : 640;
    let ptrX = 0;
    let ptrY = 0;
    let rafId = 0;
    let orientTimer = 0;

    function measureHero() {
      if (heroEl) {
        heroHeight = Math.max(heroEl.offsetHeight, 1);
      }
    }

    function updateScrollProgress() {
      const bar = scrollProgressRef.current;
      if (!bar || prefersReduced()) {
        return;
      }
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    function syncParallax() {
      const reduced = prefersReduced();
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      if (parallaxEl) {
        if (reduced) {
          parallaxEl.style.transform = "";
        } else {
          const progress = Math.min(Math.max(scrollY / Math.max(heroHeight, 1), 0), 1);
          const scrollShiftY = progress * 22;
          parallaxEl.style.transform = `translate3d(${ptrX.toFixed(2)}px, ${(scrollShiftY + ptrY).toFixed(2)}px, 0) scale(1.06)`;
        }
      }
      if (ivoryContours.length) {
        if (reduced) {
          ivoryContours.forEach((el) => el.style.setProperty("--ivory-drift", "0px"));
        } else {
          const docMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
          const docProgress = Math.min(Math.max(scrollY / docMax, 0), 1);
          const drift = `${(-14 + docProgress * 28).toFixed(2)}px`;
          ivoryContours.forEach((el) => el.style.setProperty("--ivory-drift", drift));
        }
      }
    }

    function syncAll() {
      measureHero();
      updateScrollProgress();
      syncParallax();
    }

    syncAmbientRef.current = syncAll;

    function setWindVars(el: HTMLDivElement | null, x: number, y: number) {
      if (!el) {
        return;
      }
      el.style.setProperty("--wx", `${x.toFixed(1)}px`);
      el.style.setProperty("--wy", `${y.toFixed(1)}px`);
    }

    function scheduleSync() {
      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScrollProgress();
        syncParallax();
      });
    }

    function handleResize() {
      measureHero();
      scheduleSync();
    }

    function handleOrientationChange() {
      window.clearTimeout(orientTimer);
      orientTimer = window.setTimeout(() => {
        syncAll();
      }, 120);
    }

    function handlePointerMove(e: PointerEvent) {
      if (!heroEl || prefersReduced()) {
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      setWindVars(breezeBack, nx * 12, ny * 6);
      setWindVars(breezeFront, nx * 20, ny * 9);
      ptrX = -nx * 8;
      ptrY = -ny * 6;
      syncParallax();
    }

    function handlePointerLeave() {
      setWindVars(breezeBack, 0, 0);
      setWindVars(breezeFront, 0, 0);
      ptrX = 0;
      ptrY = 0;
      syncParallax();
    }

    let io: IntersectionObserver | null = null;
    if (dealerEl) {
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting || (entry.rootBounds && entry.rootBounds.height === 0)) {
                dealerEl.classList.add("is-inview");
                io?.disconnect();
                break;
              }
            }
          },
          { threshold: 0.08 }
        );
        io.observe(dealerEl);
      } else {
        dealerEl.classList.add("is-inview");
      }
    }

    let ro: ResizeObserver | null = null;
    if ("ResizeObserver" in window && heroEl) {
      ro = new ResizeObserver(() => {
        measureHero();
        syncParallax();
      });
      ro.observe(heroEl);
    }

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleOrientationChange);

    if (finePointer && heroEl) {
      heroEl.addEventListener("pointermove", handlePointerMove, { passive: true });
      heroEl.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    syncAll();
    const mountRaf = window.requestAnimationFrame(syncAll);

    return () => {
      window.cancelAnimationFrame(mountRaf);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(orientTimer);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      if (finePointer && heroEl) {
        heroEl.removeEventListener("pointermove", handlePointerMove);
        heroEl.removeEventListener("pointerleave", handlePointerLeave);
      }
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  function handleEnableMotion() {
    document.documentElement.dataset.motion = "force";
    syncAmbientRef.current();
    const targets = document.querySelectorAll<HTMLElement>(
      ".hero-copy .hero-eyebrow, .hero-copy .hero-title, .hero-copy .hero-product-lines, .hero-copy .hero-desc, .hero-copy .hero-ctas, .hero-caption-strip"
    );
    targets.forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
    window.requestAnimationFrame(() => {
      syncAmbientRef.current();
    });
  }

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [prodRes, settingsRes] = await Promise.all([
          fetchPublicProducts(),
          fetchPublicSettings(),
        ]);
        if (!active) {
          return;
        }
        setProducts(prodRes.products || []);
        setSettings(settingsRes);
        const initialVariants: Record<string, string> = {};
        for (const p of prodRes.products || []) {
          if (p.variants.length > 0) {
            initialVariants[p.id] = p.variants[0].variantCode;
          }
        }
        setSelectedVariant(initialVariants);
        setLoadError("");
      } catch (err) {
        if (!active) {
          return;
        }
        setLoadError(err instanceof Error ? err.message : "Could not load catalog");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "ALL" && p.category !== category) {
        return false;
      }
      if (crop !== "ALL" && !p.dosages.some((d) => d.crop === crop)) {
        return false;
      }
      if (q) {
        const hay = `${p.nameEn} ${p.nameHi} ${p.activeEn} ${p.activeHi} ${p.specText}`.toLowerCase();
        if (!hay.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [products, category, crop, search]);

  useEffect(() => {
    setSlideIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [category, crop, search, viewMode]);

  const productById = useMemo(() => {
    const map = new Map<string, PublicProductDTO>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const totalCases = basket.reduce((sum, item) => sum + item.cases, 0);
  const totalUnits = basket.reduce((sum, item) => {
    const p = productById.get(item.productId);
    const v = p?.variants.find((x) => x.variantCode === item.variantCode);
    return sum + item.cases * (v?.caseMoq || 1);
  }, 0);

  const directWaUrl = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello Real Agri Solutions, I would like to request wholesale agro rates."
  )}`;
  const telUrl = `tel:${settings.callNumber.replace(/\s+/g, "")}`;

  function getActiveVariant(p: PublicProductDTO): PublicVariantDTO {
    const code = selectedVariant[p.id];
    return p.variants.find((v) => v.variantCode === code) || p.variants[0];
  }

  function getBasketQty(productId: string, variantCode: string): number {
    return basket.find((b) => b.key === `${productId}__${variantCode}`)?.cases || 0;
  }

  function updateBasket(productId: string, variantCode: string, delta: number) {
    setQResult(null);
    const key = `${productId}__${variantCode}`;
    setBasket((prev) => {
      const idx = prev.findIndex((b) => b.key === key);
      if (idx === -1) {
        if (delta <= 0) {
          return prev;
        }
        return [...prev, { key, productId, variantCode, cases: delta }];
      }
      const nextCases = prev[idx].cases + delta;
      if (nextCases <= 0) {
        return prev.filter((b) => b.key !== key);
      }
      return prev.map((b, i) => (i === idx ? { ...b, cases: nextCases } : b));
    });
  }

  function slideBy(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    const card = el.querySelector<HTMLElement>(".prod-card");
    const step = (card?.offsetWidth || 340) + 20;
    const nextIdx = Math.max(0, Math.min(filtered.length - 1, slideIndex + dir));
    setSlideIndex(nextIdx);
    el.scrollTo({ left: el.scrollLeft + dir * step, behavior: "smooth" });
  }

  async function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    setQError("");
    const phone = qPhone.replace(/\D/g, "");
    if (!/^\d{10}$/.test(phone)) {
      setQError(lang === "hi" ? "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।" : "Enter a valid 10-digit mobile number.");
      return;
    }
    setQSubmitting(true);
    try {
      const res = await submitQuote({
        idempotencyKey: quoteIdempKey,
        firmName: qFirm.trim(),
        contactName: qName.trim(),
        phone,
        district: qDistrict,
        tehsil: qTehsil.trim(),
        buyerNotes: qNotes.trim(),
        items: basket.map((b) => ({
          productId: b.productId,
          variantCode: b.variantCode,
          cases: b.cases,
        })),
      });
      setQResult(res);
    } catch (err) {
      setQError(err instanceof ApiClientError ? err.message : "Unable to submit quote request.");
    } finally {
      setQSubmitting(false);
    }
  }

  function resetQuoteFlow() {
    setBasket([]);
    setQResult(null);
    setQFirm("");
    setQName("");
    setQPhone("");
    setQTehsil("");
    setQNotes("");
    setQError("");
    setQCopied(false);
    setQuoteIdempKey(makeIdempKey("q"));
  }

  async function handleDealerSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDError("");
    const phone = dPhone.replace(/\D/g, "");
    if (!/^\d{10}$/.test(phone)) {
      setDError(lang === "hi" ? "कृपया सही 10 अंकों का व्हाट्सऐप नंबर दर्ज करें।" : "Enter a valid 10-digit WhatsApp number.");
      return;
    }
    setDSubmitting(true);
    try {
      const res = await submitDealerInquiry({
        idempotencyKey: dealerIdempKey,
        applicantName: dName.trim(),
        whatsappPhone: phone,
        location: dLocation.trim(),
      });
      setDResult(res);
    } catch (err) {
      setDError(err instanceof ApiClientError ? err.message : "Unable to submit wholesale inquiry.");
    } finally {
      setDSubmitting(false);
    }
  }

  function resetDealerFlow() {
    setDResult(null);
    setDName("");
    setDPhone("");
    setDLocation("");
    setDError("");
    setDCopied(false);
    setDealerIdempKey(makeIdempKey("d"));
  }

  async function copyText(text: string, setFlag: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      window.setTimeout(() => setFlag(false), 1800);
    } catch {
      setFlag(false);
    }
  }

  return (
    <div className="rap-page">
      {settings.bannerEnabled && (settings.bannerEn || settings.bannerHi) && (
        <div className="rap-announce" id="announcement-bar">
          {lang === "hi" ? settings.bannerHi || settings.bannerEn : settings.bannerEn}
        </div>
      )}

      <header className="rap-nav">
        <div className="rap-nav-inner">
          <a href="#top" className="rap-brand">
            <BrandMark className="w-8 h-8 shrink-0" variant="dark" />
            <span className="rap-brand-stack">
              <span className="rap-brand-main">{lang === "hi" ? "रियलएग्री" : "RealAgri"}</span>
              <span className="rap-brand-sub">
                <span className="rap-brand-dash" aria-hidden="true" />
                <span>{lang === "hi" ? "सॉल्यूशंस" : "Solutions"}</span>
              </span>
            </span>
          </a>

          <nav className="rap-nav-links" aria-label="Primary navigation">
            <a href="#catalog-section" className="rap-nav-link">
              {t("nav_catalog")}
            </a>
            <a href="#dealer-section" className="rap-nav-link">
              {t("nav_dealer")}
            </a>
          </nav>

          <div className="rap-nav-actions">
            <a href={telUrl} className="rap-desk-link">
              <PhoneIcon className="w-3.5 h-3.5" />
              <span>{t("nav_call")}</span>
            </a>
            <a href={directWaUrl} target="_blank" rel="noopener noreferrer" className="rap-desk-link wa">
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>{t("nav_wa")}</span>
            </a>

            <div className="lang-toggle" role="group" aria-label="Language switch">
              <span
                className="lang-thumb"
                style={{ transform: lang === "hi" ? "translateX(100%)" : "translateX(0)" }}
              />
              <button
                type="button"
                id="btn-lang-en"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                id="btn-lang-hi"
                className={`lang-btn ${lang === "hi" ? "active" : ""}`}
                onClick={() => setLang("hi")}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              id="btn-open-basket"
              className="quote-btn"
              onClick={() => setDrawerOpen(true)}
            >
              <BoxIcon className="w-4 h-4" />
              <span>{t("nav_quote")}</span>
              <span className="quote-count">{totalCases}</span>
            </button>
          </div>
        </div>
        <div className="scroll-progress" id="scroll-progress" ref={scrollProgressRef} aria-hidden="true" />
      </header>

      <main id="top">
        <section className="rap-hero" id="hero-section" ref={heroSectionRef}>
          <HeroBreezeBack containerRef={heroBreezeBackRef} />
          <div className="rap-hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow">{t("hero_eyebrow")}</p>
              <h1 className="hero-title">{t("hero_title")}</h1>
              <p className="hero-product-lines">{t("hero_lines_bar")}</p>
              <p className="hero-desc">{t("hero_desc")}</p>
              <div className="hero-ctas">
                <a href="#catalog-section" className="btn-gold">
                  {t("hero_cta_catalog")}
                </a>
                <a href="#dealer-section" className="btn-dark-sec">
                  {t("hero_cta_dealer")}
                </a>
              </div>
              <button
                type="button"
                className="rm-override-btn"
                id="btn-enable-motion"
                onClick={handleEnableMotion}
              >
                {t("rm_enable_motion")}
              </button>
            </div>

            <figure className="hero-frame" style={{ margin: 0 }}>
              <div className="hero-svg-wrap">
                <div className="hero-media-parallax" id="hero-media-parallax" ref={heroParallaxRef}>
                  <HeroSceneSvg lang={lang} />
                </div>
                <div className="hero-sun-sheen" aria-hidden="true" />
              </div>
              <figcaption className="hero-caption-strip">
                <div className="hero-cap-cell">
                  <span className="hero-cap-k">{t("cap_lines_k")}</span>
                  <span className="hero-cap-v">{t("cap_lines_v")}</span>
                </div>
                <div className="hero-cap-cell">
                  <span className="hero-cap-k">{t("cap_moq_k")}</span>
                  <span className="hero-cap-v">{t("cap_moq_v")}</span>
                </div>
                <div className="hero-cap-cell">
                  <span className="hero-cap-k">{t("cap_b2b_k")}</span>
                  <span className="hero-cap-v">{t("cap_b2b_v")}</span>
                </div>
              </figcaption>
            </figure>
          </div>
          <HeroBreezeFront containerRef={heroBreezeFrontRef} />
        </section>

        <section className="catalog-section" id="catalog-section">
          <CatalogAmbientBackdrop />
          <div className="rap-section">
          <p className="sec-eyebrow">{t("cat_eyebrow")}</p>
          <h2 className="sec-title">{t("cat_title")}</h2>
          <p className="sec-sub">{t("cat_sub")}</p>

          <div className="filter-panel">
            <div className="filter-row-top">
              <div className="pill-scroll" role="tablist" aria-label="Product categories">
                <button
                  type="button"
                  className={`cat-pill ${category === "ALL" ? "active" : ""}`}
                  onClick={() => setCategory("ALL")}
                >
                  {t("cat_all")}
                  <span className="cat-pill-cnt">{products.length}</span>
                </button>
                {CATEGORIES.map((c) => {
                  const count = products.filter((p) => p.category === c.key).length;
                  if (count === 0 && category !== c.key) {
                    return null;
                  }
                  return (
                    <button
                      type="button"
                      key={c.key}
                      className={`cat-pill ${category === c.key ? "active" : ""}`}
                      onClick={() => setCategory(c.key)}
                    >
                      {lang === "hi" ? c.hi : c.en}
                      <span className="cat-pill-cnt">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="search-wrap">
                <span className="search-icon">
                  <SearchIcon className="w-4 h-4" />
                </span>
                <input
                  id="catalog-search"
                  className="rap-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("search_ph")}
                  aria-label={t("search_ph")}
                />
              </div>
            </div>

            <div className="filter-row-bottom">
              <div className="pill-scroll">
                <span style={{ fontSize: 12.5, color: "var(--muted)", marginRight: 4 }}>{t("crop_label")}</span>
                <button
                  type="button"
                  className={`crop-chip ${crop === "ALL" ? "active" : ""}`}
                  onClick={() => setCrop("ALL")}
                >
                  {t("crop_all")}
                </button>
                {CROPS.map((cr) => (
                  <button
                    type="button"
                    key={cr.key}
                    className={`crop-chip ${crop === cr.key ? "active" : ""}`}
                    onClick={() => setCrop(cr.key)}
                  >
                    {lang === "hi" ? cr.hi : cr.en}
                  </button>
                ))}
              </div>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }} className="tabular">
                {t("showing_prefix")} {filtered.length} {t("showing_of")} {products.length} {t("showing_unit")}
              </span>
            </div>
          </div>

          <div className="cat-meta-bar">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
              <span>{t("cat_unbranded_note")}</span>
              {(category !== "ALL" || crop !== "ALL" || search.trim()) && (
                <button
                  type="button"
                  style={{
                    background: "none",
                    border: 0,
                    padding: 0,
                    color: "var(--leaf)",
                    textDecoration: "underline",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                  onClick={() => {
                    setCategory("ALL");
                    setCrop("ALL");
                    setSearch("");
                  }}
                >
                  {t("reset_filters")}
                </button>
              )}
            </div>

            <div className="cat-controls">
              {viewMode === "slider" && filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    id="btn-slide-prev"
                    className="icon-square-btn"
                    onClick={() => slideBy(-1)}
                    aria-label="Previous"
                  >
                    <ChevronLeftIcon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    id="btn-slide-next"
                    className="icon-square-btn"
                    onClick={() => slideBy(1)}
                    aria-label="Next"
                  >
                    <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                id="btn-toggle-view"
                className={`view-toggle-btn ${viewMode === "grid" ? "dark" : ""}`}
                onClick={() => setViewMode((v) => (v === "slider" ? "grid" : "slider"))}
              >
                {viewMode === "slider" ? <GridIcon className="w-4 h-4" /> : <SliderIcon className="w-4 h-4" />}
                <span>
                  {viewMode === "slider" ? `${t("view_grid")} (${filtered.length})` : t("view_slide")}
                </span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="catalog-grid">
              {[0, 1].map((n) => (
                <div key={n} className="prod-card" style={{ minHeight: 420, opacity: 0.6 }}>
                  <div className="prod-photo-wrap" />
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div className="form-err">{loadError}</div>
          ) : filtered.length === 0 ? (
            <div className="form-card" style={{ textAlign: "center", padding: 36 }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 20, margin: "0 0 6px" }}>{t("empty_catalog_title")}</h3>
              <p style={{ color: "var(--muted)", margin: 0, fontSize: 14 }}>{t("empty_catalog_sub")}</p>
            </div>
          ) : (
            <div
              ref={trackRef}
              className={viewMode === "slider" ? "catalog-track" : "catalog-grid"}
            >
              {filtered.map((p) => {
                const v = getActiveVariant(p);
                const qty = getBasketQty(p.id, v.variantCode);
                const name = lang === "hi" ? p.nameHi : p.nameEn;
                const active = lang === "hi" ? p.activeHi : p.activeEn;
                const unit = lang === "hi" ? v.unitHi : v.unitEn;
                const stockLabel =
                  p.stockStatus === "STOCK_STATUS_IN_STOCK"
                    ? t("stock_in")
                    : p.stockStatus === "STOCK_STATUS_SEASONAL"
                      ? t("stock_seasonal")
                      : t("stock_out");
                const dotCls =
                  p.stockStatus === "STOCK_STATUS_IN_STOCK"
                    ? ""
                    : p.stockStatus === "STOCK_STATUS_SEASONAL"
                      ? "seasonal"
                      : "out";

                return (
                  <article className="prod-card" key={p.id} data-product-id={p.id}>
                    <div className="prod-photo-wrap">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="prod-photo" src={p.photoUrl} alt={name} loading="lazy" />
                      <span className="photo-pack-chip" data-pack-chip>
                        {v.label} · {t("unbranded_bulk")}
                      </span>
                    </div>

                    <div>
                      <div className="prod-status-row">
                        <span className="cat-text">{catLabel(p.category, lang)}</span>
                        <span className="stock-badge">
                          <span className={`status-dot ${dotCls}`} />
                          {stockLabel}
                        </span>
                      </div>
                      <h3 className="prod-title">{name}</h3>
                      <p className="prod-active">{active}</p>
                      <p className="prod-spec">{p.specText}</p>
                    </div>

                    <div className="variant-row">
                      {p.variants.map((variant) => (
                        <button
                          key={variant.variantCode}
                          type="button"
                          className={`var-btn ${variant.variantCode === v.variantCode ? "active" : ""}`}
                          onClick={() => setSelectedVariant((prev) => ({ ...prev, [p.id]: variant.variantCode }))}
                        >
                          {variant.label}
                        </button>
                      ))}
                    </div>

                    <div className="ledger-box">
                      <div className="ledger-cell">
                        <span className="ledger-k">{t("moq_label")}</span>
                        <span className="ledger-v" data-rate="moq">{v.caseMoq}</span>
                        <span className="ledger-sub">{unit}</span>
                      </div>
                      <div className="ledger-cell">
                        <span className="ledger-k">{t("rate_label")}</span>
                        <span className="ledger-v quote">{t("rate_on_quote")}</span>
                        <span className="ledger-sub">{t("rate_note")}</span>
                      </div>
                    </div>

                    <div className="dosage-list">
                      {p.dosages.map((d) => (
                        <div key={d.crop} className={`dosage-row ${crop === d.crop ? "hi" : ""}`}>
                          <span>{cropLabel(d.crop, lang)}</span>
                          <span>{lang === "hi" ? d.dosageHi : d.dosageEn}</span>
                        </div>
                      ))}
                    </div>

                    <div className="prod-actions">
                      {p.specPdfUrl && (
                        <a
                          href={p.specPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            fontSize: 12.5,
                            color: "var(--gold-dark)",
                            textDecoration: "underline",
                          }}
                        >
                          <FileIcon className="w-3.5 h-3.5" />
                          <span>{t("spec_pdf")}</span>
                        </a>
                      )}
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="btn-leaf"
                          data-act="add"
                          disabled={p.stockStatus === "STOCK_STATUS_OUT_OF_STOCK"}
                          onClick={() => updateBasket(p.id, v.variantCode, 1)}
                        >
                          {t("add_to_quote")}
                        </button>
                      ) : (
                        <div className="stepper">
                          <button type="button" onClick={() => updateBasket(p.id, v.variantCode, -1)} aria-label="Decrease">
                            −
                          </button>
                          <span>
                            {qty} {qty === 1 ? t("case_unit") : t("cases_unit")}
                          </span>
                          <button type="button" onClick={() => updateBasket(p.id, v.variantCode, 1)} aria-label="Increase">
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          </div>
        </section>

        <section className="dealer-section" id="dealer-section" ref={dealerSectionRef}>
          <DealerAmbientBackdrop />
          <div className="rap-section">
            <div className="dealer-split">
              <div>
                <p className="sec-eyebrow">{t("dealer_eyebrow")}</p>
                <h2 className="sec-title">{t("dealer_title")}</h2>
                <p className="sec-sub">{t("dealer_desc")}</p>

                <div className="dealer-point">
                  <span style={{ color: "var(--gold-dark)", flexShrink: 0 }}>
                    <CheckCircleIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <h4>{t("dlr_pt1_t")}</h4>
                    <p>{t("dlr_pt1_d")}</p>
                  </div>
                </div>
                <div className="dealer-point">
                  <span style={{ color: "var(--gold-dark)", flexShrink: 0 }}>
                    <BoxIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <h4>{t("dlr_pt2_t")}</h4>
                    <p>{t("dlr_pt2_d")}</p>
                  </div>
                </div>
                <div className="dealer-point">
                  <span style={{ color: "var(--gold-dark)", flexShrink: 0 }}>
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <h4>{t("dlr_pt3_t")}</h4>
                    <p>{t("dlr_pt3_d")}</p>
                  </div>
                </div>
                <div className="privacy-box">{t("dealer_priv_note")}</div>
              </div>

              <div className="form-card">
                {!dResult ? (
                  <form id="dealer-form" onSubmit={handleDealerSubmit}>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 21, fontWeight: 500, margin: "0 0 6px" }}>
                      {t("dealer_form_title")}
                    </h3>
                    <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "0 0 18px" }}>
                      {t("dealer_form_sub")}
                    </p>

                    {dError && <div className="form-err">{dError}</div>}

                    <div className="field">
                      <label htmlFor="d-name">{t("lbl_d_name")}</label>
                      <input
                        id="d-name"
                        className="rap-input"
                        value={dName}
                        onChange={(e) => setDName(e.target.value)}
                        placeholder={t("ph_d_name")}
                        required
                        minLength={2}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="d-phone">{t("lbl_d_phone")}</label>
                      <input
                        id="d-phone"
                        className="rap-input tabular"
                        type="tel"
                        inputMode="numeric"
                        value={dPhone}
                        onChange={(e) => setDPhone(e.target.value)}
                        placeholder={t("ph_d_phone")}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="d-location">{t("lbl_d_location")}</label>
                      <input
                        id="d-location"
                        className="rap-input"
                        value={dLocation}
                        onChange={(e) => setDLocation(e.target.value)}
                        placeholder={t("ph_d_location")}
                        required
                        minLength={2}
                      />
                    </div>

                    <button type="submit" className="btn-leaf" disabled={dSubmitting}>
                      {t("btn_d_submit")}
                    </button>
                  </form>
                ) : (
                  <div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 21, fontWeight: 500, margin: "0 0 4px" }}>
                      {t("dlr_done_title")}
                    </h3>
                    <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>{t("dlr_done_sub")}</p>
                    <div className="ref-banner">
                      <span style={{ fontSize: 13, color: "var(--muted)" }}>{t("lbl_ref_id")}</span>
                      <span id="dealer-ref-id" className="ref-code">
                        {dResult.refId}
                      </span>
                    </div>
                    <div className="draft-box">{dResult.whatsappDraft}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      <a
                        id="dealer-wa-btn"
                        href={dResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-wa"
                        style={{ flex: "1 1 180px" }}
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>{t("btn_send_wa")}</span>
                      </a>
                      <button type="button" className="btn-ghost" onClick={() => copyText(dResult.whatsappDraft, setDCopied)}>
                        {dCopied ? t("btn_copied") : t("btn_copy_draft")}
                      </button>
                      <button type="button" className="btn-ghost" onClick={resetDealerFlow}>
                        {t("btn_another_inquiry")}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rap-footer" id="rap-footer">
        <FooterAmbientBackdrop />
        <div className="footer-inner">
          <div className="footer-grid">
            <div>
              <div className="rap-brand" style={{ marginBottom: 10 }}>
                <BrandMark className="w-8 h-8 shrink-0" variant="dark" />
                <span className="rap-brand-stack">
                  <span className="rap-brand-main">{lang === "hi" ? "रियलएग्री" : "RealAgri"}</span>
                  <span className="rap-brand-sub">
                    <span className="rap-brand-dash" aria-hidden="true" />
                    <span>{lang === "hi" ? "सॉल्यूशंस" : "Solutions"}</span>
                  </span>
                </span>
              </div>
              <p className="footer-p">{t("footer_about")}</p>
            </div>
            <div>
              <h4 className="footer-h">{t("footer_dispatch_h")}</h4>
              <p className="footer-p">
                {t("footer_dispatch_d")} {lang === "hi" ? settings.hoursHi : settings.hoursEn}.
              </p>
            </div>
            <div>
              <h4 className="footer-h">{t("footer_desk_h")}</h4>
              <p className="footer-p tabular" style={{ marginBottom: 8 }}>
                {settings.callNumber}
              </p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--wa-bright)", fontSize: 13.5, textDecoration: "none" }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t("footer_wa_link")}</span>
              </a>
            </div>
          </div>

          <div className="footer-meta">
            <span>{t("footer_meta_left")}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
              <span>{t("footer_meta_right")}</span>
              <Link href="/admin" style={{ color: "var(--dark-sec)", textDecoration: "underline" }}>
                {t("footer_admin_link")}
              </Link>
            </span>
          </div>
        </div>
      </footer>

      <nav className="mobile-bar" aria-label="Quick actions">
        <a href={telUrl}>
          <PhoneIcon className="w-4 h-4" />
          <span>{t("mob_call")}</span>
        </a>
        <a href={directWaUrl} target="_blank" rel="noopener noreferrer" className="wa">
          <WhatsAppIcon className="w-4 h-4" />
          <span>{t("mob_wa")}</span>
        </a>
        <button type="button" onClick={() => setDrawerOpen(true)}>
          <BoxIcon className="w-4 h-4" />
          <span className="tabular">
            {t("nav_quote")} ({totalCases})
          </span>
        </button>
      </nav>

      <div
        className={`drawer-backdrop ${drawerOpen ? "open" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className={`drawer-panel ${drawerOpen ? "open" : ""}`} role="dialog" aria-modal="true" aria-label={t("drawer_title")}>
        <div className="drawer-head">
          <h3>{t("drawer_title")}</h3>
          <button type="button" id="btn-close-basket" className="icon-square-btn" onClick={() => setDrawerOpen(false)} aria-label="Close">
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="drawer-body">
          {qResult ? (
            <div>
              <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 500, margin: "0 0 6px" }}>
                {t("q_done_title")}
              </h4>
              <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>{t("q_done_sub")}</p>
              <div className="ref-banner">
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{t("lbl_ref_id")}</span>
                <span id="quote-ref-id" className="ref-code">
                  {qResult.refId}
                </span>
              </div>
              <div className="draft-box">{qResult.whatsappDraft}</div>
              <a
                href={qResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
                style={{ width: "100%", marginBottom: 8 }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t("btn_open_wa")}</span>
              </a>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <button type="button" className="btn-ghost" onClick={() => copyText(qResult.whatsappDraft, setQCopied)}>
                  {qCopied ? t("btn_copied") : t("btn_copy_draft")}
                </button>
                <button type="button" className="btn-ghost" onClick={resetQuoteFlow}>
                  {t("btn_new_quote")}
                </button>
              </div>
            </div>
          ) : basket.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 28 }}>
              <EmptyCrateSvg />
              <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 500, margin: "12px 0 6px" }}>
                {t("drawer_empty_title")}
              </h4>
              <p style={{ color: "var(--muted)", fontSize: 13.5, margin: "0 0 18px" }}>
                {t("drawer_empty_sub")}
              </p>
              <a href="#catalog-section" className="btn-leaf" style={{ display: "inline-block", width: "auto", padding: "10px 20px", textDecoration: "none" }} onClick={() => setDrawerOpen(false)}>
                {t("drawer_browse")}
              </a>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
                {basket.map((item) => {
                  const p = productById.get(item.productId);
                  const v = p?.variants.find((x) => x.variantCode === item.variantCode);
                  if (!p || !v) {
                    return null;
                  }
                  return (
                    <div
                      key={item.key}
                      style={{
                        border: "1px solid var(--warm-line)",
                        borderRadius: 8,
                        padding: 12,
                        background: "var(--ivory)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: 14 }}>{lang === "hi" ? p.nameHi : p.nameEn}</div>
                          <div style={{ fontSize: 12.5, color: "var(--muted)" }} className="tabular">
                            {v.label} · {item.cases * v.caseMoq} units
                          </div>
                        </div>
                        <button
                          type="button"
                          style={{ background: "none", border: 0, color: "var(--muted)", cursor: "pointer" }}
                          onClick={() => updateBasket(item.productId, item.variantCode, -item.cases)}
                          aria-label="Remove item"
                        >
                          <CloseIcon className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="stepper" style={{ maxWidth: 160 }}>
                        <button type="button" onClick={() => updateBasket(item.productId, item.variantCode, -1)}>
                          −
                        </button>
                        <span>{item.cases}</span>
                        <button type="button" onClick={() => updateBasket(item.productId, item.variantCode, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="ledger-box" style={{ marginBottom: 10 }}>
                <div className="ledger-cell">
                  <span className="ledger-k">{t("drawer_summary_cases")}</span>
                  <span className="ledger-v">{totalCases}</span>
                </div>
                <div className="ledger-cell">
                  <span className="ledger-k">{t("drawer_summary_units")}</span>
                  <span className="ledger-v">{totalUnits}</span>
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 16px" }}>
                {t("drawer_no_price_note")}
              </p>

              <form id="quote-form" onSubmit={handleQuoteSubmit}>
                <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 500, margin: "0 0 12px" }}>
                  {t("q_form_title")}
                </h4>
                {qError && <div className="form-err">{qError}</div>}
                <div className="field">
                  <label htmlFor="q-firm">{t("lbl_q_firm")}</label>
                  <input id="q-firm" className="rap-input" value={qFirm} onChange={(e) => setQFirm(e.target.value)} placeholder={t("ph_q_firm")} required />
                </div>
                <div className="field">
                  <label htmlFor="q-name">{t("lbl_q_name")}</label>
                  <input id="q-name" className="rap-input" value={qName} onChange={(e) => setQName(e.target.value)} placeholder={t("ph_q_name")} required />
                </div>
                <div className="field">
                  <label htmlFor="q-phone">{t("lbl_q_phone")}</label>
                  <input id="q-phone" className="rap-input tabular" type="tel" inputMode="numeric" value={qPhone} onChange={(e) => setQPhone(e.target.value)} placeholder={t("ph_q_phone")} required />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div className="field">
                    <label htmlFor="q-district">{t("lbl_q_district")}</label>
                    <select id="q-district" className="rap-select" value={qDistrict} onChange={(e) => setQDistrict(e.target.value)}>
                      {MP_DISTRICTS.map(([en, hi]) => (
                        <option key={en} value={en}>
                          {lang === "hi" ? hi : en}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="q-tehsil">{t("lbl_q_tehsil")}</label>
                    <input id="q-tehsil" className="rap-input" value={qTehsil} onChange={(e) => setQTehsil(e.target.value)} placeholder={t("ph_q_tehsil")} required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="q-notes">{t("lbl_q_notes")}</label>
                  <textarea id="q-notes" className="rap-textarea" rows={2} value={qNotes} onChange={(e) => setQNotes(e.target.value)} placeholder={t("ph_q_notes")} />
                </div>
                <button type="submit" className="btn-leaf" disabled={qSubmitting}>
                  {t("btn_q_submit")}
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
