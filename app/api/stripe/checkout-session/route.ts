import { NextRequest, NextResponse } from "next/server";
import { createStripeCheckoutSession } from "@/lib/utils/stripeServer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, total, customerEmail, locale, itemsSummary } = body || {};

    if (!orderId || typeof total !== "number" || total <= 0) {
      return NextResponse.json(
        { success: false, error: "Datos de orden inválidos para Stripe." },
        { status: 400 }
      );
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://www.bonbonflowershouston.com";

    const prefix = locale === "es" ? "/es" : "";
    const successUrl = `${origin}${prefix}/checkout/confirmacion?orderId=${encodeURIComponent(
      orderId
    )}&session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}${prefix}/checkout?stripe_canceled=1`;

    const session = await createStripeCheckoutSession({
      orderId: String(orderId),
      amountCents: Math.round(total * 100),
      customerEmail,
      productSummary: itemsSummary || `Bonbon Flowers Houston - Orden #${orderId}`,
      successUrl,
      cancelUrl,
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error: any) {
    console.error("Error en /api/stripe/checkout-session:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "No se pudo iniciar Stripe Checkout." },
      { status: 500 }
    );
  }
}
