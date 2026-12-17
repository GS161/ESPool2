"use client";

import React, { useEffect, useRef } from "react";
import type { Dictionary, Locale } from "@/data/translations";
import LeadForm from "@/components/LeadForm";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  dict: Dictionary;
  locale: Locale;
  selectedService: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ApplicationModal({
  isOpen,
  onClose,
  dict,
  locale,
  selectedService,
}: ApplicationModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = panelRef.current;
    panel?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || panel === null) {
        return;
      }
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="espool-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain"
    >
      {/* Dimmed backdrop matching UI kit overlay */}
      <div
        className="fixed inset-0 bg-[#07142B]/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* min-h-full keeps the card centered when it fits and scrollable when it doesn't (e.g. landscape phones) */}
      <div className="pointer-events-none relative flex min-h-full items-center justify-center p-4 sm:p-6">
        {/* Frosted glass modal card matching UI kit 'Submit your application:' */}
        <div
          ref={panelRef}
          tabIndex={-1}
          className="pointer-events-auto relative w-full max-w-[470px] rounded-[2px] bg-[#DCE3EE]/90 backdrop-blur-md px-6 py-8 sm:px-11 sm:py-10 shadow-[0_24px_60px_rgba(7,20,43,0.38)] border border-white/50 focus:outline-none"
        >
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
    </div>
  );
}
