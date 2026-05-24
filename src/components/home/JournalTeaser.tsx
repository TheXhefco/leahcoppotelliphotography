import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journalPosts } from "@/lib/data/journal";
import { formatDate } from "@/lib/utils";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

export function JournalTeaser() {
  const posts = journalPosts.slice(0, 3);

  return (
    <section
      className="py-24 md:py-36 bg-surface"
      aria-label="Latest journal stories"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <AnimatedSection>
            <p className="label-caps text-clay mb-4">From the Journal</p>
            <h2
              className="font-display text-ink leading-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", letterSpacing: "-0.02em" }}
            >
              Stories of love,
              <br />
              <em>beautifully told</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <Link
              href="/journal"
              className="flex items-center gap-2 label-caps text-clay hover:text-ink transition-colors duration-300 group"
            >
              All Stories
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </AnimatedSection>
        </div>

        {/* Blog cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {posts.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/journal/${post.slug}`}
                className="group block"
                aria-label={post.title}
                data-cursor="view"
              >
                {/* Image */}
                <div className="relative h-72 rounded-[var(--radius-card)] overflow-hidden mb-5 bg-surface-dim">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                    quality={80}
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="label-caps text-[9px] px-3 py-1.5 bg-canvas/90 text-ink-soft rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <p className="label-caps text-ink-soft text-[10px] mb-2">
                  {formatDate(post.date)} · {post.readTime}
                </p>

                {/* Title */}
                <h3
                  className="font-display text-ink leading-snug mb-2 group-hover:text-clay transition-colors duration-300"
                  style={{ fontSize: "1.3rem", letterSpacing: "-0.01em" }}
                >
                  {post.title}
                </h3>

                {/* Location */}
                <p className="text-ink-soft text-sm leading-relaxed">
                  {post.location}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
