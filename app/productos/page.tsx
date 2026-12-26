import { Suspense } from "react";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getAddons } from "@/lib/actions/addon";
import { CatalogClient } from "@/components/shop/CatalogClient";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";
import { SITE_URL, constructMetadata } from "@/lib/seo-utils";

export const metadata = constructMetadata({
  title: "Flower Catalog | Luxury Bouquets & Roses Houston",
  description:
    "Browse all luxury rose bouquets, hatboxes, teddy bears, chocolates & gifts with same-day flower delivery in Houston, TX.",
  path: "/productos",
  locale: "en",
  languages: {
    "en-US": `${SITE_URL}/productos`,
    "es-US": `${SITE_URL}/es/productos`,
    "x-default": `${SITE_URL}/productos`,
  },
});

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ProductosCatalogPage() {
  await dbConnect();
  const rawProducts = await Product.find({ isActive: { $ne: false } })
    .sort({ isFeatured: -1, createdAt: -1 })
    .lean();
  const plainProducts = JSON.parse(JSON.stringify(rawProducts));
  const products = filterUniqueVariantProducts(plainProducts);

  const addonsRes = await getAddons();
  const addons = addonsRes.success ? addonsRes.data : [];

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F9F9F9] dark:bg-[#0B0C10] p-12 text-center text-stone-500 dark:text-stone-400">Cargando Catálogo...</div>}>
      <CatalogClient initialProducts={products} initialAddons={addons} />
    </Suspense>
  );
}
