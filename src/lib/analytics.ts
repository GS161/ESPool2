import { pageview as vercelPageview, track as vercelTrack } from "@vercel/analytics";

export type ConsentChoice = "granted" | "denied";

const SENSITIVE_QUERY_KEYS = new Set([
  "email",
  "phone",
  "tel",
  "name",
  "message",
  "token",
]);

export function sanitizeAnalyticsUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    for (const key of Array.from(parsed.searchParams.keys())) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        parsed.searchParams.delete(key);
      }
    }
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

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
  const previousConsent = getStoredConsent();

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

  if (choice === "granted" && previousConsent !== "granted") {
    try {
      vercelPageview({ path: window.location.pathname });
    } catch {
      // Safe fallback in local development
    }
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") {
    return;
  }

  if (getStoredConsent() !== "granted") {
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
