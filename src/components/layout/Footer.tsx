import Link from "next/link";
import { ArrowUp } from "lucide-react";

const footerLinks = [
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function PinterestIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  );
}

const socialLinks = [
  { href: "https://instagram.com/leahcoppotelliphotography", label: "Instagram", Icon: InstagramIcon },
  { href: "https://facebook.com/leahcoppotelliphotography", label: "Facebook", Icon: FacebookIcon },
  { href: "https://pinterest.com/leahcoppotelli", label: "Pinterest", Icon: PinterestIcon },
];

export function Footer() {
  return (
    <footer className="bg-deep text-canvas/70 pt-24 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Large CTA */}
        <div className="mb-16 md:mb-20">
          <p className="label-caps text-clay mb-6 tracking-widest">Ready?</p>
          <h2 className="font-display text-canvas/90 leading-none mb-8"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", letterSpacing: "-0.03em" }}
          >
            Let&apos;s create
            <br />
            <span className="italic text-canvas/60">together.</span>
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-canvas/30 text-canvas hover:border-clay hover:text-clay label-caps rounded-[var(--radius-btn)] transition-all duration-500 group"
          >
            Start the Conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-canvas/10 mb-16" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-display italic text-canvas/90 text-2xl mb-3">
              Leah Coppotelli
            </p>
            <p className="text-sm text-canvas/50 leading-relaxed max-w-xs">
              Wedding & portrait photography for nontraditional, unapologetic
              folks. Philadelphia-based.
            </p>
            <p className="mt-4 label-caps text-canvas/40 text-xs">
              PA · NJ · NY
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-caps text-canvas/30 mb-5 text-xs">Navigate</p>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-canvas/60 hover:text-canvas transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <p className="label-caps text-canvas/30 mb-5 text-xs">Connect</p>
            <a
              href="mailto:hello@leahcoppotelli.com"
              className="text-sm text-canvas/60 hover:text-clay transition-colors duration-300 block mb-6"
            >
              hello@leahcoppotelli.com
            </a>
            <div className="flex items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-canvas/40 hover:text-canvas transition-colors duration-300"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-canvas/30 leading-relaxed">
              Average response time: 24–48 hours
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-canvas/10">
          <p className="text-xs text-canvas/30">
            © {new Date().getFullYear()} Leah Coppotelli Photography. All
            rights reserved.
          </p>
          <a
            href="#top"
            className="flex items-center gap-2 text-xs text-canvas/40 hover:text-canvas/70 transition-colors duration-300 group"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
