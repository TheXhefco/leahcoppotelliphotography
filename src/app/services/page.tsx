import type { Metadata } from "next";
import Image from "next/image";
import { packages, faqs } from "@/lib/data/services";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/services/FAQAccordion";
import { Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services & Investment",
  description:
    "Wedding, engagement, and portrait photography packages. Elopements from $1,800. Based in Philadelphia, serving PA, NJ, and NY.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-36 pb-20 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Services header">
        <div className="max-w-3xl">
          <AnimatedSection>
            <p className="label-caps text-clay mb-5">Investment</p>
            <h1
              className="font-display text-ink leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 5.5rem)",
                letterSpacing: "-0.03em",
              }}
            >
              Investing in
              <br />
              <em className="text-ink-soft">memories</em>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <p className="text-ink-soft text-lg leading-relaxed max-w-xl">
              Every package is built around what your story actually needs.
              Starting prices are listed below — reach out and we&apos;ll find
              the right fit together.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Packages */}
      <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Photography packages">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {packages.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <article
                className={cn(
                  "relative rounded-[var(--radius-card)] border overflow-hidden h-full flex flex-col group",
                  pkg.featured
                    ? "border-clay bg-surface shadow-xl ring-1 ring-clay/20"
                    : "border-line bg-canvas"
                )}
              >
                {pkg.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="label-caps text-[9px] px-3 py-1.5 bg-clay text-canvas rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                    quality={75}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <p className="label-caps text-ink-soft text-[10px]">
                      {pkg.duration}
                    </p>
                    <p
                      className="font-display text-clay"
                      style={{ fontSize: "1.4rem" }}
                    >
                      {pkg.startingPrice}
                    </p>
                  </div>
                  <h2
                    className="font-display text-ink mb-1 leading-snug"
                    style={{ fontSize: "1.75rem", letterSpacing: "-0.01em" }}
                  >
                    {pkg.name}
                  </h2>
                  <p className="label-caps text-ink-soft text-[10px] mb-4">
                    {pkg.subtitle}
                  </p>
                  <p className="text-ink-soft text-sm leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Includes */}
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm">
                        <Check
                          size={14}
                          className="text-clay mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-ink-soft">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href="/contact"
                    variant={pkg.featured ? "primary" : "secondary"}
                    className="w-full justify-center"
                  >
                    {pkg.cta}
                  </Button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* What to expect */}
      <section className="py-20 md:py-28 bg-surface border-y border-line" aria-label="What to expect">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="label-caps text-clay mb-5">After You Book</p>
              <h2
                className="font-display text-ink mb-6 leading-tight"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
              >
                What happens
                <br />
                <em>after you reach out</em>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    text: "I respond within 24–48 hours to confirm availability and ask a few questions about your day.",
                  },
                  {
                    step: "02",
                    text: "We hop on a quick call or exchange a few emails to make sure we're a great fit.",
                  },
                  {
                    step: "03",
                    text: "Contract signed, retainer paid — your date is locked in. Then we plan the details together.",
                  },
                ].map(({ step, text }) => (
                  <div key={step} className="flex gap-5">
                    <span className="font-display text-3xl text-line leading-none shrink-0">
                      {step}
                    </span>
                    <p className="text-ink-soft text-[15px] leading-relaxed pt-1">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left">
              <div className="relative h-[420px] rounded-[var(--radius-card)] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=900&auto=format&fit=crop&q=80"
                  alt="Couple laughing during their session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  quality={80}
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Frequently asked questions">
        <AnimatedSection className="mb-14">
          <p className="label-caps text-clay mb-4">Got Questions?</p>
          <h2
            className="font-display text-ink max-w-lg leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
          >
            Frequently asked
            <br />
            <em>questions</em>
          </h2>
        </AnimatedSection>
        <FAQAccordion faqs={faqs} />
      </section>

      {/* CTA */}
      <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto text-center" aria-label="Services call to action">
        <AnimatedSection>
          <h2
            className="font-display text-ink mb-4 leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.02em" }}
          >
            Ready to get started?
          </h2>
          <p className="text-ink-soft text-base max-w-md mx-auto mb-8 leading-relaxed">
            Tell me about your day and let&apos;s build the package that&apos;s
            right for you.
          </p>
          <Button href="/contact" variant="primary" size="lg" showArrow>
            Send an Inquiry
          </Button>
        </AnimatedSection>
      </section>
    </>
  );
}
