/**
 * Utilidad ligera sin dependencias externas para Stripe Checkout (REST API v1).
 * Utiliza BONBONFLOWERHOUSTON_STRIPE_SECRET_KEY configurada en Vercel.
 */

export function getStripeSecretKey(): string {
  return (
    process.env.BONBONFLOWERHOUSTON_STRIPE_SECRET_KEY ||
    process.env.STRIPE_SECRET_KEY ||
    ""
  ).trim();
}

export async function createStripeCheckoutSession(params: {
  orderId: string;
  amountCents: number;
  customerEmail?: string;
  productSummary?: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const secretKey = getStripeSecretKey();
  if (!secretKey) {
    throw new Error("Falta la variable BONBONFLOWERHOUSTON_STRIPE_SECRET_KEY en el servidor.");
  }

  const body = new URLSearchParams();
  body.append("mode", "payment");
  body.append("success_url", params.successUrl);
  body.append("cancel_url", params.cancelUrl);
  body.append("client_reference_id", params.orderId);
  body.append("metadata[orderId]", params.orderId);
  body.append("line_items[0][price_data][currency]", "usd");
  body.append("line_items[0][price_data][unit_amount]", String(Math.max(50, Math.round(params.amountCents))));
  body.append(
    "line_items[0][price_data][product_data][name]",
    params.productSummary || `Bonbon Flowers Houston - Order #${params.orderId}`
  );
  body.append("line_items[0][quantity]", "1");

  if (params.customerEmail && params.customerEmail.includes("@")) {
    body.append("customer_email", params.customerEmail.trim());
  }

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || "Error al crear la sesión de Stripe Checkout.");
  }

  return data as { id: string; url: string };
}

export async function verifyStripeCheckoutSession(sessionId: string) {
  const secretKey = getStripeSecretKey();
  if (!secretKey || !sessionId) return null;

  try {
    const res = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    return (await res.json()) as {
      id: string;
      payment_status: string;
      payment_intent?: string;
      client_reference_id?: string;
      amount_total?: number;
    };
  } catch {
    return null;
  }
}
