'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, formatContactWhatsAppMessage } from '@/lib/whatsapp';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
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
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [prepared, setPrepared] = useState<{ url: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setCopied(false);

    // Silent honeypot drop
    if (website.trim().length > 0) return;
    if (Date.now() - startedAtRef.current < 800) return;

    const errors: ContactErrors = {};
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (cleanSubject.length < 2) errors.subject = 'Please add a subject.';
    if (cleanMessage.length > 4000) errors.message = 'Message must be 4000 characters or fewer.';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setPrepared(null);
      return;
    }

    const text = formatContactWhatsAppMessage({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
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
      className={`space-y-5 rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 ${
        fullHeight ? 'flex h-full flex-col' : ''
      }`}
      aria-label="Send a query via WhatsApp form"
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
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className="form-field"
          />
          {fieldErrors.name ? (
            <p id="contact-name-error" className="text-sm text-error">
              {fieldErrors.name}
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
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className="form-field"
          />
          {fieldErrors.email ? (
            <p id="contact-email-error" className="text-sm text-error">
              {fieldErrors.email}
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
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
          className="form-field"
        />
        {fieldErrors.subject ? (
          <p id="contact-subject-error" className="text-sm text-error">
            {fieldErrors.subject}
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
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          className={`form-field py-3 resize-y ${fullHeight ? 'flex-1 min-h-[150px]' : ''}`}
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className="text-sm text-error">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {prepared ? (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-success-border bg-success-bg p-4 text-sm text-success"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <p>
              Your message is ready to send on WhatsApp. Press Send inside WhatsApp to reach our team.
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
                  <span>Copy message</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : null}

      <div className={`space-y-2 ${fullHeight ? 'pt-1 mt-auto' : ''}`}>
        <button
          type="submit"
          className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-wa px-5 py-2.5 text-[0.9375rem] font-medium text-ink-inverse transition-colors hover:bg-wa-hover"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </button>
        <p className="text-xs text-ink-muted">
          Opens WhatsApp with your details prefilled. Email submissions are currently disabled.
        </p>
      </div>
    </form>
  );
}
