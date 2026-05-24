"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ClosingCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 overflow-hidden bg-deep"
      aria-label="Contact call to action"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
        <Image
          src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1800&auto=format&fit=crop&q=75"
          alt="Wedding celebration moment"
          fill
          sizes="100vw"
          quality={75}
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-deep/75" />
      </motion.div>

      {/* Grain */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "128px 128px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-8 md:px-16 text-center">
        <AnimatedSection>
          <p className="label-caps text-clay mb-8 tracking-[0.2em]">
            Your Day Deserves This
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <h2
            className="font-display text-canvas leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 7vw, 7rem)",
              letterSpacing: "-0.03em",
            }}
          >
            Let&apos;s tell
            <br />
            <em className="text-canvas/70">your story.</em>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <p className="font-body text-canvas/60 text-base md:text-lg max-w-lg mx-auto mb-12 leading-relaxed">
            Based in Philadelphia. Serving PA, NJ, and NY — and beyond. Reach
            out and let&apos;s see if we&apos;re a good fit.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.45}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Start the Conversation
            </Button>
            <Button href="/portfolio" variant="outline-light" size="lg">
              View the Work
            </Button>
          </div>
        </AnimatedSection>

        {/* Trust signal */}
        <AnimatedSection delay={0.6}>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-canvas/40">
            <span className="text-xs">⭐ 5.0 Google Rating</span>
            <span className="hidden sm:block text-canvas/20">·</span>
            <span className="text-xs">5+ Years Experience</span>
            <span className="hidden sm:block text-canvas/20">·</span>
            <span className="text-xs">PA · NJ · NY</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
