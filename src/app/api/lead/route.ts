import { NextResponse } from "next/server";
import { track as vercelServerTrack } from "@vercel/analytics/server";
import { validateLeadInput } from "@/lib/validation";
import { isOrderEmailConfigured, sendOrderEmail } from "@/lib/orderEmail";

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;

  // Honeypot anti-spam check
  if (typeof record.companyWebsite === "string" && record.companyWebsite.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const { sanitized, errors, isValid } = validateLeadInput({
    name: typeof record.name === "string" ? record.name : "",
    email: typeof record.email === "string" ? record.email : "",
    phone: typeof record.phone === "string" ? record.phone : "",
    message: typeof record.message === "string" ? record.message : "",
    source: typeof record.source === "string" ? record.source : "contact_section",
    service: typeof record.service === "string" ? record.service : "general",
    locale: typeof record.locale === "string" ? record.locale : "en",
  });

  if (!isValid) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const referenceId = `ESP-${Date.now().toString(36).toUpperCase()}`;

  // The customer must not see a success message unless at least one channel
  // accepted the order (HTTPS enforced for the webhook per security policy).
  const deliveries: Array<{ channel: string; send: () => Promise<void> }> = [];

  if (isOrderEmailConfigured()) {
    deliveries.push({ channel: "email", send: () => sendOrderEmail(sanitized, referenceId) });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (typeof webhookUrl === "string" && webhookUrl.startsWith("https://")) {
    deliveries.push({
      channel: "webhook",
      send: async () => {
        const webhookResponse = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(8000),
          body: JSON.stringify({
            project: "ESpool Europe",
            submittedAt: new Date().toISOString(),
            referenceId,
            lead: {
              source: sanitized.source,
              service: sanitized.service,
              locale: sanitized.locale,
              name: sanitized.name,
              email: sanitized.email,
              phone: sanitized.phone,
              message: sanitized.message,
            },
          }),
        });
        if (!webhookResponse.ok) {
          throw new Error(`Webhook responded with HTTP ${webhookResponse.status}`);
        }
      },
    });
  }

  if (deliveries.length === 0) {
    console.error("[lead] Neither RESEND_API_KEY nor an HTTPS LEAD_WEBHOOK_URL is set; order was not delivered");
    return NextResponse.json(
      { ok: false, error: "Lead delivery is not configured" },
      { status: 503 }
    );
  }

  const results = await Promise.allSettled(deliveries.map((delivery) => delivery.send()));
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      const reason = result.reason instanceof Error ? result.reason.message : "unknown error";
      console.error(`[lead] ${deliveries[index].channel} delivery failed: ${reason}`);
    }
  });

  if (!results.some((result) => result.status === "fulfilled")) {
    return NextResponse.json(
      { ok: false, error: "Lead delivery failed" },
      { status: 502 }
    );
  }

  // Server-side Vercel Web Analytics conversion event (non-PII metadata only)
  try {
    await vercelServerTrack(
      "lead_submitted",
      {
        source: sanitized.source,
        service: sanitized.service,
        locale: sanitized.locale,
      },
      { headers: request.headers }
    );
  } catch {
    // Safe fallback if Web Analytics is not yet enabled on the Vercel project
  }

  return NextResponse.json({ ok: true, referenceId });
}
