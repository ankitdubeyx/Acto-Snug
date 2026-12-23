'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { SITE } from '@/data/site';

interface ContactErrors {
  name?: string[];
  email?: string[];
  subject?: string[];
  message?: string[];
}

export function ContactForm({
  heading,
  fullHeight = false,
}: {
  heading?: string;
  fullHeight?: boolean;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const startedAtRef = useRef<number>(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('idle');
    setFeedback('');
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
          startedAt: startedAtRef.current,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: ContactErrors;
      };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error || 'Could not send your query right now. Please call +91 6207890190.',
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus('success');
      setFeedback('Thank you for reaching out. Our team will connect with you shortly.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      startedAtRef.current = Date.now();
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your query. Please try again or call +91 6207890190.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`space-y-5 rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 ${
        fullHeight ? 'flex h-full flex-col' : ''
      }`}
      aria-label="Send a query form"
    >
      {heading ? (
        <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
          {heading}
        </h2>
      ) : null}
      {/* Honeypot spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
            Name <span className="text-sindoor">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name?.length)}
            aria-describedby={fieldErrors.name?.length ? 'contact-name-error' : undefined}
            className="form-field"
          />
          {fieldErrors.name?.[0] ? (
            <p id="contact-name-error" className="text-sm text-error">
              {fieldErrors.name[0]}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            Email <span className="text-sindoor">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email?.length)}
            aria-describedby={fieldErrors.email?.length ? 'contact-email-error' : undefined}
            className="form-field"
          />
          {fieldErrors.email?.[0] ? (
            <p id="contact-email-error" className="text-sm text-error">
              {fieldErrors.email[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-sm font-medium text-ink">
          Subject <span className="text-sindoor">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject?.length)}
          aria-describedby={fieldErrors.subject?.length ? 'contact-subject-error' : undefined}
          className="form-field"
        />
        {fieldErrors.subject?.[0] ? (
          <p id="contact-subject-error" className="text-sm text-error">
            {fieldErrors.subject[0]}
          </p>
        ) : null}
      </div>

      <div className={`space-y-1.5 ${fullHeight ? 'flex flex-1 flex-col' : ''}`}>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message?.length)}
          aria-describedby={fieldErrors.message?.length ? 'contact-message-error' : undefined}
          className={`form-field py-3 resize-y ${fullHeight ? 'flex-1 min-h-[150px]' : ''}`}
        />
        {fieldErrors.message?.[0] ? (
          <p id="contact-message-error" className="text-sm text-error">
            {fieldErrors.message[0]}
          </p>
        ) : null}
      </div>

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

      <div className={fullHeight ? 'pt-1 mt-auto' : ''}>
        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? 'Sending...' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
