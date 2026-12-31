export interface DeliveryOption {
  id: string;
  title: string;
  description: string;
  estimatedTimeMinutes: number; // For sorting/calculation
  estimatedTimeLabel: string;
  extraPrice: number; // Deprecated: always 0 (calculated exclusively per mile)
  pricePerMile: number; // Cost per mile in $ USD
  badge?: string;
  iconName: string;
  isActive: boolean;
}

export const DEFAULT_DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "vip_30min",
    title: "Express VIP Delivery ⚡",
    description: "Direct priority hand delivery in 30 to 45 minutes.",
    estimatedTimeMinutes: 30,
    estimatedTimeLabel: "30 - 45 Minutes",
    extraPrice: 0.00,
    pricePerMile: 3.00,
    badge: "Ultra Fast ⚡",
    iconName: "Zap",
    isActive: true,
  },
  {
    id: "express_60min",
    title: "Priority Fast Delivery 🚀",
    description: "Priority dispatch in approximately 1 hour.",
    estimatedTimeMinutes: 60,
    estimatedTimeLabel: "1 Hour",
    extraPrice: 0.00,
    pricePerMile: 2.00,
    badge: "Recommended 🔥",
    iconName: "Rocket",
    isActive: true,
  },
  {
    id: "standard_3h",
    title: "Standard Delivery 🚚",
    description: "Guaranteed regular delivery within a 3-hour window.",
    estimatedTimeMinutes: 180,
    estimatedTimeLabel: "3 Hours",
    extraPrice: 0.00,
    pricePerMile: 1.25,
    badge: "Popular",
    iconName: "Truck",
    isActive: true,
  },
  {
    id: "scheduled_morning",
    title: "Scheduled Delivery (Morning) ☀️",
    description: "Scheduled morning delivery window (8:00 AM - 12:00 PM).",
    estimatedTimeMinutes: 720,
    estimatedTimeLabel: "Morning Window (8am - 12pm)",
    extraPrice: 0.00,
    pricePerMile: 1.00,
    badge: "Value 🌿",
    iconName: "Sun",
    isActive: true,
  },
  {
    id: "scheduled_afternoon",
    title: "Scheduled Delivery (Afternoon) 🌆",
    description: "Scheduled afternoon delivery window (1:00 PM - 6:00 PM).",
    estimatedTimeMinutes: 1080,
    estimatedTimeLabel: "Afternoon Window (1pm - 6pm)",
    extraPrice: 0.00,
    pricePerMile: 1.00,
    badge: "Best Rate",
    iconName: "Clock",
    isActive: true,
  },
  {
    id: "night_surprise",
    title: "Night / Surprise Delivery 🌙",
    description: "Special late-evening surprise delivery (8:00 PM - 10:00 PM).",
    estimatedTimeMinutes: 1200,
    estimatedTimeLabel: "Night (8pm - 10pm)",
    extraPrice: 0.00,
    pricePerMile: 2.50,
    badge: "Special 🎁",
    iconName: "Moon",
    isActive: true,
  },
  {
    id: "pickup",
    title: "Boutique Studio Pickup 🏬",
    description: "Pick up in person at our studio (9546 Hammerly Blvd) with no delivery fee.",
    estimatedTimeMinutes: 0,
    estimatedTimeLabel: "Ready Same Day",
    extraPrice: 0.00,
    pricePerMile: 0.00,
    badge: "Free Pickup",
    iconName: "Store",
    isActive: true,
  },
];

const DELIVERY_BY_ID: Record<string, DeliveryOption> = Object.fromEntries(
  DEFAULT_DELIVERY_OPTIONS.map((opt) => [opt.id, opt])
);

const DELIVERY_BY_ICON: Record<string, DeliveryOption> = Object.fromEntries(
  DEFAULT_DELIVERY_OPTIONS.map((opt) => [opt.iconName.toLowerCase(), opt])
);

function findEnglishDeliveryTemplate(option: DeliveryOption): DeliveryOption | undefined {
  if (option?.id && DELIVERY_BY_ID[option.id]) {
    return DELIVERY_BY_ID[option.id];
  }
  const iconKey = (option?.iconName || "").trim().toLowerCase();
  if (iconKey && DELIVERY_BY_ICON[iconKey]) {
    return DELIVERY_BY_ICON[iconKey];
  }
  const title = (option?.title || "").toLowerCase();
  if (/retiro|pickup|tienda|boutique/.test(title)) return DELIVERY_BY_ID.pickup;
  if (/nocturn|night|sorpresa/.test(title)) return DELIVERY_BY_ID.night_surprise;
  if (/mañana|morning/.test(title)) return DELIVERY_BY_ID.scheduled_morning;
  if (/tarde|afternoon/.test(title)) return DELIVERY_BY_ID.scheduled_afternoon;
  if (/estándar|estandar|standard/.test(title)) return DELIVERY_BY_ID.standard_3h;
  if (/vip|30/.test(title)) return DELIVERY_BY_ID.vip_30min;
  if (/express|priorit|1\s*hora|rocket/.test(title)) return DELIVERY_BY_ID.express_60min;
  return undefined;
}

/**
 * Normaliza opciones de envío provenientes de MongoDB al inglés para rutas por defecto.
 * Soporta documentos de MongoDB sin campo `id`, usando `iconName` o título como respaldo.
 */
export function localizeDeliveryOptionEn(option: DeliveryOption): DeliveryOption {
  const match = findEnglishDeliveryTemplate(option);
  const rawTime = (option?.estimatedTimeLabel || "").trim();
  const hasEnglishDistance = /\b(up to|more than|less than|miles|milles)\b/i.test(rawTime);
  const cleanedTime = hasEnglishDistance
    ? rawTime.replace(/\bmilles\b/gi, "miles")
    : match?.estimatedTimeLabel || rawTime;

  if (!match) {
    return { ...option, estimatedTimeLabel: cleanedTime };
  }
  return {
    ...option,
    title: match.title,
    description: match.description,
    estimatedTimeLabel: cleanedTime,
    badge: match.badge,
  };
}
