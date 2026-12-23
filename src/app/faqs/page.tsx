import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FAQS_CONTENT } from '@/data/pages';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'FAQs',
  description:
    'Frequently asked questions about Acto Snug services, planning timelines, venue selection criteria, pricing approach, and cancellation policy.',
  alternates: { canonical: '/faqs/' },
  openGraph: {
    title: 'FAQs | Acto Snug',
    description:
      'Answers to common questions about planning weddings, corporate meets, and family events with Acto Snug.',
    url: '/faqs/',
  },
};

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        title={FAQS_CONTENT.title}
        lead="Answers to common questions about our services, planning timeline, venue checks, and booking policy."
      />

      <section className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-ink">
                Still have a question?
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Reach out with your event date, city, or requirements — we respond quickly on call and WhatsApp.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <Link href="/contact/" className="btn-primary w-full">
                  Ask another question
                </Link>
                <a href={SITE.phone.telHref} className="btn-secondary w-full tabular-nums">
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{SITE.phone.display}</span>
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS_CONTENT.items} />
          </div>
        </div>
      </section>
    </>
  );
}
