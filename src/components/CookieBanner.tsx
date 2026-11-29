"use client";

import React from "react";
import type { Dictionary } from "@/data/translations";
import { setAnalyticsConsent, trackEvent } from "@/lib/analytics";

interface CookieBannerProps {
  dict: Dictionary;
  visible: boolean;
  onClose: () => void;
}

export default function CookieBanner({
  dict,
  visible,
  onClose,
}: CookieBannerProps) {
  if (!visible) {
    return null;
  }

  function handleChoice(choice: "granted" | "denied") {
    setAnalyticsConsent(choice);
    if (choice === "granted") {
      trackEvent("cookie_consent_accepted");
    }
    onClose();
  }

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-[3px] border border-white/15 bg-[#07142B]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-6"
    >
      <p className="text-xs leading-relaxed text-white/85 sm:text-[13px]">
        {dict.cookies.message}
      </p>
      <div className="mt-3 flex shrink-0 items-center gap-2.5 sm:mt-0">
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="rounded-[2px] border border-white/25 px-3.5 py-2 text-xs font-medium text-white/85 hover:border-white hover:text-white transition-colors cursor-pointer"
        >
          {dict.cookies.essentialOnly}
        </button>
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="rounded-[2px] bg-[#FF8000] px-4 py-2 text-xs font-medium text-white hover:bg-[#FFB700] transition-colors cursor-pointer"
        >
          {dict.cookies.acceptAll}
        </button>
      </div>
    </aside>
  );
}
