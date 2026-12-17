import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { verifyAdminSession } from "@/lib/adminAuth";
import { revalidatePath } from "next/cache";

const BRAND_REGEX = /gabriela['’]?s\s*flowers|flowers\s*for\s*you|flowersforyou/gi;

function sanitizeText(value?: string): string {
  if (!value || typeof value !== "string") return value || "";
  return value.replace(BRAND_REGEX, "Bonbon Flowers");
}

export async function POST() {
  try {
    const isAuthed = await verifyAdminSession();
    if (!isAuthed) {
      return NextResponse.json(
        { success: false, error: "No autorizado" },
        { status: 401 }
      );
    }

    await dbConnect();

    const candidates = await Product.find({
      $or: [
        { name: BRAND_REGEX },
        { description: BRAND_REGEX },
        { careInstructions: BRAND_REGEX },
        { "features.label": BRAND_REGEX },
        { "features.value": BRAND_REGEX },
      ],
    });

    let updatedCount = 0;

    for (const product of candidates) {
      let modified = false;

      const cleanName = sanitizeText(product.name);
      if (product.name && cleanName !== product.name) {
        product.name = cleanName;
        modified = true;
      }
      const cleanDesc = sanitizeText(product.description);
      if (product.description && cleanDesc !== product.description) {
        product.description = cleanDesc;
        modified = true;
      }
      const cleanCare = sanitizeText(product.careInstructions);
      if (product.careInstructions && cleanCare !== product.careInstructions) {
        product.careInstructions = cleanCare;
        modified = true;
      }
      if (Array.isArray(product.features)) {
        for (const feat of product.features) {
          const cleanLabel = sanitizeText(feat?.label);
          if (feat?.label && cleanLabel !== feat.label) {
            feat.label = cleanLabel;
            modified = true;
          }
          const cleanValue = sanitizeText(feat?.value);
          if (feat?.value && cleanValue !== feat.value) {
            feat.value = cleanValue;
            modified = true;
          }
        }
      }

      if (modified) {
        await product.save();
        updatedCount += 1;
      }
    }

    revalidatePath("/");
    revalidatePath("/es");
    revalidatePath("/productos");
    revalidatePath("/es/productos");
    revalidatePath("/admin/productos");

    return NextResponse.json({
      success: true,
      scanned: candidates.length,
      updatedCount,
    });
  } catch (error: any) {
    console.error("Error sanitizando marcas en productos:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error interno al limpiar textos." },
      { status: 500 }
    );
  }
}
