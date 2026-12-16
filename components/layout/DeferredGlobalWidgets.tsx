"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LeadCaptureFloatingWidget = dynamic(
  () => import("@/components/shop/LeadCaptureFloatingWidget").then((m) => m.LeadCaptureFloatingWidget),
  { ssr: false }
);
const ChatbotModal = dynamic(
  () => import("@/components/shop/Chatbot/ChatbotModal").then((m) => m.ChatbotModal),
  { ssr: false }
);
const CookieConsent = dynamic(
  () => import("@/components/CookieConsent").then((m) => m.CookieConsent),
  { ssr: false }
);
const AnalyticsTracker = dynamic(
  () => import("@/components/analytics/AnalyticsTracker").then((m) => m.AnalyticsTracker),
  { ssr: false }
);
const InstallPrompt = dynamic(
  () => import("@/components/pwa/InstallPrompt").then((m) => m.InstallPrompt),
  { ssr: false }
);

/**
 * Monta widgets globales secundarios tras hidratación/idle para reducir TBT en móvil
 * sin afectar el carrito ni los botones de compra inmediatos.
 */
export function DeferredGlobalWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = (window as any).requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => (window as any).cancelIdleCallback?.(id);
    }
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <LeadCaptureFloatingWidget />
      <ChatbotModal />
      <CookieConsent />
      <AnalyticsTracker />
      <InstallPrompt />
    </>
  );
}
