"use client";

import { motion } from "framer-motion";
import {
  Apple,
  ArrowRight,
  Bell,
  ChartBar,
  CheckCircle2,
  Dumbbell,
  Flame,
  PlayCircle,
  Salad,
  Smartphone,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const FEATURES = [
  { icon: Dumbbell, title: "Workout Tracking", desc: "Auto-logs every set, rep and PR." },
  { icon: Salad, title: "Diet Tracking", desc: "Indian-meal-first calorie & macro tracker." },
  { icon: ChartBar, title: "Progress Analytics", desc: "Weekly graphs of body, strength & energy." },
  { icon: Bell, title: "Smart Reminders", desc: "Gentle nudges so you never miss a session." },
  { icon: CheckCircle2, title: "Membership", desc: "Renewals, invoices and EMI in one tap." },
  { icon: PlayCircle, title: "Live Classes", desc: "On-demand HIIT, mobility and yoga." },
];


export function AppPreview() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 right-0 -z-10 size-[600px] rounded-full bg-[var(--color-neon-blue)]/15 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Fitness, In Your Pocket"
          title="The Power"
          highlight="App"
          subtitle="Workouts, diet, progress, classes, billing - all in one premium mobile app. Coming soon to iOS & Android."
          variant="ice"
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          {/* Phone mockup */}
          <Reveal className="relative flex justify-center">
            <PhoneMockup />
            <FloatingNotification />
            <FloatingStat />
          </Reveal>

          {/* Features */}
          <div className="space-y-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="group flex items-start gap-4 p-4 rounded-2xl glass-dark hover:bg-white/[0.06] transition">
                  <span className="size-12 grid place-items-center rounded-xl bg-gradient-to-br from-[var(--color-neon-red)]/20 to-[var(--color-neon-blue)]/20 border border-white/10 shrink-0">
                    <f.icon className="size-5 text-white" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-white text-lg">{f.title}</h4>
                    <p className="text-sm text-white/65 mt-0.5">{f.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="flex flex-wrap gap-3 pt-4">
              <a
                href="#"
                className="btn-ghost inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl"
              >
                <Apple className="size-5" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest text-white/55">Download on</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="btn-ghost inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl"
              >
                <Smartphone className="size-5" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest text-white/55">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-white/55 hover:text-white px-2 py-3"
              >
                Notify me
                <ArrowRight className="size-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}


function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative animate-[float_6s_ease-in-out_infinite]"
    >
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-br from-[var(--color-neon-red)]/30 via-transparent to-[var(--color-neon-blue)]/30 blur-3xl"
      />
      <div className="relative w-[300px] h-[600px] rounded-[3rem] bg-gradient-to-b from-[#1a1a1f] to-[#0a0a0c] p-3 border border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        {/* Screen */}
        <div className="relative w-full h-full rounded-[2.4rem] bg-[#050505] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
          {/* Status bar */}
          <div className="absolute top-2.5 inset-x-0 px-7 flex items-center justify-between text-[10px] text-white/80 z-30">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-white" />
              <span className="size-1.5 rounded-full bg-white" />
              <span className="size-1.5 rounded-full bg-white/60" />
            </span>
          </div>

          {/* App content */}
          <div className="pt-12 px-5">
            <div className="text-[10px] uppercase tracking-widest text-white/55">
              Good morning, Aman
            </div>
            <div className="font-display text-2xl text-white mt-1">Today&apos;s Burn</div>

            {/* Ring */}
            <div className="relative my-5 mx-auto size-44">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="url(#ringG)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 0.78 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff0033" />
                    <stop offset="100%" stopColor="#00e5ff" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="font-display text-4xl text-gradient-fire">782</div>
                  <div className="text-[9px] uppercase tracking-widest text-white/55">kcal</div>
                </div>
              </div>
            </div>

            {/* Workout list */}
            <div className="space-y-2">
              {["Bench Press 4×8", "Incline DB 4×10", "Cable Fly 3×12"].map((w, i) => (
                <div
                  key={w}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10"
                >
                  <span className="size-7 grid place-items-center rounded-lg bg-[var(--color-neon-red)]/20 text-[var(--color-neon-red)]">
                    {i === 2 ? <Flame className="size-3.5" /> : <Dumbbell className="size-3.5" />}
                  </span>
                  <div className="flex-1 text-[11px] text-white">{w}</div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">
                    {i === 0 ? "Done" : i === 1 ? "Now" : "Next"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingNotification() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="hidden sm:block absolute -left-6 top-20 glass-dark rounded-2xl p-3.5 max-w-[220px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center gap-2.5">
        <div className="size-9 rounded-xl bg-[var(--color-neon-red)]/20 grid place-items-center text-[var(--color-neon-red)]">
          <Flame className="size-4" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-white">PR Unlocked!</div>
          <div className="text-[10px] text-white/60">Bench: 95kg • New best</div>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingStat() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, y: -20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.7 }}
      className="hidden sm:block absolute -right-4 bottom-24 glass-dark rounded-2xl p-3.5 max-w-[200px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)]"
    >
      <div className="text-[10px] uppercase tracking-widest text-white/55">Weekly Streak</div>
      <div className="font-display text-2xl text-gradient-ice mt-0.5">12 Days</div>
      <div className="mt-2 flex gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className={`flex-1 h-1.5 rounded-full ${
              i < 6
                ? "bg-gradient-to-r from-[var(--color-neon-red)] to-[var(--color-neon-blue)]"
                : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
