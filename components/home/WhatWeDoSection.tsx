import { Activity, Eye, Scissors } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";

const expertise = [
  {
    title: "Diagnostic Equipment",
    description:
      "From autorefractors to OCT scanners, we supply precision diagnostic instruments that enable early detection and accurate diagnosis.",
    Icon: Eye,
    number: "01",
    blobColor: "rgba(11,79,138,0.07)",
  },
  {
    title: "Surgical Instruments",
    description:
      "Phacoemulsification systems, surgical microscopes, and laser units sourced from certified global manufacturers.",
    Icon: Scissors,
    number: "02",
    blobColor: "rgba(47,168,213,0.10)",
  },
  {
    title: "Vision Therapy",
    description:
      "Therapeutic devices and vision rehabilitation tools for optometrists and vision therapy specialists.",
    Icon: Activity,
    number: "03",
    blobColor: "rgba(11,79,138,0.06)",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel>Our Expertise</SectionLabel>
            <h2>Comprehensive Eye Care Solutions</h2>
            <p className="text-lg leading-relaxed text-(--color-text-muted)">
              We combine product access, practical consultation, and dependable
              support so clinics can build eye care systems with confidence.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {expertise.map(({ title, description, Icon, number, blobColor }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-[28px] border border-(--color-border) bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Blob glow — always visible, unique per card */}
              <div
                className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full blur-3xl"
                style={{ background: blobColor }}
              />
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[rgba(232,245,251,0.6)] blur-2xl" />

              {/* Giant number watermark */}
              <span className="absolute right-4 top-3 select-none font-display text-[6.5rem] font-bold leading-none text-(--color-accent-light)">
                {number}
              </span>

              {/* Icon */}
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(47,168,213,0.30)] bg-white/70 text-(--color-accent) shadow-[0_2px_8px_rgba(47,168,213,0.15)]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>

              {/* Text */}
              <div className="relative mt-8 space-y-3">
                <h3 className="text-(--color-primary)">{title}</h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
