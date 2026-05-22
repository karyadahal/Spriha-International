import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "category" | "new" | "bestseller";
  className?: string;
};

const styles = {
  category: "bg-[var(--color-accent-light)] text-[var(--color-primary)]",
  new: "bg-emerald-100 text-emerald-800",
  bestseller: "bg-amber-100 text-amber-800",
};

export function Badge({
  children,
  variant = "category",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
