import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/db";
import { inquiries } from "@/db/schema";
import { SITE, inquirySchema } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* -------------------------- Spam & abuse protection ------------------------ */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 6;
const MIN_FILL_MS = 2500;
const hits = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

/** Only accept submissions that originate from this website. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/* ------------------------------ Notifications ------------------------------ */

async function notifyTeam(subject: string, text: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) return;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, text }),
    });
    if (!response.ok) console.error("Inquiry email notification failed:", response.status);
  } catch (error) {
    console.error("Inquiry email notification error:", error);
  }
}

/* --------------------------------- Handler -------------------------------- */

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "This request could not be accepted." }, { status: 403 });
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: `Too many requests. Please call ${SITE.phonePrimary.label} and we will help you directly.` },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The request could not be read. Please try again." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  if (Date.now() - data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, error: "Please take a moment to review your details, then submit again." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: `Our online request form is not connected yet. Please call ${SITE.phonePrimary.label} or email ${SITE.email}.`,
      },
      { status: 503 },
    );
  }

  // Separate the common contact fields from the type-specific answers.
  const { website: _honeypot, startedAt: _startedAt, kind, fullName, email, phone, ...rest } = data;
  const companyName = "companyName" in rest && typeof rest.companyName === "string" ? rest.companyName : null;

  try {
    const [row] = await getDb()
      .insert(inquiries)
      .values({
        kind,
        fullName,
        email,
        phone: phone || null,
        companyName,
        details: rest,
      })
      .returning({ id: inquiries.id });

    const summary = [
      `New ${kind} inquiry #${row.id}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      companyName ? `Company: ${companyName}` : null,
      "",
      JSON.stringify(rest, null, 2),
    ]
      .filter((line) => line !== null)
      .join("\n");

    await notifyTeam(`New ${kind} inquiry from ${fullName}`, summary);

    return NextResponse.json({
      ok: true,
      id: row.id,
      message: "Thank you. Your request has been received, and our team will be in touch shortly.",
    });
  } catch (error) {
    console.error("Failed to save inquiry:", error);
    return NextResponse.json(
      {
        ok: false,
        error: `We couldn't save your request right now. Please call ${SITE.phonePrimary.label} or email ${SITE.email}.`,
      },
      { status: 500 },
    );
  }
}
