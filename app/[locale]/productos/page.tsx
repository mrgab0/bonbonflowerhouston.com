import { Suspense } from "react";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getAddons } from "@/lib/actions/addon";
import { CatalogClient } from "@/components/shop/CatalogClient";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";
import { SITE_URL, constructMetadata } from "@/lib/seo-utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === "es";
  return constructMetadata({
    title: isEs
      ? "Catálogo de Flores | Ramos y Rosas en Houston"
      : "Flower Catalog | Luxury Bouquets & Roses Houston",
    description: isEs
      ? "Explora todos nuestros ramos de rosas ecuatorianas, cajas de lujo, peluches y chocolates con envío el mismo día en Houston, TX."
      : "Browse all luxury rose bouquets, hatboxes, teddy bears, chocolates & gifts with same-day flower delivery in Houston, TX.",
    path: isEs ? "/es/productos" : "/productos",
    locale: isEs ? "es" : "en",
    languages: {
      "en-US": `${SITE_URL}/productos`,
      "es-US": `${SITE_URL}/es/productos`,
      "x-default": `${SITE_URL}/productos`,
    },
  });
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function LocalizedProductosCatalogPage() {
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
