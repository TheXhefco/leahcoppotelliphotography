"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&auto=format&fit=crop&q=85",
    alt: "Couple sharing an intimate moment during their wedding",
    className: "object-cover object-center",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80",
    alt: "Wedding couple at golden hour",
    className: "object-cover object-top",
  },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 120]),
    { stiffness: 80, damping: 20 }
  );
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 60]),
    { stiffness: 80, damping: 20 }
  );
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -60]
  );

  const scrollToContent = () => {
    const target = document.getElementById("intro");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep"
      aria-label="Hero section"
    >
      {/* Background Images with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <Image
          src={HERO_IMAGES[0].src}
          alt={HERO_IMAGES[0].alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className={`object-cover ${HERO_IMAGES[0].className} scale-110`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/60 via-deep/30 to-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/40 via-transparent to-deep/20" />
      </motion.div>

      {/* Floating secondary image — desktop only */}
      <motion.div
        className="absolute right-12 lg:right-20 bottom-24 w-64 h-80 lg:w-80 lg:h-96 rounded-[var(--radius-card)] overflow-hidden shadow-2xl hidden lg:block z-10"
        style={{ y: y2 }}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={HERO_IMAGES[1].src}
          alt={HERO_IMAGES[1].alt}
          fill
          quality={80}
          sizes="320px"
          className={`object-cover ${HERO_IMAGES[1].className}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/30 to-transparent" />
      </motion.div>

      {/* Grain overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-20 text-center px-6 md:px-12 max-w-5xl mx-auto"
        style={{ y: textY, opacity }}
      >
        {/* Pre-headline */}
        <motion.p
          className="label-caps text-clay mb-8 tracking-[0.2em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Philadelphia · PA · NJ · NY
        </motion.p>

        {/* Main headline */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            className="font-display text-canvas leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Real moments,
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            className="font-display italic text-canvas/75 leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            beautifully kept.
          </motion.h1>
        </div>

        {/* Sub-tagline */}
        <motion.p
          className="font-body text-canvas/60 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Inclusive wedding & portrait photography for nontraditional,
          unapologetic folks.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/portfolio"
            className="label-caps px-8 py-4 bg-clay text-canvas rounded-[var(--radius-btn)] hover:bg-clay-dark hover:-translate-y-px hover:shadow-xl transition-all duration-300"
          >
            View Work
          </Link>
          <Link
            href="/contact"
            className="label-caps px-8 py-4 border border-canvas/40 text-canvas rounded-[var(--radius-btn)] hover:border-canvas hover:bg-canvas/10 transition-all duration-300"
          >
            Inquire
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={scrollToContent}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-canvas/40 hover:text-canvas/70 transition-colors duration-300 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        aria-label="Scroll to content"
      >
        <span className="label-caps text-[10px] tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
