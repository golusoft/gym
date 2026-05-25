"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Wifi,
  Droplets,
  Lock,
  HeartPulse,
  Wind,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { FACILITIES } from "@/lib/constants";

const AMENITIES = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Droplets, label: "RO Water Purifier" },
  { icon: Lock, label: "Secure Lockers" },
  { icon: HeartPulse, label: "Recovery Zone" },
  { icon: Wind, label: "Fully Air-Cooled" },
];


export function Facilities() {
  return (
    <section id="facilities" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -bottom-32 right-0 -z-10 size-[600px] rounded-full bg-[var(--color-neon-red)]/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Immersive Gym Facilities"
          title="Built For"
          highlight="Champions"
          subtitle="Every square foot is engineered for performance. International-grade equipment in a clean, motivating, world-class environment."
          variant="fire"
        />

        {/* Bento-style asymmetric grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[200px] sm:auto-rows-[220px]">
          {FACILITIES.map((f, i) => {
            const span = LAYOUT[i] ?? "lg:col-span-4 lg:row-span-1";
            return (
              <Reveal
                key={f.title}
                delay={(i % 3) * 0.06}
                className={`${span}`}
              >
                <FacilityTile title={f.title} desc={f.desc} image={f.image} />
              </Reveal>
            );
          })}
        </div>

        {/* Amenity strip */}
        <Reveal delay={0.1} className="mt-10 glass-dark rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {AMENITIES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 text-sm text-white/80"
              >
                <Icon className="size-4 text-[var(--color-neon-red)]" />
                {label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}


// Layout: 6 facilities arranged in a bento grid on lg
const LAYOUT = [
  "lg:col-span-7 lg:row-span-2", // imported strength: hero tile
  "lg:col-span-5 lg:row-span-1",
  "lg:col-span-5 lg:row-span-1",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4 lg:row-span-1",
  "lg:col-span-4 lg:row-span-1",
];

function FacilityTile({
  title,
  desc,
  image,
}: {
  title: string;
  desc: string;
  image: string;
}) {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="group relative h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0c]"
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover scale-105 group-hover:scale-115 transition-transform duration-[1300ms] ease-out brightness-[0.6] group-hover:brightness-90"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-neon-red)]/0 to-[var(--color-neon-blue)]/0 group-hover:from-[var(--color-neon-red)]/15 group-hover:to-[var(--color-neon-blue)]/10 mix-blend-screen transition duration-700" />

      {/* Neon corner ticks */}
      <span className="absolute top-3 left-3 size-3 border-t border-l border-[var(--color-neon-red)]" />
      <span className="absolute top-3 right-3 size-3 border-t border-r border-[var(--color-neon-blue)]" />
      <span className="absolute bottom-3 left-3 size-3 border-b border-l border-[var(--color-neon-blue)]" />
      <span className="absolute bottom-3 right-3 size-3 border-b border-r border-[var(--color-neon-red)]" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white leading-tight">
              {title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-white/65 line-clamp-2 max-w-md">{desc}</p>
          </div>
          <span className="size-9 grid place-items-center rounded-full glass-dark text-white/80 group-hover:bg-[var(--color-neon-red)] group-hover:text-white transition shrink-0">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
