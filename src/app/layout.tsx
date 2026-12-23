import type { Metadata } from 'next';
import { Cormorant_Garamond, Instrument_Sans } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import Script from 'next/script';
import './globals.css';
import { SITE, SITE_URL } from '@/data/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Acto Snug is an event management company in India planning weddings, destination celebrations, modelling portfolios, and corporate and academic events since 2016.',
  icons: {
    icon: '/images/brand/logo-512.png',
    apple: '/images/brand/logo-512.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      'From creative concept to flawless execution — weddings, destination events, modelling portfolios, and corporate and academic productions across India.',
    images: [
      {
        url: '/images/hero/slide-1-wedding.jpg',
        width: 1394,
        height: 604,
        alt: 'Gold wedding rings in a couple’s palms — Acto Snug',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      'Event management company in India serving weddings, modelling portfolios, and corporate and academic events.',
    images: ['/images/hero/slide-1-wedding.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.name,
    alternateName: SITE.legalName,
    description: SITE.aboutFooter,
    url: SITE_URL,
    logo: `${SITE_URL}${SITE.logo.src}`,
    image: `${SITE_URL}/images/hero/slide-1-wedding.jpg`,
    telephone: '+91-6207890190',
    foundingDate: String(SITE.foundingYear),
    foundingLocation: SITE.foundingCity,
    areaServed: SITE.areasServed.map((area) => ({ '@type': 'Place', name: area })),
    sameAs: SITE.socials.map((s) => s.href),
  };

  return (
    <html lang="en-IN" className={`${cormorant.variable} ${instrumentSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-dark"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionConfig>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
