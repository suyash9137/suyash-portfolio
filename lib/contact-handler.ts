export interface ContactEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  SEND_CONFIRMATION_EMAIL?: string;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  elapsedMs?: unknown;
}

const DEFAULT_RECIPIENT = "9g43.suyashthorat@gmail.com";
const DEFAULT_SENDER = "Suyash Portfolio <onboarding@resend.dev>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-isolate sliding-window rate limiter (5 requests per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function stripControlChars(value: unknown, preserveNewlines = false): string {
  if (typeof value !== "string") return "";
  const pattern = preserveNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\r\n\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  return value.replace(pattern, preserveNewlines ? "" : " ").trim();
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
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export async function handleContactPost(
  request: Request,
  env: ContactEnv
): Promise<Response> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return jsonResponse(
      { ok: false, error: "Invalid request format. Expected JSON." },
      400
    );
  }

  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: `Too many messages sent recently. Please wait ${rate.retryAfterSec} seconds or email ${DEFAULT_RECIPIENT} directly.`,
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
      { ok: false, error: "Could not read JSON request body." },
      400
    );
  }

  // Honeypot anti-spam trap
  if (stripControlChars(payload.website).length > 0) {
    return jsonResponse({ ok: false, error: "Submission rejected." }, 400);
  }

  // Bot-speed check (reject instant automated submissions under 800ms)
  if (typeof payload.elapsedMs === "number" && payload.elapsedMs < 800) {
    return jsonResponse(
      { ok: false, error: "Please take a moment before submitting the form." },
      400
    );
  }

  const name = stripControlChars(payload.name);
  const email = stripControlChars(payload.email).toLowerCase();
  const subject = stripControlChars(payload.subject);
  const message = stripControlChars(payload.message, true);

  if (name.length < 2 || name.length > 100) {
    return jsonResponse(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      400
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return jsonResponse(
      { ok: false, error: "Please enter a valid email address." },
      400
    );
  }

  if (subject.length < 3 || subject.length > 150) {
    return jsonResponse(
      { ok: false, error: "Please enter a subject (3–150 characters)." },
      400
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return jsonResponse(
      { ok: false, error: "Message must be between 10 and 4,000 characters." },
      400
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const recipient = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const sender =
    env.CONTACT_FROM_EMAIL?.trim() ||
    env.RESEND_FROM_EMAIL?.trim() ||
    DEFAULT_SENDER;

  if (!apiKey || apiKey === "re_your_api_key_here") {
    return jsonResponse(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error: `Server email delivery is not configured yet. Add RESEND_API_KEY in Cloudflare Workers Secrets to deliver messages to ${recipient}.`,
      },
      503
    );
  }

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; background: #16161a; color: #f2f1f7; border-radius: 16px; border: 1px solid #282824;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #d6ff3d; margin: 0 0 12px;">
        PORTFOLIO CONTACT DISPATCH
      </p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #f2f1f7;">${escapeHtml(subject)}</h2>
      <div style="background: #202026; padding: 16px; border-radius: 12px; margin-bottom: 16px;">
        <p style="margin: 0 0 6px; font-size: 13px; color: #b5b5ad;"><strong style="color: #f2f1f7;">From:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0; font-size: 13px; color: #b5b5ad;"><strong style="color: #f2f1f7;">Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #d6ff3d;">${escapeHtml(email)}</a></p>
      </div>
      <div style="background: #202026; padding: 18px; border-radius: 12px; white-space: pre-wrap; font-size: 14px; line-height: 1.65; color: #f2f1f7;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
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
      const errData = (await resendRes.json().catch(() => ({}))) as {
        message?: string;
      };
      return jsonResponse(
        {
          ok: false,
          error:
            errData.message ||
            `Email provider rejected the request (${resendRes.status}). Check RESEND_API_KEY and verified sender settings.`,
        },
        502
      );
    }

    let confirmationSent = false;
    const shouldConfirm =
      env.SEND_CONFIRMATION_EMAIL === "true" ||
      !sender.includes("onboarding@resend.dev");

    if (shouldConfirm) {
      const confirmRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: [email],
          subject: `Got your message — ${subject}`,
          text: `Hi ${name},\n\nThanks for reaching out through my portfolio! I've received your message ("${subject}") and will get back to you soon.\n\n— Suyash Thorat`,
        }),
      }).catch(() => null);
      confirmationSent = Boolean(confirmRes && confirmRes.ok);
    }

    return jsonResponse({
      ok: true,
      message: "Your message was sent to Suyash successfully.",
      confirmationSent,
    });
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: "Network error reaching email provider. Please try again shortly.",
      },
      502
    );
  }
}

export function handleContactMethodNotAllowed(): Response {
  return jsonResponse({ ok: false, error: "Method not allowed." }, 405, {
    Allow: "POST",
  });
}
