import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { GalleryGrid } from '@/components/GalleryGrid';
import { Reveal } from '@/components/MotionPrimitives';
import { WEDDING_CONTENT } from '@/data/pages';
import { COUPLE_TESTIMONIALS, WEDDING_PHOTOS } from '@/data/media';

export const metadata: Metadata = {
  title: 'Wedding Events',
  description:
    'Customized and theme-based wedding planning across India and international destinations including Paris, Turkey, Barcelona, and Dubai.',
  alternates: { canonical: '/wedding-events/' },
  openGraph: {
    title: 'Wedding Events | Acto Snug',
    description:
      'Expert wedding planners designing unforgettable celebrations across India, Paris, Turkey, Barcelona, and Dubai.',
    url: '/wedding-events/',
    images: [{ url: '/images/wedding/wedding-1-22.jpg', width: 1363, height: 2048 }],
  },
};

export default function WeddingEventsPage() {
  return (
    <>
      <PageHeader title={WEDDING_CONTENT.title} lead={WEDDING_CONTENT.lead} />

      <section className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4 text-base text-ink-secondary">
            {WEDDING_CONTENT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <Reveal className="lg:col-span-5 flex items-center">
            <blockquote className="rounded-2xl border border-hairline bg-ivory p-8 sm:p-10">
              <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                {WEDDING_CONTENT.quote}
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="testimonials-heading"
        className="border-y border-hairline bg-ivory py-16 lg:py-20"
      >
        <div className="site-container space-y-10">
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-medium text-ink sm:text-4xl"
          >
            {WEDDING_CONTENT.testimonialsHeading}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {COUPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.couple}
                className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-paper"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-linen">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <p className="text-base leading-relaxed text-ink-secondary">
                    “{item.quote}”
                  </p>
                  <div className="border-t border-hairline pt-4">
                    <p className="font-display text-xl font-medium text-ink leading-tight">
                      {item.couple}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{item.location}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="wedding-gallery-heading" className="site-container py-16 lg:py-20 space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2
              id="wedding-gallery-heading"
              className="font-display text-3xl font-medium text-ink sm:text-4xl"
            >
              Wedding Gallery
            </h2>
            <p className="text-sm text-ink-muted">
              Select any photograph to open it in fullscreen with keyboard navigation and zoom.
            </p>
          </div>
          <p className="text-sm tabular-nums text-ink-muted">
            {WEDDING_PHOTOS.length} photographs
          </p>
        </div>

        <GalleryGrid photos={WEDDING_PHOTOS} />
      </section>

      <section
        aria-labelledby="destinations-heading"
        className="border-t border-hairline bg-linen/70 py-16 lg:py-20"
      >
        <div className="site-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2
              id="destinations-heading"
              className="font-display text-3xl font-medium text-ink sm:text-4xl"
            >
              Destination Weddings
            </h2>
            <p className="text-base text-ink-secondary">{WEDDING_CONTENT.destinationsIntro}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEDDING_CONTENT.destinations.map((dest, idx) => (
              <div
                key={dest.name}
                className="rounded-2xl border border-hairline bg-ivory p-6 space-y-2"
              >
                <p className="text-sm tabular-nums text-ink-muted">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-3xl font-medium text-ink">{dest.name}</h3>
                <p className="text-sm text-ink-secondary">{dest.region}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link href={WEDDING_CONTENT.ctaHref} className="btn-primary">
              {WEDDING_CONTENT.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
