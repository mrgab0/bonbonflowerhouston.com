import { Order } from "@/lib/models/Order";
import dbConnect from "@/lib/db";
import { CheckoutConfirmationClient } from "@/components/shop/CheckoutConfirmationClient";
import { verifyStripeCheckoutSession } from "@/lib/utils/stripeServer";

export default async function LocalizedConfirmacionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orderId: string; session_id?: string }>;
}) {
  const { locale } = await params;
  const { orderId, session_id } = await searchParams;
  await dbConnect();

  if (session_id && orderId) {
    const stripeSession = await verifyStripeCheckoutSession(session_id);
    if (stripeSession && stripeSession.payment_status === "paid") {
      await Order.updateOne(
        { orderId },
        { $set: { paymentRef: `STRIPE_PAID:${stripeSession.payment_intent || stripeSession.id}` } }
      );
    }
  }

  const orderDoc = await Order.findOne({ orderId }).lean();
  const order = orderDoc ? JSON.parse(JSON.stringify(orderDoc)) : null;

  return (
    <CheckoutConfirmationClient
      orderId={orderId}
      order={order}
      locale={locale}
    />
  );
}
