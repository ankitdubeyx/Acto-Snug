'use client';

import { Collapsible, CollapsibleGroup } from '@astryxdesign/core/Collapsible';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="rounded-2xl border border-hairline bg-ivory px-5 sm:px-8">
      <CollapsibleGroup
        type="single"
        defaultValue={items[0]?.id}
        hasDividers
        density="spacious"
        chevronPosition="end"
      >
        {items.map((item) => (
          <Collapsible
            key={item.id}
            value={item.id}
            trigger={
              <span className="font-display text-xl font-medium text-ink sm:text-2xl text-left">
                {item.question}
              </span>
            }
          >
            <p className="pb-2 pr-4 text-base leading-relaxed text-ink-secondary max-w-2xl">
              {item.answer}
            </p>
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </div>
  );
}
