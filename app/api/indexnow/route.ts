import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/adminAuth";
import { notifyIndexNow } from "@/lib/utils/indexnow";
import { SITE_URL } from "@/lib/seo-utils";

export async function POST(req: NextRequest) {
  const isAuthed = await verifyAdminSession();
  if (!isAuthed) {
    return NextResponse.json({ success: false, error: "No autorizado" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const urls: string[] = Array.isArray(body?.urls) && body.urls.length > 0
      ? body.urls
      : [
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

    const ok = await notifyIndexNow(urls);
    return NextResponse.json({ success: ok, submitted: urls.length });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Error" }, { status: 500 });
  }
}
