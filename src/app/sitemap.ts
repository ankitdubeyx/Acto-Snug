import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

const ROUTES = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/wedding-events/', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/modelling-portfolio/', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/corporateacademic-events/', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/contact/', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/enquiry/', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/about/', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/how-it-works/', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/faqs/', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/gallery-2/', priority: 0.8, changeFrequency: 'monthly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-23');
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
