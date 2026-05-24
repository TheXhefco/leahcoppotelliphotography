"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircleHeart, Camera, BookHeart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircleHeart,
    title: "Connect",
    description:
      "We start with a conversation. Tell me about your day, your people, and what you're looking for. I want to understand your story before we ever pick up a camera.",
    detail: "Free consultation · No pressure",
  },
  {
    number: "02",
    icon: Camera,
    title: "Capture",
    description:
      "On shoot day, we play games, whisper things, laugh at ourselves. The goal is for you to forget I'm there — so the photos look exactly like you, not a posed version of you.",
    detail: "Interactive prompts · Candid moments",
  },
  {
    number: "03",
    icon: BookHeart,
    title: "Cherish",
    description:
      "Your gallery lands in your inbox with full print release. Every image is crafted to look timeless — warm, cinematic, and unmistakably yours. Kept forever.",
    detail: "Online gallery · Full print license",
  },
];

export function TheExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      className="py-24 md:py-36 px-8 md:px-16 max-w-[1440px] mx-auto"
      aria-label="The photography experience"
    >
      <div ref={ref}>
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="label-caps text-clay mb-4">How It Works</p>
          <h2
            className="font-display text-ink max-w-lg leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
          >
            The Leah Coppotelli{" "}
            <em className="font-display italic text-ink-soft">Experience</em>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 relative">
          {/* Connecting line — desktop */}
          <div
            className="absolute hidden md:block top-12 left-[calc(33.33%+2rem)] right-[calc(33.33%+2rem)] h-px bg-line"
            aria-hidden="true"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Step icon */}
                <div className="w-24 h-24 rounded-2xl bg-surface border border-line flex items-center justify-center mb-8 group-hover:border-clay transition-colors">
                  <Icon size={32} className="text-clay" strokeWidth={1.5} />
                </div>

                {/* Number */}
                <p className="font-display text-6xl font-light text-line leading-none mb-4 absolute top-2 right-0 md:right-auto md:left-14 select-none">
                  {step.number}
                </p>

                <h3
                  className="font-display text-ink mb-4 relative z-10"
                  style={{ fontSize: "1.75rem", letterSpacing: "-0.01em" }}
                >
                  {step.title}
                </h3>
                <p className="text-ink-soft text-[15px] leading-relaxed mb-4">
                  {step.description}
                </p>
                <p className="label-caps text-clay text-[10px]">{step.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
