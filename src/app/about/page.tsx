import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { YouTubeFacade } from '@/components/YouTubeFacade';
import { ABOUT_CONTENT } from '@/data/pages';
import { AWARD_BANNER } from '@/data/media';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Acto Snug’s journey since 2016 from Kolkata and Jharkhand to metro cities across India, delivering personal and business event production.',
  alternates: { canonical: '/about/' },
  openGraph: {
    title: 'About Us | Acto Snug',
    description:
      'Started in 2016 at Kolkata and Jharkhand, covering 200+ personal and corporate events across India.',
    url: '/about/',
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title={ABOUT_CONTENT.title} lead={ABOUT_CONTENT.lead} />

      <section className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base text-ink-secondary max-w-[64ch]">
              {ABOUT_CONTENT.secondParagraph}
            </p>

            <h2 className="pt-2 font-display text-3xl font-medium text-ink sm:text-4xl">
              {ABOUT_CONTENT.journeyHeading}
            </h2>

            <div className="space-y-4 text-base text-ink-secondary max-w-[64ch]">
              {ABOUT_CONTENT.journeyParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/enquiry/" className="btn-primary">
                Plan your event
              </Link>
              <Link href="/how-it-works/" className="btn-secondary">
                How it Works
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-ivory">
              <Image
                src={AWARD_BANNER.src}
                alt={AWARD_BANNER.alt}
                width={AWARD_BANNER.width}
                height={AWARD_BANNER.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[16/6] h-auto w-full object-cover object-top"
              />
            </figure>

            <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl font-medium text-ink">Where we serve</h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-2">
                {SITE.areasServed.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-sm text-ink-secondary">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-hairline bg-ivory py-16 lg:py-20">
        <div className="site-container space-y-10">
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            {SITE.youtubeHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE.youtubePlaylists.map((playlist) => (
              <YouTubeFacade key={playlist.listId} playlist={playlist} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
