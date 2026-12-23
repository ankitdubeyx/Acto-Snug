import { MessageCircle } from 'lucide-react';
import { SITE } from '@/data/site';

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE.phone.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Acto Snug on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-wa px-4 text-sm font-medium text-ink-inverse shadow-[var(--brand-shadow-float)] transition-colors hover:bg-wa-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
