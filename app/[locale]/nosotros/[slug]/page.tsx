import { getPostBySlug } from "@/lib/actions/post";
import { BlogPostDetail } from "@/components/shop/BlogPostDetail";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, getArticleSchema, getBreadcrumbSchema, safeJsonLd } from "@/lib/seo-utils";

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const isEs = locale === "es";
  const res = await getPostBySlug(slug);

  if (!res.success || !res.data) {
    return {
      title: isEs
        ? "Artículo no encontrado | Bonbon Flowers Houston"
        : "Article Not Found | Bonbon Flowers Houston",
      description: isEs
        ? "El artículo solicitado no fue encontrado en Bonbon Flowers."
        : "The requested article was not found on Bonbon Flowers Houston."
    };
  }

  const post = res.data;
  const pageUrl = isEs ? `${SITE_URL}/es/nosotros/${slug}` : `${SITE_URL}/nosotros/${slug}`;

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
      locale: isEs ? "es_US" : "en_US",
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

export default async function LocalizedBlogPostPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const isEs = locale === "es";
  const res = await getPostBySlug(slug);

  if (!res.success || !res.data) {
    notFound();
  }

  const post = res.data;
  const lang = isEs ? "es" : "en";
  const articleSchema = getArticleSchema(post, lang);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isEs ? "Inicio" : "Home", url: isEs ? `${SITE_URL}/es` : SITE_URL },
    { name: isEs ? "Nosotros & Blog" : "About & Blog", url: isEs ? `${SITE_URL}/es/nosotros` : `${SITE_URL}/nosotros` },
    { name: post.title, url: isEs ? `${SITE_URL}/es/nosotros/${slug}` : `${SITE_URL}/nosotros/${slug}` },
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
      <BlogPostDetail post={post} locale={lang} />
    </>
  );
}
