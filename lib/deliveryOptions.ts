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

/**
 * Normaliza opciones de envío provenientes de MongoDB al inglés para rutas por defecto.
 */
export function localizeDeliveryOptionEn(option: DeliveryOption): DeliveryOption {
  const match = option?.id ? DELIVERY_BY_ID[option.id] : undefined;
  if (!match) return option;
  return {
    ...option,
    title: match.title,
    description: match.description,
    estimatedTimeLabel: match.estimatedTimeLabel,
    badge: match.badge,
  };
}
