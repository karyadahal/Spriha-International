import Image from "next/image";
import { Button } from "../ui/Button";

const stats = ["50+ Products", "100+ Hospitals Served", "Nationwide Delivery"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#E8F5FB_0%,#FFFFFF_68%)]">
      <div className="absolute -right-32 top-12 h-72 w-72 rounded-full bg-[--color-accent]/30 blur-3xl" />
      <div className="absolute -left-24 top-1/2 h-48 w-48 rounded-full bg-[--color-primary]/8 blur-3xl" />

      <div className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10 space-y-8">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-[--color-accent]/20 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[--color-primary] shadow-sm">
              Premier Ophthalmic Equipment Supplier
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl">
                Precision Eye Care Equipment for Modern Healthcare
              </h1>
              <p className="max-w-2xl text-lg text-[--color-text-muted]">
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

          <div className="grid gap-4 rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-sm backdrop-blur sm:grid-cols-3 sm:gap-0">
            {stats.map((stat, index) => (
              <div
                key={stat}
                className={`flex items-center justify-center px-4 py-2 text-center text-sm font-semibold text-[--color-text] ${
                  index > 0 ? "sm:border-l sm:border-[--color-border]" : ""
                }`}
              >
                {stat}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-[36px] border border-white/80 bg-white p-4 shadow-[0_30px_80px_-40px_rgba(11,79,138,0.4)]">
            <div className="absolute inset-x-8 top-0 h-24 rounded-b-full bg-[--color-accent-light]" />
            <Image
              src="https://placehold.co/700x500?text=Eye+Care+Equipment"
              alt="Eye care equipment"
              width={700}
              height={500}
              unoptimized
              className="relative z-10 w-full rounded-[28px] border border-[--color-border] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
