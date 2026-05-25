"use client";

import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "center" | "left";
  variant?: "fire" | "ice" | "steel";
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  variant = "fire",
}: Props) {
  const grad =
    variant === "fire"
      ? "text-gradient-fire"
      : variant === "ice"
      ? "text-gradient-ice"
      : "text-gradient-steel";

  return (
    <div className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      {eyebrow && (
        <Reveal>
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs uppercase tracking-[0.25em] text-white/80 mb-5 ${
              align === "center" ? "" : ""
            }`}
          >
            <span className="size-1.5 rounded-full bg-[var(--color-neon-red)] animate-[pulse-slow_2s_ease-in-out_infinite]" />
            {eyebrow}
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95] uppercase">
          <span className="text-white">{title} </span>
          {highlight && <span className={grad}>{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
