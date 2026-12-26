import { ContactFormClient } from "@/components/shop/ContactFormClient";
import { SITE_URL, constructMetadata } from "@/lib/seo-utils";

export const metadata = constructMetadata({
  title: "Contact | Bonbon Flowers Houston",
  description:
    "Contact Bonbon Flowers Houston at 9546 Hammerly Blvd, Houston, TX 77080 or (346) 739-2730 for custom floral orders and same-day delivery.",
  path: "/contacto",
  locale: "en",
  languages: {
    "en-US": `${SITE_URL}/contacto`,
    "es-US": `${SITE_URL}/es/contacto`,
    "x-default": `${SITE_URL}/contacto`,
  },
});

export default function ContactoPage() {
  return <ContactFormClient />;
}
