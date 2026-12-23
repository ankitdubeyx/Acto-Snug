'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { Dialog } from '@astryxdesign/core/Dialog';
import { SITE } from '@/data/site';

function normalizePath(value: string): string {
  return value.endsWith('/') ? value : `${value}/`;
}

// Keep the four showcase links centered; Contact Us serves as the single right-side action
// (removing the redundant phone number + Enquire button sitting beside it).
const CENTER_NAV = SITE.headerNav.filter((item) => item.href !== '/contact/');

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const isHome = normalizePath(pathname) === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const darkChrome = isHome;
  const contactActive = normalizePath(pathname) === '/contact/';

  const headerClass = isHome
    ? scrolled
      ? 'fixed top-0 inset-x-0 z-40 border-b border-white/12 bg-obsidian/92 backdrop-blur-md transition-colors duration-200'
      : 'fixed top-0 inset-x-0 z-40 border-b border-transparent bg-gradient-to-b from-scrim/68 via-scrim/32 to-transparent transition-colors duration-200'
    : 'sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-sm';

  return (
    <header className={headerClass}>
      <div className="site-container flex h-20 items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center gap-3 shrink-0 justify-self-start">
          <Image
            src={SITE.logo.src}
            alt={SITE.logo.alt}
            width={48}
            height={48}
            priority
            className={`h-11 w-11 rounded-full object-contain ${
              darkChrome ? 'ring-1 ring-white/25' : ''
            }`}
          />
          <span
            className={`font-display text-2xl font-medium leading-none tracking-tight whitespace-nowrap ${
              darkChrome ? 'text-ink-inverse' : 'text-ink'
            }`}
          >
            {SITE.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2 justify-self-center">
          {CENTER_NAV.map((item) => {
            const active = normalizePath(pathname) === normalizePath(item.href);
            const linkClass = darkChrome
              ? active
                ? 'text-ink-inverse underline decoration-sindoor decoration-2 underline-offset-8'
                : 'text-inverse-body hover:bg-white/10 hover:text-ink-inverse'
              : active
                ? 'bg-linen text-sindoor'
                : 'text-ink-secondary hover:bg-linen hover:text-ink';
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${linkClass}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center justify-self-end">
          <Link
            href="/contact/"
            aria-current={contactActive ? 'page' : undefined}
            className="btn-primary whitespace-nowrap text-sm min-h-10 py-2 px-5"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className={`inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
            darkChrome
              ? 'border-white/30 bg-obsidian/45 text-ink-inverse hover:bg-obsidian/80'
              : 'border-hairline bg-ivory text-ink hover:bg-linen'
          }`}
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <Dialog isOpen={menuOpen} onOpenChange={setMenuOpen} variant="fullscreen" padding={0}>
        <div className="flex min-h-dvh flex-col bg-paper text-ink">
          <div className="flex h-20 items-center justify-between border-b border-hairline px-5">
            <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
              <Image
                src={SITE.logo.src}
                alt={SITE.logo.alt}
                width={44}
                height={44}
                className="h-10 w-10 rounded-full object-contain"
              />
              <span className="font-display text-2xl font-medium text-ink">{SITE.name}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-ivory text-ink transition-colors hover:bg-linen"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 px-5 py-8 flex flex-col gap-1">
            {SITE.headerNav.map((item) => {
              const active = normalizePath(pathname) === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-4 py-3.5 text-lg font-medium transition-colors ${
                    active ? 'bg-linen text-sindoor' : 'text-ink hover:bg-linen'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="my-4 border-t border-hairline pt-4 flex flex-col gap-1">
              {SITE.footerPages.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-2.5 text-base text-ink-secondary transition-colors hover:bg-linen hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="border-t border-hairline px-5 py-6 flex flex-col gap-3">
            <a href={SITE.phone.telHref} className="btn-secondary w-full tabular-nums">
              <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE.phone.display}</span>
            </a>
            <Link href="/enquiry/" onClick={() => setMenuOpen(false)} className="btn-primary w-full">
              Enquire
            </Link>
          </div>
        </div>
      </Dialog>
    </header>
  );
}
