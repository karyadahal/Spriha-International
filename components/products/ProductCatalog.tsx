"use client";

import { useMemo, useState } from "react";
import { categories, products } from "../../data/products";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { SectionLabel } from "../ui/SectionLabel";

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return products;
    }

    return products.filter((product) => product.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <SectionLabel>Browse Catalog</SectionLabel>
            <h2>Find equipment by clinical need</h2>
            <p className="text-[var(--color-text-muted)]">
              Filter by category to quickly explore the product groups most
              relevant to your practice, team, or service expansion plans.
            </p>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            {filteredProducts.length} Product
            {filteredProducts.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-10">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div className="mt-12">
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </section>
  );
}
