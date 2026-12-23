'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Lightbox, type LightboxMedia } from '@astryxdesign/core/Lightbox';
import type { GalleryPhoto } from '@/data/media';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  showFilters?: boolean;
  emptyLabel?: string;
}

type FilterKey = 'all' | 'wedding' | 'modelling' | 'corporate';

interface IndexedPhoto {
  photo: GalleryPhoto;
  index: number;
}

function balanceIntoColumns(photos: GalleryPhoto[], colCount: number): IndexedPhoto[][] {
  const cols: IndexedPhoto[][] = Array.from({ length: colCount }, () => []);
  const heights = new Array<number>(colCount).fill(0);

  photos.forEach((photo, index) => {
    let shortest = 0;
    for (let c = 1; c < colCount; c++) {
      if (heights[c] < heights[shortest]) shortest = c;
    }
    cols[shortest].push({ photo, index });
    const aspectRatio = photo.width > 0 ? photo.height / photo.width : 1;
    // Account for caption space so column bottom edges line up tightly.
    heights[shortest] += aspectRatio + (photo.caption ? 0.14 : 0) + 0.08;
  });

  return cols;
}

export function GalleryGrid({
  photos,
  showFilters = false,
  emptyLabel = 'No photographs found for this category.',
}: GalleryGridProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const visiblePhotos = useMemo(() => {
    if (!showFilters || filter === 'all') return photos;
    return photos.filter((p) => p.category === filter);
  }, [photos, filter, showFilters]);

  const columns3 = useMemo(() => balanceIntoColumns(visiblePhotos, 3), [visiblePhotos]);
  const columns2 = useMemo(() => balanceIntoColumns(visiblePhotos, 2), [visiblePhotos]);

  const lightboxMedia: LightboxMedia[] = useMemo(
    () =>
      visiblePhotos.map((p) => ({
        type: 'image',
        src: p.src,
        alt: p.alt,
      })),
    [visiblePhotos],
  );

  function openAt(i: number) {
    setIndex(i);
    setIsOpen(true);
  }

  const filterOptions: Array<{ key: FilterKey; label: string }> = [
    { key: 'all', label: `All (${photos.length})` },
    {
      key: 'wedding',
      label: `Wedding (${photos.filter((p) => p.category === 'wedding').length})`,
    },
    {
      key: 'modelling',
      label: `Modelling (${photos.filter((p) => p.category === 'modelling').length})`,
    },
    {
      key: 'corporate',
      label: `Corporate (${photos.filter((p) => p.category === 'corporate').length})`,
    },
  ];

  function renderCard({ photo, index: photoIdx }: IndexedPhoto) {
    return (
      <figure
        key={`${photo.src}-${photoIdx}`}
        className="overflow-hidden rounded-xl border border-hairline bg-ivory"
      >
        <button
          type="button"
          onClick={() => openAt(photoIdx)}
          aria-label={`Open photo ${photoIdx + 1}: ${photo.caption || photo.alt}`}
          className="group block w-full overflow-hidden text-left"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-auto w-full object-cover transition-opacity duration-200 group-hover:opacity-92"
          />
        </button>
        {photo.caption ? (
          <figcaption className="px-4 py-3 text-sm text-ink-secondary leading-snug">
            {photo.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <div>
      {showFilters ? (
        <div
          role="tablist"
          aria-label="Filter gallery by event type"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((opt) => {
            const active = filter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(opt.key);
                  setIndex(0);
                }}
                className={`min-h-10 rounded-lg border px-4 py-2 text-sm font-medium tabular-nums transition-colors ${
                  active
                    ? 'border-ink bg-ink text-ink-inverse'
                    : 'border-hairline bg-ivory text-ink-secondary hover:bg-linen hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {visiblePhotos.length === 0 ? (
        <p className="rounded-xl border border-hairline bg-ivory p-8 text-center text-sm text-ink-secondary">
          {emptyLabel}
        </p>
      ) : (
        <>
          {/* Mobile: single vertical stack */}
          <div className="flex flex-col gap-5 sm:hidden">
            {visiblePhotos.map((photo, idx) => renderCard({ photo, index: idx }))}
          </div>

          {/* Tablet: height-balanced 2 columns */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:hidden gap-5 items-start">
            {columns2.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-5">
                {col.map(renderCard)}
              </div>
            ))}
          </div>

          {/* Desktop: height-balanced 3 columns so all columns finish level */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-5 items-start">
            {columns3.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-5">
                {col.map(renderCard)}
              </div>
            ))}
          </div>
        </>
      )}

      <Lightbox
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        media={lightboxMedia}
        index={index}
        onIndexChange={setIndex}
        hasZoom
      />
    </div>
  );
}
