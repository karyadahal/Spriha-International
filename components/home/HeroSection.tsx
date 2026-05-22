import Image from "next/image";
import { Button } from "../ui/Button";

const stats = [
  { value: "50+", label: "Products curated for modern eye care" },
  { value: "100+", label: "Hospitals and clinics served" },
  { value: "All Nepal", label: "Delivery and support coverage" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-(--color-accent-light)">
      <div className="absolute -right-32 top-8 h-56 w-56 rounded-full bg-white/35 blur-3xl" />
      <div className="absolute -left-20 top-1/2 h-40 w-40 rounded-full bg-[rgba(11,79,138,0.07)] blur-3xl" />

      <div className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-14">
        <div className="relative z-10 space-y-6">
          <div className="space-y-5">
            <p className="inline-flex rounded-full border border-[rgba(47,168,213,0.22)] bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-(--color-primary) shadow-sm">
              Premier Ophthalmic Equipment Supplier
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-[clamp(2.85rem,5.4vw,4.7rem)] leading-[0.98]">
                Precision Eye Care Equipment for Modern Healthcare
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

          <div className="relative overflow-hidden rounded-[30px] border border-white/65 bg-white/45 p-3 shadow-[0_22px_50px_-38px_rgba(11,79,138,0.42)] backdrop-blur-2xl">
            <div className="absolute inset-x-10 top-0 h-16 rounded-b-full bg-[rgba(47,168,213,0.18)] blur-2xl" />
            <div className="relative grid gap-3 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={stat.value}
                  className={`rounded-[22px] border px-5 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl ${
                    index === 1
                      ? "border-[rgba(47,168,213,0.34)] bg-[rgba(232,245,251,0.84)]"
                      : "border-[rgba(255,255,255,0.72)] bg-[rgba(255,255,255,0.68)]"
                  }`}
                >
                  <div className="space-y-1.5">
                    <p className="font-display text-[1.85rem] leading-none text-(--color-primary) sm:text-[1.95rem]">
                      {stat.value}
                    </p>
                    <p className="text-[0.92rem] leading-6 text-(--color-text-muted)">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-[34px] border border-white/80 bg-white/80 p-4 shadow-[0_26px_70px_-42px_rgba(11,79,138,0.36)] backdrop-blur">
            <div className="absolute inset-x-8 top-0 h-24 rounded-b-full bg-[rgba(47,168,213,0.12)]" />
            <Image
              src="/hero-section-img.png"
              alt="Eye care equipment"
              width={1200}
              height={900}
              className="relative z-10 w-full rounded-[26px] border border-(--color-border) object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
