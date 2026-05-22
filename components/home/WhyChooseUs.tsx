import { MapPin, ShieldCheck, Users, Wrench } from "lucide-react";

const reasons = [
  {
    title: "Certified Products",
    description:
      "All equipment meets CE and ISO international quality standards.",
    Icon: ShieldCheck,
  },
  {
    title: "After-Sales Support",
    description:
      "We provide installation, training, and long-term maintenance support.",
    Icon: Wrench,
  },
  {
    title: "Nationwide Reach",
    description: "Serving hospitals and clinics across all provinces of Nepal.",
    Icon: MapPin,
  },
  {
    title: "Expert Guidance",
    description:
      "Our team of ophthalmic professionals helps you choose the right equipment.",
    Icon: Users,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-(--color-surface) py-20 sm:py-24">
      <div className="container-shell">
        <div className="max-w-2xl space-y-4">
          <h2>Why Spriha International?</h2>
          <p className="text-(--color-text-muted)">
            We&apos;re built around clinical reliability, thoughtful service,
            and long-term partnership with healthcare providers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-[28px] border border-(--color-border) bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent-light) text-(--color-primary)">
                <Icon className="h-6 w-6" />
              </div>
              <div className="mt-5 space-y-3">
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
