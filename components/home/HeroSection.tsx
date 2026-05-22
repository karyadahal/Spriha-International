import Image from "next/image";
import { Button } from "../ui/Button";
import heroSectionImage from "../../public/hero-section-image.png";

const stats = [
  {
    value: "50+",
    label: "Products",
    sub: "Curated for modern eye care",
  },
  {
    value: "100+",
    label: "Hospitals Served",
    sub: "Trusted by clinics across Nepal",
  },
  {
    value: "All Nepal",
    label: "Delivery Reach",
    sub: "Nationwide support coverage",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute -right-32 top-8 h-56 w-56 rounded-full bg-white/35 blur-3xl" />
      <div className="absolute -left-20 top-1/2 h-40 w-40 rounded-full bg-[rgba(11,79,138,0.07)] blur-3xl" />

      <div className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-14">
        <div className="relative z-10 space-y-6">
          <div className="space-y-5">
            <p className="inline-flex rounded-full border border-[rgba(47,168,213,0.22)] bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-(--color-primary) shadow-sm">
              Nepal&apos;s Premier Ophthalmic Equipment Supplier
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-[clamp(2.85rem,5.4vw,4.7rem)] leading-[0.98]">
                Precision{" "}
                <span className="text-(--color-primary)">
                  Eye Care Equipment
                </span>{" "}
                for Modern Healthcare
              </h1>
              <p className="max-w-2xl text-[1.04rem] text-(--color-text-muted) lg:text-[1.08rem]">
                Spriha International supplies hospitals and clinics across Nepal
                with certified diagnostic, surgical, and therapeutic ophthalmic
                equipment from world-renowned manufacturers.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/products">Explore Products</Button>
            <Button href="/about" variant="outline">
              About Us
            </Button>
          </div>

          <div className="grid gap-3 pt-1 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`relative rounded-[22px] border bg-white px-3 py-5 shadow-sm transition-shadow hover:shadow-md ${
                  index === 1
                    ? "border-(--color-border) border-t-2 border-t-(--color-accent)"
                    : "border-(--color-border) border-t-2 border-t-(--color-primary)"
                }`}
              >
                <div className="space-y-1">
                  <p className="font-display text-[1.72rem] leading-none text-(--color-primary) sm:text-[1.86rem]">
                    {stat.value}
                  </p>
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-(--color-text)">
                    {stat.label}
                  </p>
                  <p className="text-[0.78rem] leading-snug text-(--color-text-muted)">
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-[34px] border border-[rgba(220,232,240,0.95)] bg-(--color-surface) p-3 shadow-[0_26px_70px_-42px_rgba(11,79,138,0.28)] sm:p-4">
            <div className="absolute inset-x-10 top-0 h-20 rounded-b-full bg-[rgba(47,168,213,0.08)] blur-xl" />
            <div className="absolute inset-0 rounded-[34px] ring-1 ring-white/55 ring-inset" />
            <Image
              src={heroSectionImage}
              alt="Eye care equipment"
              priority
              loading="eager"
              className="relative z-10 w-full rounded-[28px] border border-[rgba(220,232,240,0.95)] bg-white object-cover shadow-[0_18px_40px_-28px_rgba(11,79,138,0.24)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
