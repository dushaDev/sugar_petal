"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Phone, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-cocoa text-cream">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 py-2 text-[10px] font-semibold tracking-wide sm:text-xs">
          <p className="flex items-center gap-2">
            <Sparkles className="size-3.5 text-petal" aria-hidden="true" />
            <span>Freshly baked to order in {siteConfig.shortLocation}</span>
          </p>
          <a
            href={siteConfig.phoneHref}
            className="hidden items-center gap-2 transition-colors hover:text-petal sm:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-cocoa/10 bg-cream/90 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between gap-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
            onClick={() => setMenuOpen(false)}
            aria-label="Sugar Petal home"
          >
            <span className="relative flex size-12 shrink-0 overflow-hidden rounded-full border-2 border-petal/50 bg-white shadow-[0_8px_20px_-10px_rgba(66,33,26,0.55)]">
              <Image
                src={siteConfig.logoImage}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-[1.65rem] font-bold leading-none tracking-[-0.03em] text-cocoa">
                Sugar <span className="text-berry">Petal</span>
              </span>
              <span className="mt-1 hidden text-[8px] font-extrabold uppercase tracking-[0.2em] text-cocoa-light sm:block">
                Cakes · Cupcakes · Cookies
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                    active
                      ? "bg-blush text-berry"
                      : "text-cocoa/75 hover:bg-white/70 hover:text-cocoa"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/order" className="btn-primary px-5 py-3">
              Order Now
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-cocoa/10 bg-white/75 text-cocoa transition-colors hover:bg-blush lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen ? (
          <div
            id="mobile-navigation"
            className="border-t border-cocoa/10 bg-cream px-5 pb-6 pt-3 shadow-[0_22px_40px_-24px_rgba(66,33,26,0.45)] lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-base font-bold ${
                      active ? "bg-blush text-berry" : "text-cocoa"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/order"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-3 w-full"
              >
                Order Now
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="mt-3 flex items-center justify-center gap-2 py-2 text-sm font-bold text-cocoa-light"
              >
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
