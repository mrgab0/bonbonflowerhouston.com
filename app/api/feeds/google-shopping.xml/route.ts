import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { BUSINESS_INFO, SITE_URL } from "@/lib/seo-utils";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  let products: any[] = [];
  try {
    await dbConnect();
    products = await Product.find(
      { isActive: { $ne: false }, isDeleted: { $ne: true } },
      "name slug sku description price images stock category"
    )
      .sort({ isFeatured: -1, createdAt: -1 })
      .lean();
  } catch (err) {
    console.error("Error generating Google Shopping feed:", err);
  }

  const itemsXml = products
    .filter((p: any) => p?.slug && p?.name && Number(p.price) > 0 && p.images?.[0])
    .map((p: any) => {
      const id = escapeXml(p.sku || String(p._id));
      const title = escapeXml(String(p.name).slice(0, 150));
      const descRaw =
        (typeof p.description === "string" && p.description.replace(/\s+/g, " ").trim()) ||
        `${p.name} with same-day flower delivery in Houston, TX by ${BUSINESS_INFO.name}.`;
      const description = escapeXml(descRaw.slice(0, 4900));
      const link = escapeXml(`${SITE_URL}/productos/${p.slug}`);
      const imageLink = escapeXml(p.images[0]);
      const availability = p.stock === 0 ? "out of stock" : "in stock";
      const price = `${Number(p.price).toFixed(2)} USD`;
      const category = escapeXml(p.category || "Floral Arrangements");

      return `    <item>
      <g:id>${id}</g:id>
      <g:title>${title}</g:title>
      <g:description>${description}</g:description>
      <g:link>${link}</g:link>
      <g:image_link>${imageLink}</g:image_link>
      <g:availability>${availability}</g:availability>
      <g:price>${price}</g:price>
      <g:brand>${escapeXml(BUSINESS_INFO.name)}</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>Home &amp; Garden &gt; Decor &gt; Artificial &amp; Dried Flowers &gt; Cut Flowers</g:google_product_category>
      <g:product_type>${category}</g:product_type>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(BUSINESS_INFO.name)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>Luxury floral boutique in Houston, TX with same-day delivery</description>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
