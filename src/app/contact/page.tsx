import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FacebookIcon } from "@/components/facebook-icon";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sugar Petal in Kottugodella, Nalanda by phone, WhatsApp or email for cake, cupcake and cookie enquiries.",
};

const contactCards = [
  {
    icon: Phone,
    label: "Call us",
    value: siteConfig.phoneDisplay,
    text: "Speak with us directly about your order or celebration idea.",
    href: siteConfig.phoneHref,
    action: "Call now",
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with Sugar Petal",
    text: "Send product photos, design ideas and order details in a message.",
    href: siteConfig.whatsappHref,
    action: "Start a chat",
    external: true,
  },
  {
    icon: Mail,
    label: "Email us",
    value: siteConfig.email,
    text: "Great for detailed enquiries, quotations and custom cake ideas.",
    href: `mailto:${siteConfig.email}`,
    action: "Send an email",
    external: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.shortLocation,
    text: "Find us in Kottugodella, Nalanda, Sri Lanka. Directions open in Google Maps.",
    href: siteConfig.mapsUrl,
    action: "Get directions",
    external: true,
  },
];

const helpfulDetails = [
  "The occasion and date you are planning for",
  "Product type, flavour and quantity",
  "Any colours, theme or design inspiration",
  "Whether you prefer pickup or delivery",
];

const facebookDetails = [
  { icon: MapPin, text: "Kottugodella, Nalanda" },
  { icon: Phone, text: siteConfig.phoneDisplay },
  { icon: Mail, text: siteConfig.email },
  { icon: Check, text: "Cakes · Cupcakes · Cookies" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s talk about something <span className="italic text-berry">sweet.</span>
          </>
        }
        description="Have a question, a special design in mind or need help choosing the right treat? Reach out through the contact method that suits you best."
      />

      <section className="container-shell py-14 sm:py-18 lg:py-20">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer" : undefined}
                className="group flex min-w-0 flex-col rounded-[2rem] border border-cocoa/10 bg-white/75 p-6 shadow-[0_24px_55px_-46px_rgba(66,33,26,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-petal/50 hover:shadow-[0_28px_55px_-35px_rgba(66,33,26,0.42)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-blush text-berry transition-colors group-hover:bg-berry group-hover:text-cream">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="size-4 text-cocoa-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-berry" aria-hidden="true" />
                </div>
                <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.18em] text-berry">
                  {card.label}
                </p>
                <h2
                  className={`mt-2 font-display font-semibold leading-tight text-cocoa ${
                    card.label === "Email us"
                      ? "break-all text-[1.1rem] xl:text-[1rem] 2xl:text-[1.15rem]"
                      : "break-words text-[1.45rem]"
                  }`}
                >
                  {card.value}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-cocoa-light">{card.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-berry">
                  {card.action}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="border-y border-cocoa/5 bg-white/55 py-18 sm:py-22">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title={
                <>
                  Tell us what you have <span className="italic text-berry">in mind.</span>
                </>
              }
              description="Fill in the form and we will turn your details into a ready-to-send message for WhatsApp or email."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] border border-cocoa/10 bg-white shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)]">
              <div className="flex items-center justify-between gap-4 border-b border-cocoa/8 px-6 py-5">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-berry">
                    Find our kitchen
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-cocoa">
                    {siteConfig.location}
                  </h2>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
              </div>
              <iframe
                title="Map showing Kottugodella, Nalanda, Sri Lanka"
                src={siteConfig.mapsEmbedUrl}
                width="100%"
                height="330"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
              <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-cocoa-light">
                  Tap below for turn-by-turn directions in Google Maps.
                </p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-berry hover:text-cocoa"
                >
                  Open directions
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] bg-cocoa p-7 text-cream shadow-[0_28px_65px_-45px_rgba(66,33,26,0.75)] sm:p-8">
              <span className="eyebrow text-petal">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Help us reply faster
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
                Details to include in an order enquiry
              </h2>
              <ul className="mt-6 space-y-3.5">
                {helpfulDetails.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-6 text-cream/82">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-petal text-cocoa">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>
              <Link
                href="/order"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-extrabold text-cocoa transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal"
              >
                Use the order form
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell overflow-x-clip py-18 sm:py-22 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px]">
            <div
              className="absolute -inset-5 rotate-[-3deg] rounded-[2.7rem] bg-blush"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2.3rem] border-[8px] border-cocoa bg-cocoa shadow-[0_35px_70px_-30px_rgba(66,33,26,0.65)]">
              <div className="flex h-7 items-center justify-center bg-cocoa">
                <span className="h-1.5 w-14 rounded-full bg-white/20" aria-hidden="true" />
              </div>
              <Image
                src={siteConfig.facebookScreenshot}
                alt="Sugar Petal Cakes Facebook page with location, phone number, and email details"
                width={714}
                height={1599}
                sizes="(max-width: 1024px) 70vw, 300px"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Social media"
              title={
                <>
                  Connect with <span className="italic text-berry">Sugar Petal Cakes</span> on Facebook.
                </>
              }
              description="Our Facebook page is where we share fresh bakes, special ideas and updates. Send us a message there, or use the contact details below."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {facebookDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-2xl border border-cocoa/8 bg-white/70 px-4 py-3.5 text-sm font-bold text-cocoa"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="break-all">{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FacebookIcon className="size-4" />
                Visit our Facebook
              </a>
              <a href={siteConfig.phoneHref} className="btn-secondary">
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
