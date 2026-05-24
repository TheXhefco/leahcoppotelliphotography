"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled ? "glass py-4" : "bg-transparent py-6"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className={cn(
              "font-display text-xl tracking-tight hover:text-clay transition-colors duration-300",
              scrolled ? "text-ink" : "text-canvas"
            )}
            aria-label="Leah Coppotelli Photography — Home"
          >
            <span className="font-display italic font-medium">Leah Coppotelli</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "label-caps transition-colors duration-300 relative group",
                  scrolled
                    ? pathname === link.href
                      ? "text-ink"
                      : "text-ink-soft hover:text-ink"
                    : pathname === link.href
                    ? "text-canvas"
                    : "text-canvas/70 hover:text-canvas"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-clay transition-all duration-500 ease-cinematic",
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
            <Link
              href="/contact"
              className="label-caps px-5 py-2.5 bg-clay text-canvas rounded-[var(--radius-btn)] hover:bg-clay-dark transition-all duration-300 hover:-translate-y-px hover:shadow-md"
            >
              Inquire
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "md:hidden p-2 hover:text-clay transition-colors",
              scrolled ? "text-ink" : "text-canvas"
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-deep flex flex-col"
          >
            {/* Close button */}
            <div className="flex justify-end p-6">
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-canvas/70 hover:text-canvas transition-colors"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Links */}
            <nav
              className="flex flex-col items-center justify-center flex-1 gap-8"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.07,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "font-display italic text-4xl text-canvas/70 hover:text-canvas transition-colors duration-300",
                      pathname === link.href && "text-canvas"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + navLinks.length * 0.07,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4"
              >
                <Link
                  href="/contact"
                  className="label-caps px-8 py-4 border border-clay text-clay hover:bg-clay hover:text-canvas rounded-[var(--radius-btn)] transition-all duration-300"
                >
                  Inquire Now
                </Link>
              </motion.div>
            </nav>

            {/* Featured image */}
            <div className="h-48 overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center opacity-30"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=60')",
                }}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
