import { BUSINESS_INFO, FaqItem, SITE_URL } from "@/lib/seo-utils";

export interface SeoLandingConfig {
  id: string;
  locale: "en" | "es";
  path: string;
  alternatePath?: string;
  alternateLocale?: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  serviceType: string;
  filterKeywords?: string[];
  faqs: FaqItem[];
  zones: string[];
  zips: string[];
}

export const DELIVERY_RATES_EN = [
  { name: "Express VIP", time: "30–45 min", rate: "$3.00 / mile" },
  { name: "Priority Delivery", time: "1 hour", rate: "$2.00 / mile" },
  { name: "Standard Delivery", time: "3 hours", rate: "$1.25 / mile" },
  { name: "Scheduled Morning / Afternoon", time: "8 AM–12 PM / 1 PM–6 PM", rate: "$1.00 / mile" },
  { name: "Night Surprise Delivery", time: "8 PM–10 PM", rate: "$2.50 / mile" },
  { name: "Studio Pickup (9546 Hammerly Blvd)", time: "Ready same day", rate: "FREE ($0)" },
];

export const DELIVERY_RATES_ES = [
  { name: "Entrega Express VIP", time: "30–45 min", rate: "$3.00 / milla" },
  { name: "Entrega Prioritaria", time: "1 hora", rate: "$2.00 / milla" },
  { name: "Entrega Estándar", time: "3 horas", rate: "$1.25 / milla" },
  { name: "Programada Mañana / Tarde", time: "8am–12pm / 1pm–6pm", rate: "$1.00 / milla" },
  { name: "Entrega Nocturna Sorpresa", time: "8pm–10pm", rate: "$2.50 / milla" },
  { name: "Retiro en Taller (9546 Hammerly Blvd)", time: "Disponible hoy", rate: "GRATIS ($0)" },
];

const HOUSTON_ZONES = [
  "Spring Branch West",
  "Spring Branch",
  "Houston Heights",
  "Memorial",
  "River Oaks",
  "The Galleria",
  "Downtown Houston",
  "Texas Medical Center",
  "Houston Methodist Hospital",
  "Energy Corridor",
  "Katy, TX",
  "The Woodlands, TX",
];

const HOUSTON_ZIPS = [
  "77080", "77055", "77024", "77079", "77077",
  "77057", "77056", "77008", "77002", "77030",
  "77092", "77084", "77015", "77070",
];

export const SEO_LANDINGS: Record<string, SeoLandingConfig> = {
  "same-day-en": {
    id: "same-day-en",
    locale: "en",
    path: "/same-day-flower-delivery-houston",
    alternatePath: "/es/delivery-houston",
    alternateLocale: "es-US",
    metaTitle: "Same-Day Flower Delivery Houston, TX",
    metaDescription: `Order same-day hand-delivered flowers across Houston, TX from ${BUSINESS_INFO.fullAddress}. Express VIP 30–45 min, Priority 1h, Standard 3h & free studio pickup.`,
    eyebrow: "SAME-DAY DELIVERY • HOUSTON, TX 77080",
    h1: "Same-Day Flower Delivery in Houston, TX",
    intro:
      "Hand-crafted Ecuadorian rose bouquets and luxury arrangements delivered across Houston directly from our Spring Branch West studio at 9546 Hammerly Boulevard.",
    serviceType: "Same-Day Flower Delivery",
    zones: HOUSTON_ZONES,
    zips: HOUSTON_ZIPS,
    faqs: [
      {
        question: "How fast can you deliver flowers in Houston today?",
        answer:
          "We offer Express VIP delivery in 30–45 minutes ($3.00/mile), Priority delivery in 1 hour ($2.00/mile), Standard delivery in 3 hours ($1.25/mile), and scheduled morning or afternoon windows ($1.00/mile).",
      },
      {
        question: "Where do you dispatch flower deliveries from in Houston?",
        answer:
          "Every arrangement is designed and dispatched from our studio at 9546 Hammerly Boulevard, Houston, TX 77080 (Spring Branch West). Free pickup is available Mon–Fri 9 AM–6 PM and Sat 10 AM–3 PM.",
      },
      {
        question: "Do you deliver to hospitals and offices in Houston?",
        answer:
          "Yes. We regularly deliver to Texas Medical Center (77030), Houston Methodist Hospital, Downtown Houston offices (77002), The Galleria, Memorial, and River Oaks.",
      },
    ],
  },
  "roses-en": {
    id: "roses-en",
    locale: "en",
    path: "/roses-delivery-houston",
    metaTitle: "Roses Delivery Houston, TX | Luxury Rose Bouquets",
    metaDescription:
      "Shop luxury Ecuadorian red, pink, white & custom rose bouquets with same-day roses delivery in Houston, TX. Free pickup in Spring Branch West (77080).",
    eyebrow: "LUXURY ROSES • HOUSTON, TX",
    h1: "Roses Delivery in Houston, TX",
    intro:
      "From romantic 25 and 50 rose bouquets to statement 100-rose hatboxes, every stem is hand-selected and arranged in our Houston boutique with custom satin ribbon and calligraphy card options.",
    serviceType: "Luxury Roses Delivery",
    filterKeywords: ["rose", "rosa", "bouquet", "ramo", "buchon", "corazon", "heart"],
    zones: HOUSTON_ZONES,
    zips: HOUSTON_ZIPS,
    faqs: [
      {
        question: "Do you offer 50 and 100 rose bouquet delivery in Houston?",
        answer:
          "Yes. We specialize in 25, 50, and 100 long-stem Ecuadorian rose bouquets in red, light pink, hot pink, white, deep purple, and bicolor designs with same-day Houston delivery.",
      },
      {
        question: "Can I add chocolates or a teddy bear to my rose bouquet?",
        answer:
          "Yes. On any product page you can add Ferrero Rocher chocolates, plush teddy bears, foil balloons, custom satin ribbon text, and a personalized gift card.",
      },
      {
        question: "What payment options are available for rose delivery?",
        answer:
          "You can pay online via Stripe Checkout (Credit/Debit Card, Apple Pay, Google Pay), Zelle, CashApp, PayPal, Square, or Cash.",
      },
    ],
  },
  "funeral-en": {
    id: "funeral-en",
    locale: "en",
    path: "/funeral-sympathy-flowers-houston",
    metaTitle: "Funeral & Sympathy Flowers Houston, TX",
    metaDescription:
      "Elegant white roses, sympathy bouquets, and tribute floral arrangements delivered with care to Houston homes, churches, funeral homes, and Texas Medical Center.",
    eyebrow: "SYMPATHY & TRIBUTE • HOUSTON, TX",
    h1: "Funeral & Sympathy Flowers in Houston, TX",
    intro:
      "Thoughtful, dignified floral tributes arranged with fresh white and soft-tone roses. Reliable hand delivery to Houston residences, churches, funeral homes, and hospitals including Texas Medical Center.",
    serviceType: "Funeral and Sympathy Flower Delivery",
    filterKeywords: ["white", "blan", "sympathy", "funeral", "angel", "peace", "lily", "tribute"],
    zones: HOUSTON_ZONES,
    zips: HOUSTON_ZIPS,
    faqs: [
      {
        question: "Do you deliver sympathy flowers to Houston hospitals and funeral homes?",
        answer:
          "Yes. We deliver to Texas Medical Center (77030), Houston Methodist Hospital, local churches, funeral homes, and private residences throughout Houston, TX.",
      },
      {
        question: "Can I include a personalized condolence message card?",
        answer:
          "Yes. Every arrangement includes the option to enter a custom condolence message card directly during checkout.",
      },
      {
        question: "How quickly can sympathy arrangements be delivered?",
        answer:
          "Same-day delivery is available with Priority (1 hour), Standard (3 hours), or scheduled delivery windows dispatched from 9546 Hammerly Blvd, Houston, TX 77080.",
      },
    ],
  },
  "delivery-es": {
    id: "delivery-es",
    locale: "es",
    path: "/es/delivery-houston",
    alternatePath: "/same-day-flower-delivery-houston",
    alternateLocale: "en-US",
    metaTitle: "Flores a Domicilio en Houston, TX | Entrega el Mismo Día",
    metaDescription:
      "Florería en Houston TX con entrega el mismo día desde 9546 Hammerly Blvd (77080). Ramos de rosas, arreglos de lujo y regalos con tarifa transparente por milla.",
    eyebrow: "FLORERÍA EN HOUSTON, TX • 77080",
    h1: "Flores a Domicilio el Mismo Día en Houston, TX",
    intro:
      "En Bonbon Flowers Houston diseñamos ramos de rosas ecuatorianas y arreglos de alta costura con entrega a domicilio el mismo día en Spring Branch West, Heights, Galleria, River Oaks, Downtown y todo Houston.",
    serviceType: "Entrega de Flores a Domicilio en Houston",
    zones: HOUSTON_ZONES,
    zips: HOUSTON_ZIPS,
    faqs: [
      {
        question: "¿Cuánto cuesta el envío de flores a domicilio en Houston?",
        answer:
          "Calculamos el envío por milla desde 9546 Hammerly Blvd (TX 77080): Programada $1.00/milla, Estándar (3h) $1.25/milla, Prioritaria (1h) $2.00/milla, Nocturna $2.50/milla y Express VIP (30–45 min) $3.00/milla. Retiro en taller gratis.",
      },
      {
        question: "¿Dónde está ubicada Bonbon Flowers Houston?",
        answer:
          "Nuestro taller está en 9546 Hammerly Boulevard, Houston, TX 77080 (Spring Branch West). Puedes retirar tu pedido sin costo de lunes a viernes de 9am a 6pm y sábados de 10am a 3pm.",
      },
      {
        question: "¿Aceptan Zelle y tarjetas de crédito?",
        answer:
          "Sí. Aceptamos tarjetas de crédito/débito, Apple Pay y Google Pay vía Stripe Checkout, además de Zelle, CashApp, PayPal, Square y efectivo.",
      },
    ],
  },
};

export function getLandingUrl(cfg: SeoLandingConfig): string {
  return `${SITE_URL}${cfg.path}`;
}
