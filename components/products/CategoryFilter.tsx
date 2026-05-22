type CategoryFilterProps = {
  categories: Array<{ id: string; name: string }>;
  activeCategory: string;
  onChange: (categoryId: string) => void;
};

export function CategoryFilter({
  categories,
  activeCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => onChange("all")}
        className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
          activeCategory === "all"
            ? "border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-primary)]"
            : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-accent-light)]"
        }`}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
            activeCategory === category.id
              ? "border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-primary)]"
              : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-accent-light)]"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
