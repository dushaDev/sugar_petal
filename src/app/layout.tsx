import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugarpetal.lk"),
  title: {
    default: "Sugar Petal | Cakes, Cupcakes & Cookies in Nalanda",
    template: "%s | Sugar Petal",
  },
  description: siteConfig.description,
  keywords: [
    "Sugar Petal",
    "cake delivery Nalanda",
    "birthday cakes Nalanda",
    "wedding cakes Sri Lanka",
    "cupcakes Nalanda",
    "cookies Nalanda",
  ],
  openGraph: {
    title: "Sugar Petal | Sweet Moments, Freshly Baked.",
    description: siteConfig.description,
    type: "website",
    locale: "en_LK",
    siteName: "Sugar Petal",
    images: [
      {
        url: "/cover.jpeg",
        width: 1600,
        height: 600,
        alt: "Sugar Petal cakes, cupcakes and cookies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugar Petal | Sweet Moments, Freshly Baked.",
    description: siteConfig.description,
    images: ["/cover.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
