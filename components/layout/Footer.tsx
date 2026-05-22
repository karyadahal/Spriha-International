import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

const categories = [
  "Diagnostic Equipment",
  "Surgical Instruments",
  "Therapeutic & Vision Therapy",
];

export function Footer() {
  return (
    <footer className="bg-(--color-primary) text-white">
      <div className="container-shell py-16">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="font-display text-3xl font-semibold">
                Spriha International
              </p>
              <p className="max-w-xs text-sm text-white/75">
                Nepal&apos;s trusted partner in ophthalmic equipment.
              </p>
            </div>
            <div className="flex gap-3">
              {["Fb", "Li", "Ig"].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white"
                  aria-label="Social link"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-display text-xl">Quick Links</p>
            <ul className="space-y-3 text-sm text-white/75">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-display text-xl">Product Categories</p>
            <ul className="space-y-3 text-sm text-white/75">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href="/products"
                    className="transition hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-display text-xl">Contact</p>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                Kathmandu, Bagmati Province, Nepal
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                +977-XXXXXXXXXX
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                info@sprihainternational.com
              </li>
              <li>Sunday-Friday, 9:00 AM - 6:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-white/65">
          Copyright 2025 Spriha International. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
