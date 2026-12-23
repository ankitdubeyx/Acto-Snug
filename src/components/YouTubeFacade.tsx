'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Play } from 'lucide-react';
import type { YouTubePlaylist } from '@/data/site';

export function YouTubeFacade({ playlist }: { playlist: YouTubePlaylist }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-ivory">
      <div className="relative aspect-video w-full bg-obsidian">
        {loaded ? (
          <iframe
            src={playlist.embedUrl}
            title={playlist.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play YouTube playlist: ${playlist.title}`}
            className="group relative h-full w-full text-left"
          >
            <Image
              src={playlist.thumbnail}
              alt={`${playlist.title} video playlist preview`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-opacity duration-200 group-hover:opacity-90"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-scrim/45 transition-colors group-hover:bg-scrim/35"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sindoor text-ink-inverse shadow-[var(--brand-shadow-play)] transition-colors group-hover:bg-sindoor-hover">
                <Play className="h-6 w-6 translate-x-0.5" strokeWidth={1.75} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <h3 className="font-display text-xl font-medium text-ink leading-snug">
          {playlist.title}
        </h3>
        <a
          href={playlist.playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${playlist.title} on YouTube`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-sm text-ink-secondary transition-colors hover:bg-linen hover:text-ink"
        >
          <span>YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
