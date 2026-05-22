"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Eye } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/Button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-sm">
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-light)] text-[var(--color-primary)]">
              <Eye className="h-[18px] w-[18px]" />
            </span>
            <span className="flex items-baseline gap-1.5">
              <span className="font-display text-[1.7rem] font-bold text-[var(--color-primary)]">
                Spriha
              </span>
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] sm:text-sm">
                International
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative pb-1 text-sm font-semibold tracking-wide text-[var(--color-text)] transition hover:text-[var(--color-primary)] ${
                    isActive
                      ? "text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[var(--color-accent)]"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button href="/contact" className="px-5 py-2.5">
              Contact Us
            </Button>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-primary)] transition hover:bg-[var(--color-accent-light)] md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen ? (
          <nav className="flex flex-col gap-3 border-t border-[var(--color-border)] py-4 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  pathname === item.href
                    ? "bg-[var(--color-accent-light)] text-[var(--color-primary)]"
                    : "text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2 w-full">
              Contact Us
            </Button>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
