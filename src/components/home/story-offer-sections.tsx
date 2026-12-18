import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Heart,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

const storyPoints = [
  "Baked fresh to order",
  "Real, familiar flavours",
  "Personalised designs",
  "Friendly local service",
];

const bundleItems = ["Any cake", "Box of 6 cupcakes", "10% bundle saving"];

export function StoryAndOfferSections() {
  return (
    <>
      <section className="container-shell py-18 sm:py-22 lg:py-26">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-cocoa text-cream shadow-[0_35px_80px_-45px_rgba(66,33,26,0.8)]">
          <div
            className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-petal/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="grid lg:grid-cols-[1fr_0.92fr]">
            <div className="relative z-10 p-8 sm:p-12 lg:p-14 xl:p-16">
              <span className="eyebrow text-petal">
                <Sparkles className="size-3.5" aria-hidden="true" />
                The heart behind the bakes
              </span>
              <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                From our little kitchen to your{" "}
                <span className="italic text-petal">favourite people.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-cream/75">
                Sugar Petal began with a simple idea: every celebration deserves
                something made with care. We keep our batches personal, our
                flavours generous and our details thoughtful — so every slice
                feels like it was made just for you.
              </p>

              <ul className="mt-7 grid gap-3 text-sm font-semibold text-cream/90 sm:grid-cols-2">
                {storyPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="flex size-5 items-center justify-center rounded-full bg-petal text-cocoa">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-extrabold text-cocoa transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal"
                >
                  Read our story
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-extrabold text-cream transition-colors hover:border-petal hover:text-petal"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call us
                </a>
              </div>
            </div>

            <div className="relative min-h-[360px] lg:min-h-full">
              <Image
                src="/images/story-cake.jpg"
                alt="Elegant berry-topped cake created for a special celebration"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-cocoa via-transparent to-transparent lg:from-cocoa/70"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/20 bg-cream/94 p-4 text-cocoa shadow-xl backdrop-blur sm:left-auto sm:right-6 sm:max-w-[240px]">
                <Heart className="size-5 fill-berry text-berry" aria-hidden="true" />
                <p className="mt-2 font-display text-xl font-semibold leading-snug">
                  Handmade details make the sweetest memories.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pb-18 sm:pb-22 lg:pb-26">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-petal/35 bg-gradient-to-br from-blush via-cream to-cream-deep p-7 sm:p-10 lg:p-14">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border-[34px] border-petal/15"
            aria-hidden="true"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-berry px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Sweet offer · Save 10%
              </span>
              <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-cocoa sm:text-5xl">
                The <span className="italic text-berry">Celebration Bundle</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-cocoa-light">
                Pair any signature cake with a box of six cupcakes and save 10%
                on the bundle. It is an easy way to make birthdays, engagements
                and family gatherings feel a little more special.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {bundleItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cocoa/10 bg-white/70 px-3.5 py-2 text-xs font-bold text-cocoa"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/order" className="btn-primary">
                  Build my bundle
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-cocoa-light">
                Mention “Celebration Bundle” when you send your order request.
                Advance notice is appreciated for custom designs.
              </p>
            </div>

            <div className="relative mx-auto h-[390px] w-full max-w-[470px]">
              <div className="absolute left-0 top-4 h-[300px] w-[68%] overflow-hidden rounded-[2rem] border-[6px] border-white bg-blush shadow-[0_28px_55px_-28px_rgba(66,33,26,0.55)] sm:h-[330px]">
                <Image
                  src="/images/category-cakes.jpg"
                  alt="Glossy celebration cake from the Sugar Petal bundle"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[260px] w-[58%] overflow-hidden rounded-[2rem] border-[6px] border-white bg-blush shadow-[0_28px_55px_-25px_rgba(66,33,26,0.62)] sm:h-[290px]">
                <Image
                  src="/images/category-cupcakes.jpg"
                  alt="Box of six vanilla celebration cupcakes"
                  fill
                  sizes="(max-width: 1024px) 50vw, 26vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-[3%] top-[46%] flex size-24 rotate-[-8deg] items-center justify-center rounded-full bg-cocoa text-center text-cream shadow-xl sm:size-28">
                <span>
                  <span className="block font-display text-3xl font-bold leading-none text-petal">
                    10%
                  </span>
                  <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.15em]">
                    Bundle saving
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
