"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Dumbbell,
  Flame,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { GYM, HERO_STATS, WHATSAPP_LINK } from "@/lib/constants";

const FEATURES = [
  { icon: Users, label: "Expert Trainers" },
  { icon: Dumbbell, label: "Modern Equipment" },
  { icon: Flame, label: "Transformation Programs" },
  { icon: ShieldCheck, label: "Positive Environment" },
];

const QUOTES = [
  "Discipline beats motivation.",
  "Sweat. Sacrifice. Strength.",
  "Built different in Sheikhpura.",
  "Your transformation, engineered.",
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden noise"
    >
      {/* Cinematic background image with parallax */}
      <motion.div
        style={{ y: yBg }}
        aria-hidden
        className="absolute inset-0 -z-30"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80)",
          }}
        />
        {/* Multi-layer gradient overlay for cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,0,51,0.25),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,229,255,0.18),transparent_55%)]" />
      </motion.div>

      {/* Animated grid */}
      <div aria-hidden className="absolute inset-0 -z-20 grid-bg opacity-[0.18]" />

      {/* Floating energy particles */}
      <FloatingParticles />

      {/* Diagonal neon scan line */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-1/3 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-red)] to-transparent"
        animate={{ opacity: [0.2, 0.9, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-1/3 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-blue)] to-transparent"
        animate={{ opacity: [0.1, 0.6, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Content */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-36 md:pb-28 min-h-[100svh] flex flex-col justify-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs uppercase tracking-[0.3em] text-white/90">
            <Sparkles className="size-3.5 text-[var(--color-neon-red)]" />
            Sheikhpura • Bihar • India
          </span>
          <RotatingQuote />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display uppercase leading-[0.88] text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] tracking-tight"
        >
          <span className="block text-white">Build The</span>
          <span className="block">
            <span className="text-gradient-fire">Strongest</span>{" "}
            <span className="text-white">Version</span>
          </span>
          <span className="block">
            <span className="text-white">Of </span>
            <span className="text-gradient-ice">Yourself</span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-white/80"
        >
          {GYM.shortPitch}
          <br className="hidden md:block" />
          <span className="text-white/60">
            Welcome to{" "}
            <span className="text-white font-semibold">{GYM.name}</span> -{" "}
            {GYM.tagline}.
          </span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#pricing"
            className="btn-fire group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm overflow-hidden"
          >
            <span className="relative z-10">Join The Gym</span>
            <ArrowRight className="size-4 relative z-10 transition-transform group-hover:translate-x-1" />
            <span className="absolute inset-0 -z-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.4),transparent)] -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </a>

          <a
            href="#contact"
            className="btn-ghost inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm"
          >
            Start Free Trial
          </a>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full font-semibold uppercase tracking-wider text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 hover:bg-emerald-500/20 transition"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-12 flex flex-wrap gap-3"
        >
          {FEATURES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="glass-dark px-4 py-2.5 rounded-full text-xs sm:text-sm text-white/85 inline-flex items-center gap-2"
            >
              <Icon className="size-4 text-[var(--color-neon-red)]" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl glass-dark"
        >
          {HERO_STATS.map((s) => (
            <div
              key={s.label}
              className="p-5 sm:p-6 bg-black/40 hover:bg-black/60 transition group"
            >
              <div className="font-display text-4xl sm:text-5xl text-white inline-flex items-baseline">
                <AnimatedCounter
                  to={s.value}
                  className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
                />
                <span className="text-[var(--color-neon-red)]">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/60">
                {s.label}
              </div>
              <div className="mt-3 h-px w-full bg-white/10 overflow-hidden">
                <span className="block h-full origin-left animate-[energy-bar_2.4s_ease-in-out_infinite] bg-gradient-to-r from-[var(--color-neon-red)] to-[var(--color-neon-blue)]" />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 text-white/50 text-[10px] uppercase tracking-[0.3em]"
        >
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent overflow-hidden">
            <motion.span
              className="block w-full h-3 bg-[var(--color-neon-red)]"
              animate={{ y: [-12, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function RotatingQuote() {
  return (
    <div className="relative h-5 hidden sm:flex items-center overflow-hidden text-xs text-white/60 uppercase tracking-[0.3em] w-72">
      {QUOTES.map((q, i) => (
        <motion.span
          key={q}
          className="absolute inset-0 flex items-center"
          animate={{
            opacity: [0, 1, 1, 0],
            y: ["100%", "0%", "0%", "-100%"],
          }}
          transition={{
            duration: QUOTES.length * 2.4,
            times: [
              i / QUOTES.length,
              (i + 0.1) / QUOTES.length,
              (i + 0.9) / QUOTES.length,
              (i + 1) / QUOTES.length,
            ],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="text-[var(--color-neon-blue)] mr-2">/</span> {q}
        </motion.span>
      ))}
    </div>
  );
}

function FloatingParticles() {
  // Deterministic pseudo-random positions to avoid hydration mismatch
  const particles = Array.from({ length: 18 }, (_, i) => {
    const a = (i * 9301 + 49297) % 233280;
    const b = (i * 16807) % 2147483647;
    return {
      x: (a / 233280) * 100,
      y: ((b % 1000) / 1000) * 100,
      size: 1 + ((i * 7) % 3),
      delay: (i * 0.27) % 6,
      duration: 6 + ((i * 13) % 8),
      color: i % 2 === 0 ? "rgba(255,0,51,0.55)" : "rgba(0,229,255,0.55)",
    };
  });

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full blur-[1px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 12px ${p.color}`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.25, 0.9, 0.25],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
