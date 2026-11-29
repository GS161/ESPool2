"use client";

import React, { useEffect } from "react";
import type { Dictionary, Locale } from "@/data/translations";
import LeadForm from "@/components/LeadForm";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  dict: Dictionary;
  locale: Locale;
  selectedService: string;
}

export default function ApplicationModal({
  isOpen,
  onClose,
  dict,
  locale,
  selectedService,
}: ApplicationModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="espool-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Dimmed backdrop matching UI kit overlay */}
      <div
        className="fixed inset-0 bg-[#07142B]/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Frosted glass modal card matching UI kit 'Submit your application:' */}
      <div className="relative z-10 w-full max-w-[470px] rounded-[2px] bg-[#DCE3EE]/90 backdrop-blur-md px-6 py-8 sm:px-11 sm:py-10 shadow-[0_24px_60px_rgba(7,20,43,0.38)] border border-white/50">
        <button
          type="button"
          onClick={onClose}
          aria-label={dict.modal.closeLabel}
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center text-[#07142B]/65 hover:text-[#FF8000] transition-colors cursor-pointer"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2
          id="espool-modal-title"
          className="uikit-h3 text-center text-[#07142B] mb-6"
        >
          {dict.modal.heading}
        </h2>

        <LeadForm
          dict={dict}
          locale={locale}
          source="application_modal"
          selectedService={selectedService}
          variant="modal"
        />
      </div>
    </div>
  );
}
