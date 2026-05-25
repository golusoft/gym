"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Zap, ArrowRight } from "lucide-react";
import { GYM, NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 inset-x-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-[var(--color-neon-red)] via-[var(--color-neon-yellow)] to-[var(--color-neon-blue)]"
      />


      <header
        className={`fixed top-2 sm:top-4 inset-x-0 z-[70] mx-auto max-w-6xl px-4 transition-all duration-500 ${
          scrolled ? "translate-y-0" : "translate-y-1"
        }`}
      >
        <nav
          className={`relative flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "px-4 py-2 glass-dark border border-white/10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
              : "px-5 py-3 bg-black/30 backdrop-blur-md border border-white/[0.06]"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="inline-flex items-center gap-2.5 group shrink-0">
            <span className="size-9 rounded-xl bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] grid place-items-center shadow-[0_0_18px_-4px_rgba(255,0,51,0.7)]">
              <Zap className="size-4 text-white" />
            </span>
            <span className="font-display text-xl uppercase tracking-wider text-white leading-none hidden sm:block">
              Power<span className="text-gradient-fire">Fitness</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-4 py-2 text-sm text-white/75 hover:text-white rounded-full hover:bg-white/5 transition uppercase tracking-wider font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTAs */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${GYM.phone}`}
              className="hidden sm:inline-block text-xs uppercase tracking-wider text-white/70 hover:text-white px-3"
            >
              {GYM.phoneDisplay}
            </a>
            <a
              href="#pricing"
              className="btn-fire hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              Join Now
              <ArrowRight className="size-3.5" />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="lg:hidden size-9 grid place-items-center rounded-full glass-dark text-white"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>


        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden mt-2 rounded-3xl glass-dark border border-white/10 p-3 overflow-hidden"
            >
              <ul className="grid">
                {NAV_LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-2xl text-white hover:bg-white/5 transition uppercase tracking-wider text-sm"
                    >
                      {l.label}
                      <ArrowRight className="size-4 text-white/40" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${GYM.phone}`}
                  className="btn-ghost text-center px-4 py-3 rounded-2xl text-xs uppercase tracking-wider"
                >
                  Call
                </a>
                <a
                  href="#pricing"
                  onClick={() => setOpen(false)}
                  className="btn-fire text-center px-4 py-3 rounded-2xl text-xs uppercase tracking-wider"
                >
                  Join Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
