import Image from "next/image";
import { ArrowRight, BadgeCheck, Handshake, Target } from "lucide-react";
import aboutImage from "../../public/about-img.png";
import { Button } from "../../components/ui/Button";
import { SectionLabel } from "../../components/ui/SectionLabel";

const stats = [
  { value: "50+", label: "Products in Portfolio" },
  { value: "100+", label: "Hospitals & Clinics Served" },
  { value: "7", label: "Provinces Reached" },
  { value: "5+", label: "Years of Industry Focus" },
];

const values = [
  {
    title: "Integrity",
    description:
      "We recommend equipment based on clinical fit, reliability, and long-term value rather than short-term sales pressure.",
    Icon: BadgeCheck,
  },
  {
    title: "Quality",
    description:
      "Every product we bring forward is chosen with performance, safety, and serviceability in mind for demanding healthcare environments.",
    Icon: Target,
  },
  {
    title: "Partnership",
    description:
      "We work closely with eye care providers before and after delivery so teams feel supported, trained, and confident in daily use.",
    Icon: Handshake,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-(--color-border) bg-[radial-gradient(circle_at_top,rgba(47,168,213,0.12),transparent_42%),white] py-20 sm:py-24">
        <div className="container-shell">
          <div className="max-w-3xl space-y-6">
            <SectionLabel>About Us</SectionLabel>
            <h1>
              About <span className="text-(--color-primary)">Spriha </span>
              International
            </h1>
            <p className="max-w-2xl text-lg text-(--color-text-muted)">
              We help hospitals, clinics, and eye care professionals across
              Nepal access dependable ophthalmic equipment with the guidance,
              product understanding, and practical support needed to choose the
              right systems and use them with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[rgba(47,168,213,0.12)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[34px] border border-(--color-border) bg-(--color-surface) p-3 shadow-[0_24px_70px_-46px_rgba(11,79,138,0.28)] sm:p-4">
              <Image
                src={aboutImage}
                alt="Spriha International team and ophthalmic equipment"
                priority
                className="w-full rounded-[26px] border border-[rgba(220,232,240,0.95)] object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="max-w-2xl">
              Built to strengthen eye care delivery across Nepal
            </h2>
            <div className="space-y-5 text-[1.02rem] text-(--color-text-muted)">
              <p>
                Spriha International was established to close a practical gap in
                the healthcare system: many eye care providers needed better
                access to trustworthy ophthalmic equipment, but sourcing,
                evaluating, and supporting those systems was often slow and
                difficult. We built the business around making that process more
                dependable for clinics that need both quality products and clear
                technical guidance.
              </p>
              <p>
                Our work goes beyond importing equipment. We help hospitals and
                practices choose solutions that fit their workflow, patient
                volume, and service goals, whether they are expanding a
                diagnostic setup, upgrading surgical capability, or adding
                therapeutic tools. That practical, consultative approach is what
                allows us to be useful to both growing private practices and
                established institutions.
              </p>
              <p>
                We are especially focused on building long-term trust after the
                sale. Delivery, setup coordination, product understanding, and
                responsive follow-through are all part of how we operate. For
                us, the goal is not simply to supply devices, but to help eye
                care teams work with greater confidence and consistency.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href="/products">Explore Products</Button>
              <Button href="/contact" variant="outline">
                Talk to Our Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-(--color-surface) py-20 sm:py-24">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <SectionLabel>Mission & Vision</SectionLabel>
            <h2>Purpose-led growth with practical healthcare impact</h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[30px] border border-(--color-border) bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--color-primary)">
                Mission
              </p>
              <p className="mt-4 text-lg text-(--color-text-muted)">
                To be a trusted ophthalmic equipment partner for healthcare
                providers in Nepal by combining product quality, honest
                recommendations, and dependable after-sales support.
              </p>
            </article>
            <article className="rounded-[30px] border border-(--color-border) bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--color-primary)">
                Vision
              </p>
              <p className="mt-4 text-lg text-(--color-text-muted)">
                A stronger eye care ecosystem in Nepal where providers in both
                major cities and growing regional centers can access the
                equipment they need with confidence.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[34px] bg-(--color-primary) px-6 py-8 text-white shadow-[0_26px_70px_-42px_rgba(11,79,138,0.5)] sm:px-8 lg:px-10">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/12 bg-white/8 px-5 py-5 backdrop-blur"
                >
                  <p className="font-display text-4xl leading-none text-white">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <SectionLabel>Our Values</SectionLabel>
            <h2>How we approach every partnership</h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {values.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="rounded-[30px] border border-(--color-border) bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent-light) text-(--color-primary)">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6">{title}</h3>
                <p className="mt-3 text-[0.98rem] text-(--color-text-muted)">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
