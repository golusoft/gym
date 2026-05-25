"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeftRight, Quote, Trophy, TrendingDown, TrendingUp } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { TRANSFORMATIONS } from "@/lib/constants";

export function Transformations() {
  return (
    <section
      id="transformations"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black via-[#08070a] to-black"
      />
      <div
        aria-hidden
        className="absolute -top-32 right-0 -z-10 size-[500px] rounded-full bg-[var(--color-neon-red)]/20 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Real Bodies. Real Stories."
          title="Body"
          highlight="Transformations"
          subtitle="Move the slider. Watch what happens when discipline meets the right system."
          variant="fire"
        />

        {/* Stats strip */}
        <Reveal className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <StatChip icon={<Trophy className="size-5" />} value={480} suffix="+" label="Transformations" />
          <StatChip icon={<TrendingDown className="size-5" />} value={6800} suffix=" kg" label="Total Fat Lost" />
          <StatChip icon={<TrendingUp className="size-5" />} value={2400} suffix=" kg" label="Muscle Gained" />
          <StatChip icon={<ArrowLeftRight className="size-5" />} value={92} suffix="%" label="Goal Hit Rate" />
        </Reveal>

        {/* Featured comparison slider */}
        <Reveal delay={0.1} className="mt-12">
          <BeforeAfter />
        </Reveal>

        {/* Member journey cards */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRANSFORMATIONS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <article className="group relative rounded-3xl overflow-hidden glass-dark h-[420px]">
                <Image
                  src={t.image}
                  alt={`${t.name} transformation`}
                  fill
                  className="object-cover scale-105 group-hover:scale-115 transition-transform duration-[1200ms] ease-out brightness-90 group-hover:brightness-100"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* gradient veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-neon-red)]/0 to-[var(--color-neon-red)]/0 group-hover:from-[var(--color-neon-red)]/20 transition duration-700" />

                {/* badge */}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] bg-[var(--color-neon-red)]/15 text-[var(--color-neon-red-2)] border border-[var(--color-neon-red)]/40">
                  {t.label}
                </span>
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] glass-dark text-white/80">
                  {t.months} mo
                </span>

                {/* Body */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-white/50">Before</span>
                    <span className="font-display text-xl text-white/85">{t.before}</span>
                    <span className="text-white/40">→</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-neon-red-2)]">
                      After
                    </span>
                    <span className="font-display text-xl text-gradient-fire">{t.after}</span>
                  </div>
                  <div className="font-display text-3xl uppercase tracking-wide text-white">
                    {t.name}
                  </div>
                  <div className="mt-1 text-xs text-white/55">
                    Power Fitness Member • Real result
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Testimonial quote highlight */}
        <Reveal delay={0.2} className="mt-16 max-w-3xl mx-auto text-center">
          <Quote className="size-10 mx-auto text-[var(--color-neon-red)] opacity-70" />
          <p className="mt-5 font-display text-2xl sm:text-3xl uppercase leading-tight text-white/90">
            <span className="text-gradient-steel">
              &ldquo;The system works because the system is real. No magic. Just structure, sweat
              and a coach who refuses to let you quit.&rdquo;
            </span>
          </p>
          <div className="mt-3 text-xs uppercase tracking-[0.3em] text-white/50">
            — Power Fitness Members
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ----------------- Sub-components -----------------

function StatChip({
  icon,
  value,
  suffix,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="glass-dark rounded-2xl p-4 sm:p-5 flex items-center gap-4">
      <div className="size-11 grid place-items-center rounded-xl bg-[var(--color-neon-red)]/15 text-[var(--color-neon-red)]">
        {icon}
      </div>
      <div>
        <div className="font-display text-3xl text-white inline-flex items-baseline">
          <AnimatedCounter to={value} />
          <span className="text-[var(--color-neon-red)]">{suffix}</span>
        </div>
        <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/55">
          {label}
        </div>
      </div>
    </div>
  );
}

function BeforeAfter() {
  const [pct, setPct] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(0, Math.min(100, next)));
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/10 glass-dark">
      <div className="grid lg:grid-cols-12">
        {/* Slider */}
        <div className="lg:col-span-8 relative">
          <div
            ref={containerRef}
            onMouseDown={(e) => {
              dragging.current = true;
              updateFromClientX(e.clientX);
            }}
            onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchStart={(e) => {
              dragging.current = true;
              updateFromClientX(e.touches[0].clientX);
            }}
            onTouchMove={(e) => dragging.current && updateFromClientX(e.touches[0].clientX)}
            onTouchEnd={() => (dragging.current = false)}
            className="relative aspect-[4/3] sm:aspect-[16/10] cursor-ew-resize select-none"
          >
            {/* AFTER (background, full image) */}
            <Image
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1600&q=80"
              alt="After transformation"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <span className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] bg-[var(--color-neon-red)] text-white shadow-[0_0_24px_-4px_rgba(255,0,51,0.7)]">
              After
            </span>

            {/* BEFORE (clipped from left) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${pct}%` }}
            >
              <Image
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80"
                alt="Before transformation"
                fill
                className="object-cover saturate-[0.6] contrast-95"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] bg-white/90 text-black">
                Before
              </span>
            </div>

            {/* Divider handle */}
            <div
              className="absolute top-0 bottom-0 z-10 -translate-x-1/2 pointer-events-none"
              style={{ left: `${pct}%` }}
            >
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-[var(--color-neon-red)] via-white to-[var(--color-neon-blue)] shadow-[0_0_16px_2px_rgba(255,0,51,0.6)]" />
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-12 rounded-full bg-white text-black grid place-items-center shadow-[0_0_30px_-2px_rgba(255,255,255,0.7)]"
              >
                <ArrowLeftRight className="size-5" />
              </motion.div>
            </div>

            {/* Hidden range for accessibility */}
            <input
              type="range"
              min={0}
              max={100}
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
              className="absolute inset-x-0 bottom-2 mx-6 z-20 lg:hidden"
              aria-label="Transformation slider"
            />
          </div>
        </div>

        {/* Info panel */}
        <div className="lg:col-span-4 p-7 sm:p-8 flex flex-col justify-center bg-gradient-to-br from-black to-[#0a0a0c]">
          <div className="text-xs uppercase tracking-[0.3em] text-white/55">Featured Story</div>
          <h3 className="mt-3 font-display text-4xl uppercase leading-tight text-white">
            Rohan&apos;s <span className="text-gradient-fire">5 Month</span> Reset
          </h3>
          <p className="mt-3 text-white/65">
            From 92 kg and unhealthy habits to 74 kg, lifting twice his body weight, and a daily
            energy he hadn&apos;t felt in years. Built at Power Fitness Gym, Sheikhpura.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <StatBlock label="Weight Lost" value="-18 kg" />
            <StatBlock label="Body Fat" value="-14%" />
            <StatBlock label="Bench Press" value="+45 kg" />
          </div>

          <div className="mt-6 text-[11px] uppercase tracking-[0.25em] text-white/50">
            Drag the bar to compare
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl p-3 bg-white/5 border border-white/10">
      <div className="font-display text-xl text-gradient-fire">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">{label}</div>
    </div>
  );
}
