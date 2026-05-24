import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { journalPosts } from "@/lib/data/journal";
import { formatDate } from "@/lib/utils";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Real wedding and session stories from Leah Coppotelli Photography. Wedding features, engagement sessions, and portrait stories from PA, NJ, and NY.",
};

export default function JournalPage() {
  const [featured, ...rest] = journalPosts;

  return (
    <>
      {/* Header */}
      <section className="pt-36 pb-16 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Journal header">
        <AnimatedSection className="max-w-2xl">
          <p className="label-caps text-clay mb-5">The Journal</p>
          <h1
            className="font-display text-ink leading-tight mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 6rem)",
              letterSpacing: "-0.03em",
            }}
          >
            Stories of
            <br />
            <em className="text-ink-soft">love & life</em>
          </h1>
          <p className="text-ink-soft text-lg leading-relaxed">
            Real weddings, engagements, and sessions — told with honesty and
            heart.
          </p>
        </AnimatedSection>
      </section>

      {/* Featured post */}
      <section className="pb-16 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Featured journal post">
        <AnimatedSection>
          <Link
            href={`/journal/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            data-cursor="view"
            aria-label={featured.title}
          >
            <div className="relative h-[420px] lg:h-[540px] rounded-[var(--radius-card)] overflow-hidden">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                quality={85}
              />
              <div className="absolute top-5 left-5">
                <span className="label-caps text-[9px] px-3 py-1.5 bg-canvas/95 text-ink rounded-full">
                  {featured.category}
                </span>
              </div>
            </div>
            <div>
              <p className="label-caps text-ink-soft text-[10px] mb-4">
                {formatDate(featured.date)} · {featured.readTime}
              </p>
              <h2
                className="font-display text-ink mb-2 leading-tight group-hover:text-clay transition-colors duration-300"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", letterSpacing: "-0.02em" }}
              >
                {featured.title}
              </h2>
              <p className="font-display italic text-ink-soft mb-5 text-xl">
                {featured.subtitle}
              </p>
              <p className="text-ink-soft text-[15px] leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-2 label-caps text-clay text-[11px]">
                Read the Story
                <ArrowRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        </AnimatedSection>
      </section>

      {/* Divider */}
      <div className="px-8 md:px-16 max-w-[1440px] mx-auto mb-16">
        <div className="h-px bg-line" />
      </div>

      {/* Rest of posts */}
      <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="All journal posts">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/journal/${post.slug}`}
                className="group block"
                data-cursor="view"
                aria-label={post.title}
              >
                <div className="relative h-72 rounded-[var(--radius-card)] overflow-hidden mb-5 bg-surface">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                    quality={75}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="label-caps text-[9px] px-3 py-1.5 bg-canvas/95 text-ink-soft rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <p className="label-caps text-ink-soft text-[10px] mb-2">
                  {formatDate(post.date)} · {post.readTime}
                </p>
                <h3
                  className="font-display text-ink mb-1.5 leading-snug group-hover:text-clay transition-colors duration-300"
                  style={{ fontSize: "1.3rem", letterSpacing: "-0.01em" }}
                >
                  {post.title}
                </h3>
                <p className="text-ink-soft text-sm">{post.location}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </>
  );
}
