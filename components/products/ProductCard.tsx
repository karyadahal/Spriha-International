import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "../ui/Badge";
import type { Product } from "../../types";

type ProductCardProps = {
  product: Product;
  categoryName: string;
};

export function ProductCard({ product, categoryName }: ProductCardProps) {
  const badgeVariant =
    product.badge === "New"
      ? "new"
      : product.badge === "Best Seller"
        ? "bestseller"
        : undefined;

  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && badgeVariant ? (
          <Badge
            variant={badgeVariant}
            className="absolute right-4 top-4 shadow-sm backdrop-blur"
          >
            {product.badge}
          </Badge>
        ) : null}
      </div>

      <div className="space-y-4 p-6">
        <Badge>{categoryName}</Badge>
        <div className="space-y-2">
          <h3>{product.name}</h3>
          <p className="text-sm text-[var(--color-text-muted)]">{product.tagline}</p>
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-primary-hover)]"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
