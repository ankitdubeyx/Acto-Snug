import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { GalleryGrid } from '@/components/GalleryGrid';
import { GALLERY_PAGE_CONTENT } from '@/data/pages';
import { GALLERY_2_PHOTOS } from '@/data/media';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse photographs from Acto Snug weddings, bridal and modelling portfolios, pre-wedding shoots, corporate launches, and academic events.',
  alternates: { canonical: '/gallery-2/' },
  openGraph: {
    title: 'Gallery | Acto Snug',
    description:
      'Wedding, modelling portfolio, corporate, and academic event photography by Acto Snug.',
    url: '/gallery-2/',
    images: [{ url: '/images/gallery/actosnug-LoveinairMajor-Bhartendu-Pragya-1024x683.jpg', width: 1024, height: 683 }],
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={GALLERY_PAGE_CONTENT.title} />

      <section className="site-container py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              {GALLERY_PAGE_CONTENT.weddingTitle}
            </h2>
            <p className="text-base text-ink-secondary">{GALLERY_PAGE_CONTENT.weddingScope}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              {GALLERY_PAGE_CONTENT.corporateTitle}
            </h2>
            <p className="text-base text-ink-secondary">{GALLERY_PAGE_CONTENT.corporateScope}</p>
          </div>
        </div>

        <GalleryGrid photos={GALLERY_2_PHOTOS} showFilters />

        <div className="flex flex-wrap gap-3 border-t border-hairline pt-10">
          <Link href="/wedding-events/" className="btn-secondary">
            All Wedding Photos
          </Link>
          <Link href="/corporateacademic-events/" className="btn-secondary">
            All Corporate Photos
          </Link>
          <Link href="/enquiry/" className="btn-primary">
            Enquire now
          </Link>
        </div>
      </section>
    </>
  );
}
