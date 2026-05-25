"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Flame,
  Zap,
  Activity,
  Timer,
  Heart,
  Sparkles,
  Rocket,
  Trophy,
  Apple,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { PROGRAMS, WHATSAPP_LINK } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Dumbbell,
  Flame,
  Anvil: Dumbbell,
  Zap,
  Activity,
  Timer,
  Heart,
  UserRound: Activity,
  Sparkles,
  Rocket,
  Trophy,
  Apple,
};

export function Programs() {
  return (
    <section id="programs" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 -z-10 size-[700px] rounded-full bg-[var(--color-neon-red)]/10 blur-[160px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Elite Training Programs"
          title="Choose Your"
          highlight="Battlefield"
          subtitle="Twelve world-class training systems. One destination for every goal - from your first push-up to your first stage."
          variant="fire"
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {PROGRAMS.map((p, i) => {
            const Icon = ICONS[p.icon] ?? Dumbbell;
            const isFire = p.accent === "red";
            return (
              <Reveal key={p.title} delay={(i % 4) * 0.06}>
                <ProgramCard
                  title={p.title}
                  desc={p.desc}
                  image={p.image}
                  accent={isFire ? "fire" : "ice"}
                  Icon={Icon}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fire inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm"
          >
            Get a Custom Plan
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ProgramCard({
  title,
  desc,
  image,
  Icon,
  accent,
}: {
  title: string;
  desc: string;
  image: string;
  Icon: LucideIcon;
  accent: "fire" | "ice";
}) {
  const ringColor = accent === "fire" ? "rgba(255,0,51,0.55)" : "rgba(0,229,255,0.55)";
  const glowGrad =
    accent === "fire"
      ? "from-[var(--color-neon-red)]/45 to-transparent"
      : "from-[var(--color-neon-blue)]/45 to-transparent";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative rounded-3xl overflow-hidden bg-[#0a0a0c] border border-white/10 h-[380px]"
    >
      {/* Background image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover scale-105 group-hover:scale-115 transition-transform duration-[1200ms] ease-out brightness-[0.55] group-hover:brightness-[0.75]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />

      {/* gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div
        className={`absolute inset-0 bg-gradient-to-tr ${glowGrad} opacity-0 group-hover:opacity-100 mix-blend-screen transition duration-700`}
      />

      {/* corner ribbon */}
      <span
        className="absolute top-4 left-4 inline-flex items-center justify-center size-11 rounded-2xl glass-dark border border-white/15 shadow-[0_0_24px_-8px_var(--ring)] transition-shadow group-hover:shadow-[0_0_32px_0_var(--ring)]"
        style={{ ["--ring" as never]: ringColor } as React.CSSProperties}
      >
        <Icon
          className={`size-5 ${
            accent === "fire" ? "text-[var(--color-neon-red)]" : "text-[var(--color-neon-blue)]"
          }`}
        />
      </span>

      {/* number badge */}
      <span className="absolute top-4 right-4 font-display text-xs tracking-[0.3em] text-white/40">
        / PROGRAM
      </span>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-3xl uppercase leading-tight tracking-wide text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm text-white/65 line-clamp-2">{desc}</p>

        <div className="mt-4 flex items-center justify-between">
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${
              accent === "fire" ? "text-[var(--color-neon-red-2)]" : "text-[var(--color-neon-blue)]"
            } group-hover:gap-2.5 transition-all`}
          >
            Join Now
            <ArrowUpRight className="size-3.5" />
          </a>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            Coach-led
          </span>
        </div>

        {/* energy bar on hover */}
        <div className="mt-3 h-px w-full bg-white/10 overflow-hidden">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`block h-full origin-left ${
              accent === "fire"
                ? "bg-gradient-to-r from-[var(--color-neon-red)] to-[var(--color-neon-red-2)]"
                : "bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-blue-2)]"
            }`}
          />
        </div>
      </div>

      {/* shine border on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl ring-0 group-hover:ring-1 transition"
        style={{ ["--tw-ring-color" as never]: ringColor } as React.CSSProperties}
      />
    </motion.article>
  );
}
