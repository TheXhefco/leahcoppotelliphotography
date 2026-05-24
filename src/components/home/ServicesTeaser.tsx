"use client";

import Image from "next/image";
import Link from "next/link";
import { useTiltEffect } from "@/hooks/useTiltEffect";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: "weddings",
    title: "Weddings",
    description:
      "Full-day documentary storytelling — from getting ready to the last dance. Every unrepeatable in-between moment, kept.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80",
    alt: "Outdoor wedding ceremony",
    tag: "From $2,800",
    href: "/services#weddings",
  },
  {
    id: "engagements",
    title: "Engagements & Proposals",
    description:
      "Including surprise proposals and casual engagement sessions. Come as you are — games, laughter, and all.",
    image:
      "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&auto=format&fit=crop&q=80",
    alt: "Couple during engagement session",
    tag: "From $450",
    href: "/services#engagements",
  },
  {
    id: "portraits",
    title: "Couples & Portraits",
    description:
      "Annual anniversary sessions, individual portraits, and family shoots. Real people, real light, real you.",
    image:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&auto=format&fit=crop&q=80",
    alt: "Couple portrait session in park",
    tag: "From $350",
    href: "/services#portraits",
  },
];

function TiltCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useTiltEffect({
    maxTilt: 5,
    scale: 1.02,
  });

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: "transform", transformStyle: "preserve-3d" }}
    >
      <Link
        href={service.href}
        className="block group relative overflow-hidden rounded-[var(--radius-card)] bg-surface border border-line hover:border-clay/30 transition-colors duration-500 h-full"
        data-cursor="view"
        aria-label={`Learn about ${service.title}`}
      >
        {/* Image */}
        <div className="relative h-72 overflow-hidden">
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.05]"
            quality={80}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-7">
          <div className="flex items-start justify-between mb-3">
            <h3
              className="font-display text-ink"
              style={{ fontSize: "1.6rem", letterSpacing: "-0.01em" }}
            >
              {service.title}
            </h3>
            <span className="label-caps text-clay text-[10px] mt-1.5">
              {service.tag}
            </span>
          </div>
          <p className="text-ink-soft text-sm leading-relaxed mb-5">
            {service.description}
          </p>
          <div className="flex items-center gap-2 label-caps text-clay text-[11px] group/link">
            Learn More
            <ArrowRight
              size={12}
              className="transition-transform duration-300 group-hover/link:translate-x-1"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}

export function ServicesTeaser() {
  return (
    <section
      className="py-24 md:py-36 bg-canvas"
      aria-label="Services overview"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <AnimatedSection>
            <p className="label-caps text-clay mb-4">What I Offer</p>
            <h2
              className="font-display text-ink leading-tight max-w-lg"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
            >
              Every kind of love,
              <br />
              <em>photographed with care</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <Link
              href="/services"
              className="flex items-center gap-2 label-caps text-clay hover:text-ink transition-colors duration-300 group"
            >
              See All Packages
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </AnimatedSection>
        </div>

        {/* Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <TiltCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
