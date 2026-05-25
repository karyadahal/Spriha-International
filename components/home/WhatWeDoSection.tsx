import { Activity, Eye, Scissors } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";

const expertise = [
  {
    title: "Diagnostic Equipment",
    description:
      "From autorefractors to OCT scanners, we supply precision diagnostic instruments that enable early detection and accurate diagnosis.",
    Icon: Eye,
    number: "01",
  },
  {
    title: "Surgical Instruments",
    description:
      "Phacoemulsification systems, surgical microscopes, and laser units sourced from certified global manufacturers.",
    Icon: Scissors,
    number: "02",
  },
  {
    title: "Vision Therapy",
    description:
      "Therapeutic devices and vision rehabilitation tools for optometrists and vision therapy specialists.",
    Icon: Activity,
    number: "03",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="py-24 md:py-20">
      <div className="container-shell">
        <div className="max-w-xl space-y-4">
          <SectionLabel>Our Expertise</SectionLabel>
          <h2>Comprehensive Eye Care Solutions</h2>
          <p className="text-base leading-relaxed text-(--color-text-muted)">
            We combine product access, practical consultation, and dependable
            support so clinics can build eye care systems with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {expertise.map(({ title, description, Icon, number }) => (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-[28px] border border-(--color-border) bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Colored top band */}
              <div className="h-1.5 w-full bg-linear-to-r from-(--color-primary) via-(--color-accent) to-[#a8ddf0]" />

              <div className="relative flex flex-col flex-1 p-8">
                {/* Number watermark */}
                <span className="absolute right-5 top-2 select-none font-display text-[6rem] font-bold leading-none text-(--color-accent-light)">
                  {number}
                </span>

                {/* Icon */}
                <div className="relative flex h-13 w-13 items-center justify-center rounded-2xl bg-(--color-accent-light) text-(--color-primary)">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                {/* Text */}
                <div className="relative mt-8 flex flex-col gap-3">
                  <h3 className="text-(--color-primary)">{title}</h3>
                  <p className="text-sm leading-relaxed text-(--color-text-muted)">
                    {description}
                  </p>
                </div>

                {/* Learn more link */}
                <div className="relative mt-8 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-(--color-accent)">
                  <span>Learn more</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
