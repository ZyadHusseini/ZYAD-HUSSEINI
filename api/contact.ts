/**
 * Contact form handler — Vercel serverless function (Node runtime).
 *
 * The form used to hand off to mailto:, which fails silently for anyone
 * without a configured desktop mail client — most phone visitors and most
 * webmail users. This posts the message through Resend instead.
 *
 * Uses the (req, res) signature rather than web-standard Request/Response.
 * A Vite project has no framework adapter, so Vercel runs this on the Node
 * runtime: a handler returning a Response never writes to the socket and the
 * request hangs until the gateway times out, which is exactly how the first
 * version failed.
 *
 * RESEND_API_KEY comes from the environment and is never committed — this
 * repository is public, and a key in git history stays compromised after
 * deletion.
 */

/** Minimal structural types, so this needs no @vercel/node dependency. */
interface Req {
  method?: string;
  body?: unknown;
  on?: (event: string, cb: (chunk?: unknown) => void) => void;
}
interface Res {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 120, email: 200, message: 5000 } as const;
const TO = "zyadmhrhusseini@aucegypt.edu";
/**
 * Sender address.
 *
 * Must be on a domain verified in Resend. The shared onboarding@resend.dev
 * sender keeps the account in test mode, where Resend refuses any recipient
 * except the account owner's own address — which is why the first deployed
 * version returned 502 on every real submission.
 *
 * pnmagency.com is verified on this account. Override once zyadhusseini.com is
 * verified too, by setting CONTACT_FROM in Vercel.
 */
const FROM = process.env.CONTACT_FROM || "Portfolio <portfolio@pnmagency.com>";

const str = (v: unknown, max: number): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** Strips CR/LF so a crafted value cannot inject extra mail headers. */
const headerSafe = (v: string): string => v.replace(/[\r\n]+/g, " ");

const escapeHtml = (v: string): string =>
  v.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

/** Vercel parses JSON bodies, but not on every content-type — fall back. */
function readBody(req: Req): Record<string, unknown> {
  if (req.body && typeof req.body === "object") return req.body as Record<string, unknown>;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  return {};
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    res.status(503).json({ error: "The contact form is not configured yet." });
    return;
  }

  const body = readBody(req);

  // Honeypot filled means a bot. Answer 200 so it learns nothing.
  if (str(body.website, 100)) {
    res.status(200).json({ ok: true });
    return;
  }

  const name = str(body.name, MAX.name);
  const email = str(body.email, MAX.email);
  const message = str(body.message, MAX.message);

  if (!name) {
    res.status(400).json({ error: "Please include your name." });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: "That email doesn't look right." });
    return;
  }
  if (!message) {
    res.status(400).json({ error: "Please include a message." });
    return;
  }

  const safeName = headerSafe(name);
  const safeEmail = headerSafe(email);

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        // So replying in the inbox goes to the visitor, not to Resend.
        reply_to: safeEmail,
        subject: `Portfolio contact — ${safeName}`,
        text: `${message}\n\n— ${safeName} (${safeEmail})`,
        html:
          `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>` +
          `<hr /><p>From <strong>${escapeHtml(safeName)}</strong> ` +
          `&lt;${escapeHtml(safeEmail)}&gt;</p>`,
      }),
    });

    if (!sent.ok) {
      // Resend's error body can name the account: log it, never echo it.
      console.error("[contact] Resend rejected the send:", sent.status, await sent.text());
      res.status(502).json({ error: "Couldn't send that — please email me directly." });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[contact] Network failure calling Resend:", err);
    res.status(502).json({ error: "Couldn't send that — please email me directly." });
  }
}
