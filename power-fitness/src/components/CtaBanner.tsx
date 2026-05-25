"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles, Zap } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { WHATSAPP_LINK } from "@/lib/constants";

export function CtaBanner() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Cinematic background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-20 bg-black/80" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_50%,rgba(255,0,51,0.4),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_60%,rgba(0,229,255,0.25),transparent_55%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 grid-bg opacity-15" />

      {/* Light rays */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-red)] to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />


      <div className="max-w-7xl mx-auto px-6 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs uppercase tracking-[0.3em] text-white/85">
            <Sparkles className="size-3.5 text-[var(--color-neon-red)]" />
            Stop waiting. Start training.
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-7 font-display uppercase leading-[0.9] text-5xl sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="block text-white">Your Transformation</span>
            <span className="block">
              <span className="text-gradient-fire">Starts</span>{" "}
              <span className="text-white">Today.</span>
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl mx-auto text-base sm:text-lg text-white/75">
            Become stronger, healthier and more confident with{" "}
            <span className="text-white font-semibold">Power Fitness Gym</span>. The
            equipment is ready. The coaches are ready. Are you?
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#pricing"
              className="btn-fire group relative inline-flex items-center gap-2 px-9 py-4 rounded-full font-semibold uppercase tracking-wider text-sm overflow-hidden"
            >
              <Zap className="size-4 relative z-10" />
              <span className="relative z-10">Join Now</span>
              <ArrowRight className="size-4 relative z-10 transition-transform group-hover:translate-x-1" />
              <span className="absolute inset-0 -z-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.4),transparent)] -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </a>

            <a
              href="#contact"
              className="btn-ghost inline-flex items-center gap-2 px-9 py-4 rounded-full font-semibold uppercase tracking-wider text-sm"
            >
              Claim Free Trial
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold uppercase tracking-wider text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 hover:bg-emerald-500/20 transition"
            >
              <MessageCircle className="size-4" />
              WhatsApp Inquiry
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/55">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-[pulse-slow_1.6s_ease-in-out_infinite]" />
            7-day free trial • No card required • Cancel anytime
          </div>
        </Reveal>
      </div>
    </section>
  );
}
