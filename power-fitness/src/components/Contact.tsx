"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { GYM, WHATSAPP_LINK } from "@/lib/constants";

const MAP_QUERY = encodeURIComponent(
  `${GYM.address.line1}, ${GYM.address.line2}, ${GYM.address.region} ${GYM.address.pincode}, ${GYM.address.country}`
);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;


export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 right-0 -z-10 size-[600px] rounded-full bg-[var(--color-neon-red)]/12 blur-[150px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 left-0 -z-10 size-[500px] rounded-full bg-[var(--color-neon-blue)]/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Visit. Call. Train."
          title="Get In"
          highlight="Touch"
          subtitle="Walk in for a free tour, call us directly or send a quick message - we respond fast."
          variant="ice"
        />

        <div className="mt-16 grid lg:grid-cols-12 gap-6">
          {/* Map + quick actions */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-white/10 glass-dark relative h-[400px] sm:h-[480px]">
              <iframe
                title="Power Fitness Gym location"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full grayscale-[0.6] contrast-110"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
              <div className="absolute bottom-4 inset-x-4 flex flex-wrap gap-2 justify-between items-end">
                <div className="glass-dark rounded-2xl p-4 max-w-sm pointer-events-auto">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/55">Studio</div>
                  <div className="font-display text-xl text-white mt-1 leading-tight">
                    {GYM.name}
                  </div>
                  <div className="text-xs text-white/65 mt-1">{GYM.address.full}</div>
                </div>
                <a
                  href={DIRECTIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-[var(--color-neon-red)] hover:text-white transition"
                >
                  <Navigation className="size-4" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Quick actions */}
            <div className="mt-5 grid sm:grid-cols-3 gap-3">
              <ActionCard
                icon={<Phone className="size-5" />}
                label="Call Now"
                value={GYM.phoneDisplay}
                href={`tel:${GYM.phone}`}
                accent="fire"
              />
              <ActionCard
                icon={<MessageCircle className="size-5" />}
                label="WhatsApp"
                value="Chat instantly"
                href={WHATSAPP_LINK}
                external
                accent="emerald"
              />
              <ActionCard
                icon={<Mail className="size-5" />}
                label="Email"
                value={GYM.email}
                href={`mailto:${GYM.email}`}
                accent="ice"
              />
            </div>

            {/* Hours */}
            <div className="mt-5 glass-dark rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/55 mb-3">
                <Clock className="size-4 text-[var(--color-neon-red)]" />
                Business Hours
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {GYM.hours.map((h) => (
                  <div
                    key={h.day}
                    className="rounded-xl p-3 bg-white/5 border border-white/10"
                  >
                    <div className="text-[11px] uppercase tracking-widest text-white/55">
                      {h.day}
                    </div>
                    <div className="font-mono text-sm text-white mt-1">{h.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address line */}
            <div className="mt-3 flex items-start gap-3 text-sm text-white/70">
              <MapPin className="size-4 text-[var(--color-neon-red)] mt-0.5 shrink-0" />
              <span>
                {GYM.address.line1}, {GYM.address.line2}, {GYM.address.region}{" "}
                {GYM.address.pincode}, {GYM.address.country}
              </span>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <InquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}


function ActionCard({
  icon,
  label,
  value,
  href,
  external,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  accent: "fire" | "ice" | "emerald";
}) {
  const ringCls =
    accent === "fire"
      ? "hover:border-[var(--color-neon-red)]/60 hover:shadow-[0_0_24px_-8px_rgba(255,0,51,0.6)]"
      : accent === "emerald"
      ? "hover:border-emerald-400/60 hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]"
      : "hover:border-[var(--color-neon-blue)]/60 hover:shadow-[0_0_24px_-8px_rgba(0,229,255,0.5)]";
  const iconCls =
    accent === "fire"
      ? "bg-[var(--color-neon-red)]/15 text-[var(--color-neon-red)]"
      : accent === "emerald"
      ? "bg-emerald-500/15 text-emerald-300"
      : "bg-[var(--color-neon-blue)]/15 text-[var(--color-neon-blue)]";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group glass-dark rounded-2xl p-4 flex items-center gap-3 transition border border-white/10 ${ringCls}`}
    >
      <span className={`size-11 grid place-items-center rounded-xl ${iconCls}`}>
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/55">{label}</div>
        <div className="text-sm text-white truncate font-semibold">{value}</div>
      </div>
      <ArrowUpRight className="size-4 text-white/40 group-hover:text-white transition" />
    </a>
  );
}


function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Compose a WhatsApp deep link as the primary inquiry channel
    const text = `Hi Power Fitness Gym!\n\nName: ${name}\nPhone: ${phone}\nGoal: ${goal}\n\n${message}`;
    const url = `https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(text)}`;
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("sent");
    }, 600);
  };

  const sent = status === "sent";

  return (
    <form
      onSubmit={handleSubmit}
      className="relative glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 overflow-hidden h-full"
    >
      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-red)] to-transparent" />

      <h3 className="font-display text-3xl uppercase tracking-wide text-white">
        Send Inquiry
      </h3>
      <p className="text-sm text-white/60 mt-1">
        We&apos;ll respond on WhatsApp within minutes during business hours.
      </p>

      <div className="mt-6 space-y-4">
        <Field label="Full Name" required>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input-base"
          />
        </Field>

        <Field label="Phone Number" required>
          <input
            required
            type="tel"
            inputMode="tel"
            pattern="[0-9+\s-]{8,15}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXX XXXXX"
            className="input-base"
          />
        </Field>

        <Field label="Your Goal">
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="input-base"
          >
            <option value="" className="bg-black">Select a goal</option>
            <option className="bg-black" value="Fat Loss">Fat Loss</option>
            <option className="bg-black" value="Muscle Gain">Muscle Gain</option>
            <option className="bg-black" value="Strength">Strength</option>
            <option className="bg-black" value="Athletic">Athletic Conditioning</option>
            <option className="bg-black" value="Beginner">I&apos;m a Beginner</option>
            <option className="bg-black" value="Other">Something Else</option>
          </select>
        </Field>

        <Field label="Message">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your fitness journey..."
            rows={3}
            className="input-base resize-none"
          />
        </Field>

        <motion.button
          type="submit"
          disabled={status !== "idle"}
          whileTap={{ scale: 0.98 }}
          className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold uppercase tracking-wider text-sm transition ${
            sent
              ? "bg-emerald-500 text-white"
              : "btn-fire"
          } disabled:opacity-80`}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : sent ? (
            <>
              <CheckCircle2 className="size-4" />
              Inquiry Sent
            </>
          ) : (
            <>
              <MessageCircle className="size-4" />
              Send via WhatsApp
            </>
          )}
        </motion.button>

        <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 text-center">
          Your details stay with our front desk only.
        </p>
      </div>

      <style jsx>{`
        .input-base {
          width: 100%;
          padding: 0.85rem 1rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.85rem;
          color: white;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .input-base::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }
        .input-base:focus {
          border-color: rgba(255, 0, 51, 0.6);
          background: rgba(255, 255, 255, 0.06);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.25em] text-white/55 mb-1.5 inline-block">
        {label} {required && <span className="text-[var(--color-neon-red)]">*</span>}
      </span>
      {children}
    </label>
  );
}
