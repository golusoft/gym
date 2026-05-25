"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone, X } from "lucide-react";
import { GYM, WHATSAPP_LINK } from "@/lib/constants";

export function FloatingCta() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 pointer-events-none">
      {/* Action menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="pointer-events-auto flex flex-col items-end gap-2.5"
          >
            <a
              href={`tel:${GYM.phone}`}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-dark border border-white/10 hover:bg-white/10 text-white text-sm transition shadow-xl"
            >
              <Phone className="size-4 text-[var(--color-neon-red)]" />
              Call now
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold transition shadow-xl"
            >
              <MessageCircle className="size-4" />
              WhatsApp us
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-dark border border-white/10 hover:bg-white/10 text-white text-sm transition shadow-xl"
            >
              <ArrowUp className="size-4 text-[var(--color-neon-blue)]" />
              Back to top
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && (
          <motion.button
            key="floating-trigger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Open quick actions"
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 30 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="pointer-events-auto relative size-14 rounded-full grid place-items-center text-white shadow-[0_18px_40px_-10px_rgba(255,0,51,0.6)]"
            style={{
              background:
                "conic-gradient(from 180deg, #ff0033, #ff7a00, #f8ff2a, #00e5ff, #ff0033)",
            }}
          >
            <span className="absolute inset-1 rounded-full bg-black grid place-items-center">
              {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
            </span>
            {!open && (
              <span className="absolute -top-1 -right-1 size-3 rounded-full bg-[var(--color-neon-red)] animate-[pulse-slow_1.6s_ease-in-out_infinite] shadow-[0_0_8px_2px_rgba(255,0,51,0.7)]" />
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
