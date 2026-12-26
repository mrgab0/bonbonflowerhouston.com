import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getSiteConfig } from "@/lib/actions/siteConfig";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";
import { SeoLandingView } from "@/components/shop/SeoLandingView";
import { SEO_LANDINGS } from "@/lib/seo-landings";
import { SITE_URL, constructMetadata } from "@/lib/seo-utils";

export const revalidate = 300;

const cfg = SEO_LANDINGS["delivery-es"];

export const metadata = constructMetadata({
  title: cfg.metaTitle,
  description: cfg.metaDescription,
  path: cfg.path,
  locale: "es",
  languages: {
    "es-US": `${SITE_URL}/es/delivery-houston`,
    "en-US": `${SITE_URL}/same-day-flower-delivery-houston`,
    "x-default": `${SITE_URL}/same-day-flower-delivery-houston`,
  },
});

export default async function DeliveryHoustonEsPage() {
  let products: any[] = [];
  let siteConfig: any = null;
  try {
    await dbConnect();
    const [raw, siteRes] = await Promise.all([
      Product.find({ isActive: { $ne: false }, isDeleted: { $ne: true } })
        .sort({ isFeatured: -1, createdAt: -1 })
        .lean(),
      getSiteConfig(),
    ]);
    products = filterUniqueVariantProducts(JSON.parse(JSON.stringify(raw || [])));
    siteConfig = siteRes?.data;
  } catch (err) {
    console.warn("SEO landing DB fallback:", err);
  }
  return <SeoLandingView config={cfg} products={products} siteConfig={siteConfig} />;
}
