import Image from "next/image";
import { Check, Heart, MessageCircle } from "lucide-react";
import { FacebookIcon } from "@/components/facebook-icon";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

const socialPoints = [
  "Local service in Kottugodella, Nalanda",
  "Cakes, cupcakes and cookies made to order",
  "Message us directly for questions and orders",
];

export function SocialSection() {
  return (
    <section className="border-y border-cocoa/5 bg-white/60 py-18 sm:py-22 lg:py-26">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-[0.93fr_1.07fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="From our Facebook page"
            title={
              <>
                A peek inside the <span className="italic text-berry">Sugar Petal</span> kitchen.
              </>
            }
            description="Follow Sugar Petal Cakes on Facebook to see fresh bakes, new ideas and little updates from our kitchen in Kottugodella, Nalanda."
          />

          <div className="mt-7 space-y-3 text-sm font-semibold text-cocoa">
            {socialPoints.map((point) => (
              <p key={point} className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <FacebookIcon className="size-4" />
              Visit our Facebook
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] pb-4">
          <div
            className="absolute -inset-5 rounded-[3rem] bg-blush/70"
            aria-hidden="true"
          />
          <div className="relative rotate-[1.5deg] overflow-hidden rounded-[1.8rem] border-[7px] border-white bg-white shadow-[0_28px_60px_-30px_rgba(66,33,26,0.5)]">
            <Image
              src={siteConfig.coverImage}
              alt="Sugar Petal Cakes Facebook cover photo with cakes, cupcakes and cookies"
              width={1600}
              height={600}
              sizes="(max-width: 1024px) 92vw, 45vw"
              className="h-auto w-full"
            />
          </div>
          <div className="relative z-10 mx-auto -mt-14 w-[56%] max-w-[285px] rotate-[-2deg] overflow-hidden rounded-[2.1rem] border-[7px] border-cocoa bg-cocoa shadow-[0_35px_70px_-26px_rgba(66,33,26,0.7)]">
            <div className="flex h-6 items-center justify-center bg-cocoa">
              <span className="h-1.5 w-12 rounded-full bg-white/20" aria-hidden="true" />
            </div>
            <Image
              src={siteConfig.facebookScreenshot}
              alt="Sugar Petal Cakes Facebook page showing the bakery location, phone number, and email"
              width={714}
              height={1599}
              sizes="(max-width: 1024px) 52vw, 25vw"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -right-2 bottom-16 z-20 hidden rotate-[5deg] rounded-2xl border border-white/60 bg-cream/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
            <span className="flex items-center gap-2 text-xs font-extrabold text-cocoa">
              <Heart className="size-4 fill-berry text-berry" aria-hidden="true" />
              See what is fresh today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
