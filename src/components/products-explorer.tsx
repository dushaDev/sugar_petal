"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categoryList, products, type CategorySlug } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

type CategoryFilter = "all" | CategorySlug;

type ProductsExplorerProps = {
  initialCategory?: CategorySlug;
};

const allSubcategories = Array.from(
  new Set(products.map((product) => product.subcategory)),
);

export function ProductsExplorer({ initialCategory }: ProductsExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(
    initialCategory ?? "all",
  );
  const [activeSubcategory, setActiveSubcategory] = useState("All");
  const [query, setQuery] = useState("");

  const subcategories = useMemo(() => {
    if (activeCategory === "all") return ["All", ...allSubcategories];

    const category = categoryList.find((item) => item.slug === activeCategory);
    return ["All", ...(category?.subcategories ?? [])];
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSubcategory =
        activeSubcategory === "All" ||
        product.subcategory === activeSubcategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${product.name} ${product.subcategory} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesSubcategory && matchesQuery;
    });
  }, [activeCategory, activeSubcategory, query]);

  function selectCategory(category: CategoryFilter) {
    setActiveCategory(category);
    setActiveSubcategory("All");
  }

  function clearFilters() {
    setActiveCategory("all");
    setActiveSubcategory("All");
    setQuery("");
  }

  const hasActiveFilters =
    activeCategory !== "all" || activeSubcategory !== "All" || query.trim() !== "";

  return (
    <section className="container-shell py-14 sm:py-18 lg:py-20">
      <div className="rounded-[2rem] border border-cocoa/10 bg-white/75 p-5 shadow-[0_24px_70px_-45px_rgba(66,33,26,0.45)] backdrop-blur sm:p-7">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="Product categories">
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors ${
                activeCategory === "all"
                  ? "bg-cocoa text-cream"
                  : "bg-blush/70 text-cocoa hover:bg-blush"
              }`}
              aria-pressed={activeCategory === "all"}
            >
              All Treats
            </button>
            {categoryList.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => selectCategory(category.slug)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors ${
                  activeCategory === category.slug
                    ? "bg-cocoa text-cream"
                    : "bg-blush/70 text-cocoa hover:bg-blush"
                }`}
                aria-pressed={activeCategory === category.slug}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="text-xs font-bold text-cocoa-light">
              Showing <span className="text-cocoa">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "treat" : "treats"}
            </p>
            <label className="relative block sm:w-72">
              <span className="sr-only">Search products</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-cocoa-light"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search cakes, cookies..."
                className="h-11 w-full rounded-full border border-cocoa/10 bg-cream pl-11 pr-4 text-sm font-semibold text-cocoa outline-none transition focus:border-berry focus:ring-4 focus:ring-petal/15"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-cocoa/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-wrap lg:overflow-visible lg:pb-0">
            <span className="mr-1 flex shrink-0 items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cocoa-light">
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Filter
            </span>
            {subcategories.map((subcategory) => (
              <button
                key={subcategory}
                type="button"
                onClick={() => setActiveSubcategory(subcategory)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeSubcategory === subcategory
                    ? "border-berry bg-blush text-berry"
                    : "border-cocoa/10 bg-white text-cocoa-light hover:border-petal hover:text-cocoa"
                }`}
                aria-pressed={activeSubcategory === subcategory}
              >
                {subcategory === "All" ? "All types" : subcategory}
              </button>
            ))}
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-extrabold text-berry hover:text-cocoa lg:self-auto"
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[2rem] border border-dashed border-cocoa/20 bg-blush/40 px-6 py-16 text-center">
          <p className="font-display text-3xl font-semibold text-cocoa">
            No treats found for that search.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-cocoa-light">
            Try a different flavour, category or keyword, or clear the filters to
            see the full menu.
          </p>
          <button type="button" onClick={clearFilters} className="btn-primary mt-6">
            Show all treats
          </button>
        </div>
      )}
    </section>
  );
}
