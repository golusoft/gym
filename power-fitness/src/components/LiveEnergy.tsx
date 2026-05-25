"use client";

import { motion } from "framer-motion";
import { Activity, Flame, Radio, Users } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const HOURS = [
  { h: "5 AM", v: 0.45 },
  { h: "6 AM", v: 0.85 },
  { h: "7 AM", v: 0.95 },
  { h: "8 AM", v: 0.7 },
  { h: "10 AM", v: 0.35 },
  { h: "12 PM", v: 0.4 },
  { h: "2 PM", v: 0.3 },
  { h: "4 PM", v: 0.55 },
  { h: "6 PM", v: 0.92 },
  { h: "7 PM", v: 1.0 },
  { h: "8 PM", v: 0.88 },
  { h: "10 PM", v: 0.5 },
];

const LIVE_FEED = [
  { who: "Aman", what: "completed 5x5 Squats", at: "2m" },
  { who: "Priya", what: "burned 420 kcal", at: "5m" },
  { who: "Rohan", what: "hit a new bench PR", at: "7m" },
  { who: "Sneha", what: "finished HIIT class", at: "12m" },
  { who: "Vikash", what: "joined Power Fitness", at: "18m" },
];


export function LiveEnergy() {
  const peak = Math.max(...HOURS.map((h) => h.v));
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 -left-32 -z-10 size-[600px] rounded-full bg-[var(--color-neon-blue)]/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 right-0 -z-10 size-[500px] rounded-full bg-[var(--color-neon-red)]/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Live Fitness Energy"
          title="The Floor Is"
          highlight="Always Alive"
          subtitle="Smart-tracked peak hours, live activity from members and a culture you can feel the moment you walk in."
          variant="ice"
        />

        <div className="mt-16 grid lg:grid-cols-12 gap-6">
          {/* Peak hours chart */}
          <Reveal className="lg:col-span-8 glass-dark rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-red)] to-transparent" />
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white">
                  Peak Hours Today
                </h3>
                <div className="text-xs uppercase tracking-[0.25em] text-white/55 mt-1">
                  Real members. Real energy. Live signal.
                </div>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] bg-emerald-500/10 text-emerald-300 border border-emerald-400/30">
                <span className="size-2 rounded-full bg-emerald-400 animate-[pulse-slow_1.6s_ease-in-out_infinite]" />
                Live
              </span>
            </div>

            <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end h-56 sm:h-64">
              {HOURS.map((h, i) => {
                const isPeak = h.v === peak;
                return (
                  <div key={h.h} className="flex flex-col items-center gap-2 h-full">
                    <div className="relative flex-1 w-full flex items-end">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: h.v }}
                        viewport={{ once: true, margin: "-15% 0px" }}
                        transition={{ duration: 1.1, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "bottom" }}
                        className={`w-full rounded-t-md ${
                          isPeak
                            ? "bg-gradient-to-t from-[var(--color-neon-red)] via-[var(--color-neon-red-2)] to-orange-300 shadow-[0_0_24px_-4px_rgba(255,0,51,0.7)]"
                            : "bg-gradient-to-t from-[var(--color-neon-blue)]/80 to-[var(--color-neon-blue)]/30"
                        }`}
                      />
                      {isPeak && (
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold text-[var(--color-neon-red-2)] whitespace-nowrap">
                          PEAK
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/55">
                      {h.h}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <KpiPill icon={<Users className="size-4" />} label="Live On Floor" value="42" />
              <KpiPill icon={<Flame className="size-4" />} label="Calories Burned" value="84.2k" />
              <KpiPill icon={<Activity className="size-4" />} label="Sets Completed" value="1,287" />
            </div>
          </Reveal>

          {/* Live feed */}
          <Reveal delay={0.1} className="lg:col-span-4 glass-dark rounded-3xl p-6 sm:p-7 relative overflow-hidden">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-blue)] to-transparent" />
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-2xl uppercase tracking-wide text-white">
                Live Activity
              </h3>
              <Radio className="size-5 text-[var(--color-neon-red)] animate-[pulse-slow_2s_ease-in-out_infinite]" />
            </div>
            <ul className="space-y-3">
              {LIVE_FEED.map((f, i) => (
                <motion.li
                  key={f.who + i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10"
                >
                  <span className="size-9 grid place-items-center rounded-full bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] text-white text-xs font-bold">
                    {f.who[0]}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white truncate">
                      <span className="font-semibold">{f.who}</span>{" "}
                      <span className="text-white/65">{f.what}</span>
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40">
                      {f.at} ago
                    </div>
                  </div>
                  <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                </motion.li>
              ))}
            </ul>

            <div className="mt-5 text-[10px] uppercase tracking-[0.3em] text-white/45 text-center">
              Updated every few minutes
            </div>
          </Reveal>
        </div>

        {/* Energy meter */}
        <Reveal delay={0.15} className="mt-6 glass-dark rounded-3xl p-6 sm:p-7 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/55">
                Today&apos;s Gym Energy
              </div>
              <div className="font-display text-3xl text-white mt-1">
                <span className="text-gradient-fire">High Voltage</span>
              </div>
            </div>
            <div className="font-mono text-sm text-white/70">87 / 100</div>
          </div>
          <div className="relative h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "87%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-[var(--color-neon-blue)] via-[var(--color-neon-red)] to-orange-400 shadow-[0_0_20px_rgba(255,0,51,0.45)]"
            />
            <motion.span
              aria-hidden
              className="absolute inset-y-0 -left-20 w-20 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent)] mix-blend-overlay"
              animate={{ left: ["-20%", "110%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function KpiPill({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 flex items-center gap-3">
      <span className="size-9 grid place-items-center rounded-xl bg-[var(--color-neon-red)]/15 text-[var(--color-neon-red)]">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="font-display text-2xl text-white leading-none">{value}</div>
        <div className="text-[10px] uppercase tracking-widest text-white/55 mt-0.5 truncate">
          {label}
        </div>
      </div>
    </div>
  );
}
