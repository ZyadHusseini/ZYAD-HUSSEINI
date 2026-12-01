/**
 * Contact form handler — Vercel serverless function.
 *
 * The form used to hand off to mailto:, which fails for anyone without a
 * configured desktop mail client. That is most visitors on a phone and nearly
 * everyone using webmail, so a sizeable share of messages were simply never
 * sendable. This posts the message through Resend instead.
 *
 * RESEND_API_KEY is read from the environment and never committed: this repo is
 * public, and a key in git history stays compromised even after it is deleted.
 */

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  /** Honeypot: real people never fill a field they cannot see. */
  website?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 120, email: 200, message: 5000 } as const;
const TO = "zyadmhrhusseini@aucegypt.edu";
/** Resend only accepts a verified sender; onboarding@resend.dev always works. */
const FROM = process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>";

const str = (v: unknown, max: number): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** Strips CR/LF so a crafted name cannot inject extra email headers. */
const headerSafe = (v: string): string => v.replace(/[\r\n]+/g, " ");

const escapeHtml = (v: string): string =>
  v.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export default async function handler(req: Request): Promise<Response> {
  const json = (body: unknown, status: number) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    });

  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Configuration fault, not the visitor's: say so plainly and log loudly.
    console.error("[contact] RESEND_API_KEY is not set");
    return json({ error: "The contact form is not configured yet." }, 503);
  }

  let payload: ContactPayload;
  try {
    payload = (await req.json()) as ContactPayload;
  } catch {
    return json({ error: "Could not read that request." }, 400);
  }

  // Honeypot filled means a bot; answer 200 so it learns nothing.
  if (str(payload.website, 100)) return json({ ok: true }, 200);

  const name = str(payload.name, MAX.name);
  const email = str(payload.email, MAX.email);
  const message = str(payload.message, MAX.message);

  if (!name) return json({ error: "Please include your name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "That email doesn't look right." }, 400);
  if (!message) return json({ error: "Please include a message." }, 400);

  const safeName = headerSafe(name);
  const safeEmail = headerSafe(email);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        // Replying in the inbox goes to the sender, not to Resend.
        reply_to: safeEmail,
        subject: `Portfolio contact — ${safeName}`,
        text: `${message}\n\n— ${safeName} (${safeEmail})`,
        html:
          `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>` +
          `<hr /><p>From <strong>${escapeHtml(safeName)}</strong> ` +
          `&lt;<a href="mailto:${encodeURIComponent(safeEmail)}">${escapeHtml(safeEmail)}</a>&gt;</p>`,
      }),
    });

    if (!res.ok) {
      // Resend's body can name the account; keep it in the log, not the reply.
      console.error("[contact] Resend rejected the send:", res.status, await res.text());
      return json({ error: "Couldn't send that — please email me directly." }, 502);
    }

    return json({ ok: true }, 200);
  } catch (err) {
    console.error("[contact] Network failure calling Resend:", err);
    return json({ error: "Couldn't send that — please email me directly." }, 502);
  }
}
