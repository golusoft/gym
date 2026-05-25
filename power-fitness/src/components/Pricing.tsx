"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Crown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { PLANS, WHATSAPP_LINK } from "@/lib/constants";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black via-[#08080b] to-black"
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 -z-10 size-[700px] rounded-full bg-[var(--color-neon-red)]/15 blur-[160px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Membership Experience"
          title="Pick Your"
          highlight="Power Plan"
          subtitle="Transparent pricing. Real coaching. EMI-friendly. No hidden fees, ever."
          variant="fire"
        />


        <div className="mt-16 grid gap-5 lg:grid-cols-5">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 5) * 0.05}>
              <PlanCard plan={p} />
            </Reveal>
          ))}
        </div>

        {/* Reassurance row */}
        <Reveal delay={0.1} className="mt-12 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <Reassure
            icon={<CreditCard className="size-5 text-[var(--color-neon-red)]" />}
            title="EMI Available"
            desc="Easy 3 / 6 / 12 month options on all major cards"
          />
          <Reassure
            icon={<ShieldCheck className="size-5 text-[var(--color-neon-blue)]" />}
            title="No Hidden Fees"
            desc="Transparent pricing. What you see is what you pay."
          />
          <Reassure
            icon={<Sparkles className="size-5 text-[var(--color-neon-yellow)]" />}
            title="7-Day Free Trial"
            desc="Train with us first. Pay only if you love it."
          />
        </Reveal>

        <Reveal delay={0.15} className="mt-8 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm uppercase tracking-[0.25em] text-white/70 hover:text-white inline-flex items-center gap-1.5"
          >
            Need a corporate / family plan?
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Reassure({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="glass-dark rounded-2xl p-5 flex items-start gap-3">
      <span className="size-10 grid place-items-center rounded-xl bg-white/5 border border-white/10 shrink-0">
        {icon}
      </span>
      <div>
        <div className="font-semibold text-white">{title}</div>
        <div className="text-xs text-white/60 mt-0.5">{desc}</div>
      </div>
    </div>
  );
}


type PlanProp = (typeof PLANS)[number];

function PlanCard({ plan }: { plan: PlanProp }) {
  const isFire = plan.accent === "fire";
  const isIce = plan.accent === "ice";
  const isVip = plan.accent === "vip";

  const containerCls = isFire
    ? "border-[var(--color-neon-red)]/60 bg-gradient-to-br from-[#1a0a10] via-[#0e0a0c] to-black shadow-[0_0_60px_-12px_rgba(255,0,51,0.45)]"
    : isVip
    ? "border-amber-300/40 bg-gradient-to-br from-[#161208] via-[#0c0a06] to-black shadow-[0_0_60px_-16px_rgba(248,255,42,0.25)]"
    : isIce
    ? "border-[var(--color-neon-blue)]/40 bg-gradient-to-br from-[#06121a] via-[#0a0e14] to-black shadow-[0_0_60px_-16px_rgba(0,229,255,0.3)]"
    : "border-white/10 bg-[#0a0a0c]";

  const priceGrad = isFire
    ? "text-gradient-fire"
    : isVip
    ? "bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-500 bg-clip-text text-transparent"
    : isIce
    ? "text-gradient-ice"
    : "text-white";

  const ctaCls = isFire
    ? "btn-fire"
    : isVip
    ? "bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-black hover:opacity-90"
    : isIce
    ? "btn-ice"
    : "bg-white text-black hover:bg-white/90";

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className={`relative h-full rounded-3xl border p-6 sm:p-7 flex flex-col ${containerCls} ${
        isFire ? "lg:scale-[1.04]" : ""
      }`}
    >
      {plan.badge && (
        <div
          className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold ${
            isFire
              ? "bg-[var(--color-neon-red)] text-white shadow-[0_0_24px_-4px_rgba(255,0,51,0.7)]"
              : isVip
              ? "bg-gradient-to-r from-amber-300 to-yellow-200 text-black"
              : isIce
              ? "bg-[var(--color-neon-blue)] text-black"
              : "bg-white/10 text-white border border-white/15"
          }`}
        >
          {plan.badge}
        </div>
      )}

      {isVip && (
        <Crown className="absolute top-5 right-5 size-5 text-amber-300" />
      )}

      <div className="text-xs uppercase tracking-[0.3em] text-white/55">{plan.name}</div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-white/55 text-lg">₹</span>
        <span className={`font-display text-6xl ${priceGrad}`}>{plan.price.toLocaleString()}</span>
      </div>
      <div className="text-xs text-white/50 mt-1">{plan.per}</div>

      <ul className="mt-6 space-y-2.5 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
            <CheckCircle2
              className={`size-4 mt-0.5 shrink-0 ${
                isFire
                  ? "text-[var(--color-neon-red-2)]"
                  : isVip
                  ? "text-amber-300"
                  : isIce
                  ? "text-[var(--color-neon-blue)]"
                  : "text-white/70"
              }`}
            />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold uppercase tracking-wider text-xs ${ctaCls} transition`}
      >
        {plan.cta}
        <ArrowUpRight className="size-4" />
      </a>
    </motion.article>
  );
}
