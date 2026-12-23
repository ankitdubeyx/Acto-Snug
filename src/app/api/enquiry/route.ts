import { NextResponse } from 'next/server';
import { enquirySchema, checkTimingSpam } from '@/lib/validation';
import { checkRateLimit, sendSiteEmail, verifyTurnstile } from '@/lib/email';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(`enquiry:${ip}`)) {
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

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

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
    subject: `[Enquiry] ${parsed.data.eventType} — ${parsed.data.fullName}`,
    rows: [
      { label: 'Full Name', value: parsed.data.fullName },
      { label: 'Mobile Number', value: `+91 ${parsed.data.mobile}` },
      { label: 'Best Date & Time to Call', value: parsed.data.preferredCallTime || 'Not specified' },
      { label: 'Event Type', value: parsed.data.eventType },
      {
        label: 'Services Required',
        value: parsed.data.services.length > 0 ? parsed.data.services.join(', ') : 'None selected',
      },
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
