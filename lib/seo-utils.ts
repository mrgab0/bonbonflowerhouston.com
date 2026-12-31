import type { Metadata } from "next";

const RAW_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.bonbonflowershouston.com")
).replace(/\/+$/, "");

// Unifica dominio canónico con www. (evita 216 redirecciones 308 en sitemap/canonical/llms.txt)
export const SITE_URL = RAW_SITE_URL.replace(
  /^https?:\/\/bonbonflowershouston\.com$/i,
  "https://www.bonbonflowershouston.com"
);

export const BUSINESS_INFO = {
  name: "Bonbon Flowers Houston",
  legalName: "Bonbon Flowers Houston",
  streetAddress: "9546 Hammerly Boulevard",
  neighborhood: "Spring Branch West",
  city: "Houston",
  state: "TX",
  postalCode: "77080",
  country: "US",
  fullAddress: "9546 Hammerly Boulevard, Houston, TX 77080",
  latitude: 29.8105,
  longitude: -95.5323,
  phone: "+1-346-739-2730",
  displayPhone: "(346) 739-2730",
  email: "contacto@bonbonflowershouston.com",
  whatsappUrl:
    "https://wa.me/13467392730?text=Hello!%20I%20would%20like%20to%20order%20flowers%20in%20Houston.",
  instagramUrl: "https://www.instagram.com/bonbonflowers__",
  facebookUrl: "https://www.facebook.com/bonbon.flowers.2025",
  logoUrl: `${SITE_URL}/logo.png`,
  priceRange: "$$",
  areaServed: [
    "Houston, TX",
    "Spring Branch West",
    "Spring Branch",
    "Houston Heights",
    "River Oaks",
    "The Galleria",
    "Downtown Houston",
    "Texas Medical Center",
    "Memorial",
    "Katy, TX",
    "The Woodlands, TX",
    "77080",
    "77055",
    "77024",
    "77079",
    "77077",
    "77057",
    "77056",
    "77008",
    "77002",
    "77030",
    "77092",
    "77084",
  ],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS_EN: FaqItem[] = [
  {
    question: "Do you offer same-day flower delivery in Houston, TX?",
    answer:
      "Yes. Bonbon Flowers Houston offers same-day hand delivery across Houston, TX from our studio at 9546 Hammerly Boulevard, Houston, TX 77080. Options include Express VIP (30–45 min), Priority (1 hour), Standard (3 hours), scheduled morning/afternoon slots, and surprise night delivery (8–10 PM).",
  },
  {
    question: "How much does flower delivery cost in Houston?",
    answer:
      "Delivery is calculated transparently per mile from 9546 Hammerly Blvd (TX 77080): Scheduled Morning/Afternoon is $1.00/mile, Standard (3h) is $1.25/mile, Priority (1h) is $2.00/mile, Night Surprise is $2.50/mile, and Express VIP (30–45 min) is $3.00/mile. Studio pickup is always free ($0).",
  },
  {
    question: "Which Houston neighborhoods and ZIP codes do you deliver to?",
    answer:
      "We deliver across Spring Branch West (77080), Spring Branch, Memorial, River Oaks, The Galleria (77056/77057), Houston Heights (77008), Downtown Houston (77002), Texas Medical Center (77030), Energy Corridor (77077/77079), Katy, and The Woodlands.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Credit & Debit Cards, Apple Pay, and Google Pay via Stripe Checkout, plus Zelle, CashApp, PayPal, Square, and Cash on delivery or pickup.",
  },
  {
    question: "Can I add chocolates, balloons, or a custom ribbon message?",
    answer:
      "Yes. Every bouquet can be paired with Ferrero Rocher chocolates, plush teddy bears, foil balloons, custom satin ribbon messages, and a personalized calligraphed gift card at checkout.",
  },
];

export const HOME_FAQS_ES: FaqItem[] = [
  {
    question: "¿Hacen entrega de flores el mismo día en Houston, TX?",
    answer:
      "Sí. Bonbon Flowers Houston ofrece entregas a domicilio el mismo día desde nuestro taller en 9546 Hammerly Boulevard, Houston, TX 77080. Contamos con envío Express VIP (30–45 min), Prioritario (1 hora), Estándar (3 horas), turnos programados y entrega nocturna sorpresa (8–10 PM).",
  },
  {
    question: "¿Cuánto cuesta el delivery de flores en Houston?",
    answer:
      "El envío se calcula de forma transparente por milla desde 9546 Hammerly Blvd (TX 77080): Turno Mañana/Tarde $1.00/milla, Estándar (3h) $1.25/milla, Prioritario (1h) $2.00/milla, Nocturno $2.50/milla y Express VIP (30–45 min) $3.00/milla. El retiro en taller es siempre gratis ($0).",
  },
  {
    question: "¿En qué zonas y códigos postales de Houston entregan?",
    answer:
      "Cubrimos Spring Branch West (77080), Spring Branch, Memorial, River Oaks, The Galleria (77056/77057), Houston Heights (77008), Downtown Houston (77002), Texas Medical Center (77030), Energy Corridor (77077/77079), Katy y The Woodlands.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos tarjetas de crédito/débito, Apple Pay y Google Pay mediante Stripe Checkout, además de Zelle, CashApp, PayPal, Square y efectivo.",
  },
  {
    question: "¿Puedo agregar chocolates, peluches o cinta personalizada?",
    answer:
      "Sí. Todos nuestros arreglos permiten añadir chocolates Ferrero Rocher, osos de peluche, globos, listón personalizado y tarjeta caligrafiada con tu dedicatoria antes de finalizar la compra.",
  },
];

/**
 * Serialización segura de JSON-LD evitando cierre accidental de etiqueta <script>.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Schema.org Product para rich snippets y Google Shopping.
 */
export function getProductSchema(
  product: any,
  locale: "en" | "es" = "en"
): Record<string, any> {
  const prefix = locale === "es" ? "/es" : "";
  const url = `${SITE_URL}${prefix}/productos/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: Array.isArray(product.images) ? product.images.filter(Boolean) : [],
    description:
      (typeof product.description === "string" && product.description.trim()) ||
      `${product.name} — luxury floral arrangement with same-day delivery in Houston, TX by Bonbon Flowers Houston.`,
    sku: product.sku || (product._id ? String(product._id) : product.slug),
    brand: {
      "@type": "Brand",
      name: BUSINESS_INFO.name,
    },
    category: product.category || "Floral Arrangements",
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      price: Number(product.price || 0).toFixed(2),
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.stock === 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Florist",
        name: BUSINESS_INFO.name,
        url: SITE_URL,
      },
    },
  };
}

/**
 * Schema.org Florist (LocalBusiness) con NAP real en Spring Branch West, Houston, TX.
 */
export function getLocalBusinessSchema(config?: any): Record<string, any> {
  const sameAs = [
    config?.instagramUrl || BUSINESS_INFO.instagramUrl,
    config?.facebookUrl || BUSINESS_INFO.facebookUrl,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    "@id": `${SITE_URL}/#florist`,
    name: config?.businessName || BUSINESS_INFO.name,
    url: SITE_URL,
    image: config?.ogImage || BUSINESS_INFO.logoUrl,
    logo: BUSINESS_INFO.logoUrl,
    telephone: config?.businessPhone || BUSINESS_INFO.phone,
    email: config?.contactEmail || BUSINESS_INFO.email,
    priceRange: BUSINESS_INFO.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: config?.businessAddress || BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.state,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: BUSINESS_INFO.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.latitude,
      longitude: BUSINESS_INFO.longitude,
    },
    areaServed: BUSINESS_INFO.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "15:00",
      },
    ],
    sameAs,
  };
}

/**
 * Schema.org Service para landing pages de delivery y ocasiones.
 */
export function getServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}): Record<string, any> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: params.url,
    serviceType: params.serviceType,
    provider: {
      "@type": "Florist",
      "@id": `${SITE_URL}/#florist`,
      name: BUSINESS_INFO.name,
      url: SITE_URL,
      telephone: BUSINESS_INFO.phone,
    },
    areaServed: {
      "@type": "City",
      name: "Houston, TX",
    },
  };
}

/**
 * Schema.org BreadcrumbList.
 */
export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, any> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Schema.org FAQPage para citaciones directas en ChatGPT, Perplexity y Google AI Overviews.
 */
export function getFaqSchema(faqs: FaqItem[]): Record<string, any> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Schema.org Article para posts del blog floral (/nosotros/[slug] y /es/nosotros/[slug]).
 */
export function getArticleSchema(
  post: any,
  locale: "en" | "es" = "en"
): Record<string, any> {
  const prefix = locale === "es" ? "/es" : "";
  const url = `${SITE_URL}${prefix}/nosotros/${post.slug}`;
  const published = post.createdAt ? new Date(post.createdAt).toISOString() : undefined;
  const modified = post.updatedAt ? new Date(post.updatedAt).toISOString() : published;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || post.title,
    image: [post.mainImage || BUSINESS_INFO.logoUrl],
    inLanguage: locale === "es" ? "es-US" : "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    author: {
      "@type": "Organization",
      name: BUSINESS_INFO.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Florist",
      "@id": `${SITE_URL}/#florist`,
      name: BUSINESS_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: BUSINESS_INFO.logoUrl,
      },
    },
  };
}

/**
 * Helper centralizado para generar Metadata Next.js con canonical, hreflang, OpenGraph y Twitter.
 */
export function constructMetadata({
  title,
  description,
  image,
  path = "/",
  locale = "en",
  languages,
}: {
  title: string;
  description: string;
  image?: string;
  path?: string;
  locale?: "en" | "es";
  languages?: Record<string, string>;
}): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const ogImage = image || BUSINESS_INFO.logoUrl;

  return {
    title,
    description,
    alternates: {
      canonical: fullUrl,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: BUSINESS_INFO.name,
      locale: locale === "es" ? "es_US" : "en_US",
      images: [{ url: ogImage, alt: title }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
