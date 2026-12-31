import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/adminAuth";
import { notifyIndexNow } from "@/lib/utils/indexnow";
import { SITE_URL } from "@/lib/seo-utils";
import { HOUSTON_NEIGHBORHOODS } from "@/lib/seo-landings";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { Post } from "@/lib/models/Post";

export async function POST(req: NextRequest) {
  const isAuthed = await verifyAdminSession();
  if (!isAuthed) {
    return NextResponse.json({ success: false, error: "No autorizado" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    let urls: string[];

    if (Array.isArray(body?.urls) && body.urls.length > 0) {
      urls = body.urls;
    } else if (body?.all === true) {
      const staticUrls = [
        `${SITE_URL}`,
        `${SITE_URL}/es`,
        `${SITE_URL}/same-day-flower-delivery-houston`,
        `${SITE_URL}/roses-delivery-houston`,
        `${SITE_URL}/birthday-flower-delivery-houston`,
        `${SITE_URL}/anniversary-flowers-houston`,
        `${SITE_URL}/funeral-sympathy-flowers-houston`,
        `${SITE_URL}/es/delivery-houston`,
        `${SITE_URL}/es/ramos-de-rosas-houston`,
        ...HOUSTON_NEIGHBORHOODS.map((n) => `${SITE_URL}/houston/${n.slug}`),
        `${SITE_URL}/productos`,
        `${SITE_URL}/es/productos`,
        `${SITE_URL}/nosotros`,
        `${SITE_URL}/es/nosotros`,
        `${SITE_URL}/contacto`,
        `${SITE_URL}/es/contacto`,
      ];

      await dbConnect();
      const [products, posts] = await Promise.all([
        Product.find({ isDeleted: { $ne: true }, isActive: { $ne: false } }, "slug").lean(),
        Post.find({ published: { $ne: false } }, "slug").lean().catch(() => []),
      ]);

      const productUrls = (products || [])
        .filter((p: any) => p?.slug)
        .flatMap((p: any) => [
          `${SITE_URL}/productos/${p.slug}`,
          `${SITE_URL}/es/productos/${p.slug}`,
        ]);

      const postUrls = (posts || [])
        .filter((p: any) => p?.slug)
        .flatMap((p: any) => [
          `${SITE_URL}/nosotros/${p.slug}`,
          `${SITE_URL}/es/nosotros/${p.slug}`,
        ]);

      urls = Array.from(new Set([...staticUrls, ...productUrls, ...postUrls]));
    } else {
      urls = [
        `${SITE_URL}/`,
        `${SITE_URL}/es`,
        `${SITE_URL}/productos`,
        `${SITE_URL}/same-day-flower-delivery-houston`,
        `${SITE_URL}/roses-delivery-houston`,
        `${SITE_URL}/funeral-sympathy-flowers-houston`,
        `${SITE_URL}/birthday-flower-delivery-houston`,
        `${SITE_URL}/anniversary-flowers-houston`,
        `${SITE_URL}/es/delivery-houston`,
        `${SITE_URL}/es/ramos-de-rosas-houston`,
      ];
    }

    const ok = await notifyIndexNow(urls);
    return NextResponse.json({ success: ok, submitted: urls.length });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Error" }, { status: 500 });
  }
}
