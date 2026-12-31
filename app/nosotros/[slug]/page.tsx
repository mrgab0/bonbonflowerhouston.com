import { getPostBySlug } from "@/lib/actions/post";
import { BlogPostDetail } from "@/components/shop/BlogPostDetail";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, getArticleSchema, getBreadcrumbSchema, safeJsonLd } from "@/lib/seo-utils";

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPostBySlug(slug);

  if (!res.success || !res.data) {
    return {
      title: "Article Not Found | Bonbon Flowers Houston",
      description: "The requested article was not found on Bonbon Flowers Houston."
    };
  }

  const post = res.data;
  const pageUrl = `${SITE_URL}/nosotros/${slug}`;

  return {
    title: `${post.title} | Bonbon Flowers Houston`,
    description: post.excerpt || post.title,
    alternates: {
      canonical: pageUrl,
      languages: {
        "en-US": `${SITE_URL}/nosotros/${slug}`,
        "es-US": `${SITE_URL}/es/nosotros/${slug}`,
        "x-default": `${SITE_URL}/nosotros/${slug}`,
      },
    },
    openGraph: {
      title: `${post.title} | Bonbon Flowers Houston`,
      description: post.excerpt || post.title,
      url: pageUrl,
      locale: "en_US",
      type: "article",
      publishedTime: post.createdAt ? new Date(post.createdAt).toISOString() : undefined,
      images: [post.mainImage || "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200"]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || post.title,
      images: [post.mainImage || "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200"]
    }
  };
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await getPostBySlug(slug);

  if (!res.success || !res.data) {
    notFound();
  }

  const post = res.data;
  const articleSchema = getArticleSchema(post, "en");
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "About & Blog", url: `${SITE_URL}/nosotros` },
    { name: post.title, url: `${SITE_URL}/nosotros/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <BlogPostDetail post={post} locale="en" />
    </>
  );
}
