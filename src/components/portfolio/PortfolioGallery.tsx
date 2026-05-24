"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  portfolioItems,
  categoryLabels,
  type PortfolioCategory,
} from "@/lib/data/portfolio";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

const categories: PortfolioCategory[] = [
  "all",
  "weddings",
  "engagements",
  "couples",
  "portraits",
];

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + filtered.length) % filtered.length : null
    );
  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filtered.length : null
    );

  return (
    <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Portfolio gallery">
      {/* Filter bar */}
      <div
        className="flex flex-wrap gap-3 mb-12 sticky top-24 bg-canvas/90 backdrop-blur-sm py-4 -mx-8 px-8 md:-mx-16 md:px-16 z-10 border-b border-line"
        role="tablist"
        aria-label="Filter portfolio by category"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "label-caps text-[10px] px-4 py-2 rounded-full transition-all duration-300",
              activeCategory === cat
                ? "bg-clay text-canvas"
                : "border border-line text-ink-soft hover:border-clay hover:text-clay"
            )}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="break-inside-avoid"
            >
              <button
                onClick={() => openLightbox(i)}
                className="group relative w-full overflow-hidden rounded-[var(--radius-card)] block text-left"
                data-cursor="view"
                aria-label={`View ${item.title}`}
              >
                <div
                  className={cn(
                    "relative",
                    item.height === "tall" ? "h-96 md:h-[480px]" : "h-64 md:h-72"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]"
                    quality={80}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-canvas font-medium text-sm mb-0.5">
                        {item.title}
                      </p>
                      <p className="label-caps text-canvas/60 text-[10px]">
                        {item.location}
                      </p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <ZoomIn size={18} className="text-canvas/80" />
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-deep/95 flex items-center justify-center p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            {/* Close */}
            <button
              className="absolute top-6 right-6 text-canvas/60 hover:text-canvas p-2 transition-colors"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-canvas/60 hover:text-canvas p-2 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl max-h-[85vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].image}
                alt={filtered[lightboxIndex].title}
                fill
                sizes="90vw"
                className="object-contain"
                quality={90}
              />
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 text-canvas/60 hover:text-canvas p-2 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="text-canvas text-sm font-medium">
                {filtered[lightboxIndex].title}
              </p>
              <p className="label-caps text-canvas/40 text-[10px] mt-1">
                {filtered[lightboxIndex].location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
