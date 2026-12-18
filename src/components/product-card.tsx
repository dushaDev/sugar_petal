import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-blush">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-cocoa/35 via-transparent to-transparent opacity-70"
          aria-hidden="true"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-berry shadow-sm backdrop-blur">
            {product.badge}
          </span>
        ) : null}
        <Link
          href={`/order?product=${product.slug}`}
          className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-cream text-cocoa shadow-xl transition-all duration-300 hover:bg-petal group-hover:-translate-y-0.5"
          aria-label={`Order ${product.name}`}
        >
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-berry">
            {product.subcategory}
          </span>
          <span className="shrink-0 font-display text-xl font-semibold text-cocoa">
            {product.price}
          </span>
        </div>
        <h3 className="mt-2 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.025em] text-cocoa">
          <Link href={`/order?product=${product.slug}`} className="hover:text-berry">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-6 text-cocoa-light">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-cocoa/10 pt-4">
          <span className="text-xs font-bold text-cocoa-light">{product.priceNote}</span>
          <Link
            href={`/order?product=${product.slug}`}
            className="inline-flex items-center gap-1 text-sm font-extrabold text-berry transition-colors hover:text-cocoa"
          >
            Order this
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
