import type { Metadata } from "next";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Leah Coppotelli's wedding, engagement, couples, and portrait photography portfolio. Serving Philadelphia, PA, NJ, and NY.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-36 pb-16 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Portfolio header">
        <div className="max-w-2xl">
          <p className="label-caps text-clay mb-5">Featured Work</p>
          <h1
            className="font-display text-ink leading-tight mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 6rem)",
              letterSpacing: "-0.03em",
            }}
          >
            Stories
            <br />
            <em className="text-ink-soft">worth keeping</em>
          </h1>
          <p className="text-ink-soft text-lg leading-relaxed max-w-lg">
            Wedding, engagement, couples, and portrait photography across
            Philadelphia, Pennsylvania, New Jersey, and New York.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <PortfolioGallery />
    </>
  );
}
