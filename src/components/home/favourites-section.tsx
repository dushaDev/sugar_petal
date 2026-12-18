import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/products";

export function FavouritesSection() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <section className="bg-white/55 py-18 sm:py-22 lg:py-26">
      <div className="container-shell">
        <SectionHeading
          align="center"
          eyebrow="Guest favourites"
          title={
            <>
              The treats everyone <span className="italic text-berry">asks for.</span>
            </>
          }
          description="A few of our most-loved bakes to start your celebration. Every item is prepared fresh after your order is confirmed."
        />

        <div className="mt-11 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/products" className="btn-secondary">
            See the full menu
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
