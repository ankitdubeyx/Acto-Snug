'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE } from '@/data/site';
import { BRAND_EASE } from './MotionPrimitives';

interface Discipline {
  num: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
  objectPos: string;
}

const DISCIPLINES: Discipline[] = [
  {
    num: '01',
    title: 'Wedding Events',
    summary:
      'From venue scouting, e-invitations, and theme decor to celebrity and destination weddings in Paris, Turkey, Barcelona, and Dubai.',
    href: '/wedding-events/',
    cta: 'Explore Wedding Events',
    image: '/images/wedding/wedding-1-13.jpg',
    alt: 'Candid ring exchange ceremony moment captured by Acto Snug',
    objectPos: 'object-[50%_42%]',
  },
  {
    num: '02',
    title: 'Modelling & Portfolio',
    summary:
      'Seasonal lookbooks, editorial portfolios for aspiring models, and talent coordination for brand campaigns and fashion shows.',
    href: '/modelling-portfolio/',
    cta: 'Explore Modelling',
    image: '/images/gallery/actosnug-modeling-portfolio-img-001-14.jpg',
    alt: 'Studio bridal fashion portfolio portrait in white lace gown',
    objectPos: 'object-[50%_22%]',
  },
  {
    num: '03',
    title: 'Corporate & Academic Events',
    summary:
      'Conferences, product launches, trade shows, symposiums, cultural shows, and campus fests managed end-to-end.',
    href: '/corporateacademic-events/',
    cta: 'Explore Corporate Events',
    image: '/images/corporate/actosnug-corp-img-001-24.jpg',
    alt: 'Formal gala dinner seating beneath lantern chandeliers',
    objectPos: 'object-center',
  },
  {
    num: '04',
    title: 'Family & Custom Celebrations',
    summary:
      'Birthdays, anniversaries, baby showers, housewarmings, naming ceremonies, and private gatherings planned to your budget.',
    href: '/enquiry/',
    cta: 'Plan Your Celebration',
    image: '/images/corporate/actosnug-corp-img-001-27.jpg',
    alt: 'Floral hedge backdrop wall crowned with red and white roses',
    objectPos: 'object-center',
  },
];

const CARD_OFFSETS = [
  { x: -16, y: 14, rotate: -3 },
  { x: -6, y: 5, rotate: -1 },
  { x: 6, y: -5, rotate: 1 },
  { x: 16, y: -14, rotate: 3 },
];

export function HairlineInvite() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="folio-heading"
      className="border-t border-hairline bg-paper py-16 lg:py-20"
    >
      <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2
              id="folio-heading"
              className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl"
            >
              Four event disciplines, one dedicated coordinator
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary max-w-[44ch]">
              Select a discipline to bring its invitation card forward, then open the full showcase.
            </p>
          </div>

          <ul className="divide-y divide-hairline border-y border-hairline" aria-label="Event disciplines">
            {DISCIPLINES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.num}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={active}
                    className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${
                      active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-display text-lg tabular-nums transition-colors ${
                          active ? 'text-sindoor' : 'text-ink-muted'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="font-display text-xl font-medium sm:text-2xl truncate">
                        {item.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px w-7 shrink-0 origin-right transition-transform duration-200 ${
                        active ? 'scale-x-100 bg-sindoor' : 'scale-x-50 bg-hairline-strong group-hover:scale-x-75'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/how-it-works/" className="btn-secondary">
              How it Works
            </Link>
            <Link href={DISCIPLINES[activeIndex].href} className="btn-primary">
              <span>{DISCIPLINES[activeIndex].cta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative flex min-h-[540px] w-full items-center justify-center rounded-2xl bg-linen/70 px-6 py-12 sm:min-h-[580px] sm:px-14">
            <div className="relative h-[470px] w-full max-w-[400px] sm:h-[490px]">
              {DISCIPLINES.map((card, idx) => {
                const isActive = idx === activeIndex;
                const rel = idx - activeIndex;
                const baseOffset = CARD_OFFSETS[idx];

                const targetX = isActive
                  ? 0
                  : prefersReduced
                    ? baseOffset.x
                    : rel * 20 + (rel < 0 ? -10 : 10);
                const targetY = isActive ? -6 : Math.abs(rel) * 10 + 4;
                const targetRotate = isActive ? 0 : Math.max(-5.5, Math.min(5.5, rel * 2.4));
                const targetScale = isActive ? 1 : Math.max(0.9, 1 - Math.abs(rel) * 0.04);
                const zIndex = isActive ? 30 : 20 - Math.abs(rel);

                return (
                  <motion.div
                    key={card.num}
                    animate={{
                      x: targetX,
                      y: targetY,
                      rotate: targetRotate,
                      scale: targetScale,
                      opacity: isActive ? 1 : 0.85,
                    }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.45,
                      ease: BRAND_EASE,
                    }}
                    style={{ zIndex }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`absolute inset-0 flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-ivory p-4 shadow-[var(--brand-shadow-soft)] ${
                      isActive ? 'border-hairline-strong' : 'border-hairline'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-linen">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 85vw, 400px"
                        className={`object-cover ${card.objectPos}`}
                      />
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between gap-4 pt-5 px-1 pb-1 transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base tabular-nums text-sindoor">
                            {card.num}
                          </span>
                          <Image
                            src={SITE.logo.src}
                            alt=""
                            width={24}
                            height={24}
                            aria-hidden="true"
                            className="h-6 w-6 rounded-full object-contain opacity-90"
                          />
                        </div>
                        <h3 className="font-display text-2xl font-medium leading-snug text-ink">
                          {card.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {card.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-hairline pt-3">
                        <Link
                          href={card.href}
                          tabIndex={isActive ? 0 : -1}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-sindoor underline-offset-4 hover:underline"
                        >
                          <span>{card.cta}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
