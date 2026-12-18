import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { OrderForm } from "@/components/order-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order Now",
  description:
    "Request cakes, cupcakes and cookies from Sugar Petal. Choose your category, flavour, quantity, required date and special design preferences.",
};

type OrderPageProps = {
  searchParams: Promise<{ product?: string | string[] }>;
};

const orderingTips = [
  "Choose the product category and item you love.",
  "Add your flavour, quantity and required date.",
  "Share any theme, colour or message preferences.",
  "Send your request through WhatsApp or email for confirmation.",
];

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Complete the order form on this page and review your request. Then send it to us through WhatsApp or email. We will reply to confirm availability, final pricing and pickup or delivery details.",
  },
  {
    question: "How far in advance should I order?",
    answer:
      "For custom cakes, wedding cakes and larger orders, placing your order a few days ahead is ideal. Smaller orders may sometimes be possible with shorter notice, so message us and we will let you know what we can arrange.",
  },
  {
    question: "Can I request a custom flavour or design?",
    answer:
      "Yes. Select Customized Cakes, Customized Cupcakes or Assorted Cookies where relevant, then describe your theme, colours, message and any inspiration in the design preferences box.",
  },
  {
    question: "Do you offer delivery?",
    answer:
      "Delivery availability depends on your location around Kottugodella and Nalanda. Select Delivery in the form and include your address. We will confirm whether delivery is available and any delivery charge before finalising the order.",
  },
  {
    question: "How does payment work?",
    answer:
      "No payment is taken on this website. After we review your request, we will confirm the final price and the available payment arrangements with you directly.",
  },
  {
    question: "Can I order the Celebration Bundle?",
    answer:
      "Yes. Add “Celebration Bundle” to your design preferences and tell us which cake and cupcake flavours you would like. We will confirm the bundle price and availability when we reply.",
  },
];

function OrderFormFallback() {
  return (
    <div className="rounded-[2rem] border border-cocoa/10 bg-white/80 p-8" aria-label="Loading order form">
      <div className="h-8 w-1/2 animate-pulse rounded-full bg-blush" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item}>
            <div className="h-4 w-1/3 animate-pulse rounded-full bg-blush" />
            <div className="mt-3 h-12 animate-pulse rounded-2xl bg-blush/70" />
          </div>
        ))}
      </div>
      <div className="mt-8 h-40 animate-pulse rounded-2xl bg-blush/70" />
    </div>
  );
}

async function OrderFormContent({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const requestedProduct = Array.isArray(params.product)
    ? params.product[0]
    : params.product;

  return <OrderForm initialProductSlug={requestedProduct ?? null} />;
}

export default function OrderPage({ searchParams }: OrderPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Order Now"
        title={
          <>
            Let&apos;s make your celebration <span className="italic text-berry">sweeter.</span>
          </>
        }
        description="Tell us what you would like and when you need it. We will prepare your order request so you can send it directly to Sugar Petal through WhatsApp or email."
      >
        <div className="flex flex-wrap justify-center gap-2 text-xs font-bold text-cocoa">
          <span className="rounded-full border border-berry/15 bg-white/65 px-4 py-2">Cakes</span>
          <span className="rounded-full border border-berry/15 bg-white/65 px-4 py-2">Cupcakes</span>
          <span className="rounded-full border border-berry/15 bg-white/65 px-4 py-2">Cookies</span>
          <span className="rounded-full border border-berry/15 bg-white/65 px-4 py-2">Custom designs</span>
        </div>
      </PageHero>

      <section className="border-b border-cocoa/5 bg-white/55 py-14 sm:py-18 lg:py-20">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <Suspense fallback={<OrderFormFallback />}>
            <OrderFormContent searchParams={searchParams} />
          </Suspense>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-[2rem] border border-cocoa/10 bg-cream/90 p-7 shadow-[0_24px_55px_-46px_rgba(66,33,26,0.5)]">
              <span className="eyebrow">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Before you send
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-cocoa">
                Your order, made easy
              </h2>
              <ul className="mt-6 space-y-4">
                {orderingTips.map((tip, index) => (
                  <li key={tip} className="flex gap-3 text-sm leading-6 text-cocoa">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blush text-[10px] font-extrabold text-berry">
                      {index + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3 rounded-2xl border border-petal/25 bg-blush/60 p-4">
                <Check className="mt-0.5 size-4 shrink-0 text-berry" aria-hidden="true" />
                <p className="text-xs leading-5 text-cocoa">
                  Prices on the menu are starting prices. We confirm the final
                  total based on size, design and delivery before accepting your
                  order.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-cocoa p-7 text-cream shadow-[0_28px_65px_-45px_rgba(66,33,26,0.75)]">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-petal">
                Prefer to talk?
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight">
                We are happy to help with your order.
              </h2>
              <div className="mt-6 space-y-3">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-white/5 px-4 py-3 text-sm font-bold transition-colors hover:border-petal hover:bg-white/10"
                >
                  <MessageCircle className="size-4 text-petal" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-white/5 px-4 py-3 text-sm font-bold transition-colors hover:border-petal hover:bg-white/10"
                >
                  <Phone className="size-4 text-petal" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-white/5 px-4 py-3 text-sm font-bold transition-colors hover:border-petal hover:bg-white/10"
                >
                  <Mail className="size-4 shrink-0 text-petal" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-shell py-18 sm:py-22 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading
            eyebrow="Ordering questions"
            title={
              <>
                Good to know before you <span className="italic text-berry">order.</span>
              </>
            }
            description="A few quick answers about custom bakes, delivery, timing and confirmation."
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[1.5rem] border border-cocoa/10 bg-white/75 px-5 py-1 open:border-petal/40 open:bg-white sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-extrabold text-cocoa sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush text-berry transition-transform group-open:rotate-180">
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-sm leading-7 text-cocoa-light">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
