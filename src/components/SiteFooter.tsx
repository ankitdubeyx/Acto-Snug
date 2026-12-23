import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, Phone } from 'lucide-react';
import { SITE } from '@/data/site';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-obsidian text-ink-inverse">
      <div className="site-container py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={SITE.logo.src}
                alt={SITE.logo.alt}
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-contain border border-white/15"
              />
              <div>
                <p className="font-display text-2xl font-medium text-ink-inverse leading-none">
                  {SITE.name}
                </p>
                <p className="mt-1 text-sm text-ink-inverse-muted">{SITE.tagline}</p>
              </div>
            </Link>

            <div className="space-y-2">
              <h2 className="font-sans text-sm font-medium text-ink-inverse">About Acto Snug</h2>
              <p className="text-sm leading-relaxed text-ink-inverse-muted max-w-sm">
                {SITE.aboutFooter}
              </p>
            </div>

            <a
              href={SITE.phone.telHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium tabular-nums text-ink-inverse transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE.phone.display}</span>
            </a>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-sm font-medium text-ink-inverse">Explore</h2>
            <ul className="space-y-2.5">
              {SITE.footerPages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-sm font-medium text-ink-inverse">Sample portfolios</h2>
            <ul className="space-y-2.5">
              {SITE.driveSamples.map((sample) => (
                <li key={sample.label}>
                  <a
                    href={sample.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                  >
                    <span>{sample.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-sm font-medium text-ink-inverse">Connect</h2>
            <ul className="space-y-2.5">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-sm text-ink-inverse-muted">
              Serving Kolkata, Bokaro, Deoghar, Delhi NCR, Mumbai, Bangalore, Hyderabad, Pune, and across India.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-inverse-muted">
            © {year} {SITE.name}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-inverse-muted">
            <Link href="/enquiry/" className="transition-colors hover:text-ink-inverse">
              Book an event
            </Link>
            <Link href="/contact/" className="transition-colors hover:text-ink-inverse">
              Contact Us
            </Link>
            <a href={SITE.phone.whatsappHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink-inverse">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
