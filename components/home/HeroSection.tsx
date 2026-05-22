import Image from "next/image";
import { Button } from "../ui/Button";

const stats = [
  { value: "50+", label: "Products curated for modern eye care" },
  { value: "100+", label: "Hospitals and clinics served" },
  { value: "All Nepal", label: "Delivery and support coverage" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#E8F5FB_0%,#FFFFFF_68%)]">
      <div className="absolute -right-32 top-12 h-72 w-72 rounded-full bg-[rgba(47,168,213,0.24)] blur-3xl" />
      <div className="absolute -left-24 top-1/2 h-48 w-48 rounded-full bg-[rgba(11,79,138,0.08)] blur-3xl" />

      <div className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10 space-y-8">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-[rgba(47,168,213,0.22)] bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)] shadow-sm">
              Nepal&apos;s Premier Ophthalmic Equipment Supplier
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl">
                Precision Eye Care Equipment for Modern Healthcare
              </h1>
              <p className="max-w-2xl text-lg text-[var(--color-text-muted)]">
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

          <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/65 p-3 shadow-[0_24px_60px_-40px_rgba(11,79,138,0.45)] backdrop-blur-xl">
            <div className="absolute inset-x-10 top-0 h-16 rounded-b-full bg-[rgba(47,168,213,0.14)] blur-2xl" />
            <div className="relative grid gap-3 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={stat.value}
                  className={`rounded-[24px] border bg-white/70 px-5 py-5 text-center backdrop-blur ${
                    index === 1
                      ? "border-[rgba(47,168,213,0.28)]"
                      : "border-[rgba(220,232,240,0.95)]"
                  }`}
                >
                  <div className="space-y-1.5">
                    <p className="font-display text-2xl text-[var(--color-primary)] sm:text-[2rem]">
                      {stat.value}
                    </p>
                    <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-[36px] border border-white/80 bg-white p-4 shadow-[0_30px_80px_-40px_rgba(11,79,138,0.4)]">
            <div className="absolute inset-x-8 top-0 h-24 rounded-b-full bg-[var(--color-accent-light)]" />
            <Image
              src="https://placehold.co/700x500?text=Eye+Care+Equipment"
              alt="Eye care equipment"
              width={700}
              height={500}
              unoptimized
              className="relative z-10 w-full rounded-[28px] border border-[var(--color-border)] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
