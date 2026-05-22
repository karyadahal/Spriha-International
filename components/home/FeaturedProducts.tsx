import { featuredProducts, categoryLookup } from "../../data/products";
import { ProductCard } from "../products/ProductCard";
import { Button } from "../ui/Button";
import { SectionLabel } from "../ui/SectionLabel";

export function FeaturedProducts() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel>Featured Products</SectionLabel>
            <h2>Trusted by Eye Care Professionals</h2>
            <p className="text-[var(--color-text-muted)]">
              A curated selection from our diagnostic, surgical, and
              therapeutic portfolio to help you explore the breadth of our
              offering.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categoryLookup[product.categoryId].name}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/products" variant="outline">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
