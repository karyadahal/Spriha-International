import { Activity, Eye, Scissors } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";

const expertise = [
  {
    title: "Diagnostic Equipment",
    description:
      "From autorefractors to OCT scanners, we supply precision diagnostic instruments that enable early detection and accurate diagnosis.",
    Icon: Eye,
  },
  {
    title: "Surgical Instruments",
    description:
      "Phacoemulsification systems, surgical microscopes, and laser units sourced from certified global manufacturers.",
    Icon: Scissors,
  },
  {
    title: "Vision Therapy",
    description:
      "Therapeutic devices and vision rehabilitation tools for optometrists and vision therapy specialists.",
    Icon: Activity,
  },
];

export function WhatWeDoSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="max-w-2xl space-y-4">
          <SectionLabel>Our Expertise</SectionLabel>
          <h2>Comprehensive Eye Care Solutions</h2>
          <p className="text-(--color-text-muted)">
            We combine product access, practical consultation, and dependable
            support so clinics can build eye care systems with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {expertise.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-[28px] border border-(--color-border) bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent-light) text-(--color-primary)">
                <Icon className="h-6 w-6" />
              </div>
              <div className="mt-6 space-y-3">
                <h3>{title}</h3>
                <p className="text-sm text-(--color-text-muted)">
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
