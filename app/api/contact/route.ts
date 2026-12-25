import { NextResponse } from "next/server";

// In-memory rate limiter (best-effort per runtime instance; combine with Cloudflare WAF / Turnstile in production if needed)
const rateStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stripControlChars(input: string): string {
  return input.replace(/[\r\n\0-\x08\x0B\x0C\x0E-\x1F\x7F]/g, " ").trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  rateStore.set(ip, entry);
  return { allowed: true, retryAfterSec: 0 };
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid request format. Expected JSON." },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent recently. Please wait ${limit.retryAfterSec} seconds or email directly.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSec) },
        }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json(
        { error: "Could not read request payload." },
        { status: 400 }
      );
    }

    // Honeypot anti-spam check
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      // Silently reject bots without revealing the trap
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    const rawName = typeof body.name === "string" ? body.name : "";
    const rawEmail = typeof body.email === "string" ? body.email : "";
    const rawSubject = typeof body.subject === "string" ? body.subject : "";
    const rawMessage = typeof body.message === "string" ? body.message : "";

    const name = stripControlChars(rawName);
    const email = stripControlChars(rawEmail).toLowerCase();
    const subject = stripControlChars(rawSubject);
    const message = rawMessage.replace(/\0/g, "").trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 140) {
      return NextResponse.json(
        { error: "Please enter a subject (3–140 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 4,000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "9g43.suyashthorat@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Suyash Portfolio <onboarding@resend.dev>";

    if (!apiKey || apiKey === "re_your_api_key_here") {
      return NextResponse.json(
        {
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Server email delivery is not configured yet. Add RESEND_API_KEY (and optional RESEND_FROM_EMAIL) in your server environment secrets to deliver messages to 9g43.suyashthorat@gmail.com.",
        },
        { status: 503 }
      );
    }

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #16161a; color: #f2f1f7; padding: 32px; border-radius: 16px; border: 1px solid #282824;">
        <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.14em; color: #d6ff3d; margin: 0 0 12px;">PORTFOLIO DISPATCH // NEW MESSAGE</p>
        <h2 style="margin: 0 0 20px; font-size: 22px; color: #ffffff;">${escapeHtml(subject)}</h2>
        <div style="background: #202026; border-radius: 12px; padding: 16px; margin-bottom: 20px; font-size: 14px; line-height: 1.6;">
          <p style="margin: 0 0 6px;"><strong style="color: #b5b5ad;">From:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0;"><strong style="color: #b5b5ad;">Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #d6ff3d;">${escapeHtml(email)}</a></p>
        </div>
        <div style="background: #202026; border-radius: 12px; padding: 20px; font-size: 15px; line-height: 1.65; white-space: pre-wrap; color: #f2f1f7;">${escapeHtml(message)}</div>
        <p style="margin-top: 20px; font-family: monospace; font-size: 11px; color: #b5b5ad;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>
      </div>
    `;

    const textBody = `New portfolio message\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: htmlBody,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      const errData = (await resendRes.json().catch(() => ({}))) as {
        message?: string;
      };
      console.error("Resend delivery error:", resendRes.status, errData);
      return NextResponse.json(
        {
          error:
            errData.message ||
            "Email provider rejected the delivery request. Check your Resend API key and verified sender domain.",
        },
        { status: 502 }
      );
    }

    const delivery = (await resendRes.json().catch(() => ({}))) as {
      id?: string;
    };

    // Optional confirmation email to sender (enable only when using a verified custom domain in Resend)
    let confirmationSent = false;
    if (process.env.SEND_CONFIRMATION_EMAIL === "true") {
      try {
        const confirmRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject: `Got your message — ${subject}`,
            text: `Hi ${name},\n\nThanks for reaching out through my portfolio! I've received your message about "${subject}" and will get back to you soon.\n\n— Suyash Thorat`,
          }),
        });
        confirmationSent = confirmRes.ok;
      } catch {
        confirmationSent = false;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: delivery.id ?? null,
        confirmationSent,
        message: "Your message has been delivered to Suyash Thorat.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
