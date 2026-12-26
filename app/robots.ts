import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-utils";

const DISALLOW_PATHS = [
  "/admin",
  "/admin/",
  "/api/",
  "/checkout",
  "/checkout/",
  "/es/checkout",
  "/es/checkout/",
  "/rastreo",
  "/es/rastreo",
  "/d/",
  "/q/",
  "/qr/",
  "/sentry-example-page",
];

// 42 crawlers explícitamente permitidos (Buscadores globales, IA/LLMs, regionales y previews sociales)
const ALLOWED_BOTS = [
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google / Gemini
  "Googlebot",
  "Googlebot-Image",
  "Google-Extended",
  "Google-InspectionTool",
  // Microsoft / Bing (alimenta Copilot y ChatGPT Search)
  "Bingbot",
  "BingPreview",
  "MSNBot",
  // Apple / Apple Intelligence
  "Applebot",
  "Applebot-Extended",
  // Meta / Amazon / Otros IA y buscadores independientes
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "Amazonbot",
  "cohere-ai",
  "CCBot",
  "YouBot",
  "DuckDuckBot",
  "Bravebot",
  "MojeekBot",
  "KagiBot",
  // Europa y regionales
  "Yandex",
  "YandexBot",
  "YandexImages",
  "SeznamBot",
  "Qwantify",
  "NaverBot",
  "Yeti",
  "Baiduspider",
  // Previews sociales
  "Twitterbot",
  "LinkedInBot",
  "WhatsApp",
  "Slackbot",
  "TelegramBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: ALLOWED_BOTS,
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
