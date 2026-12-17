"use client";

import React, { useId, useState } from "react";
import type { Dictionary, Locale } from "@/data/translations";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/data/contact";
import { validateLeadInput, type LeadFieldErrors } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

interface LeadFormProps {
  dict: Dictionary;
  locale: Locale;
  source: string;
  selectedService?: string;
  variant: "section" | "modal";
  onSuccess?: () => void;
}

export default function LeadForm({
  dict,
  locale,
  source,
  selectedService = "general",
  variant,
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const isModal = variant === "modal";
  const fieldId = useId();

  function clearFieldError(field: keyof LeadFieldErrors) {
    if (errors[field] !== undefined) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError !== null) {
      setServerError(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateLeadInput({
      name,
      email,
      phone,
      message,
      source,
      service: selectedService,
      locale,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      trackEvent("lead_validation_error", {
        source,
        locale,
        has_email_error: validation.errors.email !== undefined,
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          companyWebsite,
          source,
          service: selectedService,
          locale,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        errors?: LeadFieldErrors;
      };

      if (!response.ok || data.ok !== true) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(dict.form.errors.genericError);
        }
        return;
      }

      setReferenceId(data.referenceId ?? "ESP-OK");
      trackEvent("generate_lead", {
        source,
        service: selectedService,
        locale,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setServerError(dict.form.errors.genericError);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (referenceId !== null) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-sm border border-[#07358B]/20 bg-white p-6 sm:p-8 shadow-sm ${
          isModal ? "text-center" : ""
        }`}
      >
        <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FF8000]/15 text-[#FF8000]">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="uikit-h3 text-[#07142B]">{dict.form.successTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#07142B]/80">
          {dict.form.successBody}
        </p>
        <p className="mt-3 text-xs font-medium tracking-wider text-[#07358B]">
          REF: {referenceId}
        </p>
        <button
          type="button"
          onClick={() => setReferenceId(null)}
          className="mt-5 text-xs font-medium text-[#07142B]/60 underline hover:text-[#FF8000] transition-colors cursor-pointer"
        >
          + {isModal ? dict.modal.cta : dict.contact.cta}
        </button>
      </div>
    );
  }

  const inputBaseClass = isModal
    ? "w-full bg-[#F0F5FF] px-4 py-3 text-sm text-[#07142B] placeholder:text-[#07142B]/45 border border-transparent focus:border-[#07358B] focus:bg-white focus:outline-none transition-colors rounded-[2px]"
    : "w-full bg-white px-4 py-3.5 text-sm text-[#07142B] placeholder:text-[#07142B]/40 border border-transparent focus:border-[#07358B] focus:outline-none transition-colors rounded-[2px] shadow-[0_1px_2px_rgba(7,20,43,0.03)]";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {/* Anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </label>
      </div>

      {/* Name Field */}
      <div className="relative">
        <label htmlFor={`${fieldId}-name`} className="sr-only">
          {dict.form.namePlaceholder}
        </label>
        <input
          id={`${fieldId}-name`}
          type="text"
          name="name"
          autoComplete="name"
          placeholder={dict.form.namePlaceholder}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clearFieldError("name");
          }}
          aria-invalid={errors.name !== undefined}
          className={`${inputBaseClass} ${
            errors.name !== undefined ? "border-[#FF8000] ring-1 ring-[#FF8000]" : ""
          }`}
        />
        {errors.name !== undefined && (
          <span
            role="alert"
            className="mt-1 sm:mt-0 sm:absolute sm:-top-2.5 sm:right-0 sm:translate-x-2 z-10 inline-block bg-[#FF8000] px-3 py-1.5 text-[11px] font-medium leading-tight text-white shadow-md rounded-[2px]"
          >
            {dict.form.errors[errors.name]}
          </span>
        )}
      </div>

      {/* Email Field with UI Kit Orange Validation Tooltip */}
      <div className="relative">
        <label htmlFor={`${fieldId}-email`} className="sr-only">
          {dict.form.emailPlaceholder}
        </label>
        <input
          id={`${fieldId}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder={dict.form.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          aria-invalid={errors.email !== undefined}
          className={`${inputBaseClass} ${
            errors.email !== undefined ? "border-[#FF8000] ring-1 ring-[#FF8000]" : ""
          }`}
        />
        {errors.email !== undefined && (
          <span
            role="alert"
            className="mt-1 sm:mt-0 sm:absolute sm:-top-3 sm:right-0 lg:-right-6 z-10 inline-block max-w-[210px] bg-[#FF8000] px-3 py-1.5 text-[11px] font-medium leading-tight text-white shadow-md rounded-[2px]"
          >
            {dict.form.errors[errors.email]}
          </span>
        )}
      </div>

      {/* Phone Field */}
      <div className="relative">
        <label htmlFor={`${fieldId}-phone`} className="sr-only">
          {dict.form.phonePlaceholder}
        </label>
        <input
          id={`${fieldId}-phone`}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder={dict.form.phonePlaceholder}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            clearFieldError("phone");
          }}
          aria-invalid={errors.phone !== undefined}
          className={`${inputBaseClass} ${
            errors.phone !== undefined ? "border-[#FF8000] ring-1 ring-[#FF8000]" : ""
          }`}
        />
        {errors.phone !== undefined && (
          <span
            role="alert"
            className="mt-1 sm:mt-0 sm:absolute sm:-top-2.5 sm:right-0 z-10 inline-block bg-[#FF8000] px-3 py-1.5 text-[11px] font-medium leading-tight text-white shadow-md rounded-[2px]"
          >
            {dict.form.errors[errors.phone]}
          </span>
        )}
      </div>

      {/* Message Textarea */}
      <div>
        <label htmlFor={`${fieldId}-message`} className="sr-only">
          {dict.form.messagePlaceholder}
        </label>
        <textarea
          id={`${fieldId}-message`}
          name="message"
          rows={4}
          placeholder={dict.form.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputBaseClass} resize-none`}
        />
      </div>

      {serverError !== null && (
        <p role="alert" className="text-xs font-medium text-[#FF8000]">
          {serverError}{" "}
          <a href={`tel:${CONTACT_PHONE}`} className="underline hover:text-[#07142B]">
            {CONTACT_PHONE}
          </a>
          {" · "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-[#07142B]">
            {CONTACT_EMAIL}
          </a>
        </p>
      )}

      {isModal && (
        <p className="pt-1 text-center text-[11px] leading-snug text-[#07142B]/70">
          {dict.modal.privacyNotice}
        </p>
      )}

      <div className={isModal ? "pt-2 flex justify-center" : "pt-2"}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`uikit-btn-primary ${
            isModal ? "min-w-[180px]" : "min-w-[195px]"
          }`}
        >
          {isSubmitting
            ? dict.form.submitting
            : isModal
            ? dict.modal.cta
            : dict.contact.cta}
        </button>
      </div>
    </form>
  );
}
