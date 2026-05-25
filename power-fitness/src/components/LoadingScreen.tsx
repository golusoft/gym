"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Snappy intro: dismiss as soon as the page is ready
    const ready = () =>
      requestAnimationFrame(() => setTimeout(() => setDone(true), 350));
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });

    // Hard timeout so SSR-friendly hydration never blocks the user
    const t = window.setTimeout(() => setDone(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--color-ink)]"
        >
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,51,0.18),transparent_60%)]" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-12 rounded-full border-2 border-transparent"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 70%, #ff0033 90%, #00e5ff 100%)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
              }}
            />
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="size-20 rounded-2xl bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] grid place-items-center shadow-[0_0_60px_-10px_rgba(255,0,51,0.7)]"
            >
              <Zap className="size-9 text-white" />
            </motion.div>
            <div className="text-center">
              <div className="font-display uppercase text-3xl text-white tracking-wider">
                Power<span className="text-gradient-fire">Fitness</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/55 mt-1.5">
                Loading the floor...
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
