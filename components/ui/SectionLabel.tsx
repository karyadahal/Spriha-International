import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 border-l-4 border-[--color-accent] pl-3 text-sm font-semibold uppercase tracking-[0.28em] text-[--color-text-muted]">
      {children}
    </p>
  );
}
