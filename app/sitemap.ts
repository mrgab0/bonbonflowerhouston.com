import { MetadataRoute } from "next";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { Post } from "@/lib/models/Post";
import { SITE_URL } from "@/lib/seo-utils";
import { HOUSTON_NEIGHBORHOODS } from "@/lib/seo-landings";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/es`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/same-day-flower-delivery-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/roses-delivery-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/birthday-flower-delivery-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/anniversary-flowers-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/funeral-sympathy-flowers-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/es/delivery-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/es/ramos-de-rosas-houston`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...HOUSTON_NEIGHBORHOODS.map((n) => ({
      url: `${SITE_URL}/houston/${n.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${SITE_URL}/productos`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/es/productos`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/nosotros`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/es/nosotros`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/contacto`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/es/contacto`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  let productRoutes: MetadataRoute.Sitemap = [];
  let postRoutes: MetadataRoute.Sitemap = [];

  try {
    await dbConnect();
    const [products, posts] = await Promise.all([
      Product.find(
        { isDeleted: { $ne: true }, isActive: { $ne: false } },
        "slug updatedAt"
      ).lean(),
      Post.find({ published: { $ne: false } }, "slug updatedAt").lean().catch(() => []),
    ]);

    productRoutes = (products || [])
      .filter((p: any) => p?.slug)
      .flatMap((prod: any) => {
        const lastModified = prod.updatedAt ? new Date(prod.updatedAt) : now;
        return [
          {
            url: `${SITE_URL}/productos/${prod.slug}`,
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
          {
            url: `${SITE_URL}/es/productos/${prod.slug}`,
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.75,
          },
        ];
      });

    postRoutes = (posts || [])
      .filter((p: any) => p?.slug)
      .flatMap((post: any) => {
        const lastModified = post.updatedAt ? new Date(post.updatedAt) : now;
        return [
          {
            url: `${SITE_URL}/nosotros/${post.slug}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.65,
          },
          {
            url: `${SITE_URL}/es/nosotros/${post.slug}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          },
        ];
      });
  } catch (error) {
    console.error("Error al generar sitemap dinámico desde MongoDB:", error);
  }

  return [...staticRoutes, ...productRoutes, ...postRoutes];
}
