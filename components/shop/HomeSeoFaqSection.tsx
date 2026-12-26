import Link from "next/link";
import {
  HOME_FAQS_EN,
  HOME_FAQS_ES,
  getFaqSchema,
  getLocalBusinessSchema,
  safeJsonLd,
} from "@/lib/seo-utils";

interface HomeSeoFaqSectionProps {
  locale?: "en" | "es";
  siteConfig?: any;
}

export function HomeSeoFaqSection({
  locale = "en",
  siteConfig,
}: HomeSeoFaqSectionProps) {
  const isSpanish = locale === "es";
  const faqs = isSpanish ? HOME_FAQS_ES : HOME_FAQS_EN;

  const links = [
    {
      href: "/same-day-flower-delivery-houston",
      label: isSpanish
        ? "Same-Day Flower Delivery Houston (EN)"
        : "Same-Day Flower Delivery Houston",
    },
    {
      href: "/roses-delivery-houston",
      label: isSpanish ? "Roses Delivery Houston (EN)" : "Roses Delivery Houston",
    },
    {
      href: "/birthday-flower-delivery-houston",
      label: isSpanish ? "Birthday Flowers Houston (EN)" : "Birthday Flowers Houston",
    },
    {
      href: "/anniversary-flowers-houston",
      label: isSpanish ? "Anniversary Flowers Houston (EN)" : "Anniversary Flowers Houston",
    },
    {
      href: "/funeral-sympathy-flowers-houston",
      label: isSpanish
        ? "Funeral & Sympathy Flowers Houston (EN)"
        : "Funeral & Sympathy Flowers Houston",
    },
    {
      href: "/es/delivery-houston",
      label: isSpanish
        ? "Flores a Domicilio en Houston (ES)"
        : "Flores a Domicilio Houston (ES)",
    },
    {
      href: "/es/ramos-de-rosas-houston",
      label: isSpanish ? "Ramos de Rosas en Houston (ES)" : "Ramos de Rosas Houston (ES)",
    },
    { href: "/houston/river-oaks", label: "River Oaks" },
    { href: "/houston/the-galleria", label: "The Galleria" },
    { href: "/houston/memorial", label: "Memorial" },
    { href: "/houston/katy", label: "Katy" },
    { href: "/houston/the-woodlands", label: "The Woodlands" },
  ];

  return (
    <section
      aria-labelledby="faq-houston-heading"
      className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-stone-200 dark:border-stone-800"
    >
      {/* JSON-LD Florist (LocalBusiness) + FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(getLocalBusinessSchema(siteConfig)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(getFaqSchema(faqs)),
        }}
      />

      <div className="text-center mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#92C21E] mb-1">
          {isSpanish ? "Spring Branch West • Houston, TX 77080" : "Spring Branch West • Houston, TX 77080"}
        </p>
        <h2
          id="faq-houston-heading"
          className="text-2xl sm:text-3xl font-serif font-bold text-[#163422] dark:text-[#E6C98B]"
        >
          {isSpanish
            ? "Preguntas Frecuentes sobre Entrega en Houston"
            : "Houston Flower Delivery FAQ"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-stone-50 dark:bg-[#141A16] border border-stone-200/80 dark:border-white/10 rounded-2xl p-5"
          >
            <h3 className="text-sm font-bold text-stone-900 dark:text-white mb-2">
              {faq.question}
            </h3>
            <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs font-bold px-4 py-2 rounded-full border border-stone-300 dark:border-stone-700 text-[#163422] dark:text-[#E6C98B] hover:bg-[#163422] hover:text-white dark:hover:bg-[#E6C98B] dark:hover:text-stone-950 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
