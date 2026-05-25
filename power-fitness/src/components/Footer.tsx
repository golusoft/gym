"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Send,
  Zap,
} from "lucide-react";
import { Facebook, Instagram, Twitter, Youtube } from "./ui/SocialIcons";
import { GYM, NAV_LINKS, PROGRAMS, WHATSAPP_LINK } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute -top-48 left-1/2 -translate-x-1/2 size-[700px] rounded-full bg-[var(--color-neon-red)]/10 blur-[160px]"
      />
      <div aria-hidden className="absolute inset-0 grid-bg opacity-[0.06]" />

      {/* Top motivational slogan */}
      <div className="relative">
        <Slogan />
      </div>


      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 text-sm text-white/65 max-w-sm">
              {GYM.tagline}. Modern equipment, certified coaches and a culture engineered for
              real, life-changing transformation.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`tel:${GYM.phone}`}
                className="flex items-center gap-2.5 text-white/75 hover:text-white"
              >
                <Phone className="size-4 text-[var(--color-neon-red)]" />
                {GYM.phoneDisplay}
              </a>
              <a
                href={`mailto:${GYM.email}`}
                className="flex items-center gap-2.5 text-white/75 hover:text-white"
              >
                <Mail className="size-4 text-[var(--color-neon-red)]" />
                {GYM.email}
              </a>
              <div className="flex items-start gap-2.5 text-white/75">
                <MapPin className="size-4 text-[var(--color-neon-red)] mt-0.5 shrink-0" />
                <span>
                  {GYM.address.line1}, {GYM.address.line2}
                  <br />
                  {GYM.address.region} {GYM.address.pincode}, {GYM.address.country}
                </span>
              </div>
            </div>

            {/* Social */}
            <div className="mt-6 flex items-center gap-2">
              <SocialLink href={GYM.socials.instagram} icon={<Instagram className="size-4" />} />
              <SocialLink href={GYM.socials.facebook} icon={<Facebook className="size-4" />} />
              <SocialLink href={GYM.socials.youtube} icon={<Youtube className="size-4" />} />
              <SocialLink href={GYM.socials.twitter} icon={<Twitter className="size-4" />} />
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <FooterColTitle>Navigate</FooterColTitle>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/65 hover:text-white inline-flex items-center gap-1 group"
                  >
                    <span className="size-1 rounded-full bg-[var(--color-neon-red)] opacity-0 group-hover:opacity-100 transition" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <FooterColTitle>Programs</FooterColTitle>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {PROGRAMS.slice(0, 8).map((p) => (
                <li key={p.title}>
                  <a
                    href="#programs"
                    className="text-white/65 hover:text-white truncate inline-block"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {/* Newsletter + CTA */}
          <div className="lg:col-span-3">
            <FooterColTitle>Stay Powered</FooterColTitle>
            <p className="text-sm text-white/65 mb-4">
              Weekly fitness tips, transformation stories and member-only offers.
            </p>
            <Newsletter />

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 btn-fire inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold uppercase tracking-wider text-xs"
            >
              Get Free Trial
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mt-12" />

        {/* Bottom row */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} {GYM.name}. All rights reserved. Sheikhpura, Bihar.
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Refunds</a>
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em]">
            Built for warriors. Powered by discipline.
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-xs uppercase tracking-[0.3em] text-white/55 mb-4 inline-flex items-center gap-2">
      <span className="size-1 rounded-full bg-[var(--color-neon-red)]" />
      {children}
    </h4>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="social"
      className="size-9 grid place-items-center rounded-full glass-dark text-white/75 hover:text-white hover:bg-[var(--color-neon-red)]/15 hover:border-[var(--color-neon-red)]/40 border border-white/10 transition"
    >
      {icon}
    </a>
  );
}

function Logo() {
  return (
    <a href="#home" className="inline-flex items-center gap-3 group">
      <span className="size-11 rounded-2xl bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] grid place-items-center shadow-[0_0_24px_-6px_rgba(255,0,51,0.7)]">
        <Zap className="size-5 text-white" />
      </span>
      <div className="leading-none">
        <div className="font-display text-2xl uppercase tracking-wider text-white">
          Power<span className="text-gradient-fire">Fitness</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/45 mt-1">
          Sheikhpura • Bihar
        </div>
      </div>
    </a>
  );
}


function Slogan() {
  // Massive looping marquee slogan
  const items = [
    "Train Hard.",
    "Stay Humble.",
    "Sweat Daily.",
    "Stronger Every Day.",
    "Built In Sheikhpura.",
  ];
  return (
    <div className="overflow-hidden border-y border-white/5 py-7 sm:py-9 bg-black/40">
      <div className="flex gap-12 animate-[marquee_28s_linear_infinite] whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, k) => (
          <div key={k} className="flex items-center gap-12 shrink-0">
            {items.map((it, i) => (
              <div key={`${k}-${i}`} className="flex items-center gap-12">
                <span className="font-display uppercase text-4xl sm:text-6xl tracking-tight text-white/15 hover:text-white transition">
                  {it}
                </span>
                <span className="text-[var(--color-neon-red)] text-3xl">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };
  return (
    <form onSubmit={onSubmit} className="relative">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="w-full pl-4 pr-12 py-3 rounded-full bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/35 focus:border-[var(--color-neon-red)]/60 focus:bg-white/[0.07] outline-none transition"
      />
      <motion.button
        type="submit"
        whileTap={{ scale: 0.92 }}
        aria-label="Subscribe"
        className="absolute right-1 top-1/2 -translate-y-1/2 size-9 rounded-full bg-[var(--color-neon-red)] hover:bg-[var(--color-neon-red-2)] text-white grid place-items-center transition"
      >
        <Send className="size-4" />
      </motion.button>
      {done && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs text-emerald-300"
        >
          ✔ You&apos;re subscribed. Welcome to the family.
        </motion.div>
      )}
    </form>
  );
}
