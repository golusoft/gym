"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CalendarCheck, ArrowUpRight } from "lucide-react";
import { Instagram, Facebook, Youtube } from "./ui/SocialIcons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { TRAINERS, WHATSAPP_LINK } from "@/lib/constants";

export function Trainers() {
  return (
    <section
      id="trainers"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black via-[#08080b] to-black"
      />
      <div
        aria-hidden
        className="absolute -top-32 -left-40 -z-10 size-[600px] rounded-full bg-[var(--color-neon-blue)]/15 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Coaches Who Get You There"
          title="Elite"
          highlight="Trainers"
          subtitle="World-class certifications. Real-world results. Coaches that turn weeks of gym time into months of compounding progress."
          variant="ice"
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINERS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 0.07}>
              <TrainerCard
                name={t.name}
                role={t.role}
                cert={t.cert}
                experience={t.experience}
                specialty={t.specialty}
                bio={t.bio}
                image={t.image}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="btn-ice inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold uppercase tracking-wider text-sm"
          >
            <CalendarCheck className="size-4" />
            Book a Free Consultation
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold uppercase tracking-wider text-sm"
          >
            Talk to a Coach
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function TrainerCard({
  name,
  role,
  cert,
  experience,
  specialty,
  bio,
  image,
}: {
  name: string;
  role: string;
  cert: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0c] h-[520px]"
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover object-top scale-105 group-hover:scale-115 transition-transform duration-[1300ms] ease-out brightness-[0.85] group-hover:brightness-100"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Spotlight beam on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-700"
        style={{
          background:
            "radial-gradient(400px circle at 50% 0%, rgba(0,229,255,0.18), transparent 60%)",
        }}
      />

      {/* Cert chip */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] glass-dark text-white/85">
        <Award className="size-3 text-[var(--color-neon-yellow)]" />
        {cert}
      </div>

      {/* Experience */}
      <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] bg-[var(--color-neon-blue)]/15 text-[var(--color-neon-blue)] border border-[var(--color-neon-blue)]/30">
        {experience}
      </div>

      {/* Body */}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="font-display text-3xl uppercase tracking-wide text-white">{name}</div>
        <div className="text-xs uppercase tracking-[0.2em] text-[var(--color-neon-red-2)] mt-0.5">
          {role}
        </div>
        <p className="mt-3 text-sm text-white/65 line-clamp-3">{bio}</p>

        <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-white/55">
          <span className="size-1.5 rounded-full bg-[var(--color-neon-red)]" />
          {specialty}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-[var(--color-neon-red)] hover:text-white transition"
          >
            Book
            <ArrowUpRight className="size-3.5" />
          </a>
          <div className="flex items-center gap-1.5">
            <SocialBtn href="#" icon={<Instagram className="size-3.5" />} />
            <SocialBtn href="#" icon={<Facebook className="size-3.5" />} />
            <SocialBtn href="#" icon={<Youtube className="size-3.5" />} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function SocialBtn({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label="social"
      className="size-7 grid place-items-center rounded-full glass-dark text-white/70 hover:text-white hover:bg-white/10 transition"
    >
      {icon}
    </a>
  );
}
