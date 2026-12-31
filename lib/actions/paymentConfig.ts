"use server";

import dbConnect from "@/lib/db";
import { PaymentConfig } from "@/lib/models/PaymentConfig";
import { revalidatePath } from "next/cache";

const DEFAULT_PAYMENT_CONFIGS: Record<string, any> = {
  stripe: {
    methodId: "stripe",
    title: "Card / Apple Pay (Stripe)",
    holderName: "Stripe Secure Checkout",
    accountDetail: "Visa, Mastercard, AMEX, Apple Pay & Google Pay",
    qrImage: "",
    instructions: "1. Click 'Place Order' below.\n2. You will be redirected to Stripe's encrypted checkout.\n3. Pay with Card, Apple Pay, or Google Pay and return automatically to your confirmation.",
    linkUrl: "",
    isActive: true,
  },
  zelle: {
    methodId: "zelle",
    title: "Zelle",
    holderName: "Bonbon Flowers Houston",
    accountDetail: "pagos@bonbonflowershouston.com",
    qrImage: "",
    instructions: "1. Open your bank app or Zelle.\n2. Click 'Copy Details' above to copy our official email or phone.\n3. Send the exact order total.\n4. Enter your transfer reference number below and confirm your order.",
    linkUrl: "",
    isActive: true,
  },
  cashapp: {
    methodId: "cashapp",
    title: "CashApp",
    holderName: "Bonbon Flowers Houston",
    accountDetail: "$BonbonFlowers",
    qrImage: "",
    instructions: "1. Open CashApp.\n2. Click 'Copy Details' above to copy our official $Cashtag.\n3. Send the exact order total.\n4. Paste your confirmation code or transaction ID below.",
    linkUrl: "",
    isActive: true,
  },
  paypal: {
    methodId: "paypal",
    title: "PayPal",
    holderName: "Bonbon Flowers Houston",
    accountDetail: "pagos@bonbonflowershouston.com",
    qrImage: "",
    instructions: "1. Copy our email or click 'Pay via PayPal'.\n2. Send the exact order total.\n3. Enter your PayPal transaction ID or email below.",
    linkUrl: "https://paypal.me/bonbonflowers",
    isActive: true,
  },
  square: {
    methodId: "square",
    title: "Square (Card)",
    holderName: "Square Secure Payment",
    accountDetail: "Credit / Debit Card Payment",
    qrImage: "",
    instructions: "1. Click 'Pay via Square' to open Square's secure payment page.\n2. Enter your Visa, Mastercard, or AMEX card.\n3. Copy your receipt or confirmation number and paste it below.",
    linkUrl: "https://square.link/u/boutiqueflowers",
    isActive: true,
  },
  efectivo: {
    methodId: "efectivo",
    title: "Cash",
    holderName: "Main Boutique Studio",
    accountDetail: "Cash on Delivery / Pickup",
    qrImage: "",
    instructions: "1. Pay in exact cash when your order is delivered or when picking up at our studio.\n2. No reference number required. Click 'Place Order' to confirm!",
    linkUrl: "",
    isActive: true,
  },
};

export async function getDefaultPaymentConfigs() {
  return JSON.parse(JSON.stringify(DEFAULT_PAYMENT_CONFIGS));
}

export async function getPaymentConfigs() {
  await dbConnect();
  try {
    const dbConfigs = await PaymentConfig.find({}).lean();
    const map: Record<string, any> = JSON.parse(JSON.stringify(DEFAULT_PAYMENT_CONFIGS));

    dbConfigs.forEach((cfg: any) => {
      map[cfg.methodId] = JSON.parse(JSON.stringify(cfg));
    });

    return { success: true, data: map };
  } catch (error) {
    console.error("Error al obtener configuraciones de pago:", error);
    return { success: true, data: JSON.parse(JSON.stringify(DEFAULT_PAYMENT_CONFIGS)) };
  }
}

export async function updatePaymentConfig(methodId: string, formData: FormData) {
  await dbConnect();
  try {
    const holderName = formData.get("holderName") as string || "";
    const accountDetail = formData.get("accountDetail") as string || "";
    const qrImage = formData.get("qrImage") as string || "";
    const instructions = formData.get("instructions") as string || "";
    const linkUrl = formData.get("linkUrl") as string || "";
    const title = formData.get("title") as string || DEFAULT_PAYMENT_CONFIGS[methodId]?.title || methodId;

    const isActiveInput = formData.get("isActive");
    const updateData: any = {
      methodId,
      title,
      holderName,
      accountDetail,
      qrImage,
      instructions,
      linkUrl,
      updatedAt: new Date(),
    };

    if (isActiveInput !== null) {
      updateData.isActive = isActiveInput === "true";
    }

    await PaymentConfig.findOneAndUpdate(
      { methodId },
      updateData,
      { upsert: true, new: true }
    );

    revalidatePath("/admin/pagos");
    revalidatePath("/checkout");
    revalidatePath("/es/checkout");
    revalidatePath("/en/checkout");
    return { success: true };
  } catch (error) {
    console.error("Error al actualizar datos de pago:", error);
    return { success: false, error: "No se pudieron actualizar los datos de pago." };
  }
}

export async function togglePaymentActive(methodId: string, isActive: boolean) {
  await dbConnect();
  try {
    await PaymentConfig.findOneAndUpdate(
      { methodId },
      { isActive, updatedAt: new Date() },
      { upsert: true, new: true }
    );

    revalidatePath("/admin/pagos");
    revalidatePath("/checkout");
    revalidatePath("/es/checkout");
    revalidatePath("/en/checkout");
    return { success: true };
  } catch (error) {
    console.error("Error al pausar/publicar método de pago:", error);
    return { success: false, error: "No se pudo cambiar el estado del método de pago." };
  }
}
