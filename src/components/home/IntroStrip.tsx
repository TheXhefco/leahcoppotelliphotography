"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function IntroStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const words =
    "Photography feels more real when clients trust me — when they're unafraid to be themselves, and don't restrict the emotions they show because there's a camera around.".split(
      " "
    );

  return (
    <section
      id="intro"
      ref={ref}
      className="py-28 md:py-40 px-8 md:px-16 max-w-[1440px] mx-auto"
      aria-label="Brand manifesto"
    >
      <div className="max-w-5xl">
        {/* Label */}
        <motion.p
          className="label-caps text-clay mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          The Philosophy
        </motion.p>

        {/* Animated word-by-word text */}
        <p
          className="font-display text-ink leading-tight mb-10"
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 3.25rem)",
            letterSpacing: "-0.02em",
          }}
          aria-label="Photography feels more real when clients trust me — when they're unafraid to be themselves, and don't restrict the emotions they show because there's a camera around."
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.25em]"
              initial={{ opacity: 0.15 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0.15 }}
              transition={{
                duration: 0.5,
                delay: 0.2 + i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </p>

        {/* Signature flourish */}
        <motion.div
          className="flex items-center gap-6"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-12 h-px bg-clay" />
          <span className="font-accent text-2xl text-clay italic">
            Leah Coppotelli
          </span>
        </motion.div>

        {/* Descriptor row */}
        <motion.div
          className="flex flex-wrap gap-6 mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {[
            "Authentic",
            "Documentary",
            "Inclusive",
            "Emotion-led",
            "5★ Google",
          ].map((tag) => (
            <span
              key={tag}
              className="label-caps text-ink-soft border border-line rounded-full px-4 py-2 text-[10px]"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
