import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "outline-light";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

const variantStyles = {
  primary:
    "bg-clay text-canvas hover:bg-clay-dark hover:-translate-y-px hover:shadow-lg",
  secondary:
    "border border-ink text-ink hover:bg-ink hover:text-canvas",
  ghost:
    "text-ink hover:text-clay underline underline-offset-4 decoration-line hover:decoration-clay",
  "outline-light":
    "border border-canvas/30 text-canvas hover:border-clay hover:text-clay",
};

const sizeStyles = {
  sm: "px-5 py-2.5 text-xs",
  md: "px-7 py-3.5 text-xs",
  lg: "px-9 py-5 text-sm",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className,
  showArrow = false,
  type = "button",
  disabled = false,
  external = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center gap-2.5 label-caps rounded-[var(--radius-btn)] transition-all duration-300 ease-cinematic font-medium";

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={13}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(classes, "group")}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, "group")}
    >
      {content}
    </button>
  );
}
