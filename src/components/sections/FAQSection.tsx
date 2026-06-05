"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQSection() {
  return (
    <section id="faq" className="bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-20">
          <span className="block text-xs font-medium uppercase tracking-widest text-slate-500 mb-4">
            07 — Dúvidas
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">
            Perguntas <span className="font-semibold">Frequentes</span>
          </h2>
        </div>

        <Accordion className="space-y-6">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b border-white/10 bg-transparent px-0 transition-all data-[state=open]:border-white/30"
            >
              <AccordionTrigger className="py-6 text-left text-xl font-light text-slate-300 hover:text-white hover:no-underline [&[data-state=open]]:text-white">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-8 text-base leading-relaxed text-slate-500">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
