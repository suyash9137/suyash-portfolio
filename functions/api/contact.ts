interface Env {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  elapsedMs?: unknown;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const DEFAULT_RECIPIENT = "9g43.suyashthorat@gmail.com";
const DEFAULT_SENDER = "Suyash Portfolio <onboarding@resend.dev>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-isolate sliding-window rate limiter (5 requests per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function jsonResponse(body: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: "Too many messages sent recently. Please wait a few minutes before trying again.",
      },
      429,
      { "Retry-After": String(rate.retryAfterSec) }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse(
      { ok: false, error: "Invalid JSON request body." },
      400
    );
  }

  // Honeypot check
  if (sanitizeText(payload.website).length > 0) {
    return jsonResponse(
      { ok: false, error: "Spam check failed." },
      400
    );
  }

  // Bot-speed check (reject instant automated submissions under 800ms)
  if (typeof payload.elapsedMs === "number" && payload.elapsedMs < 800) {
    return jsonResponse(
      { ok: false, error: "Please take a moment before submitting the form." },
      400
    );
  }

  const name = sanitizeText(payload.name);
  const email = sanitizeText(payload.email).toLowerCase();
  const subject = sanitizeText(payload.subject);
  const message = sanitizeText(payload.message);

  if (name.length < 2 || name.length > 100) {
    return jsonResponse(
      { ok: false, error: "Name must be between 2 and 100 characters." },
      400
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return jsonResponse(
      { ok: false, error: "Please provide a valid email address." },
      400
    );
  }

  if (subject.length < 3 || subject.length > 150) {
    return jsonResponse(
      { ok: false, error: "Subject must be between 3 and 150 characters." },
      400
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return jsonResponse(
      { ok: false, error: "Message must be between 10 and 3000 characters." },
      400
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Email delivery is not configured yet: missing server-side RESEND_API_KEY secret. Please email 9g43.suyashthorat@gmail.com directly.",
      },
      503
    );
  }

  const recipient = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const sender = env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_SENDER;

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #16161a; color: #f2f1f7; border-radius: 16px;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #d6ff3d; margin: 0 0 12px;">
        PORTFOLIO CONTACT DISPATCH
      </p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #f2f1f7;">${escapeHtml(subject)}</h2>
      <div style="background: #202026; padding: 16px; border-radius: 12px; margin-bottom: 16px;">
        <p style="margin: 0 0 6px; font-size: 13px; color: #b5b5ad;"><strong style="color: #f2f1f7;">From:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0; font-size: 13px; color: #b5b5ad;"><strong style="color: #f2f1f7;">Email:</strong> ${escapeHtml(email)}</p>
      </div>
      <div style="background: #202026; padding: 16px; border-radius: 12px; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #f2f1f7;">${escapeHtml(message)}</div>
    </div>
  `;

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      html: htmlBody,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    }),
  });

  if (!resendRes.ok) {
    const errText = await resendRes.text().catch(() => "");
    return jsonResponse(
      {
        ok: false,
        error: `Email provider rejected the request (${resendRes.status}). ${errText ? "Check sender domain verification and RESEND_API_KEY." : ""}`.trim(),
      },
      502
    );
  }

  // Attempt confirmation email to sender if a custom verified sender domain is configured
  let confirmationSent = false;
  if (!sender.includes("onboarding@resend.dev")) {
    const confirmRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [email],
        subject: `Thanks for reaching out, ${name}`,
        text: `Hi ${name},\n\nThanks for your message ("${subject}"). I've received it and will get back to you soon.\n\nBest,\nSuyash Thorat`,
      }),
    }).catch(() => null);
    confirmationSent = Boolean(confirmRes && confirmRes.ok);
  }

  return jsonResponse({
    ok: true,
    message: "Your message was sent to Suyash successfully.",
    confirmationSent,
  });
}

export async function onRequestGet(): Promise<Response> {
  return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
}
