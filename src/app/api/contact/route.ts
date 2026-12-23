import { NextResponse } from 'next/server';
import { contactSchema, checkTimingSpam } from '@/lib/validation';
import { checkRateLimit, sendSiteEmail, verifyTurnstile } from '@/lib/email';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(`contact:${ip}`)) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please wait a few minutes or call +91 6207890190.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot triggered: silently accept without emailing.
  if (parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (checkTimingSpam(parsed.data.startedAt)) {
    return NextResponse.json({ ok: false, error: 'Please take a moment before submitting.' }, { status: 400 });
  }

  const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json({ ok: false, error: 'Verification failed. Please try again.' }, { status: 400 });
  }

  const result = await sendSiteEmail({
    subject: `[Contact] ${parsed.data.subject}`,
    replyTo: parsed.data.email,
    rows: [
      { label: 'Name', value: parsed.data.name },
      { label: 'Email', value: parsed.data.email },
      { label: 'Subject', value: parsed.data.subject },
      { label: 'Message', value: parsed.data.message || '—' },
    ],
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error, unconfigured: !result.configured },
      { status: result.configured ? 502 : 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
