import type { ReactNode } from "react";
import { Flower2, Sparkles } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-cocoa/5 bg-blush/65">
      <div
        className="pointer-events-none absolute -left-28 -top-32 size-80 rounded-full bg-petal/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 size-96 rounded-full bg-white/65 blur-3xl"
        aria-hidden="true"
      />
      <Flower2
        className="pointer-events-none absolute -right-8 top-8 size-44 rotate-12 text-petal/15 sm:right-12 sm:size-56"
        strokeWidth={1}
        aria-hidden="true"
      />
      <Sparkles
        className="pointer-events-none absolute left-[12%] top-16 size-7 text-gold/50"
        aria-hidden="true"
      />

      <div className="container-shell relative py-16 text-center sm:py-20 lg:py-24">
        <span className="eyebrow justify-center">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="mx-auto mt-5 max-w-4xl text-balance font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-cocoa sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-8 text-cocoa-light sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
