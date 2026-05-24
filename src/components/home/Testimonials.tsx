"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5500);
  };

  useEffect(() => {
    if (isAutoPlaying) startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlaying]);

  const navigate = (dir: "prev" | "next") => {
    setIsAutoPlaying(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setCurrent((prev) =>
      dir === "next"
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      className="py-24 md:py-36 bg-deep overflow-hidden"
      aria-label="Client testimonials"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <AnimatedSection>
            <p className="label-caps text-clay mb-4">What Clients Say</p>
            <div className="flex items-center gap-3">
              <div className="flex" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-gold fill-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-display italic text-canvas/70 text-xl">
                5.0 on Google
              </span>
            </div>
          </AnimatedSection>

          {/* Navigation */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate("prev")}
              className="w-10 h-10 rounded-full border border-canvas/20 text-canvas/50 hover:border-clay hover:text-clay flex items-center justify-center transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => navigate("next")}
              className="w-10 h-10 rounded-full border border-canvas/20 text-canvas/50 hover:border-clay hover:text-clay flex items-center justify-center transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative max-w-4xl" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Quote mark */}
              <div
                className="font-display text-canvas/5 leading-none select-none mb-4"
                style={{ fontSize: "10rem" }}
                aria-hidden="true"
              >
                "
              </div>

              <blockquote>
                <p
                  className="font-display italic text-canvas/80 leading-snug mb-10"
                  style={{
                    fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  "{testimonials[current].text}"
                </p>

                <footer>
                  <p className="font-semibold text-canvas text-sm mb-1">
                    {testimonials[current].name}
                  </p>
                  <p className="label-caps text-canvas/40 text-[10px]">
                    {testimonials[current].role}
                  </p>
                </footer>
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-12" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrent(i);
              }}
              className="h-px transition-all duration-400 ease-cinematic"
              style={{
                width: i === current ? "2.5rem" : "1rem",
                backgroundColor:
                  i === current
                    ? "rgb(var(--color-clay, 176 113 89))"
                    : "rgba(247,243,238,0.2)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
