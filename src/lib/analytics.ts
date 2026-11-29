import { track as vercelTrack } from "@vercel/analytics";

export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_STORAGE_KEY = "espool_analytics_consent_v1";

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "granted" || saved === "denied") {
      return saved;
    }
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage quota / private-mode restrictions
  }

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: choice,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") {
    return;
  }

  // 1. Google Analytics 4 event
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }

  // 2. Vercel Web Analytics custom event (safe no-op if not enabled on plan)
  try {
    vercelTrack(eventName, params);
  } catch {
    // Safe fallback in local development
  }
}
