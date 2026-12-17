export interface LeadFormInput {
  name: string;
  email: string;
  phone: string;
  message: string;
  source?: string;
  service?: string;
  locale?: string;
}

export interface LeadFieldErrors {
  name?: "nameRequired";
  email?: "emailInvalid";
  phone?: "phoneInvalid";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{5,24}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

/**
 * Sanitizes external text input by stripping control characters and HTML angle brackets,
 * normalizing whitespace, and enforcing a strict maximum length.
 */
export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function validateLeadInput(raw: LeadFormInput): {
  sanitized: Required<LeadFormInput>;
  errors: LeadFieldErrors;
  isValid: boolean;
} {
  const sanitized: Required<LeadFormInput> = {
    name: sanitizeText(raw.name, 100),
    email: sanitizeText(raw.email, 160).toLowerCase(),
    phone: sanitizeText(raw.phone, 32),
    message: sanitizeText(raw.message, 1200),
    source: sanitizeText(raw.source ?? "contact_section", 64),
    service: sanitizeText(raw.service ?? "general", 64),
    locale: sanitizeText(raw.locale ?? "en", 8),
  };

  const errors: LeadFieldErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = "nameRequired";
  }

  if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = "emailInvalid";
  }

  if (sanitized.phone.length > 0 && !PHONE_PATTERN.test(sanitized.phone)) {
    errors.phone = "phoneInvalid";
  }

  const isValid =
    errors.name === undefined &&
    errors.email === undefined &&
    errors.phone === undefined;

  return { sanitized, errors, isValid };
}
