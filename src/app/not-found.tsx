import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 bg-canvas">
      <div className="text-center max-w-lg">
        <p className="font-display text-[8rem] text-line leading-none mb-4 select-none">
          404
        </p>
        <h1 className="font-display text-ink text-3xl mb-4 leading-snug">
          This moment doesn&apos;t exist yet.
        </h1>
        <p className="text-ink-soft text-base leading-relaxed mb-8">
          The page you&apos;re looking for has moved, been deleted, or never
          existed. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="label-caps px-7 py-3.5 bg-clay text-canvas rounded-[var(--radius-btn)] hover:bg-clay-dark transition-all duration-300"
          >
            Back Home
          </Link>
          <Link
            href="/contact"
            className="label-caps px-7 py-3.5 border border-ink text-ink rounded-[var(--radius-btn)] hover:bg-ink hover:text-canvas transition-all duration-300"
          >
            Contact Leah
          </Link>
        </div>
      </div>
    </div>
  );
}
