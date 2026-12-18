import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CakeSlice, Cookie, Cupcake } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { categoryList } from "@/lib/products";

const categoryIcons = {
  cakes: CakeSlice,
  cupcakes: Cupcake,
  cookies: Cookie,
};

export function CategoryShowcase() {
  return (
    <section className="container-shell py-18 sm:py-22 lg:py-26">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Explore the menu"
          title={
            <>
              A treat for <span className="italic text-berry">every</span> occasion.
            </>
          }
        />
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-extrabold text-berry transition-colors hover:text-cocoa sm:self-auto"
        >
          View all products
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
        {categoryList.map((category, index) => {
          const Icon = categoryIcons[category.slug];

          return (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group relative min-h-[440px] overflow-hidden rounded-[2rem] bg-cocoa shadow-[0_28px_65px_-42px_rgba(66,33,26,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/60 to-cocoa/5"
                aria-hidden="true"
              />
              <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-cocoa/35 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream backdrop-blur">
                0{index + 1} · {category.subcategories.length} collections
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-cream/15 backdrop-blur">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-petal">
                  {category.tagline}
                </p>
                <h3 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em]">
                  {category.name}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-cream/80">
                  {category.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-cream transition-colors group-hover:text-petal">
                  Explore {category.name.toLowerCase()}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
