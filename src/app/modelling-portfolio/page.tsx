import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { MODELLING_CONTENT } from '@/data/pages';
import { MODELLING_GALLERY_PHOTOS } from '@/data/media';

export const metadata: Metadata = {
  title: 'Modelling & Portfolio',
  description:
    'Seasonal modelling lookbooks, models for brand promotions and fashion shows, and portfolio opportunities for aspiring models across India.',
  alternates: { canonical: '/modelling-portfolio/' },
  openGraph: {
    title: 'Modelling & Portfolio | Acto Snug',
    description:
      'Explore Acto Snug seasonal lookbooks, branding talent, and modelling portfolio services in India.',
    url: '/modelling-portfolio/',
    images: [{ url: '/images/gallery/actosnug-modeling-portfolio-img-001-3.jpg', width: 1080, height: 1620 }],
  },
};

export default function ModellingPortfolioPage() {
  const previewPhotos = [
    MODELLING_GALLERY_PHOTOS[0],
    MODELLING_GALLERY_PHOTOS[1],
    MODELLING_GALLERY_PHOTOS[3],
    MODELLING_GALLERY_PHOTOS[5],
  ];

  return (
    <>
      <PageHeader title={MODELLING_CONTENT.title} lead={MODELLING_CONTENT.intro} />

      <section aria-labelledby="lookbooks-heading" className="site-container py-16 lg:py-20 space-y-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="lookbooks-heading" className="font-display text-3xl font-medium text-ink sm:text-4xl">
            Season Lookbooks
          </h2>
          <p className="text-sm text-ink-muted">Opens digital flipbook externally</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODELLING_CONTENT.lookbooks.map((book, idx) => (
            <a
              key={book.season}
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-8 rounded-2xl border border-hairline bg-ivory p-6 transition-colors hover:bg-linen"
            >
              <div className="space-y-2">
                <p className="text-sm tabular-nums text-ink-muted">
                  Issue {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-3xl font-medium text-ink leading-tight">
                  {book.season}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-sindoor">
                <span>View lookbook</span>
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <blockquote className="rounded-2xl border border-hairline bg-ivory p-8 sm:p-10">
          <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl max-w-[44ch]">
            {MODELLING_CONTENT.quote}
          </p>
        </blockquote>
      </section>

      <section className="border-y border-hairline bg-ivory py-16 lg:py-20">
        <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-medium leading-[1.15] text-ink sm:text-4xl">
                {MODELLING_CONTENT.brandingHeading}
              </h2>
              <div className="space-y-4 text-base text-ink-secondary max-w-[58ch]">
                {MODELLING_CONTENT.brandingParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div>
              <Link href={MODELLING_CONTENT.brandingCta.href} className="btn-primary">
                {MODELLING_CONTENT.brandingCta.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-8 border-t border-hairline pt-12 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-medium leading-[1.15] text-ink sm:text-4xl">
                {MODELLING_CONTENT.opportunitiesHeading}
              </h2>
              <p className="text-base text-ink-secondary max-w-[58ch]">
                {MODELLING_CONTENT.opportunitiesParagraph}
              </p>
            </div>
            <div>
              <Link href={MODELLING_CONTENT.opportunitiesCta.href} className="btn-secondary">
                {MODELLING_CONTENT.opportunitiesCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="portfolio-preview-heading" className="site-container py-16 lg:py-20 space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="portfolio-preview-heading" className="font-display text-3xl font-medium text-ink sm:text-4xl">
            From our portfolio archive
          </h2>
          <Link href="/gallery-2/" className="btn-secondary self-start sm:self-end">
            Open full gallery
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {previewPhotos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-2xl border border-hairline bg-ivory">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
