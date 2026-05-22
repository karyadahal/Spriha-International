import { Button } from "../ui/Button";

export function CTABanner() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[36px] bg-(--color-primary) px-8 py-12 text-white shadow-[0_30px_80px_-40px_rgba(11,79,138,0.8)] sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-white">
              Ready to Upgrade Your Eye Care Facility?
            </h2>
            <p className="text-white/80">
              Contact our team today for product demos, pricing, and
              consultation.
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <Button
              href="/contact"
              className="border-white/25 bg-white text-(--color-primary) hover:border-white/40 hover:bg-[rgba(232,245,251,0.96)] hover:text-(--color-primary)"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
