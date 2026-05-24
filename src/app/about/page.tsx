import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Star, Heart, MapPin, Award, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Leah Coppotelli — Philadelphia-based wedding and portrait photographer with 5+ years of experience capturing authentic, emotion-driven moments.",
};

const values = [
  {
    icon: Heart,
    title: "Authenticity Over Perfection",
    description:
      "I photograph what's real — the tears, the laughter, the quiet glances. Posed perfection is forgettable. Real moments last forever.",
  },
  {
    icon: Camera,
    title: "The Interactive Approach",
    description:
      "Games, prompts, whispers. I use techniques that make you forget the camera is there, so your photos look exactly like you — not a performance.",
  },
  {
    icon: Heart,
    title: "Inclusivity at the Core",
    description:
      "Featured by Catalyst Wedding Co. for inclusive work. All couples, all families, all love. Period. My work is for everyone.",
  },
  {
    icon: MapPin,
    title: "Based in Philly, Rooted Everywhere",
    description:
      "Philadelphia is home base. But I travel throughout PA, NJ, and NY — and beyond — for the right story.",
  },
];

const funFacts = [
  { label: "Years shooting weddings", value: "5+" },
  { label: "Google Rating", value: "5.0★" },
  { label: "States served", value: "PA · NJ · NY" },
  { label: "Happy couples", value: "100+" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-0 bg-canvas" aria-label="About hero">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            {/* Text */}
            <div className="pb-16">
              <AnimatedSection>
                <p className="label-caps text-clay mb-6">The Artist</p>
                <h1
                  className="font-display text-ink leading-tight mb-8"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 5rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  The Artist
                  <br />
                  <em className="text-ink-soft">behind the lens</em>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={0.15}>
                <p className="text-ink-soft text-lg leading-relaxed mb-6">
                  I&apos;m Leah — a Philadelphia-based wedding and portrait
                  photographer with a deep belief that the best photographs
                  happen when people feel free to just{" "}
                  <em>be themselves.</em>
                </p>
                <p className="text-ink-soft text-base leading-relaxed mb-8">
                  Five years ago, I picked up a camera at a friend&apos;s
                  wedding and never put it down. Since then, I&apos;ve had the
                  privilege of documenting love stories across Pennsylvania, New
                  Jersey, and New York — from barn weddings in Bucks County to
                  rooftop elopements in Brooklyn.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <Button href="/contact" variant="primary">
                  Let&apos;s Connect
                </Button>
              </AnimatedSection>
            </div>

            {/* Hero image */}
            <AnimatedSection direction="left" className="relative">
              <div className="relative h-[600px] lg:h-[700px] rounded-tl-[var(--radius-card)] rounded-tr-[var(--radius-card)] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1502980426475-b83966705988?w=1000&auto=format&fit=crop&q=85"
                  alt="Leah Coppotelli, Philadelphia wedding photographer, with camera"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-8 left-8 bg-canvas/95 backdrop-blur-sm rounded-[var(--radius-card)] p-5 shadow-xl max-w-[200px]">
                <div className="flex gap-1 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="text-gold fill-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold text-ink mb-0.5">
                  5.0 on Google
                </p>
                <p className="text-xs text-ink-soft">
                  "Genuine, professional, fun"
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-surface border-y border-line" aria-label="Key statistics">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {funFacts.map((fact) => (
              <StaggerItem key={fact.label} className="text-center md:text-left">
                <p
                  className="font-display text-ink mb-2"
                  style={{ fontSize: "2.5rem", letterSpacing: "-0.02em" }}
                >
                  {fact.value}
                </p>
                <p className="label-caps text-ink-soft text-[10px]">
                  {fact.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Full Bio */}
      <section className="py-24 md:py-36 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="About Leah">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Secondary image */}
          <AnimatedSection direction="right" className="lg:col-span-5">
            <div className="relative h-[500px] rounded-[var(--radius-card)] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80"
                alt="Wedding couple — Leah Coppotelli Photography"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                quality={80}
              />
            </div>
          </AnimatedSection>

          {/* Bio copy */}
          <div className="lg:col-span-7 lg:col-start-7 flex flex-col justify-center">
            <AnimatedSection>
              <p className="label-caps text-clay mb-6">My Approach</p>
              <h2
                className="font-display text-ink mb-8 leading-tight"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", letterSpacing: "-0.02em" }}
              >
                Trust makes the photograph
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="text-ink-soft text-base leading-relaxed mb-5">
                Photographs feel more real and tangible when clients trust me —
                when they&apos;re unafraid to be themselves, and don&apos;t
                restrict the emotions they show because there&apos;s a camera
                around.
              </p>
              <p className="text-ink-soft text-base leading-relaxed mb-5">
                That&apos;s why I use interactive prompts during sessions. I
                have couples play games, whisper things to each other, walk
                without looking at me. The goal is natural smiles and unposed
                moments — photographs that feel like memories, not magazine
                spreads.
              </p>
              <p className="text-ink-soft text-base leading-relaxed mb-8">
                I am proudly featured by{" "}
                <span className="text-ink font-medium">Catalyst Wedding Co.</span>
                {" "}— an outlet that highlights inclusive, game-changing
                wedding photographers. My work is for everyone. Your love story
                deserves to be told with the same care, creativity, and respect
                as anyone else&apos;s.
              </p>
            </AnimatedSection>

            {/* Pull quote */}
            <AnimatedSection delay={0.2}>
              <blockquote className="border-l-2 border-clay pl-6 mb-8">
                <p className="font-display italic text-ink text-xl leading-snug">
                  &ldquo;Every client deserves to feel excited and important —
                  because it&apos;s YOUR day.&rdquo;
                </p>
                <footer className="mt-3">
                  <span className="font-accent text-clay text-lg">
                    — Leah Coppotelli
                  </span>
                </footer>
              </blockquote>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-3">
                {[
                  "Featured in Catalyst Wedding Co.",
                  "Dark Beauty Magazine",
                  "5.0★ Google Rating",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="label-caps text-[9px] px-3 py-1.5 bg-surface border border-line text-ink-soft rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-surface" aria-label="Core values">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16">
          <AnimatedSection className="mb-14">
            <p className="label-caps text-clay mb-4">What I Stand For</p>
            <h2
              className="font-display text-ink max-w-lg leading-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
            >
              Built on <em>real values</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={value.title}>
                  <div className="p-6 bg-canvas rounded-[var(--radius-card)] border border-line h-full">
                    <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center mb-5">
                      <Icon size={18} className="text-clay" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display text-ink text-lg mb-3 leading-snug">
                      {value.title}
                    </h3>
                    <p className="text-ink-soft text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8 md:px-16 max-w-[1440px] mx-auto text-center" aria-label="Call to action">
        <AnimatedSection>
          <Award size={28} className="text-clay mx-auto mb-6" strokeWidth={1.5} />
          <h2
            className="font-display text-ink mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.02em" }}
          >
            Want to work with me?
          </h2>
          <p className="text-ink-soft text-base max-w-md mx-auto mb-8 leading-relaxed">
            I&apos;d love to hear about your day, your story, and what
            you&apos;re envisioning. Let&apos;s find out if we&apos;re a great
            fit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Inquire Now
            </Button>
            <Button href="/portfolio" variant="secondary" size="lg">
              See My Work
            </Button>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
