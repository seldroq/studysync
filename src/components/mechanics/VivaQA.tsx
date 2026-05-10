"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { VivaQuestion } from "@/lib/mechanics/types";

export function VivaQA({ items }: { items: VivaQuestion[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white"
    >
      {items.map((item, i) => (
        <AccordionItem
          key={i}
          value={`q-${i}`}
          className="border-b-0 px-5 first:pt-1"
        >
          <AccordionTrigger className="text-left text-stone-900 hover:no-underline">
            <span className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-500">
                Q{String(i + 1).padStart(2, "0")}
              </span>
              <span>{item.q}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-12 pr-2 text-stone-600 leading-relaxed">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
