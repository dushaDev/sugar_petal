import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChefHat,
  Flower2,
  MessageCircle,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

const highlights = [
  {
    icon: ChefHat,
    title: "Made to order",
    text: "Every batch is baked fresh for your celebration, never pulled from a shelf.",
  },
  {
    icon: Sparkles,
    title: "Custom designs",
    text: "Your theme, colours and little details brought to life by hand.",
  },
  {
    icon: Truck,
    title: "Delivery available",
    text: "Ask us about delivery options around Kottugodella and Nalanda.",
  },
  {
    icon: MessageCircle,
    title: "Easy ordering",
    text: "Send your request in minutes through WhatsApp, phone or email.",
  },
];

export function HomeHero() {
  return (
    <>
      <section className="relative">
        <div
          className="pointer-events-none absolute -left-32 top-20 size-[28rem] rounded-full bg-blush blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-0 size-[34rem] rounded-full bg-cream-deep blur-3xl"
          aria-hidden="true"
        />
        <Flower2
          className="pointer-events-none absolute left-[45%] top-10 size-24 rotate-12 text-petal/20"
          strokeWidth={1}
          aria-hidden="true"
        />

        <div className="container-shell relative grid items-center gap-14 py-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10 lg:py-20 xl:gap-16">
          <div className="min-w-0 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-berry/15 bg-white/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.17em] text-berry shadow-sm backdrop-blur">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Handcrafted in {siteConfig.shortLocation}
            </span>

            <h1 className="mt-6 text-balance font-display text-[3rem] font-semibold leading-[0.93] tracking-[-0.055em] text-cocoa sm:text-7xl lg:text-[5.15rem] xl:text-[5.6rem]">
              Sweet moments,
              <span className="relative mt-1 block w-fit italic text-berry">
                freshly baked.
                <svg
                  viewBox="0 0 360 16"
                  className="absolute -bottom-3 left-0 h-3 w-full text-petal"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10C94 2 236 2 356 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-pretty text-base leading-8 text-cocoa-light sm:text-lg">
              From show-stopping celebration cakes to cupcakes and cookies made
              for sharing, Sugar Petal bakes every order by hand with honest
              flavours, beautiful details and a whole lot of love.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/order" className="btn-primary">
                Order Now
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/products" className="btn-secondary">
                Explore Our Treats
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold text-cocoa">
              {["Made to order", "Custom designs welcome", "Delivery available"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-full bg-petal/25 text-berry">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative mx-auto h-[520px] w-full min-w-0 max-w-[560px] animate-fade-up sm:h-[580px] lg:h-[610px]">
            <div
              className="absolute inset-4 rounded-[3.5rem] border border-petal/50 sm:inset-6"
              aria-hidden="true"
            />
            <div
              className="absolute -right-6 top-16 size-28 rounded-full bg-petal/30 blur-2xl"
              aria-hidden="true"
            />

            <div className="absolute inset-x-3 bottom-12 top-2 overflow-hidden rounded-[3rem] bg-blush shadow-[0_40px_80px_-38px_rgba(66,33,26,0.55)] sm:inset-x-6 sm:bottom-14 sm:top-4">
              <Image
                src="/images/hero-cake.jpg"
                alt="A pastel floral celebration cake with matching cupcakes, handcrafted by Sugar Petal"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-cocoa/40 via-transparent to-white/10"
                aria-hidden="true"
              />
            </div>

            <div className="absolute right-0 top-7 flex items-center gap-3 rounded-[1.4rem] border border-white/70 bg-cream/95 px-4 py-3 shadow-[0_18px_45px_-22px_rgba(66,33,26,0.55)] backdrop-blur sm:right-2">
              <span className="flex size-10 items-center justify-center rounded-full bg-blush text-berry">
                <Flower2 className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-berry">
                  Freshly baked
                </span>
                <span className="block text-sm font-extrabold text-cocoa">
                  Just for your moment
                </span>
              </span>
            </div>

            <div className="absolute bottom-3 left-0 max-w-[245px] rounded-[1.5rem] border border-white/70 bg-cream/95 p-4 shadow-[0_24px_55px_-26px_rgba(66,33,26,0.62)] backdrop-blur sm:left-1">
              <div className="flex items-center gap-1 text-gold" aria-label="Five star quality">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="size-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-2 font-display text-xl font-semibold leading-snug text-cocoa">
                “Made for your celebration.”
              </p>
              <p className="mt-1.5 text-xs leading-5 text-cocoa-light">
                Cakes, cupcakes and cookies, personalised with care.
              </p>
            </div>

            <div className="absolute bottom-8 right-1 hidden size-28 overflow-hidden rounded-full border-[6px] border-cream bg-blush shadow-xl sm:block">
              <Image
                src="/images/cupcakes-vanilla.jpg"
                alt="Vanilla cupcakes with colourful sprinkles"
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-cocoa/10 bg-white/60">
        <div className="container-shell grid gap-y-8 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-blush text-berry">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-cocoa">{item.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-cocoa-light">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
