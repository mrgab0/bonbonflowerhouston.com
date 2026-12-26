import { ContactFormClient } from "@/components/shop/ContactFormClient";
import { SITE_URL, constructMetadata } from "@/lib/seo-utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === "es";
  return constructMetadata({
    title: isEs ? "Contacto | Bonbon Flowers Houston" : "Contact | Bonbon Flowers Houston",
    description: isEs
      ? "Ponte en contacto con Bonbon Flowers Houston en 9546 Hammerly Blvd, Houston, TX 77080 o al (346) 739-2730 para pedidos personalizados."
      : "Contact Bonbon Flowers Houston at 9546 Hammerly Blvd, Houston, TX 77080 or (346) 739-2730 for custom floral orders.",
    path: isEs ? "/es/contacto" : "/contacto",
    locale: isEs ? "es" : "en",
    languages: {
      "en-US": `${SITE_URL}/contacto`,
      "es-US": `${SITE_URL}/es/contacto`,
      "x-default": `${SITE_URL}/contacto`,
    },
  });
}

export default function LocalizedContactoPage() {
  return <ContactFormClient />;
}
