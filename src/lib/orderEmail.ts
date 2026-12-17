import { DEFAULT_ORDER_EMAIL_TO } from "@/data/contact";
import { isValidEmail, type LeadFormInput } from "@/lib/validation";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_ORDER_EMAIL_FROM = "ESpool Orders <onboarding@resend.dev>";

type Lead = Required<LeadFormInput>;

/**
 * Recipients come from ORDER_EMAIL_TO (comma-separated) so the inbox can be changed
 * per deployment without a code change.
 */
export function getOrderRecipients(): string[] {
  const configured = process.env.ORDER_EMAIL_TO;
  if (typeof configured !== "string" || configured.trim() === "") {
    return [DEFAULT_ORDER_EMAIL_TO];
  }

  const recipients = configured
    .split(",")
    .map((address) => address.trim().toLowerCase())
    .filter((address) => isValidEmail(address));

  if (recipients.length === 0) {
    console.error("[order-email] ORDER_EMAIL_TO has no valid addresses; using the default recipient");
    return [DEFAULT_ORDER_EMAIL_TO];
  }
  return recipients;
}

export function isOrderEmailConfigured(): boolean {
  const apiKey = process.env.RESEND_API_KEY;
  return typeof apiKey === "string" && apiKey.trim() !== "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildRows(lead: Lead, referenceId: string): Array<[string, string]> {
  return [
    ["Reference", referenceId],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone || "—"],
    ["Service", lead.service],
    ["Form", lead.source],
    ["Language", lead.locale],
    ["Message", lead.message || "—"],
  ];
}

function buildHtml(rows: Array<[string, string]>): string {
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#07358B;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(
          label
        )}</td><td style="padding:6px 0;color:#07142B;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  return `<div style="font-family:Arial,sans-serif;font-size:14px">
<h2 style="color:#07142B;margin:0 0 12px">New order from the ESpool website</h2>
<table style="border-collapse:collapse">${tableRows}</table>
</div>`;
}

/** Throws when the order email could not be handed to the email provider. */
export async function sendOrderEmail(lead: Lead, referenceId: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (typeof apiKey !== "string" || apiKey.trim() === "") {
    throw new Error("RESEND_API_KEY is not set");
  }

  const from = process.env.ORDER_EMAIL_FROM?.trim() || DEFAULT_ORDER_EMAIL_FROM;
  const rows = buildRows(lead, referenceId);

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey.trim()}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      from,
      to: getOrderRecipients(),
      reply_to: lead.email,
      subject: `New order ${referenceId}: ${lead.name}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: buildHtml(rows),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded with HTTP ${response.status}`);
  }
}
