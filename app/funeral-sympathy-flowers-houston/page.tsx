import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getSiteConfig } from "@/lib/actions/siteConfig";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";
import { SeoLandingView } from "@/components/shop/SeoLandingView";
import { SEO_LANDINGS } from "@/lib/seo-landings";
import { constructMetadata } from "@/lib/seo-utils";

export const revalidate = 300;

const cfg = SEO_LANDINGS["funeral-en"];

export const metadata = constructMetadata({
  title: cfg.metaTitle,
  description: cfg.metaDescription,
  path: cfg.path,
  locale: "en",
});

export default async function FuneralSympathyFlowersHoustonPage() {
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
