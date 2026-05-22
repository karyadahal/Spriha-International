import { ProductCard } from "./ProductCard";
import { categoryLookup } from "../../data/products";
import type { Product } from "../../types";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryName={categoryLookup[product.categoryId].name}
        />
      ))}
    </div>
  );
}
