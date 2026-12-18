import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Flower2,
  Heart,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sugar Petal, our story, our purpose and our commitment to fresh, quality cakes, cupcakes and cookies.",
};

const values = [
  {
    icon: Sparkles,
    title: "Freshness first",
    text: "We bake to order instead of stocking shelves, so your cakes, cupcakes and cookies reach you at their best.",
  },
  {
    icon: Heart,
    title: "Made personal",
    text: "Every celebration is different. We listen to your ideas and add the flavours, colours and details that feel like you.",
  },
  {
    icon: Star,
    title: "Quality in every detail",
    text: "From the first mix to the final finish, we care about taste, texture and presentation in equal measure.",
  },
  {
    icon: MessageCircle,
    title: "Friendly service",
    text: "Ordering should feel easy. We keep communication clear and personal from your first message to pickup or delivery.",
  },
];

const promises = [
  "Freshly prepared after your order is confirmed",
  "Thoughtful recipes and quality ingredients",
  "Custom designs for birthdays, weddings and gifting",
  "Clear, personal communication throughout",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sugar Petal"
        title={
          <>
            A little bakery with a lot of <span className="italic text-berry">heart.</span>
          </>
        }
        description="We are a local bakery in Kottugodella, Nalanda, creating handcrafted cakes, cupcakes and cookies for the moments that matter most to you."
      />

      <section className="container-shell py-16 sm:py-20 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] border-[7px] border-white bg-white shadow-[0_35px_70px_-35px_rgba(66,33,26,0.45)] sm:rounded-[2.5rem] sm:border-[10px]">
          <Image
            src={siteConfig.coverImage}
            alt="Sugar Petal Cakes cover artwork featuring a pink cake, cupcakes, cookies and home delivery"
            width={1600}
            height={600}
            priority
            sizes="(max-width: 1280px) 94vw, 1200px"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-14 grid items-start gap-12 lg:mt-18 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Baked to turn everyday moments into{" "}
                  <span className="italic text-berry">sweet memories.</span>
                </>
              }
            />
            <div className="mt-6 space-y-5 text-base leading-8 text-cocoa-light">
              <p>
                Sugar Petal was created from a love of baking and a belief that
                the sweetest celebrations are the ones made personal. What began
                as a passion for making cakes for family and friends has grown
                into a local bakery serving customers around Kottugodella and
                Nalanda.
              </p>
              <p>
                Today, we bring the same care to every order. Whether it is a
                colourful birthday cake, an elegant wedding centrepiece, a box
                of cupcakes or a batch of cookies for sharing, each treat is
                prepared after your order is confirmed and finished with
                attention to detail.
              </p>
              <p>
                Our purpose is simple: to make beautiful, delicious bakes that
                help our customers celebrate, say thank you and create memories
                around the table.
              </p>
            </div>

            <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-petal/25 bg-blush/65 px-5 py-4">
              <Flower2 className="size-5 text-berry" aria-hidden="true" />
              <span className="font-display text-xl font-semibold italic text-cocoa">
                “Sweet Moments, Freshly Baked.”
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-berry">
                Our promise
              </span>
            </div>
          </div>

          <aside className="rounded-[2.25rem] border border-cocoa/10 bg-white/75 p-7 shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)] sm:p-9">
            <div className="flex items-center gap-4">
              <span className="relative flex size-20 shrink-0 overflow-hidden rounded-full border-2 border-petal/50 bg-white shadow-md">
                <Image
                  src={siteConfig.logoImage}
                  alt="Sugar Petal logo"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <div>
                <span className="eyebrow">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  The Sugar Petal promise
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-cocoa">
                  What you can always expect from us
                </h2>
              </div>
            </div>

            <ul className="mt-7 space-y-4">
              {promises.map((promise) => (
                <li key={promise} className="flex gap-3 text-sm font-semibold leading-6 text-cocoa">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link href="/products" className="btn-primary px-5">
                View products
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/order" className="btn-secondary px-5">
                Order now
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-cocoa/5 bg-blush/55 py-18 sm:py-22 lg:py-24">
        <Flower2
          className="pointer-events-none absolute -left-10 bottom-4 size-52 rotate-12 text-petal/15"
          strokeWidth={1}
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <SectionHeading
            align="center"
            eyebrow="Why we bake"
            title={
              <>
                Our purpose is in every <span className="italic text-berry">detail.</span>
              </>
            }
            description="We want every customer to feel confident choosing Sugar Petal, knowing their order is being made with freshness, care and genuine attention."
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <article
                  key={value.title}
                  className="rounded-[2rem] border border-white/80 bg-cream/90 p-6 shadow-[0_24px_55px_-45px_rgba(66,33,26,0.5)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-blush text-berry">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-semibold text-petal/60">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-cocoa">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-cocoa-light">{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-shell py-18 sm:py-22 lg:py-24">
        <div className="grid items-center gap-10 rounded-[2.5rem] bg-cocoa p-7 text-cream shadow-[0_35px_80px_-48px_rgba(66,33,26,0.8)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
          <div className="relative mx-auto aspect-square w-full max-w-[390px] overflow-hidden rounded-[2.25rem]">
            <Image
              src="/images/cake-custom.jpg"
              alt="Custom floral celebration cake made by Sugar Petal"
              fill
              sizes="(max-width: 1024px) 85vw, 34vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-cocoa/35 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="eyebrow text-petal">
              <Heart className="size-3.5 fill-current" aria-hidden="true" />
              More than a cake
            </span>
            <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Every order is a chance to make someone&apos;s day{" "}
              <span className="italic text-petal">a little brighter.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-cream/75">
              We know you are not just ordering dessert. You are planning a
              surprise, welcoming guests, celebrating a milestone or simply
              saying “I care.” That is why we treat every order as something
              personal.
            </p>
            <p className="mt-4 text-base leading-8 text-cream/75">
              Share your idea with us, and we will help you choose the right
              treat, size and design for your occasion.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-extrabold text-cocoa transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal"
              >
                Start your order
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-extrabold text-cream transition-colors hover:border-petal hover:text-petal"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Ask a question
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
