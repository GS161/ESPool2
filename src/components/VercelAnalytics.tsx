"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getStoredConsent, sanitizeAnalyticsUrl } from "@/lib/analytics";

function handleBeforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  if (getStoredConsent() !== "granted") {
    return null;
  }

  return {
    ...event,
    url: sanitizeAnalyticsUrl(event.url),
  };
}

export default function VercelAnalytics() {
  return (
    <>
      <Analytics beforeSend={handleBeforeSend} />
      <SpeedInsights
        beforeSend={(event) => {
          if (getStoredConsent() !== "granted") {
            return null;
          }
          return {
            ...event,
            url: sanitizeAnalyticsUrl(event.url),
          };
        }}
      />
    </>
  );
}
