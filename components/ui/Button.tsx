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
    "bg-[--color-primary] text-white shadow-sm hover:bg-[--color-primary-hover]",
  outline:
    "border border-[--color-primary]/20 bg-white text-[--color-primary] hover:bg-[--color-accent-light]",
  ghost: "text-[--color-primary] hover:bg-[--color-accent-light]",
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
