import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
import { ENQUIRY_CONTENT } from '@/data/pages';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Enquiry',
  description:
    'Request a customized event proposal from Acto Snug. Choose your event type, desired services, and best date and time for a callback.',
  alternates: { canonical: '/enquiry/' },
  openGraph: {
    title: 'Enquiry | Acto Snug',
    description:
      'Submit your wedding, corporate, modelling, or family event requirements to Acto Snug.',
    url: '/enquiry/',
  },
};

export default function EnquiryPage() {
  return (
    <>
      <PageHeader title={ENQUIRY_CONTENT.title} lead={ENQUIRY_CONTENT.intro} />

      <section className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-ink-secondary">{ENQUIRY_CONTENT.subIntro}</p>
            <EnquiryForm />
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-medium text-ink">Speak with us directly</h2>
              <div className="space-y-3">
                <a
                  href={SITE.phone.telHref}
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-hairline bg-paper px-4 py-3 text-base font-medium tabular-nums text-ink transition-colors hover:bg-linen"
                >
                  <Phone className="h-5 w-5 text-sindoor shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{SITE.phone.display}</span>
                </a>
                <a
                  href={SITE.phone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-hairline bg-paper px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-linen"
                >
                  <MessageCircle className="h-5 w-5 text-wa shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>WhatsApp chat</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-ink">What happens next</h2>
              <ol className="space-y-4 text-sm text-ink-secondary">
                <li className="flex gap-3">
                  <span className="font-display text-lg font-medium tabular-nums text-sindoor leading-none">01</span>
                  <span>Our representative connects generally within 2 working hours to understand your requirements.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg font-medium tabular-nums text-sindoor leading-none">02</span>
                  <span>We share samples, proposals, and venue options suited to your budget.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg font-medium tabular-nums text-sindoor leading-none">03</span>
                  <span>Your dates are locked with an agreed proposal and dedicated coordinator.</span>
                </li>
              </ol>
              <Link href="/how-it-works/" className="inline-block pt-1 text-sm font-medium text-sindoor underline underline-offset-4">
                Read the full process
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
