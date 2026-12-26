import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getSiteConfig } from "@/lib/actions/siteConfig";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";
import { SeoLandingView } from "@/components/shop/SeoLandingView";
import { HOUSTON_NEIGHBORHOODS, buildNeighborhoodLanding } from "@/lib/seo-landings";
import { constructMetadata } from "@/lib/seo-utils";
import type { Metadata } from "next";

export const revalidate = 300;

export function generateStaticParams() {
  return HOUSTON_NEIGHBORHOODS.map((n) => ({ neighborhood: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ neighborhood: string }>;
}): Promise<Metadata> {
  const { neighborhood } = await params;
  const cfg = buildNeighborhoodLanding(neighborhood);
  if (!cfg) return { title: "Bonbon Flowers Houston" };
  return constructMetadata({
    title: cfg.metaTitle,
    description: cfg.metaDescription,
    path: cfg.path,
    locale: "en",
  });
}

export default async function HoustonNeighborhoodPage({
  params,
}: {
  params: Promise<{ neighborhood: string }>;
}) {
  const { neighborhood } = await params;
  const cfg = buildNeighborhoodLanding(neighborhood);
  if (!cfg) notFound();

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
    console.warn("Neighborhood landing DB fallback:", err);
  }
  return <SeoLandingView config={cfg} products={products} siteConfig={siteConfig} />;
}
