import Link from "next/link";
import {
  ArrowRight,
  CakeSlice,
  Flower2,
  Heart,
  Phone,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

const steps = [
  {
    number: "01",
    icon: CakeSlice,
    title: "Choose your treat",
    text: "Pick a cake, cupcake box or cookie box from our menu, or tell us what you have in mind.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Make it yours",
    text: "Select your flavour, quantity, date and any special design details for your celebration.",
  },
  {
    number: "03",
    icon: Heart,
    title: "We bake with love",
    text: "We confirm your order, prepare it fresh and arrange pickup or delivery with you.",
  },
];

export function ProcessCtaSection() {
  return (
    <>
      <section className="container-shell py-18 sm:py-22 lg:py-26">
        <SectionHeading
          align="center"
          eyebrow="How ordering works"
          title={
            <>
              Simple from first idea to <span className="italic text-berry">first bite.</span>
            </>
          }
          description="No complicated checkout. Tell us what you would like, and we will confirm the details with you personally."
        />

        <div className="relative mt-12 grid gap-6 lg:grid-cols-3">
          <div
            className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-petal/45 lg:block"
            aria-hidden="true"
          />
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-[2rem] border border-cocoa/10 bg-white/75 p-7 text-center shadow-[0_24px_60px_-45px_rgba(66,33,26,0.5)]"
              >
                <div className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-blush text-berry ring-8 ring-cream">
                  <Icon className="size-8" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-cocoa text-[10px] font-extrabold text-cream">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-cocoa">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-cocoa-light">{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-shell pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-berry px-6 py-14 text-center text-cream shadow-[0_35px_80px_-40px_rgba(163,63,93,0.8)] sm:px-12 sm:py-18">
          <div
            className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full border-[38px] border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-cocoa/20 blur-2xl"
            aria-hidden="true"
          />
          <Flower2
            className="pointer-events-none absolute right-[9%] top-8 size-20 rotate-12 text-cream/15 sm:size-28"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow justify-center text-cream/85">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Let us bake something special
            </span>
            <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Have a sweet moment <span className="italic text-petal">in mind?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-cream/80">
              Tell us the occasion, your favourite flavours and the date. We will
              help you turn it into something delicious.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-extrabold text-cocoa shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal"
              >
                Order Now
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 text-sm font-extrabold text-cream transition-colors hover:border-cream hover:bg-cream/10"
              >
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
