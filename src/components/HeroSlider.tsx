'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';

// Emitted as raw HTML so Safari sees the literal `muted` attribute before React hydrates.
const HERO_VIDEO_HTML = `<video
  poster="/images/hero/phere-poster.jpg"
  autoplay
  muted
  loop
  playsinline
  webkit-playsinline
  preload="auto"
  aria-hidden="true"
  disablepictureinpicture
  class="absolute inset-0 h-full w-full object-cover object-center opacity-80 pointer-events-none"
>
  <source src="/videos/wedding-phere-silent.mp4" type="video/mp4" />
</video>`;

export function HeroSlider() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = container?.querySelector('video');
    if (!video) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let interactionBound = false;

    const resumeOnInteract = () => {
      interactionBound = false;
      if (!mq.matches) {
        video.defaultMuted = true;
        video.muted = true;
        video.play().catch(() => {});
      }
    };

    const syncPlayback = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;

      if (mq.matches) {
        video.pause();
        return;
      }

      if (!video.paused && video.readyState >= 2) return;

      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => {
          if (!interactionBound) {
            interactionBound = true;
            window.addEventListener('pointerdown', resumeOnInteract, { once: true, passive: true });
            window.addEventListener('keydown', resumeOnInteract, { once: true });
          }
        });
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncPlayback();
    };

    syncPlayback();
    video.addEventListener('loadedmetadata', syncPlayback);
    video.addEventListener('canplay', syncPlayback);
    window.addEventListener('pageshow', syncPlayback);
    document.addEventListener('visibilitychange', onVisibility);
    mq.addEventListener('change', syncPlayback);

    return () => {
      video.removeEventListener('loadedmetadata', syncPlayback);
      video.removeEventListener('canplay', syncPlayback);
      window.removeEventListener('pageshow', syncPlayback);
      document.removeEventListener('visibilitychange', onVisibility);
      mq.removeEventListener('change', syncPlayback);
      window.removeEventListener('pointerdown', resumeOnInteract);
      window.removeEventListener('keydown', resumeOnInteract);
    };
  }, []);

  return (
    <section
      aria-label="Acto Snug introduction"
      className="relative isolate w-full overflow-hidden bg-obsidian text-ink-inverse"
    >
      <div className="relative min-h-[600px] h-[100svh] w-full">
        <div
          ref={containerRef}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: HERO_VIDEO_HTML }}
        />

        {/* Soft directional neutral scrim so the glowing mandap fire feels subtle and text + header stay crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/38 to-scrim/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-scrim/78 via-scrim/38 to-transparent"
        />

        <div className="relative z-10 site-container flex h-full flex-col justify-end pb-16 pt-28 sm:pb-20 lg:pb-24">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-ink-inverse sm:text-5xl lg:text-[4rem]">
              {SITE.tagline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-inverse-body sm:text-lg">
              Weddings, destination celebrations, modelling portfolios, and corporate events across India.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/enquiry/" className="btn-primary">
                Enquire now
              </Link>
              <Link
                href="/wedding-events/"
                className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-white/35 bg-obsidian/55 px-5 py-2.5 text-[0.9375rem] font-medium text-ink-inverse transition-colors hover:bg-obsidian/80"
              >
                Explore Wedding Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
