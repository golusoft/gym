"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

type Msg = { role: "bot" | "user"; text: string; cta?: { label: string; href: string } };

const SUGGESTED = [
  "What are your timings?",
  "Tell me about pricing",
  "I want to lose weight",
  "I'm a beginner - help",
];

const KB: { match: RegExp; reply: string; cta?: Msg["cta"] }[] = [
  {
    match: /(timing|hour|open|close)/i,
    reply: "We're open Mon-Sat 5:00 AM - 10:30 PM, and Sunday 6:00 AM - 12:00 PM.",
  },
  {
    match: /(price|pricing|cost|fee|charge|membership)/i,
    reply:
      "Plans start at ₹1,499/month. Most popular: Half-Yearly at ₹7,499 (free PT review + diet). VIP Transformation: ₹24,999 / 12 weeks.",
    cta: { label: "See all plans", href: "#pricing" },
  },
  {
    match: /(weight loss|fat loss|lose weight|slim)/i,
    reply:
      "Our Fat Loss program combines HIIT, strength and an Indian-meal diet plan. Most members lose 5-10 kg in the first 8-12 weeks.",
    cta: { label: "Free trial on WhatsApp", href: WHATSAPP_LINK },
  },
  {
    match: /(muscle|gain|bulk|build)/i,
    reply:
      "Our Muscle Building program uses progressive overload and a calorie surplus tuned to your body. Coach-led splits, 4-5x / week.",
    cta: { label: "Book a coach", href: "#contact" },
  },
  {
    match: /(beginner|new|never|first)/i,
    reply:
      "Welcome! Our Beginner Transformation program is built for you - posture, basics, and habit-building, with a coach by your side.",
    cta: { label: "Talk to us", href: WHATSAPP_LINK },
  },
  {
    match: /(women|female|girl)/i,
    reply:
      "Our Women's Fitness program is led by Coach Priya - strength, toning and confidence in a comfortable, supportive space.",
  },
  {
    match: /(trainer|coach|pt)/i,
    reply:
      "We have 4 head coaches on the floor (Rahul, Priya, Amit, Suresh). Personal training is included in our VIP plan or as add-on.",
    cta: { label: "Meet the coaches", href: "#trainers" },
  },
  {
    match: /(location|address|where)/i,
    reply:
      "We're at Near Nagar Parishad, Khandpar, Sheikhpura, Bihar 811105. Walk-ins are welcome for a free tour.",
    cta: { label: "Get directions", href: "#contact" },
  },
];


const FALLBACK: Msg = {
  role: "bot",
  text: "I'll connect you with our team on WhatsApp - they'll answer instantly.",
  cta: { label: "Open WhatsApp", href: WHATSAPP_LINK },
};

function answer(input: string): Msg {
  const hit = KB.find((k) => k.match.test(input));
  if (hit) return { role: "bot", text: hit.reply, cta: hit.cta };
  return FALLBACK;
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hi! I'm Coach AI 🤖 - ask me about timings, pricing, programs or anything fitness.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: "user", text };
    setMsgs((m) => [...m, userMsg]);
    setInput("");
    // Simulate "typing"
    setTimeout(() => setMsgs((m) => [...m, answer(text)]), 500);
  };

  return (
    <div className="fixed bottom-4 left-4 z-[60]">
      {/* Trigger */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            onClick={() => setOpen(true)}
            aria-label="Open AI fitness chatbot"
            className="relative inline-flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full glass-dark border border-white/10 text-white text-sm shadow-[0_18px_40px_-10px_rgba(0,0,0,0.6)] hover:bg-white/10 transition"
          >
            <span className="size-8 rounded-full bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] grid place-items-center">
              <Bot className="size-4" />
            </span>
            <span className="hidden sm:inline">Coach AI</span>
            <span className="size-2 rounded-full bg-emerald-400 animate-[pulse-slow_1.6s_ease-in-out_infinite]" />
          </motion.button>
        )}
      </AnimatePresence>


      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="w-[min(360px,calc(100vw-2rem))] rounded-3xl glass-dark border border-white/10 overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]"
          >
            {/* Header */}
            <div className="relative p-4 border-b border-white/10 bg-gradient-to-r from-[var(--color-neon-red)]/15 to-[var(--color-neon-blue)]/15">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-gradient-to-br from-[var(--color-neon-red)] to-[var(--color-neon-blue)] grid place-items-center shrink-0">
                  <Bot className="size-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white inline-flex items-center gap-1.5">
                    Coach AI
                    <Sparkles className="size-3.5 text-[var(--color-neon-yellow)]" />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-emerald-300 inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Online · replies instantly
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="size-8 grid place-items-center rounded-full hover:bg-white/10 text-white"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="max-h-80 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 text-sm rounded-2xl ${
                      m.role === "user"
                        ? "bg-[var(--color-neon-red)] text-white rounded-br-sm"
                        : "bg-white/5 border border-white/10 text-white/90 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                    {m.cta && (
                      <a
                        href={m.cta.href}
                        target={m.cta.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-neon-blue)] hover:text-white"
                      >
                        {m.cta.label} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {msgs.length <= 1 && (
              <div className="px-4 pb-3 flex flex-wrap gap-1.5">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-white/10 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 outline-none focus:border-[var(--color-neon-red)]/60"
              />
              <button
                type="submit"
                aria-label="Send"
                className="size-9 grid place-items-center rounded-full bg-[var(--color-neon-red)] hover:bg-[var(--color-neon-red-2)] text-white transition"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
