'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { ENQUIRY_CONTENT } from '@/data/pages';
import { SITE } from '@/data/site';

interface EnquiryErrors {
  fullName?: string[];
  mobile?: string[];
  preferredCallTime?: string[];
  eventType?: string[];
  services?: string[];
}

export function EnquiryForm() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [preferredCallTime, setPreferredCallTime] = useState('');
  const [eventType, setEventType] = useState<string>(ENQUIRY_CONTENT.eventTypes[0]);
  const [services, setServices] = useState<string[]>([]);
  const [website, setWebsite] = useState('');
  const startedAtRef = useRef<number>(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<EnquiryErrors>({});

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function toggleService(label: string) {
    setServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('idle');
    setFeedback('');
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          mobile,
          preferredCallTime,
          eventType,
          services,
          website,
          startedAt: startedAtRef.current,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: EnquiryErrors;
      };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error || 'Could not send your enquiry right now. Please call +91 6207890190.',
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus('success');
      setFeedback(
        'Your enquiry has been sent. One of our team members will connect with you on your preferred date and time.',
      );
      setFullName('');
      setMobile('');
      setPreferredCallTime('');
      setEventType(ENQUIRY_CONTENT.eventTypes[0]);
      setServices([]);
      startedAtRef.current = Date.now();
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your enquiry. Please try again or call +91 6207890190.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-hairline bg-ivory p-6 sm:p-10"
      aria-label="Event enquiry form"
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
          aria-invalid={Boolean(fieldErrors.fullName?.length)}
          aria-describedby="enquiry-fullname-help"
          className="form-field"
        />
        <p id="enquiry-fullname-help" className="text-sm text-ink-muted">
          Write your full name here, for example Abhay Singh.
        </p>
        {fieldErrors.fullName?.[0] ? (
          <p className="text-sm text-error">{fieldErrors.fullName[0]}</p>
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
            aria-invalid={Boolean(fieldErrors.mobile?.length)}
            aria-describedby="enquiry-mobile-help"
            className="form-field tabular-nums"
          />
          <p id="enquiry-mobile-help" className="text-sm text-ink-muted">
            Mention your present 10-digit mobile number, for example 6207890190.
          </p>
          {fieldErrors.mobile?.[0] ? (
            <p className="text-sm text-error">{fieldErrors.mobile[0]}</p>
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
        {fieldErrors.eventType?.[0] ? (
          <p className="text-sm text-error">{fieldErrors.eventType[0]}</p>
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

      {status === 'success' ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-success-border bg-success-bg p-4 text-sm text-success"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      ) : null}

      {status === 'error' ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-error-border bg-error-bg p-4 text-sm text-error"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <div className="space-y-1">
            <p>{feedback}</p>
            <a href={SITE.phone.telHref} className="inline-flex items-center gap-1.5 font-medium underline underline-offset-2">
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE.phone.display}</span>
            </a>
          </div>
        </div>
      ) : null}

      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        {submitting ? 'Submitting...' : 'Submit enquiry'}
      </button>
    </form>
  );
}
