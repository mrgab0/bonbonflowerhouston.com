/**
 * Traductor Literal Ultrarrápido en Memoria (0 ms) para Descripciones Florales
 * y Características de Producto.
 *
 * Ejecuta en memoria RAM del servidor sin peticiones a APIs externas.
 */

const EXACT_PHRASE_TRANSLATIONS: Record<string, string> = {
  // Arreglos y Flores
  "rosas rojas premium de exportación": "Premium export-grade red roses",
  "rosas rojas de exportación": "Export-grade red roses",
  "rosas rojas": "Red roses",
  "rosas rosadas": "Pink roses",
  "rosas blancas": "White roses",
  "rosas amarillas": "Yellow roses",
  "rosas ecuatorianas seleccionadas a mano": "Hand-selected Ecuadorian roses",
  "flores 100% naturales de corte fresco": "100% natural fresh-cut flowers",
  "flores 100% frescas de corte diario": "100% fresh flowers with daily cut",
  "diseño exclusivo de alta costura": "Exclusive haute couture design",
  "diseño exclusivo elaborado por floristas maestros": "Exclusive design handcrafted by master florists",
  "bouquets monumentales y cajas couture": "Monumental bouquets and couture boxes",

  // Empaques y Presentaciones
  "rosas de invernadero": "Greenhouse Roses",
  "caja deluxe de regalo": "Deluxe Gift Box",
  "deluxe de regalo": "Deluxe Gift Box",
  "caja deluxe": "Deluxe Box",
  "caja cilíndrica de lujo con lazo de satén": "Luxury hatbox with satin ribbon",
  "caja cilíndrica de lujo": "Luxury hatbox",
  "caja de terciopelo couture": "Couture velvet box",
  "envoltorio coreano impermeable de alta costura": "Haute couture waterproof Korean wrapping",
  "papel de seda francés y listón importado": "French tissue paper and imported ribbon",
  "ramo de alta costura": "Haute couture bouquet",
  "base de cerámica importada": "Imported ceramic base",
  "florero de vidrio soplado": "Hand-blown glass vase",
  "globos con helio": "Helium Balloons",
  "globo con helio": "Helium Balloon",
  "ramos de rosas": "Rose Bouquets",
  "caja de rosas": "Rose Box",
  "peluches": "Plush Toys",
  "adicionales": "Add-ons",
  "flores": "Flowers",

  // Cuidados y Extras
  "tarjeta de dedicatoria gratis": "Complimentary Gift Card",
  "tarjeta personalizada": "Personalized Gift Card",
  "7 a 10 días": "7 to 10 days",
  "7 a 10 dias": "7 to 10 days",
  "tarjeta caligrafiada con dedicatoria personalizada": "Handwritten gift card with custom message",
  "tarjeta de regalo personalizada incluida": "Complimentary custom gift card included",
  "sobre lacrado con dedicatoria de lujo": "Sealed envelope with luxury dedication",
  "follaje fino de temporada y preservación en agua fresca": "Fine seasonal foliage and fresh water preservation",
  "follaje fino y preservación en agua fresca": "Fine foliage and fresh water preservation",
  "alimento floral y guía de cuidado para máxima duración": "Floral food and care guide for maximum longevity",
  "hidratación garantizada durante el traslado": "Guaranteed hydration during transit",

  // Logística y Entrega
  "entrega el mismo día en houston y área metropolitana": "Same-day delivery in Houston and metropolitan area",
  "entrega en vehículos climatizados con chofer de guante blanco": "Delivery in climate-controlled vehicles with white-glove driver",
  "confirmación fotográfica al momento de la entrega": "Photo confirmation upon delivery",
  "atención personalizada vía whatsapp": "Personalized support via WhatsApp",
};

const WORD_REPLACEMENTS: [RegExp, string][] = [
  [/\b(\d+)\s+rosas\s+rojas\b/gi, "$1 Red Roses"],
  [/\b(\d+)\s+rosas\s+rosadas\b/gi, "$1 Pink Roses"],
  [/\b(\d+)\s+rosas\s+blancas\b/gi, "$1 White Roses"],
  [/\b(\d+)\s+rosas\s+amarillas\b/gi, "$1 Yellow Roses"],
  [/\b(\d+)\s+rosas\s+frescas\b/gi, "$1 Fresh Roses"],
  [/\b(\d+)\s+rosas\b/gi, "$1 Roses"],
  [/\b(\d+)\s+tallos\b/gi, "$1 Stems"],
  [/\brosas\s+rojas\b/gi, "red roses"],
  [/\brosas\s+rosadas\b/gi, "pink roses"],
  [/\brosas\s+blancas\b/gi, "white roses"],
  [/\brosas\s+amarillas\b/gi, "yellow roses"],
  [/\brosas\s+toffee\b/gi, "toffee roses"],
  [/\bde\s+invernadero\b/gi, "greenhouse"],
  [/\bde\s+regalo\b/gi, "gift"],
  [/\bcon\s+helio\b/gi, "with helium"],
  [/\bcaja\s+deluxe\b/gi, "Deluxe Box"],
  [/\bmariposas\s+doradas\b/gi, "gold butterflies"],
  [/\bmariposas\b/gi, "butterflies"],
  [/\blistón\s+personalizado\b/gi, "custom ribbon"],
  [/\bflorería\s+en\s+houston,?\s*tx\b/gi, "Houston, TX Florist"],
  [/\bes\s+el\s+regalo\s+ideal\s+para\b/gi, "is the ideal gift for"],
  [/\bun\s+obsequio\s+inolvidable\b/gi, "an unforgettable gift"],
  [/\bun\s+obsequio\s+elegante\b/gi, "an elegant gift"],
  [/\bun\s+obsequio\s+exclusivo\b/gi, "an exclusive gift"],
  [/\bun\s+obsequio\s+romántico\b/gi, "a romantic gift"],
  [/\bun\s+obsequio\s+delicado\b/gi, "a delicate gift"],
  [/\bun\s+obsequio\s+clásico\b/gi, "a classic gift"],
  [/\bun\s+obsequio\s+completo\b/gi, "a complete gift"],
  [/\bcualquier\s+ocasión\b/gi, "any occasion"],
  [/\bmismo\s+d[ií]a\b/gi, "Same Day"],
  [/\bentrega\s+a\s+domicilio\b/gi, "Home Delivery"],
  [/\bárea\s+metropolitana\b/gi, "Metropolitan Area"],
  [/\bgratis\b/gi, "Free"],
  [/\bincluid[oa]\b/gi, "Included"],
  [/\balta\s+costura\b/gi, "Haute Couture"],
  [/\bpeluche\b/gi, "teddy bear"],
  [/\bglobo\b/gi, "balloon"],
  [/\bchocolates\b/gi, "chocolates"],
  [/\bgirasoles\b/gi, "sunflowers"],
  [/\bclaveles\b/gi, "carnations"],
  [/\beucalipto\b/gi, "eucalyptus"],
  [/\bcorona\b/gi, "crown"],
  [/\bdiamantes\b/gi, "rhinestones"],
  [/\brosa\b/gi, "rose"],
  [/\brosas\b/gi, "roses"],
];

const FEATURE_LABEL_TRANSLATIONS: Record<string, string> = {
  "flor principal": "Main Flower",
  "empaque": "Packaging",
  "envoltura": "Wrapping",
  "tipo de flor": "Flower Type",
  "tipo de arreglo": "Arrangement Type",
  "tipo": "Type",
  "base": "Base",
  "tarjeta": "Card",
  "follaje": "Foliage",
  "cantidad": "Quantity",
  "color": "Color",
  "duración": "Longevity",
  "duracion": "Longevity",
  "origen": "Origin",
  "cuidados": "Care Instructions",
  "apertura": "Bloom Stage",
  "presentación": "Presentation",
  "presentacion": "Presentation",
  "flores en total": "Total Flowers",
  "entrega": "Delivery",
  "garantía": "Guarantee",
  "garantia": "Guarantee",
  "incluye": "Includes",
  "tamaño": "Dimensions",
  "tamano": "Dimensions",
  "aroma": "Fragrance",
  "ramo": "Bouquet",
  "caja": "Luxury Box",
  "corazon": "Heart Box",
  "corazón": "Heart Box",
  "cono": "Cone Bouquet",
  "florero": "Vase Arrangement",
  "calidad": "Quality",
  "premium": "Premium",
  "globos con helio": "Helium Balloons",
  "adicionales": "Add-ons",
  "flores": "Flowers",
};

/**
 * Traduce una etiqueta técnica de viñeta (feature label)
 */
export function translateFeatureLabel(label: string, isSpanish: boolean = false): string {
  if (isSpanish || !label) return label;
  const key = label.trim().toLowerCase();
  return FEATURE_LABEL_TRANSLATIONS[key] || label;
}

/**
 * Traduce una sola línea o frase floral literal
 */
export function translateFloralSentence(line: string, isSpanish: boolean = false): string {
  if (isSpanish || !line) return line;

  const trimmed = line.trim();
  const lower = trimmed.toLowerCase();

  // 1. Verificación directa en el mapa de frases exactas
  if (EXACT_PHRASE_TRANSLATIONS[lower]) {
    return EXACT_PHRASE_TRANSLATIONS[lower];
  }

  // 2. Reemplazos de palabras y cantidades estándar
  let result = trimmed;
  for (const [regex, replacement] of WORD_REPLACEMENTS) {
    result = result.replace(regex, replacement);
  }

  return result;
}

/**
 * Traduce una descripción completa de producto línea por línea
 */
export function translateProductDescription(description?: string, isSpanish: boolean = false): string {
  if (isSpanish || !description) return description || "";

  return description
    .split("\n")
    .map((line) => translateFloralSentence(line, isSpanish))
    .join("\n");
}
