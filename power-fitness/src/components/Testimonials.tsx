"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  const [i, setI] = useState(0);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black via-[#08080b] to-black"
      />
      <div
        aria-hidden
        className="absolute -top-32 left-0 -z-10 size-[600px] rounded-full bg-[var(--color-neon-red)]/10 blur-[140px]"
      />


      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Members. Family. Champions."
          title="Real People."
          highlight="Real Power."
          subtitle="Five-star stories from the men and women rebuilding themselves at Power Fitness, Sheikhpura."
          variant="fire"
        />

        <Reveal className="mt-16 relative">
          <div className="relative grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured testimonial */}
            <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-white/10 glass-dark min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover brightness-[0.45]"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/50 to-transparent" />

              <div className="relative z-10 p-8 sm:p-12 flex flex-col justify-end h-full min-h-[420px]">
                <Quote className="size-10 text-[var(--color-neon-red)] opacity-80" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mt-3 flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, k) => (
                        <Star
                          key={k}
                          className="size-4 fill-[var(--color-neon-yellow)] text-[var(--color-neon-yellow)]"
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-xl sm:text-2xl text-white/95 max-w-2xl leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>

                    <div className="mt-6 flex items-center gap-3">
                      <div className="size-12 rounded-full overflow-hidden border-2 border-[var(--color-neon-red)]/50 relative">
                        <Image src={t.image} alt={t.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-display text-xl uppercase tracking-wide text-white">
                          {t.name}
                        </div>
                        <div className="text-xs uppercase tracking-[0.25em] text-[var(--color-neon-red-2)]">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Side cards */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {TESTIMONIALS.map((tm, idx) => (
                <button
                  key={tm.name}
                  onClick={() => setI(idx)}
                  className={`relative text-left rounded-2xl p-3.5 border transition group overflow-hidden ${
                    idx === i
                      ? "border-[var(--color-neon-red)]/60 bg-[var(--color-neon-red)]/8"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full overflow-hidden relative shrink-0">
                      <Image src={tm.image} alt={tm.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-white truncate">{tm.name}</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/55 truncate">
                        {tm.role}
                      </div>
                    </div>
                  </div>
                  {idx === i && (
                    <motion.span
                      layoutId="testi-indicator"
                      className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[var(--color-neon-red)] to-[var(--color-neon-blue)] rounded-r-full"
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>


          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-1 rounded-full transition-all ${
                    idx === i
                      ? "w-10 bg-[var(--color-neon-red)] shadow-[0_0_12px_-2px_var(--color-neon-red)]"
                      : "w-3 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                aria-label="Previous"
                className="size-10 grid place-items-center rounded-full glass-dark hover:bg-white/10 text-white"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={() => setI((p) => (p + 1) % TESTIMONIALS.length)}
                aria-label="Next"
                className="size-10 grid place-items-center rounded-full glass-dark hover:bg-white/10 text-white"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Marquee of brand stats */}
        <Reveal delay={0.1} className="mt-14 overflow-hidden border-y border-white/10 py-6">
          <div className="flex gap-12 animate-[marquee_38s_linear_infinite] whitespace-nowrap text-white/45 text-sm uppercase tracking-[0.3em]">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12 shrink-0">
                <span className="text-[var(--color-neon-red-2)]">★</span>
                <span>Rated 4.9 / 5 by 318 members</span>
                <span className="text-[var(--color-neon-blue)]">★</span>
                <span>480+ Real Transformations</span>
                <span className="text-[var(--color-neon-red-2)]">★</span>
                <span>Sheikhpura&apos;s #1 Fitness Studio</span>
                <span className="text-[var(--color-neon-blue)]">★</span>
                <span>Imported International Equipment</span>
                <span className="text-[var(--color-neon-red-2)]">★</span>
                <span>Certified Coaches On Floor 24/7</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
