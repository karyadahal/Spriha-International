import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  className?: string;
};

const variantClasses = {
  primary:
    "border border-[var(--color-border)] bg-[var(--color-accent-light)] text-[var(--color-primary)] shadow-sm hover:border-[var(--color-accent)] hover:bg-[rgba(47,168,213,0.18)]",
  outline:
    "border border-[rgba(11,79,138,0.18)] bg-white/80 text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]",
  ghost:
    "text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition duration-200";

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
