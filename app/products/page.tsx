import { PackageSearch } from "lucide-react";
import { ProductCatalog } from "../../components/products/ProductCatalog";
import { SectionLabel } from "../../components/ui/SectionLabel";

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[radial-gradient(circle_at_top,rgba(47,168,213,0.12),transparent_42%),white] py-20 sm:py-24">
        <div className="container-shell">
          <div className="max-w-3xl space-y-6">
            <SectionLabel>Our Products</SectionLabel>
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-primary)] sm:flex">
                <PackageSearch className="h-6 w-6" />
              </div>
              <div className="space-y-4">
                <h1>Ophthalmic Equipment for Modern Clinical Practice</h1>
                <p className="max-w-2xl text-lg text-[var(--color-text-muted)]">
                  Explore our current range of diagnostic, surgical, and
                  therapeutic systems selected for reliability, clinical value,
                  and day-to-day performance in healthcare environments.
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
