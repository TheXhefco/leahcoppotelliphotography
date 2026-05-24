import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Inquire about wedding, engagement, or portrait photography with Leah Coppotelli. Based in Philadelphia, serving PA, NJ, and NY.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-36 pb-16 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Contact header">
        <div className="max-w-3xl">
          <AnimatedSection>
            <p className="label-caps text-clay mb-5">Get in Touch</p>
            <h1
              className="font-display text-ink leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 6rem)",
                letterSpacing: "-0.03em",
              }}
            >
              Let&apos;s tell
              <br />
              <em className="text-ink-soft">your story</em>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <p className="text-ink-soft text-lg leading-relaxed max-w-xl">
              I&apos;d love to hear about your day. Fill out the form below and
              I&apos;ll be back in touch within 24–48 hours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main grid */}
      <section className="pb-24 px-8 md:px-16 max-w-[1440px] mx-auto" aria-label="Contact information and form">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Sidebar info */}
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <AnimatedSection direction="left" className="space-y-8 sticky top-28">
              {/* Info cards */}
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={15} className="text-clay" />
                  </div>
                  <div>
                    <p className="label-caps text-ink-soft text-[10px] mb-1">Email</p>
                    <a
                      href="mailto:hello@leahcoppotelli.com"
                      className="text-ink text-sm hover:text-clay transition-colors duration-300"
                    >
                      hello@leahcoppotelli.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={15} className="text-clay" />
                  </div>
                  <div>
                    <p className="label-caps text-ink-soft text-[10px] mb-1">Service Area</p>
                    <p className="text-ink text-sm">Philadelphia-based</p>
                    <p className="text-ink-soft text-sm">Serving PA · NJ · NY</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={15} className="text-clay" />
                  </div>
                  <div>
                    <p className="label-caps text-ink-soft text-[10px] mb-1">Response Time</p>
                    <p className="text-ink text-sm">Within 24–48 hours</p>
                    <p className="text-ink-soft text-sm">Mon–Fri, 9am–6pm EST</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-line" />

              {/* Social */}
              <div>
                <p className="label-caps text-ink-soft text-[10px] mb-4">Follow Along</p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/leahcoppotelliphotography"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-ink-soft hover:text-clay transition-colors duration-300"
                    aria-label="Follow on Instagram"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-clay" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                    Instagram
                  </a>
                  <a
                    href="https://facebook.com/leahcoppotelliphotography"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-ink-soft hover:text-clay transition-colors duration-300"
                    aria-label="Follow on Facebook"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-clay" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </a>
                </div>
              </div>

              {/* Feature block */}
              <div className="p-6 bg-surface border border-line rounded-[var(--radius-card)]">
                <p className="font-display italic text-ink text-xl mb-3">
                  &ldquo;Every client deserves to feel excited and important.
                  It&apos;s YOUR day.&rdquo;
                </p>
                <span className="font-accent text-clay text-lg">
                  — Leah Coppotelli
                </span>
              </div>
            </AnimatedSection>
          </aside>
        </div>
      </section>
    </>
  );
}
