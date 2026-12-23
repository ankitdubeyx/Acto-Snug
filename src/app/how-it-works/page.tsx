import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { HOW_IT_WORKS_CONTENT } from '@/data/pages';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'How it Works',
  description:
    'The five-step event booking process at Acto Snug — from your first call or enquiry through venue lock, execution day, and closure.',
  alternates: { canonical: '/how-it-works/' },
  openGraph: {
    title: 'How it Works | Acto Snug',
    description: 'Understand the five-stage event booking process at Acto Snug.',
    url: '/how-it-works/',
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader title={HOW_IT_WORKS_CONTENT.title} lead={HOW_IT_WORKS_CONTENT.heading} />

      <section className="site-container py-16 lg:py-20">
        <ol className="divide-y divide-hairline border-y border-hairline">
          {HOW_IT_WORKS_CONTENT.steps.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
            >
              <div className="lg:col-span-5 flex items-baseline gap-5">
                <span className="font-display text-4xl font-medium tabular-nums text-sindoor shrink-0">
                  {step.number}
                </span>
                <h2 className="font-display text-2xl font-medium leading-[1.2] text-ink sm:text-3xl text-pretty">
                  {step.title}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-base text-ink-secondary max-w-[65ch]">
                {step.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl font-medium text-ink">
            Ready to start step 01?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquiry/" className="btn-primary">
              Fill the enquiry form
            </Link>
            <a href={SITE.phone.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
