import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { Addon } from "@/lib/models/Addon";
import { notFound, redirect } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { normalizeAddon } from "@/lib/utils/addonCategories";
import {
  SITE_URL,
  constructMetadata,
  getBreadcrumbSchema,
  getProductSchema,
  safeJsonLd,
} from "@/lib/seo-utils";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale?: string }>;
}): Promise<Metadata> {
  try {
    await dbConnect();
    const { slug, locale } = await params;
    const isEs = locale === "es";
    const prod: any = await Product.findOne({ slug, isActive: { $ne: false }, isDeleted: { $ne: true } })
      .select("name description images price slug category")
      .lean();
    if (!prod) {
      return { title: isEs ? "Arreglo no encontrado" : "Arrangement Not Found" };
    }
    const priceStr = Number(prod.price || 0).toFixed(2);
    const shortDesc =
      (typeof prod.description === "string" && prod.description.replace(/\s+/g, " ").trim().slice(0, 155)) ||
      (isEs
        ? `Ordena ${prod.name} ($${priceStr}) con entrega el mismo día en Houston, TX en Bonbon Flowers Houston.`
        : `Order ${prod.name} ($${priceStr}) with same-day flower delivery in Houston, TX from Bonbon Flowers Houston.`);
    return constructMetadata({
      title: `${prod.name} — $${priceStr} | Houston`,
      description: shortDesc,
      image: Array.isArray(prod.images) ? prod.images[0] : undefined,
      path: `${isEs ? "/es" : ""}/productos/${prod.slug}`,
      locale: isEs ? "es" : "en",
      languages: {
        "en-US": `${SITE_URL}/productos/${prod.slug}`,
        "es-US": `${SITE_URL}/es/productos/${prod.slug}`,
        "x-default": `${SITE_URL}/productos/${prod.slug}`,
      },
    });
  } catch {
    return { title: "Bonbon Flowers Houston" };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string; locale?: string }> }) {
  await dbConnect();
  
  const resolvedParams = await params;
  const [productDocRaw, globalAddons] = await Promise.all([
    Product.findOne({ slug: resolvedParams.slug })
      .populate('addons')
      .lean(),
    Addon.find({ isActive: { $ne: false }, isDeleted: { $ne: true } })
      .sort({ order: 1, createdAt: 1 })
      .lean(),
  ]);

  const productDoc: any = productDocRaw;

  if (!productDoc || productDoc.isActive === false || productDoc.isDeleted === true) {
    notFound();
  }

  // Si el producto solicitado es una variante secundaria (hijo), redirigir al padre
  const parentProduct: any = await Product.findOne({
    variants: productDoc._id,
    isActive: { $ne: false },
  }).select('slug').lean();

  if (parentProduct && parentProduct.slug && parentProduct.slug !== resolvedParams.slug) {
    const localePrefix = resolvedParams.locale ? `/${resolvedParams.locale}` : '';
    redirect(`${localePrefix}/productos/${parentProduct.slug}`);
  }

  // Garantizar que todos los adicionales activos (Ferrero, peluches, globos) estén disponibles en todos los productos
  if (!productDoc.addons || productDoc.addons.length === 0) {
    productDoc.addons = globalAddons;
  } else {
    const existingIds = new Set(
      (productDoc.addons || [])
        .filter(Boolean)
        .map((a: any) => (a._id ? a._id.toString() : a.toString()))
    );
    const missing = (globalAddons || []).filter(
      (a: any) => a && !existingIds.has(a._id ? a._id.toString() : a.toString())
    );
    productDoc.addons = [...productDoc.addons, ...missing];
  }
  productDoc.addons = (productDoc.addons || []).filter(Boolean).map(normalizeAddon);

  // No renderizar variantes en la vista individual del producto
  productDoc.variants = [];

  // Convertimos a JSON plano para que React pueda pasarlo a un Client Component
  const product = JSON.parse(JSON.stringify(productDoc));
  const loc: "en" | "es" = resolvedParams.locale === "es" ? "es" : "en";
  const prefix = loc === "es" ? "/es" : "";

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: loc === "es" ? "Inicio" : "Home", url: `${SITE_URL}${prefix}` || SITE_URL },
    { name: loc === "es" ? "Catálogo" : "Catalog", url: `${SITE_URL}${prefix}/productos` },
    { name: product.name, url: `${SITE_URL}${prefix}/productos/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(getProductSchema(product, loc)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <ProductDetail product={product} />
    </>
  );
}
