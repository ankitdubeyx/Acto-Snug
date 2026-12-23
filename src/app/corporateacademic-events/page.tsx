import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { GalleryGrid } from '@/components/GalleryGrid';
import { CORPORATE_CONTENT } from '@/data/pages';
import { CORPORATE_PHOTOS } from '@/data/media';

export const metadata: Metadata = {
  title: 'Corporate & Academic Events',
  description:
    'Conferences, seminars, product launches, trade shows, team events, cultural shows, and academic fests managed by Acto Snug across India.',
  alternates: { canonical: '/corporateacademic-events/' },
  openGraph: {
    title: 'Corporate & Academic Events | Acto Snug',
    description:
      'Creative planning and precise execution for corporate launches, exhibitions, conferences, and academic events across India.',
    url: '/corporateacademic-events/',
    images: [{ url: '/images/corporate/actosnug-corp-img-001-1.jpg', width: 1080, height: 810 }],
  },
};

export default function CorporateAcademicEventsPage() {
  return (
    <>
      <PageHeader title={CORPORATE_CONTENT.title} lead={CORPORATE_CONTENT.intro} />

      <section aria-labelledby="recent-work-heading" className="site-container py-16 lg:py-20 space-y-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2
              id="recent-work-heading"
              className="font-display text-3xl font-medium text-ink sm:text-4xl"
            >
              {CORPORATE_CONTENT.galleryHeading}
            </h2>
            <p className="text-sm text-ink-muted">
              Select any photograph to open fullscreen view with zoom and keyboard navigation.
            </p>
          </div>
          <p className="text-sm tabular-nums text-ink-muted">
            {CORPORATE_PHOTOS.length} photographs
          </p>
        </div>

        <GalleryGrid photos={CORPORATE_PHOTOS} />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-10">
          <p className="font-display text-2xl font-medium text-ink">
            Planning a corporate meet, launch, or campus fest?
          </p>
          <Link href={CORPORATE_CONTENT.ctaHref} className="btn-primary">
            {CORPORATE_CONTENT.ctaLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
