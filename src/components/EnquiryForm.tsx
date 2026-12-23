'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { ENQUIRY_CONTENT } from '@/data/pages';
import { buildWhatsAppUrl, formatEnquiryWhatsAppMessage } from '@/lib/whatsapp';

interface EnquiryErrors {
  fullName?: string;
  mobile?: string;
  eventType?: string;
}

export function EnquiryForm() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [preferredCallTime, setPreferredCallTime] = useState('');
  const [eventType, setEventType] = useState<string>(ENQUIRY_CONTENT.eventTypes[0]);
  const [services, setServices] = useState<string[]>([]);
  const [website, setWebsite] = useState('');
  const startedAtRef = useRef<number>(Date.now());
  const [fieldErrors, setFieldErrors] = useState<EnquiryErrors>({});
  const [prepared, setPrepared] = useState<{ url: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function toggleService(label: string) {
    setServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setCopied(false);

    if (website.trim().length > 0) return;
    if (Date.now() - startedAtRef.current < 800) return;

    const errors: EnquiryErrors = {};
    const cleanName = fullName.trim();
    const cleanMobile = mobile.trim().replace(/[\s\-+()]/g, '').replace(/^91(?=\d{10}$)/, '');

    if (cleanName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!ENQUIRY_CONTENT.eventTypes.includes(eventType)) {
      errors.eventType = 'Please select a valid event type.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setPrepared(null);
      return;
    }

    const formattedCallTime = preferredCallTime
      ? new Date(preferredCallTime).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      : '';

    const text = formatEnquiryWhatsAppMessage({
      fullName: cleanName,
      mobile: cleanMobile,
      preferredCallTime: formattedCallTime,
      eventType,
      services,
    });
    const url = buildWhatsAppUrl(text);
    setPrepared({ url, text });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async function handleCopy() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-hairline bg-ivory p-6 sm:p-10"
      aria-label="Event enquiry via WhatsApp form"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          id="enquiry-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-fullname" className="block text-sm font-medium text-ink">
          Full Name <span className="text-sindoor">*</span>
        </label>
        <input
          id="enquiry-fullname"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="Abhay Singh"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          aria-invalid={Boolean(fieldErrors.fullName)}
          aria-describedby="enquiry-fullname-help"
          className="form-field"
        />
        <p id="enquiry-fullname-help" className="text-sm text-ink-muted">
          Write your full name here, for example Abhay Singh.
        </p>
        {fieldErrors.fullName ? (
          <p className="text-sm text-error">{fieldErrors.fullName}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enquiry-mobile" className="block text-sm font-medium text-ink">
            Mobile Number <span className="text-sindoor">*</span>
          </label>
          <input
            id="enquiry-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel-national"
            placeholder="6207890190"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            aria-invalid={Boolean(fieldErrors.mobile)}
            aria-describedby="enquiry-mobile-help"
            className="form-field tabular-nums"
          />
          <p id="enquiry-mobile-help" className="text-sm text-ink-muted">
            Mention your present 10-digit mobile number, for example 6207890190.
          </p>
          {fieldErrors.mobile ? (
            <p className="text-sm text-error">{fieldErrors.mobile}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-calltime" className="block text-sm font-medium text-ink">
            Best Date &amp; Time to Call
          </label>
          <input
            id="enquiry-calltime"
            name="preferredCallTime"
            type="datetime-local"
            value={preferredCallTime}
            onChange={(e) => setPreferredCallTime(e.target.value)}
            aria-describedby="enquiry-calltime-help"
            className="form-field tabular-nums"
          />
          <p id="enquiry-calltime-help" className="text-sm text-ink-muted">
            Kindly select the best date and time to connect with you.
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-eventtype" className="block text-sm font-medium text-ink">
          Event Type <span className="text-sindoor">*</span>
        </label>
        <select
          id="enquiry-eventtype"
          name="eventType"
          required
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          aria-describedby="enquiry-eventtype-help"
          className="form-field"
        >
          {ENQUIRY_CONTENT.eventTypes.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <p id="enquiry-eventtype-help" className="text-sm text-ink-muted">
          Kindly select the desired event type. For any other event, select Others.
        </p>
        {fieldErrors.eventType ? (
          <p className="text-sm text-error">{fieldErrors.eventType}</p>
        ) : null}
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-ink">
          Services Required (choose all desired services)
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ENQUIRY_CONTENT.services.map((service) => {
            const checked = services.includes(service);
            return (
              <label
                key={service}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                  checked
                    ? 'border-ink bg-linen text-ink font-medium'
                    : 'border-hairline bg-paper text-ink-secondary hover:border-hairline-strong hover:text-ink'
                }`}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  checked={checked}
                  onChange={() => toggleService(service)}
                  className="h-4 w-4 shrink-0 rounded accent-sindoor"
                />
                <span>{service}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {prepared ? (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-success-border bg-success-bg p-4 text-sm text-success"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <p>
              Your enquiry is ready to send on WhatsApp. Press Send inside WhatsApp to reach our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-7">
            <a
              href={prepared.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-wa px-3.5 py-1.5 text-sm font-medium text-ink-inverse transition-colors hover:bg-wa-hover"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-success-border bg-ivory px-3.5 py-1.5 text-sm font-medium text-success transition-colors hover:bg-paper"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Copy enquiry</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : null}

      <div className="space-y-2">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-wa px-5 py-2.5 text-[0.9375rem] font-medium text-ink-inverse transition-colors hover:bg-wa-hover"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </button>
        <p className="text-xs text-ink-muted">
          Opens WhatsApp with your enquiry details prefilled. Email submissions are currently disabled.
        </p>
      </div>
    </form>
  );
}
