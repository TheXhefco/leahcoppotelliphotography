"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="max-w-3xl" role="list">
      {faqs.map((faq, i) => (
        <motion.div
          key={faq.id}
          role="listitem"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="border-b border-line last:border-0"
        >
          <button
            onClick={() => setOpen(open === faq.id ? null : faq.id)}
            className={cn(
              "w-full flex items-center justify-between py-6 text-left transition-colors duration-300 group",
              open === faq.id ? "text-clay" : "text-ink hover:text-clay"
            )}
            aria-expanded={open === faq.id}
            aria-controls={`faq-answer-${faq.id}`}
          >
            <span className="font-display text-[1.1rem] leading-snug pr-8 group-hover:text-clay transition-colors">
              {faq.question}
            </span>
            <span className="shrink-0 text-clay">
              {open === faq.id ? (
                <Minus size={18} aria-hidden="true" />
              ) : (
                <Plus size={18} aria-hidden="true" />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open === faq.id && (
              <motion.div
                id={`faq-answer-${faq.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="text-ink-soft text-[15px] leading-relaxed pb-6 pr-10">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
