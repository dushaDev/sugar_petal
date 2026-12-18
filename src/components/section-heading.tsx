import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <span className={`eyebrow ${centered ? "justify-center" : ""}`}>
        <Sparkles className="size-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-cocoa sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-cocoa-light sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
