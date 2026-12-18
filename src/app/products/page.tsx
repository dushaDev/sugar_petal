import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProductsExplorer } from "@/components/products-explorer";
import {
  categoryList,
  type CategorySlug,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse Sugar Petal cakes, cupcakes and cookies, including birthday cakes, wedding cakes, customized cakes and cookie boxes.",
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

const validCategories = categoryList.map((category) => category.slug);

function ProductsFallback() {
  return (
    <div className="container-shell py-16" aria-label="Loading products">
      <div className="h-28 animate-pulse rounded-[2rem] bg-blush/70" />
      <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item}>
            <div className="aspect-[4/3] animate-pulse rounded-[1.75rem] bg-blush/70" />
            <div className="mt-5 h-5 w-1/3 animate-pulse rounded-full bg-blush/70" />
            <div className="mt-3 h-8 w-3/4 animate-pulse rounded-full bg-blush/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

async function ProductsContent({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const requestedCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const initialCategory = validCategories.includes(requestedCategory as CategorySlug)
    ? (requestedCategory as CategorySlug)
    : undefined;

  return <ProductsExplorer initialCategory={initialCategory} />;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title={
          <>
            Find your next <span className="italic text-berry">favourite.</span>
          </>
        }
        description="Explore our cakes, cupcakes and cookies by category and type. Every treat is made fresh to order, with prices shown as starting prices for the size listed."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {["Birthday Cakes", "Wedding Cakes", "Cupcakes", "Cookies", "Custom Designs"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-berry/15 bg-white/65 px-4 py-2 text-xs font-bold text-cocoa"
              >
                {item}
              </span>
            ),
          )}
        </div>
      </PageHero>

      <Suspense fallback={<ProductsFallback />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>

      <section className="container-shell pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-cocoa px-6 py-12 text-cream sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
          <div
            className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-petal/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-2xl">
            <span className="eyebrow text-petal">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Something one of a kind?
            </span>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
              Tell us your idea. We will bake it{" "}
              <span className="italic text-petal">just for you.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-cream/72 sm:text-base">
              Have a theme, colour palette or special message in mind? Send us
              the details and we will help plan the perfect custom order.
            </p>
          </div>
          <div className="relative mt-7 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col xl:flex-row">
            <Link
              href="/order"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-extrabold text-cocoa transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal"
            >
              Start a custom order
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-extrabold text-cream transition-colors hover:border-petal hover:text-petal"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs leading-5 text-cocoa-light">
          <Phone className="size-3.5" aria-hidden="true" />
          Prices are starting prices and may change with size, design details
          and flavours. Call {siteConfig.phoneDisplay} to confirm.
        </p>
      </section>
    </>
  );
}
