import { NextResponse } from "next/server";
import { track as vercelServerTrack } from "@vercel/analytics/server";
import { validateLeadInput } from "@/lib/validation";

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

  // Optional webhook integration via environment variable (HTTPS enforced per security policy)
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (typeof webhookUrl === "string" && webhookUrl.startsWith("https://")) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: "ESpool Europe",
          submittedAt: new Date().toISOString(),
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
    } catch {
      // Do not fail customer inquiry if downstream webhook is temporarily unreachable
    }
  }

  return NextResponse.json({
    ok: true,
    referenceId: `ESP-${Date.now().toString(36).toUpperCase()}`,
  });
}
