import { Resend } from 'resend';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function verifyTurnstile(token: string | undefined, remoteIp?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp) body.set('remoteip', remoteIp);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export interface EmailSendResult {
  ok: boolean;
  configured: boolean;
  error?: string;
}

export async function sendSiteEmail(params: {
  subject: string;
  replyTo?: string;
  rows: Array<{ label: string; value: string }>;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'Acto Snug Website <onboarding@resend.dev>';

  if (!apiKey || !to) {
    return {
      ok: false,
      configured: false,
      error:
        'Email delivery is not configured yet on this server. Please call +91 6207890190 or message us on WhatsApp while we finish setup.',
    };
  }

  const resend = new Resend(apiKey);
  const textLines = params.rows.map((r) => `${r.label}: ${r.value || '—'}`).join('\n');
  const htmlRows = params.rows
    .map(
      (r) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #e9e4db;font-weight:600;color:#1d1d1d;vertical-align:top;width:180px;">${escapeHtml(
          r.label,
        )}</td><td style="padding:10px 12px;border-bottom:1px solid #e9e4db;color:#3d3934;white-space:pre-wrap;">${escapeHtml(
          r.value || '—',
        )}</td></tr>`,
    )
    .join('');

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;background:#faf8f4;padding:24px;border:1px solid #e9e4db;border-radius:12px;">
      <h2 style="margin:0 0 16px;color:#1d1d1d;font-size:20px;">${escapeHtml(params.subject)}</h2>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;border-radius:8px;overflow:hidden;">${htmlRows}</table>
      <p style="margin:16px 0 0;font-size:12px;color:#716a61;">Sent from actosnug.com</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      subject: params.subject,
      replyTo: params.replyTo,
      text: textLines,
      html,
    });
    if (error) {
      return {
        ok: false,
        configured: true,
        error: 'We could not deliver your message right now. Please try again or reach us on +91 6207890190.',
      };
    }
    return { ok: true, configured: true };
  } catch {
    return {
      ok: false,
      configured: true,
      error: 'We could not deliver your message right now. Please try again or reach us on +91 6207890190.',
    };
  }
}

// Simple per-instance sliding window rate limit (5 requests / 10 minutes per IP).
const bucket = new Map<string, number[]>();
export function checkRateLimit(key: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const prev = (bucket.get(key) || []).filter((t) => now - t < windowMs);
  if (prev.length >= max) {
    bucket.set(key, prev);
    return false;
  }
  prev.push(now);
  bucket.set(key, prev);
  return true;
}
