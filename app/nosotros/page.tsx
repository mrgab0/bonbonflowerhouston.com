import { getPosts } from "@/lib/actions/post";
import { NosotrosClient } from "@/components/shop/NosotrosClient";
import { Metadata } from "next";
import { SITE_URL } from "@/lib/seo-utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us & Floral Blog | Bonbon Flowers Houston",
  description: "Discover the story of Bonbon Flowers Houston in Houston, TX. Luxury floral arrangements, rose bouquets, and flower care guides.",
  alternates: {
    canonical: `${SITE_URL}/nosotros`,
    languages: {
      "en-US": `${SITE_URL}/nosotros`,
      "es-US": `${SITE_URL}/es/nosotros`,
      "x-default": `${SITE_URL}/nosotros`,
    },
  },
  openGraph: {
    title: "About Us & Floral Blog | Bonbon Flowers Houston",
    description: "Luxury floral boutique in Houston, Texas. Discover our story and floral blog.",
    url: `${SITE_URL}/nosotros`,
    images: ["https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200"]
  }
};

export default async function NosotrosPage() {
  const { data: posts } = await getPosts({ publishedOnly: true, language: "en" });

  return <NosotrosClient initialPosts={posts || []} locale="en" />;
}
