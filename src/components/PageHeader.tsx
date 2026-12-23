import { PageEnter } from './MotionPrimitives';

interface PageHeaderProps {
  title: string;
  lead?: string;
}

export function PageHeader({ title, lead }: PageHeaderProps) {
  return (
    <section className="border-b border-hairline bg-ivory">
      <div className="site-container py-12 sm:py-14 lg:py-16">
        <PageEnter className="max-w-3xl space-y-4">
          <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          {lead ? (
            <p className="text-base leading-relaxed text-ink-secondary sm:text-lg max-w-[65ch]">
              {lead}
            </p>
          ) : null}
        </PageEnter>
      </div>
    </section>
  );
}
