import { ProductCatalog } from "../../components/products/ProductCatalog";
import { SectionLabel } from "../../components/ui/SectionLabel";

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-(--color-border) bg-white py-20 sm:py-24">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-linear-to-br from-[#eaf5fb] via-[#f6fafe] to-white" />

        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, #9dc4d8 1.2px, transparent 1.2px)`,
            backgroundSize: "24px 24px",
            opacity: 0.2,
          }}
        />

        <div className="container-shell relative z-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
            {/* Left — text */}
            <div className="max-w-2xl space-y-6">
              <SectionLabel>Our Products</SectionLabel>

              <h1 className="text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.02]">
                Ophthalmic Equipment for{" "}
                <span className="text-(--color-primary)">
                  Modern Clinical Practice
                </span>
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-(--color-text-muted)">
                Explore our current range of diagnostic, surgical, and
                therapeutic systems selected for reliability, clinical value,
                and day-to-day performance in healthcare environments.
              </p>

              {/* Quick category pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Diagnostic Equipment",
                  "Surgical Instruments",
                  "Vision Therapy",
                ].map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-(--color-border) bg-white px-4 py-1.5 text-xs font-semibold text-(--color-primary) shadow-sm"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — stat cards */}
            <div className="grid grid-cols-2 gap-3 lg:w-72 lg:shrink-0">
              <div className="col-span-2 rounded-2xl border border-(--color-border) bg-white px-5 py-4 shadow-sm">
                <p className="font-display text-3xl text-(--color-primary)">
                  30+
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-(--color-text)">
                  Products
                </p>
                <p className="mt-0.5 text-xs text-(--color-text-muted)">
                  Across all three categories
                </p>
              </div>
              <div className="rounded-2xl border border-t-2 border-(--color-border) border-t-(--color-accent) bg-white px-5 py-4 shadow-sm">
                <p className="font-display text-2xl text-(--color-primary)">
                  3
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-(--color-text)">
                  Categories
                </p>
              </div>
              <div className="rounded-2xl border border-t-2 border-(--color-border) border-t-(--color-primary) bg-white px-5 py-4 shadow-sm">
                <p className="font-display text-2xl text-(--color-primary)">
                  ISO
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-(--color-text)">
                  Certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductCatalog />
    </>
  );
}
