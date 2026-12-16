"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Phone,
  Truck,
  Clock,
  MapPin,
  Fingerprint,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  Heart,
} from "lucide-react";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";

const HeroImageCouponModal = dynamic(
  () => import("@/components/shop/HeroImageCouponModal").then((m) => m.HeroImageCouponModal),
  { ssr: false }
);

const CustomerBiometricModal = dynamic(
  () => import("@/components/auth/CustomerBiometricModal").then((m) => m.CustomerBiometricModal),
  { ssr: false }
);

/**
 * Optimiza URLs de ImageKit sirviendo WebP/AVIF al tamaño adecuado sin alterar URLs externas.
 */
function optimizeImageKitUrl(url: string, width: number, quality: number = 80): string {
  if (!url || !url.includes("ik.imagekit.io") || url.includes("tr=")) {
    return url;
  }
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}tr=w-${width},f-auto,q-${quality}`;
}

interface StitchMobileHeaderAndHeroProps {
  siteConfig?: any;
  heroProducts?: any[];
  locale?: string;
}

const PROMO_END_TIMESTAMP = new Date("2026-12-23T23:59:59-06:00").getTime();

const SEASONAL_PROMO_THEMES = [
  {
    id: "holiday",
    imageUrl: "https://ik.imagekit.io/4ub2sqhjx/promos/holiday_dec2026_x7MQZ6t8EG.jpg",
    badgeEs: "HOLIDAY SEASON",
    badgeEn: "HOLIDAY SEASON",
    titleEs: "Colección Holiday Couture • 10% OFF",
    titleEn: "Holiday Couture Collection • 10% OFF",
    headlineEs: "Regala Flores Esta Navidad ♡",
    headlineEn: "Holiday Gifting Edition ♡",
    subtitleEs: "Sorprende en estas fiestas con arreglos de alta costura y entrega el mismo día en Houston.",
    subtitleEn: "Surprise your loved ones this holiday season with haute couture arrangements and same-day delivery in Houston.",
  },
  {
    id: "winter",
    imageUrl: "https://ik.imagekit.io/4ub2sqhjx/promos/winter_dec2026_HtnogA4As.jpg",
    badgeEs: "WINTER COUTURE",
    badgeEn: "WINTER COUTURE",
    titleEs: "Colección Invierno de Lujo • 10% OFF",
    titleEn: "Winter Luxury Collection • 10% OFF",
    headlineEs: "Winter Luxury Collection ♡",
    headlineEn: "Winter Luxury Collection ♡",
    subtitleEs: "Diseño floral de temporada con rosas seleccionadas a mano. Usa tu 10% OFF hoy en Houston.",
    subtitleEn: "Seasonal floral design with hand-selected roses. Enjoy 10% OFF today in Houston.",
  },
  {
    id: "vip",
    imageUrl: "https://ik.imagekit.io/4ub2sqhjx/promos/vip_dec2026_Y-G4cgdHO.jpg",
    badgeEs: "BIENVENIDA VIP",
    badgeEn: "VIP WELCOME GIFT",
    titleEs: "Edición Boutique VIP • 10% OFF",
    titleEn: "VIP Boutique Edition • 10% OFF",
    headlineEs: "Un Detalle de Bienvenida Para Ti ♡",
    headlineEn: "A Welcome Gift For You ♡",
    subtitleEs: "Disfruta 10% de descuento en tu pedido hoy con entrega express en todo Houston.",
    subtitleEn: "Enjoy 10% off your order today with express same-day delivery across Houston.",
  },
];

export const StitchMobileHeaderAndHero: React.FC<StitchMobileHeaderAndHeroProps> = ({
  siteConfig,
  heroProducts = [],
  locale = "en",
}) => {
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [isPromoActive, setIsPromoActive] = useState(true);

  // Selección aleatoria de los 3 motivos + apertura diferida para proteger LCP móvil (4.5s o 1ra interacción)
  useEffect(() => {
    const active = Date.now() <= PROMO_END_TIMESTAMP;
    setIsPromoActive(active);
    setThemeIndex(Math.floor(Math.random() * SEASONAL_PROMO_THEMES.length));

    if (!active) return;

    let opened = false;
    const openOnce = () => {
      if (opened) return;
      opened = true;
      setIsCouponModalOpen(true);
      cleanup();
    };

    const timer = setTimeout(openOnce, 4500);
    const events: Array<keyof WindowEventMap> = ["scroll", "pointerdown", "keydown"];
    const cleanup = () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, openOnce));
    };

    events.forEach((ev) => window.addEventListener(ev, openOnce, { passive: true, once: true }));
    return cleanup;
  }, []);

  const activeTheme = SEASONAL_PROMO_THEMES[themeIndex] || SEASONAL_PROMO_THEMES[0];

  const isSpanish = locale === "es";
  const phone = siteConfig?.contactPhone || "(346) 739-2730";
  const cleanPhone = phone.replace(/[^\d+]/g, "");

  const prefix = isSpanish ? "/es" : "";

  // Imagen fija 1:1 para el Hero en la página principal
  const heroPageFixedImage = "https://ik.imagekit.io/nzjtc1avv/nwwq%20(1).png";

  // Producto destacado dinámico de Hero
  const fallbackProduct = {
    name: "Pink & Sunshine Bouquet Yellow and Pink Roses",
    slug: "pink-sunshine-bouquet-yellow-and-pink-roses-100",
    images: [heroPageFixedImage],
  };

  const activeProduct =
    heroProducts && heroProducts.length > 0 && heroProducts[0]
      ? heroProducts[0]
      : fallbackProduct;

  const featuredProductLink = activeProduct?.slug
    ? `${prefix}/productos/${activeProduct.slug}`
    : "#catalogo";

  const featuredProductImage = heroPageFixedImage;

  const featuredProductTitle =
    isSpanish
      ? "Pink & Sunshine Bouquet • Edición Especial 10% OFF"
      : "Pink & Sunshine Bouquet • Special Edition 10% OFF";

  // 5 Categorías circulares con gradientes e imágenes permanentes optimizadas desde ImageKit
  const categories = [
    {
      id: "love-romance",
      name: "LOVE & ROMANCE",
      ringGradient: "from-[#fbc2cb] to-[#f9e2e6]",
      image: "https://ik.imagekit.io/4ub2sqhjx/products/Screenshot_280_2OeW7r1QZa.png",
      href: `${prefix}/productos?search=romance`,
      twoLines: ["LOVE &", "ROMANCE"],
    },
    {
      id: "birthday",
      name: "BIRTHDAY",
      ringGradient: "from-[#fde68a] to-[#fef3c7]",
      image: "https://ik.imagekit.io/4ub2sqhjx/products/Screenshot_330_o3LDIGwS_.png",
      href: `${prefix}/productos?search=${isSpanish ? "cumpleaños" : "birthday"}`,
      twoLines: ["BIRTHDAY"],
    },
    {
      id: "graduation",
      name: "GRADUATION",
      ringGradient: "from-[#fbc2cb] to-[#fce7f3]",
      image: "https://ik.imagekit.io/4ub2sqhjx/products/Screenshot_348_LvvLdITtU.png",
      href: `${prefix}/productos?search=${isSpanish ? "graduacion" : "graduation"}`,
      twoLines: ["GRADUATION"],
    },
    {
      id: "flowers-gifts",
      name: "FLOWERS + GIFTS",
      ringGradient: "from-[#fed7aa] to-[#ffedd5]",
      image: "https://ik.imagekit.io/4ub2sqhjx/products/Screenshot_282_cUXpPUEqd.png",
      href: `${prefix}/productos?cat=adicionales`,
      twoLines: ["FLOWERS", "+ GIFTS"],
    },
    {
      id: "balloons-helium",
      name: "BALLOONS WITH HELIUM",
      ringGradient: "from-[#fbc2cb] to-[#fde2e4]",
      image: "https://ik.imagekit.io/4ub2sqhjx/products/Screenshot_375_-BXrInYiq.png",
      href: `${prefix}/productos?cat=globos`,
      twoLines: ["BALLOONS", "WITH HELIUM"],
    },
  ];

  const navLinks = [
    { href: `${prefix}/`, label: isSpanish ? "Inicio" : "Home" },
    { href: `${prefix}/productos`, label: isSpanish ? "Colección" : "Catalog" },
    { href: `${prefix}/rastreo`, label: isSpanish ? "Rastreo" : "Tracking" },
    { href: `${prefix}/nosotros`, label: isSpanish ? "Nosotros" : "About Us" },
    { href: `${prefix}/contacto`, label: isSpanish ? "Contacto" : "Contact" },
    { href: `${prefix}/checkout`, label: isSpanish ? "Carrito" : "Cart" },
  ];

  return (
    <div className="w-full bg-[#faf8f5] dark:bg-[#0c0d12] transition-colors duration-300">
      {/* 1. TOP RIBBON: SAME DAY DELIVERY HOUSTON */}
      <div className="bg-[#fae6e7] dark:bg-pink-950/60 py-2 px-3 text-center border-b border-[#f3d2d6] dark:border-pink-900/40 flex items-center justify-center gap-1.5 transition-colors">
        <Phone className="w-3.5 h-3.5 text-[#2c3e35] dark:text-emerald-400 shrink-0" />
        <a
          href={`tel:${cleanPhone || "+13467392730"}`}
          className="text-[10.5px] sm:text-xs font-semibold tracking-wider text-[#263228] dark:text-emerald-200 uppercase hover:underline"
        >
          SAME DAY DELIVERY HOUSTON • {phone} →
        </a>
      </div>

      {/* 2. VALUE PROPS ROW (3 COLUMNS CON BORDES VERTICALES) */}
      <div className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-800 border-b border-gray-200/80 dark:border-gray-800 bg-white/70 dark:bg-stone-900/60 py-2.5 px-1 text-center max-w-5xl mx-auto">
        {/* Item 1 */}
        <div className="flex flex-col items-center justify-center px-1">
          <Truck className="w-4 h-4 text-gray-700 dark:text-gray-300 mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-gray-700 dark:text-gray-300 leading-tight uppercase tracking-tight">
            SAME DAY
            <br />
            DELIVERY HOUSTON
          </span>
        </div>

        {/* Item 2 */}
        <div className="flex flex-col items-center justify-center px-1">
          <Clock className="w-4 h-4 text-gray-700 dark:text-gray-300 mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-gray-700 dark:text-gray-300 leading-tight uppercase tracking-tight">
            ORDER BEFORE
            <br />1 PM
          </span>
        </div>

        {/* Item 3 */}
        <div className="flex flex-col items-center justify-center px-1">
          <MapPin className="w-4 h-4 text-gray-700 dark:text-gray-300 mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-gray-700 dark:text-gray-300 leading-tight uppercase tracking-tight">
            PROUDLY SERVING
            <br />
            HOUSTON METROPLEX
          </span>
        </div>
      </div>

      {/* 3. MAIN HEADER / NAVBAR */}
      <header className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3 relative">
        {/* Brand Logo Circle Oficial y Letras Responsivas */}
        <Link href={prefix || "/"} className="flex items-center gap-2 sm:gap-3 group flex-shrink-0 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 border-[#92C21E]/40 bg-white flex items-center justify-center p-0.5 shadow-sm group-hover:scale-105 transition-transform overflow-hidden flex-shrink-0">
            <img
              src={siteConfig?.logoUrl || "/logo.png"}
              alt="Bonbon Flowers Logo"
              className="w-full h-full object-contain rounded-full"
            />
          </div>

          <div className="flex flex-col text-left">
            <span className="font-brand font-black text-[12.5px] min-[380px]:text-[14px] sm:text-lg md:text-xl text-[#E6007F] tracking-[0.04em] sm:tracking-[0.06em] uppercase leading-tight whitespace-nowrap">
              BONBON FLOWERS
            </span>
            <span className="text-[7.5px] min-[380px]:text-[8.5px] sm:text-[9.5px] tracking-[0.16em] sm:tracking-[0.24em] uppercase font-extrabold text-[#92C21E] mt-0.5 sm:mt-1 whitespace-nowrap">
              Art Floral • Houston
            </span>
          </div>
        </Link>

        {/* Links para Pantallas Medianas / Grandes */}
        <nav className="hidden md:flex items-center gap-6 font-bold uppercase tracking-wider text-xs text-stone-700 dark:text-gray-200">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="hover:text-[#1b4332] dark:hover:text-[#5EEAD4] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions / Toggles en Píldoras Suaves #f0ede8 */}
        <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 flex-shrink-0">
          {/* Fingerprint / Huella icon */}
          <button
            type="button"
            onClick={() => setIsBioModalOpen(true)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f0ede8] dark:bg-stone-800 flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#e6e2dc] dark:hover:bg-stone-700 transition-colors shadow-2xs"
            title={isSpanish ? "Acceso biométrico / Registro seguro" : "Biometric access / Secure login"}
            aria-label={isSpanish ? "Acceso biométrico" : "Biometric access"}
          >
            <Fingerprint className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Theme mode toggle */}
          <ThemeToggle />

          {/* Language selector badge */}
          <div className="h-8 sm:h-9 px-1.5 sm:px-2 rounded-full bg-[#f0ede8] dark:bg-stone-800 flex items-center gap-1 text-[10px] font-bold text-gray-800 dark:text-gray-200 shadow-2xs">
            <LanguageSwitcher />
          </div>

          {/* Hamburger menu icon */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#f0ede8] dark:bg-stone-800 flex items-center justify-center text-gray-800 dark:text-gray-200 hover:bg-[#e6e2dc] dark:hover:bg-stone-700 transition-colors shadow-2xs md:hidden"
            aria-label={isSpanish ? "Menú móvil" : "Mobile menu"}
          >
            {isMobileMenuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>
      </header>

      {/* Menú Móvil Desplegable */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-y border-stone-200 dark:border-gray-800 bg-white/98 dark:bg-[#12131A]/98 backdrop-blur-xl px-4 py-3 space-y-1 shadow-lg animate-in fade-in duration-200">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 px-3 rounded-lg text-stone-800 dark:text-gray-100 font-bold text-xs uppercase hover:bg-pink-50 dark:hover:bg-gray-800"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#1b4332] dark:text-[#E6C98B]" />
            </Link>
          ))}
        </div>
      )}

      {/* 4. HIGHLIGHT COUTURE PILL */}
      <div className="px-4 mt-1 mb-4 max-w-md mx-auto">
        <div className="bg-[#fae1df] dark:bg-pink-950/40 py-1.5 px-3 rounded-full text-center border border-[#f3d2d6] dark:border-pink-900/40 shadow-2xs">
          <span className="text-[9.5px] font-bold tracking-[0.16em] text-[#933c4f] dark:text-pink-300 uppercase">
            • HOUSTON COUTURE BOUTIQUE •
          </span>
        </div>
      </div>

      {/* 5. HERO SECTION WITH COMPACT 2-COLUMN LAYOUT */}
      <section className="px-4 relative overflow-hidden max-w-4xl mx-auto">
        {/* Subtle Ambient Background Glow */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#fde9eb]/70 dark:bg-pink-900/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="flex items-start justify-between gap-2 sm:gap-6">
          {/* Left Editorial Column */}
          <div className="w-[58%] sm:w-[60%] pt-2 z-10">
            {/* Eyebrow */}
            <p className="text-[8.5px] sm:text-[10px] font-bold tracking-[0.2em] text-[#92C21E] uppercase mb-1.5 flex items-center gap-1">
              <span>ART FLORAL • HOUSTON</span>
            </p>

            {/* Main Title */}
            <h1 className="text-[27px] sm:text-4xl lg:text-5xl leading-[1.08] text-[#1c2e24] dark:text-white font-serif mb-1 font-medium tracking-tight">
              Flowers
              <br />
              that make
              <br />
              them
            </h1>

            {/* Calligraphy Cursive line */}
            <div className="text-[38px] sm:text-5xl lg:text-6xl leading-[0.9] text-[#7a5843] dark:text-[#ff8fa3] font-script-custom mb-3 pl-1 italic">
              feel loved ♡
            </div>

            {/* Description Paragraph */}
            <p className="text-[10px] sm:text-xs leading-[1.4] text-gray-600 dark:text-gray-300 mb-4 max-w-[210px] sm:max-w-md font-medium">
              {isSpanish
                ? "Entrega de flores de alta costura en el mismo día en Houston, TX y área metropolitana. Composiciones de lujo para momentos inolvidables."
                : "Same-day haute couture flower delivery in Houston, TX and metropolitan area. Luxury arrangements for unforgettable moments."}
            </p>

            {/* Botones CTA y Cupón 3% OFF */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 bg-[#1b4332] hover:bg-[#143326] text-white text-[10.5px] sm:text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-all hover:scale-102 active:scale-98"
              >
                <span>SHOP COLLECTION</span>
                <span>→</span>
              </a>

              <button
                type="button"
                onClick={() => setIsCouponModalOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#fff0f3] dark:bg-pink-950/40 hover:bg-[#ffe0e6] dark:hover:bg-pink-950/70 text-[#b8335b] dark:text-pink-300 text-[10px] sm:text-xs font-bold px-3 py-2 rounded-full border border-pink-200 dark:border-pink-800 shadow-xs transition-all hover:scale-102 active:scale-98 cursor-pointer"
                title={isSpanish ? "Ver cupón de 10% de descuento" : "View 10% OFF coupon"}
              >
                <span>🏷️</span>
                <span>10% OFF</span>
              </button>
            </div>
          </div>

          {/* Right Photographic Column: Hatbox with Roses (Clickable Lightbox Trigger) */}
          <div className="w-[42%] sm:w-[40%] relative z-20 -mr-2 sm:mr-0 mt-1">
            <button
              type="button"
              onClick={() => setIsCouponModalOpen(true)}
              className="block group w-full text-left cursor-pointer focus:outline-none"
              title={isSpanish ? "Toca para ver en alta resolución y obtener cupón 10% OFF" : "Tap to view high-res & get 10% OFF coupon"}
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg border border-[#f0e4db]/80 dark:border-gray-800 bg-[#fff5f5] dark:bg-stone-900 group-hover:scale-[1.02] transition-transform duration-300">
                <img
                  src={optimizeImageKitUrl(featuredProductImage, 640, 82)}
                  width={320}
                  height={320}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={featuredProductTitle}
                />
                {/* Badge interactivo superpuesto */}
                <div className="absolute bottom-2 left-1.5 right-1.5 z-10">
                  <div className="bg-black/75 backdrop-blur-md text-white text-[8.5px] sm:text-[10px] font-bold py-1 px-2 rounded-xl flex items-center justify-between border border-white/20 shadow-md">
                    <span className="flex items-center gap-1 text-[#ffccd5]">
                      <span>🎁</span>
                      <span>10% OFF</span>
                    </span>
                    <span className="text-[7.5px] sm:text-[8.5px] uppercase tracking-wider text-pink-200 underline">
                      {isSpanish ? "Ver cupón" : "Get code"}
                    </span>
                  </div>
                </div>
              </div>
            </button>
            {/* Decorative falling rose petals */}
            <div className="absolute -bottom-2 -left-2 w-5 h-3 bg-[#c71f37] rounded-full rotate-45 shadow-sm opacity-90 pointer-events-none" />
            <div className="absolute bottom-2 -right-1 w-4 h-2.5 bg-[#a01328] rounded-full -rotate-12 shadow-sm opacity-80 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 6. 5 CIRCULAR CATEGORIES (EXACT ROW FROM REFERENCE) */}
      <section className="mt-8 mb-6 px-3 max-w-4xl mx-auto">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4 text-center items-start">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center group cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              <div
                className={`w-14 h-14 sm:w-18 sm:h-18 rounded-full p-0.5 bg-gradient-to-tr ${cat.ringGradient} shadow-sm flex items-center justify-center`}
              >
                <img
                  src={optimizeImageKitUrl(cat.image, 160, 80)}
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full rounded-full object-cover"
                  alt={cat.name}
                />
              </div>
              <span className="text-[8px] sm:text-[10px] font-bold text-gray-800 dark:text-gray-200 tracking-tight leading-tight uppercase mt-2 group-hover:text-[#b8335b] dark:group-hover:text-[#ff8fa3] transition-colors">
                {cat.twoLines.map((line, lIdx) => (
                  <React.Fragment key={lIdx}>
                    {line}
                    {lIdx < cat.twoLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Modal Biométrico */}
      {isBioModalOpen && (
        <CustomerBiometricModal
          isOpen={isBioModalOpen}
          onClose={() => setIsBioModalOpen(false)}
        />
      )}

      {/* Modal Lightbox de Imagen de Temporada y Cupón Interactivo (Vigente hasta el 23 de Dic) */}
      {isPromoActive && (
        <HeroImageCouponModal
          isOpen={isCouponModalOpen}
          onClose={() => setIsCouponModalOpen(false)}
          imageUrl={heroPageFixedImage}
          title={isSpanish ? activeTheme.titleEs : activeTheme.titleEn}
          badgeLabel={isSpanish ? activeTheme.badgeEs : activeTheme.badgeEn}
          headline={isSpanish ? activeTheme.headlineEs : activeTheme.headlineEn}
          subtitle={isSpanish ? activeTheme.subtitleEs : activeTheme.subtitleEn}
          promoEndText={isSpanish ? "Válido hasta el 23 de diciembre" : "Valid through December 23"}
          locale={locale}
          couponCode="SANTA"
          discountPercent={10}
        />
      )}
    </div>
  );
};
