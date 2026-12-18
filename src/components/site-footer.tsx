import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FacebookIcon } from "@/components/facebook-icon";
import { siteConfig } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/order", label: "Order Now" },
];

const treatLinks = [
  { href: "/products#cakes", label: "Cakes" },
  { href: "/products#cupcakes", label: "Cupcakes" },
  { href: "/products#cookies", label: "Cookies" },
  { href: "/order", label: "Custom Orders" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-cocoa text-cream">
      <div
        className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-petal/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-berry/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-shell relative py-14 lg:py-18">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative flex size-16 overflow-hidden rounded-full border-2 border-petal/60 bg-white shadow-lg">
                <Image
                  src={siteConfig.logoImage}
                  alt="Sugar Petal logo"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-display text-3xl font-bold leading-none">
                  Sugar Petal
                </span>
                <span className="mt-1.5 block text-[9px] font-extrabold uppercase tracking-[0.22em] text-petal">
                  Cakes · Cupcakes · Cookies
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-cream/70">
              Handcrafted treats made fresh to order for birthdays, weddings and
              every sweet moment in between.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-cream/15 bg-white/5 text-cream transition-colors hover:border-petal hover:bg-petal hover:text-cocoa"
                aria-label="Find Sugar Petal Cakes on Facebook"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-cream/15 bg-white/5 text-cream transition-colors hover:border-petal hover:bg-petal hover:text-cocoa"
                aria-label="Chat with Sugar Petal on WhatsApp"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex size-10 items-center justify-center rounded-full border border-cream/15 bg-white/5 text-cream transition-colors hover:border-petal hover:bg-petal hover:text-cocoa"
                aria-label="Email Sugar Petal"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-petal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold">Our Treats</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {treatLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-petal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold">Get in Touch</h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-petal" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="flex gap-3 transition-colors hover:text-petal">
                  <Phone className="mt-0.5 size-4 shrink-0 text-petal" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex gap-3 break-all transition-colors hover:text-petal"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-petal" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 fill-petal text-petal" aria-hidden="true" /> in Nalanda
          </p>
        </div>
      </div>
    </footer>
  );
}
