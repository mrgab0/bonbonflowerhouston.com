import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { BUSINESS_INFO, HOME_FAQS_EN, SITE_URL } from "@/lib/seo-utils";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export async function GET() {
  let products: any[] = [];
  try {
    await dbConnect();
    products = await Product.find(
      { isDeleted: { $ne: true }, isActive: { $ne: false } },
      "name slug price category"
    )
      .sort({ isFeatured: -1, createdAt: -1 })
      .limit(80)
      .lean();
  } catch (err) {
    console.error("Error loading products for llms.txt:", err);
  }

  const productLines = products
    .filter((p: any) => p?.slug && p?.name)
    .map(
      (p: any) =>
        `- [${p.name}](${SITE_URL}/productos/${p.slug}) — $${Number(p.price || 0).toFixed(2)} USD${
          p.category ? ` (${p.category})` : ""
        }`
    )
    .join("\n");

  const faqLines = HOME_FAQS_EN.map(
    (f) => `### ${f.question}\n${f.answer}`
  ).join("\n\n");

  const body = `# ${BUSINESS_INFO.name}

> Luxury boutique florist in Spring Branch West, Houston, TX offering same-day hand delivery of Ecuadorian roses, custom bouquets, teddy bears, chocolates, and sympathy arrangements.

## Business Details (NAP)
- **Name:** ${BUSINESS_INFO.name}
- **Address:** ${BUSINESS_INFO.fullAddress} (${BUSINESS_INFO.neighborhood})
- **Phone / WhatsApp:** ${BUSINESS_INFO.displayPhone} (${BUSINESS_INFO.whatsappUrl})
- **Email:** ${BUSINESS_INFO.email}
- **Website:** ${SITE_URL}
- **Instagram:** ${BUSINESS_INFO.instagramUrl}
- **Facebook:** ${BUSINESS_INFO.facebookUrl}

## Store Hours
- Monday – Friday: 9:00 AM – 6:00 PM
- Saturday: 10:00 AM – 3:00 PM
- Sunday: Special events & advance orders delivery

## Same-Day Delivery Rates (Houston, TX)
Calculated transparently per mile from ${BUSINESS_INFO.fullAddress}:
- **Express VIP (30–45 min):** $3.00 / mile
- **Priority (1 hour):** $2.00 / mile
- **Standard (3 hours):** $1.25 / mile
- **Scheduled Morning (8am–12pm) / Afternoon (1pm–6pm):** $1.00 / mile
- **Night Surprise (8pm–10pm):** $2.50 / mile
- **Studio Pickup (9546 Hammerly Blvd):** Free ($0)

## Payment Methods
- Credit / Debit Cards, Apple Pay & Google Pay (via Stripe Checkout)
- Zelle, CashApp, PayPal, Square, and Cash

## Key Pages
- [Home (English)](${SITE_URL}/)
- [Inicio (Español)](${SITE_URL}/es)
- [Same-Day Flower Delivery Houston](${SITE_URL}/same-day-flower-delivery-houston)
- [Roses Delivery Houston](${SITE_URL}/roses-delivery-houston)
- [Birthday Flower Delivery Houston](${SITE_URL}/birthday-flower-delivery-houston)
- [Anniversary Flowers Houston](${SITE_URL}/anniversary-flowers-houston)
- [Funeral & Sympathy Flowers Houston](${SITE_URL}/funeral-sympathy-flowers-houston)
- [Flores a Domicilio Houston (ES)](${SITE_URL}/es/delivery-houston)
- [Ramos de Rosas Houston (ES)](${SITE_URL}/es/ramos-de-rosas-houston)
- [Google Shopping Feed](${SITE_URL}/api/feeds/google-shopping.xml)
- [River Oaks Delivery](${SITE_URL}/houston/river-oaks)
- [The Galleria Delivery](${SITE_URL}/houston/the-galleria)
- [Memorial Delivery](${SITE_URL}/houston/memorial)
- [Katy Delivery](${SITE_URL}/houston/katy)
- [The Woodlands Delivery](${SITE_URL}/houston/the-woodlands)
- [Full Catalog](${SITE_URL}/productos)
- [Contact](${SITE_URL}/contacto)

## Active Floral Catalog
${productLines || "- View full catalog at " + SITE_URL + "/productos"}

## Frequently Asked Questions
${faqLines}
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
