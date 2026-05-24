"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

const FEATURED_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80",
    alt: "Emma & Marcus — Outdoor wedding at golden hour",
    caption: "Emma & Marcus · Bucks County, PA",
    span: "col-span-2 row-span-2",
    height: "h-[480px]",
  },
  {
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&auto=format&fit=crop&q=80",
    alt: "Priya & Jess — Engagement session",
    caption: "Priya & Jess · New York, NY",
    span: "col-span-1 row-span-1",
    height: "h-56",
  },
  {
    src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=600&auto=format&fit=crop&q=80",
    alt: "Spring garden engagement portrait",
    caption: "Sarah & Eli · Philadelphia, PA",
    span: "col-span-1 row-span-1",
    height: "h-56",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80",
    alt: "Couple embracing at sunset",
    caption: "Madison & Dave · Hoboken, NJ",
    span: "col-span-1 row-span-2",
    height: "h-[420px]",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&auto=format&fit=crop&q=80",
    alt: "Elegant wedding ceremony interior",
    caption: "Sofia & Daniel · Winterthur, DE",
    span: "col-span-2 row-span-1",
    height: "h-64",
  },
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=80",
    alt: "Editorial portrait session",
    caption: "Editorial Portrait · Philadelphia",
    span: "col-span-1 row-span-1",
    height: "h-56",
  },
];

export function FeaturedWork() {
  return (
    <section className="py-20 md:py-32 bg-surface" aria-label="Featured work">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <AnimatedSection>
            <p className="label-caps text-clay mb-4">Selected Work</p>
            <h2
              className="font-display text-ink leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.02em" }}
            >
              Stories worth
              <br />
              <em>remembering</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <Link
              href="/portfolio"
              className="flex items-center gap-2 label-caps text-clay hover:text-ink transition-colors duration-300 group"
            >
              View Full Portfolio
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </AnimatedSection>
        </div>

        {/* Asymmetric editorial grid */}
        <StaggerContainer className="grid grid-cols-3 gap-4 md:gap-5">
          {FEATURED_IMAGES.map((img, i) => (
            <StaggerItem key={i} className={img.span}>
              <Link
                href="/portfolio"
                className="block group relative overflow-hidden rounded-[var(--radius-card)] bg-surface-dim"
                data-cursor="view"
                aria-label={img.caption}
              >
                <div className={img.height}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                    quality={85}
                  />
                  {/* Caption overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-cinematic">
                    <p className="text-canvas text-xs font-medium tracking-wide">
                      {img.caption}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
