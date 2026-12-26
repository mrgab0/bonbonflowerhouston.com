import { getPosts } from "@/lib/actions/post";
import { NosotrosClient } from "@/components/shop/NosotrosClient";
import { Metadata } from "next";
import { SITE_URL } from "@/lib/seo-utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nosotros & Blog Floral | Bonbon Flowers Houston",
  description: "Conoce la historia de Bonbon Flowers Houston en Houston, TX. Arreglos florales de lujo, ramos buchones y guías de cuidado de flores.",
  alternates: {
    canonical: `${SITE_URL}/nosotros`,
    languages: {
      "en-US": `${SITE_URL}/nosotros`,
      "es-US": `${SITE_URL}/es/nosotros`,
      "x-default": `${SITE_URL}/nosotros`,
    },
  },
  openGraph: {
    title: "Nosotros & Blog Floral | Bonbon Flowers Houston",
    description: "Boutique floral de lujo en Houston, Texas. Descubre nuestra historia y blog floral.",
    url: `${SITE_URL}/nosotros`,
    images: ["https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200"]
  }
};

export default async function NosotrosPage() {
  const { data: posts } = await getPosts({ publishedOnly: true, language: "es" });

  return <NosotrosClient initialPosts={posts || []} locale="es" />;
}
