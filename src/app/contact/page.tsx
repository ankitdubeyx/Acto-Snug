import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ContactForm } from '@/components/ContactForm';
import { CONTACT_CONTENT } from '@/data/pages';
import { CONTACT_FLYER } from '@/data/media';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Reach Acto Snug for weddings, family functions, corporate parties, academic fests, and brand promotions across India. Call or WhatsApp +91 6207890190.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact Us | Acto Snug',
    description:
      'Send a query or call Acto Snug directly at +91 6207890190 for event bookings and inquiries.',
    url: '/contact/',
    images: [{ url: '/images/contact/contact-004.jpg', width: 1587, height: 2245 }],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title={CONTACT_CONTENT.title} lead={CONTACT_CONTENT.intro} />

      <section className="site-container py-16 lg:py-20">
        {/* Row 1: equal-height symmetrical split between query form and direct contact cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <ContactForm heading={CONTACT_CONTENT.queryHeading} fullHeight />
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-1 flex-col justify-between gap-5 rounded-2xl border border-hairline bg-ivory p-6 sm:p-8">
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                  Quick Contact
                </h2>
                <div className="space-y-3">
                  <a
                    href={SITE.phone.telHref}
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-hairline bg-paper px-4 py-3 text-base font-medium tabular-nums text-ink transition-colors hover:bg-linen"
                  >
                    <Phone className="h-5 w-5 text-sindoor shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Mobile: {SITE.phone.display}</span>
                  </a>
                  <a
                    href={SITE.phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-hairline bg-paper px-4 py-3 text-base font-medium tabular-nums text-ink transition-colors hover:bg-linen"
                  >
                    <MessageCircle className="h-5 w-5 text-wa shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>WhatsApp: {SITE.phone.display}</span>
                  </a>
                </div>
              </div>

              <p className="text-sm text-ink-secondary">
                Need to share event services and a preferred callback slot?{' '}
                <Link href="/enquiry/" className="font-medium text-sindoor underline underline-offset-2">
                  Use the detailed enquiry form
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                Serving locations
              </h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {CONTACT_CONTENT.servingLocations.map((loc) => (
                  <li key={loc} className="flex items-center gap-2.5 text-sm text-ink-secondary">
                    <MapPin className="h-4 w-4 text-ink-muted shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Row 2: balanced editorial pairing of covered event types and the wedding flyer */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 border-t border-hairline pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 max-w-xl">
              <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
                Events we handle
              </h2>
              <p className="text-base text-ink-secondary">{CONTACT_CONTENT.queryIntro}</p>
            </div>

            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {CONTACT_CONTENT.eventTypes.map((type) => (
                <li key={type} className="flex items-start gap-2.5 text-base text-ink-secondary">
                  <Check className="h-4 w-4 mt-1.5 shrink-0 text-sindoor" strokeWidth={1.75} aria-hidden="true" />
                  <span>{type}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/enquiry/" className="btn-primary">
                Open detailed enquiry form
              </Link>
              <Link href="/how-it-works/" className="btn-secondary">
                How it Works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[380px] overflow-hidden rounded-2xl border border-hairline bg-ivory lg:ml-auto lg:mr-0">
              <Image
                src={CONTACT_FLYER.src}
                alt={CONTACT_FLYER.alt}
                width={CONTACT_FLYER.width}
                height={CONTACT_FLYER.height}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
