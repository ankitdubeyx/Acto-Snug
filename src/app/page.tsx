import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSlider } from '@/components/HeroSlider';
import { YouTubeFacade } from '@/components/YouTubeFacade';
import { HairlineInvite } from '@/components/HairlineInvite';
import { Reveal } from '@/components/MotionPrimitives';
import { HOME_CONTENT } from '@/data/pages';
import { AWARD_BANNER, HERO_SLIDES, WEDDING_PHOTOS } from '@/data/media';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description:
    'Acto Snug is a leading event management company in India since 2016, planning weddings, destination events, modelling portfolios, and corporate and academic programs.',
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      'From creative concept to flawless execution — weddings, birthdays, anniversaries, and corporate events across India.',
    url: '/',
    images: [{ url: '/images/hero/phere-poster.jpg', width: 1280, height: 720 }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section
        aria-labelledby="highlights-heading"
        className="border-b border-hairline bg-ivory py-16 lg:py-20"
      >
        <div className="site-container space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="highlights-heading"
              className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl"
            >
              What we craft
            </h2>
            <p className="text-sm text-ink-muted">
              Weddings, celebrations, corporate meets, and live events
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {HERO_SLIDES.map((slide) => (
              <article
                key={slide.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-paper"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-linen">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
                      {slide.title}
                    </h3>
                    <p className="text-base leading-relaxed text-ink-secondary max-w-[54ch]">
                      {slide.description}
                    </p>
                  </div>
                  <Link
                    href={slide.href}
                    className="inline-flex items-center self-start text-sm font-medium text-sindoor underline underline-offset-4 transition-colors hover:text-sindoor-hover"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="welcome-heading" className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2
              id="welcome-heading"
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {HOME_CONTENT.heading}
            </h2>
            <p className="font-display text-xl font-medium leading-snug text-ink sm:text-2xl max-w-[40ch]">
              {HOME_CONTENT.lead}
            </p>
            <div className="space-y-4 text-base text-ink-secondary max-w-[60ch]">
              {HOME_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href={HOME_CONTENT.ctaHref} className="btn-primary">
                {HOME_CONTENT.ctaLabel}
              </Link>
              <Link href="/wedding-events/" className="btn-secondary">
                Wedding Events
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <figure className="col-span-2 overflow-hidden rounded-2xl border border-hairline bg-ivory">
              <Image
                src={AWARD_BANNER.src}
                alt={AWARD_BANNER.alt}
                width={AWARD_BANNER.width}
                height={AWARD_BANNER.height}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="aspect-[16/6] h-auto w-full object-cover object-top"
              />
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-ivory">
              <Image
                src={WEDDING_PHOTOS[0].src}
                alt={WEDDING_PHOTOS[0].alt}
                width={WEDDING_PHOTOS[0].width}
                height={WEDDING_PHOTOS[0].height}
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-ivory">
              <Image
                src={WEDDING_PHOTOS[2].src}
                alt={WEDDING_PHOTOS[2].alt}
                width={WEDDING_PHOTOS[2].width}
                height={WEDDING_PHOTOS[2].height}
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="videos-heading"
        className="border-t border-hairline bg-ivory py-16 lg:py-20"
      >
        <div className="site-container space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2
                id="videos-heading"
                className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl"
              >
                {SITE.youtubeHeading}
              </h2>
              <p className="text-base text-ink-secondary max-w-xl">
                Watch our pre-wedding films, teasers, and kids shoots. Videos load only when you press play.
              </p>
            </div>
            <Link href="/gallery-2/" className="btn-secondary shrink-0 self-start sm:self-end">
              Browse Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE.youtubePlaylists.map((playlist) => (
              <YouTubeFacade key={playlist.listId} playlist={playlist} />
            ))}
          </div>
        </div>
      </section>

      <HairlineInvite />

      <section className="border-t border-hairline bg-linen/70 py-16 lg:py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl">
              Planning a wedding, family function, or corporate event?
            </h2>
            <p className="text-base text-ink-secondary">
              Share your event details and preferred call time, or reach us directly on {SITE.phone.display}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/enquiry/" className="btn-primary">
              {HOME_CONTENT.ctaLabel}
            </Link>
            <a href={SITE.phone.telHref} className="btn-secondary tabular-nums">
              {SITE.phone.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
