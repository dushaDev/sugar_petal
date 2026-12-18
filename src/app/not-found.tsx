import Link from "next/link";
import { ArrowLeft, Flower2, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-blush/60">
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-petal/20 blur-3xl"
        aria-hidden="true"
      />
      <Flower2
        className="pointer-events-none absolute -right-8 top-8 size-56 rotate-12 text-petal/20"
        strokeWidth={1}
        aria-hidden="true"
      />
      <div className="container-shell relative flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow justify-center">
          <Sparkles className="size-3.5" aria-hidden="true" />
          404 · Page not found
        </span>
        <p className="mt-6 font-display text-7xl font-semibold italic leading-none text-petal sm:text-8xl">
          Oops!
        </p>
        <h1 className="mt-4 max-w-2xl text-balance font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-cocoa sm:text-5xl">
          This page seems to have been eaten.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-cocoa-light">
          The page you are looking for could not be found, but there are still
          plenty of sweet things waiting for you.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
