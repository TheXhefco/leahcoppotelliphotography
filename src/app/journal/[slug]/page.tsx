import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { journalPosts } from "@/lib/data/journal";
import { formatDate } from "@/lib/utils";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, MapPin, Clock } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = journalPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <article>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden bg-deep" aria-label="Article hero">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end pb-16 px-8 md:px-16 max-w-[1440px] mx-auto left-0 right-0">
          <AnimatedSection>
            <div className="flex flex-wrap gap-3 mb-5">
              <span className="label-caps text-[9px] px-3 py-1.5 bg-canvas/90 text-ink rounded-full">
                {post.category}
              </span>
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="label-caps text-[9px] px-3 py-1.5 bg-canvas/20 text-canvas/80 rounded-full border border-canvas/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1
              className="font-display text-canvas leading-tight mb-3"
              style={{
                fontSize: "clamp(2rem, 5vw, 4.5rem)",
                letterSpacing: "-0.025em",
              }}
            >
              {post.title}
            </h1>
            <p className="font-display italic text-canvas/70 text-xl mb-5">
              {post.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5 text-canvas/50">
              <span className="flex items-center gap-1.5 text-xs">
                <Clock size={13} />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-xs">
                <MapPin size={13} />
                {post.location}
              </span>
              <span className="text-xs">{formatDate(post.date)}</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 md:py-24 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Article content">
        {/* Back link */}
        <Link
          href="/journal"
          className="flex items-center gap-2 label-caps text-ink-soft hover:text-clay text-[10px] mb-12 transition-colors duration-300 group"
        >
          <ArrowLeft
            size={13}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Journal
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Article text */}
          <div className="lg:col-span-7">
            <AnimatedSection>
              <p className="text-ink text-xl leading-relaxed mb-8 font-medium">
                {post.excerpt}
              </p>
              <div className="text-ink-soft text-base leading-relaxed space-y-5">
                <p>
                  Every wedding tells a different story. This one told a story
                  of two people who had waited their whole lives to find someone
                  who truly understood them — and then, finally, did. From the
                  moment we started shooting, there was an ease and joy between
                  them that made every frame feel like a gift.
                </p>
                <p>
                  We spent the morning in golden light, capturing all the
                  getting-ready moments — the nervous laughs, the quiet looks in
                  the mirror, the hands being held by the people who loved them
                  most. By the time the ceremony began, the air felt electric
                  with anticipation and warmth.
                </p>
                <p>
                  The ceremony itself was intimate and unhurried. Words were
                  spoken from the heart rather than read from cards. There were
                  happy tears — from the couple, from the guests, and honestly,
                  from me too. This is why I do this work.
                </p>
                <p>
                  Portraits were captured in the late afternoon, when the light
                  turns honey-gold and everything looks like it&apos;s glowing
                  from within. We played games. We laughed. We got exactly the
                  kinds of moments I love most — the unposed ones, the
                  accidentally perfect ones.
                </p>
              </div>
            </AnimatedSection>

            {/* Inline images */}
            {post.images && post.images.length > 0 && (
              <AnimatedSection delay={0.2} className="my-12 space-y-5">
                {post.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative h-[400px] md:h-[520px] rounded-[var(--radius-card)] overflow-hidden"
                  >
                    <Image
                      src={img}
                      alt={`${post.title} — photo ${i + 2}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                      quality={85}
                    />
                  </div>
                ))}
              </AnimatedSection>
            )}

            <AnimatedSection delay={0.3}>
              <div className="space-y-5 text-ink-soft text-base leading-relaxed">
                <p>
                  The reception carried the same energy as the day — joyful,
                  relaxed, completely them. Friends and family danced and
                  toasted and hugged. And when it was all over, they had
                  something truly irreplaceable: a visual record of one of the
                  most important days of their lives, told exactly as it
                  happened.
                </p>
                <p>
                  That&apos;s what I&apos;m here for. Not perfect poses and
                  flawless setups. Real moments, beautifully kept.
                </p>
              </div>

              {/* Pull quote */}
              <blockquote className="border-l-2 border-clay pl-6 my-10">
                <p className="font-display italic text-ink text-2xl leading-snug">
                  &ldquo;Not perfect poses and flawless setups. Real moments,
                  beautifully kept.&rdquo;
                </p>
              </blockquote>
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Article details">
            <AnimatedSection direction="left" className="sticky top-28 space-y-8">
              {/* Details card */}
              <div className="p-6 bg-surface rounded-[var(--radius-card)] border border-line">
                <p className="label-caps text-clay text-[10px] mb-4">
                  Session Details
                </p>
                <dl className="space-y-3">
                  <div>
                    <dt className="label-caps text-[9px] text-ink-soft/60">Location</dt>
                    <dd className="text-ink text-sm font-medium">{post.location}</dd>
                  </div>
                  <div>
                    <dt className="label-caps text-[9px] text-ink-soft/60">Category</dt>
                    <dd className="text-ink text-sm font-medium">{post.category}</dd>
                  </div>
                  <div>
                    <dt className="label-caps text-[9px] text-ink-soft/60">Date</dt>
                    <dd className="text-ink text-sm font-medium">{formatDate(post.date)}</dd>
                  </div>
                </dl>
              </div>

              {/* Tags */}
              <div>
                <p className="label-caps text-[10px] text-ink-soft/60 mb-3">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="label-caps text-[9px] px-3 py-1.5 bg-surface border border-line text-ink-soft rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="p-6 bg-clay/10 border border-clay/20 rounded-[var(--radius-card)]">
                <p className="font-display text-ink mb-2 text-lg">
                  Love this? Let&apos;s talk.
                </p>
                <p className="text-ink-soft text-sm mb-5 leading-relaxed">
                  Reach out and tell me about your story.
                </p>
                <Button href="/contact" variant="primary" className="w-full justify-center">
                  Inquire Now
                </Button>
              </div>
            </AnimatedSection>
          </aside>
        </div>
      </section>

      {/* Related posts */}
      <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto border-t border-line pt-16" aria-label="More stories">
        <AnimatedSection className="mb-10">
          <p className="label-caps text-clay mb-3">More Stories</p>
          <h2
            className="font-display text-ink leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            Continue reading
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
          {relatedPosts.map((related) => (
            <Link
              key={related.id}
              href={`/journal/${related.slug}`}
              className="group block"
              aria-label={related.title}
            >
              <div className="relative h-56 rounded-[var(--radius-card)] overflow-hidden mb-4">
                <Image
                  src={related.coverImage}
                  alt={related.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                  quality={70}
                />
              </div>
              <p className="label-caps text-ink-soft text-[10px] mb-1.5">
                {related.category} · {related.location}
              </p>
              <h3 className="font-display text-ink text-lg leading-snug group-hover:text-clay transition-colors duration-300">
                {related.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
