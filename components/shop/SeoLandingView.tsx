import Link from "next/link";
import { MapPin, Truck, MessageCircle, ArrowRight } from "lucide-react";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { Footer } from "@/components/shop/Footer";
import {
  DELIVERY_RATES_EN,
  DELIVERY_RATES_ES,
  SEO_LANDINGS,
  SeoLandingConfig,
  getLandingUrl,
} from "@/lib/seo-landings";
import {
  BUSINESS_INFO,
  SITE_URL,
  getBreadcrumbSchema,
  getFaqSchema,
  getLocalBusinessSchema,
  getServiceSchema,
  safeJsonLd,
} from "@/lib/seo-utils";

interface SeoLandingViewProps {
  config: SeoLandingConfig;
  products: any[];
  siteConfig?: any;
}

export function SeoLandingView({ config, products, siteConfig }: SeoLandingViewProps) {
  const isEs = config.locale === "es";
  const prefix = isEs ? "/es" : "";
  const rates = isEs ? DELIVERY_RATES_ES : DELIVERY_RATES_EN;
  const pageUrl = getLandingUrl(config);

  // Filtrado por intención si aplica; si hay menos de 3 coincidencias muestra el catálogo completo
  let displayedProducts = products || [];
  if (config.filterKeywords && config.filterKeywords.length > 0) {
    const matched = displayedProducts.filter((p: any) => {
      const hay = `${p.name || ""} ${p.category || ""} ${p.description || ""}`.toLowerCase();
      return config.filterKeywords!.some((kw) => hay.includes(kw));
    });
    if (matched.length >= 3) {
      displayedProducts = matched;
    }
  }
  displayedProducts = displayedProducts.slice(0, 12);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isEs ? "Inicio" : "Home", url: isEs ? `${SITE_URL}/es` : SITE_URL },
    { name: config.h1, url: pageUrl },
  ]);

  const serviceSchema = getServiceSchema({
    name: config.h1,
    description: config.metaDescription,
    url: pageUrl,
    serviceType: config.serviceType,
  });

  const crossLinks = Object.values(SEO_LANDINGS).filter((l) => l.id !== config.id);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0C10] text-stone-900 dark:text-stone-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(getLocalBusinessSchema(siteConfig)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(getFaqSchema(config.faqs)) }}
      />

      <ShopHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-500 dark:text-stone-400 mb-4 flex items-center gap-2">
            <Link href={isEs ? "/es" : "/"} className="hover:underline">
              {isEs ? "Inicio" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-stone-800 dark:text-stone-200 font-semibold">{config.h1}</span>
          </nav>

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#92C21E] mb-2">
            {config.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#163422] dark:text-[#E6C98B] leading-tight mb-4">
            {config.h1}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed mb-6">
            {config.intro}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`${prefix}/productos`}
              className="inline-flex items-center gap-2 bg-[#163422] hover:bg-[#1F452E] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-md transition-colors"
            >
              <span>{isEs ? "Ver Catálogo Completo" : "Shop Full Collection"}</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-md transition-colors"
            >
              <MessageCircle size={15} />
              <span>WhatsApp {BUSINESS_INFO.displayPhone}</span>
            </a>
          </div>
        </section>

        {/* Tabla de tarifas y tiempos citable por IAs */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2 mb-4">
            <Truck size={18} className="text-[#163422] dark:text-[#E6C98B]" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold">
              {isEs
                ? "Tarifas y Tiempos de Entrega en Houston"
                : "Houston Delivery Rates & Speeds"}
            </h2>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mb-4">
            {isEs
              ? `Calculado por milla desde nuestro taller: ${BUSINESS_INFO.fullAddress}.`
              : `Calculated per mile from our studio: ${BUSINESS_INFO.fullAddress}.`}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-100 dark:bg-[#141A16] text-stone-800 dark:text-stone-200">
                <tr>
                  <th className="p-3.5 font-bold">{isEs ? "Modalidad" : "Option"}</th>
                  <th className="p-3.5 font-bold">{isEs ? "Tiempo" : "Window"}</th>
                  <th className="p-3.5 font-bold">{isEs ? "Tarifa" : "Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {rates.map((r) => (
                  <tr key={r.name}>
                    <td className="p-3.5 font-semibold">{r.name}</td>
                    <td className="p-3.5 text-stone-600 dark:text-stone-300">{r.time}</td>
                    <td className="p-3.5 font-bold text-[#163422] dark:text-[#E6C98B]">{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Catálogo vivo de MongoDB */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-stone-200 dark:border-stone-800">
          <h2 className="text-xl sm:text-2xl font-serif font-bold mb-6">
            {isEs ? "Arreglos Disponibles Hoy en Houston" : "Arrangements Available Today in Houston"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayedProducts.map((p: any) => (
              <Link
                key={String(p._id)}
                href={`${prefix}/productos/${p.slug}`}
                className="group bg-white dark:bg-[#141A16] border border-stone-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="aspect-square bg-stone-100 dark:bg-stone-900 overflow-hidden">
                  {p.images?.[0] && (
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="p-3">
                  <h3 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white line-clamp-2">
                    {p.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-extrabold text-[#163422] dark:text-[#E6C98B] mt-1">
                    ${Number(p.price || 0).toFixed(2)} USD
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Zonas y ZIP codes */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={18} className="text-[#163422] dark:text-[#E6C98B]" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold">
              {isEs ? "Zonas y Códigos Postales de Houston" : "Houston Neighborhoods & ZIP Codes We Serve"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {config.zones.map((z) => (
              <span
                key={z}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 dark:bg-[#141A16] border border-stone-200 dark:border-stone-800"
              >
                {z}
              </span>
            ))}
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            ZIP Codes: {config.zips.join(" • ")}
          </p>
        </section>

        {/* FAQs */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-stone-200 dark:border-stone-800">
          <h2 className="text-xl sm:text-2xl font-serif font-bold mb-5">
            {isEs ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {config.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-stone-50 dark:bg-[#141A16] border border-stone-200 dark:border-white/10 rounded-2xl p-5"
              >
                <h3 className="text-sm font-bold mb-2">{faq.question}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {crossLinks.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className="text-xs font-bold px-4 py-2 rounded-full border border-stone-300 dark:border-stone-700 text-[#163422] dark:text-[#E6C98B] hover:bg-[#163422] hover:text-white dark:hover:bg-[#E6C98B] dark:hover:text-stone-950 transition-colors"
              >
                {link.h1}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer siteConfig={siteConfig} />
    </div>
  );
}
