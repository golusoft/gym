"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Play } from "lucide-react";
import { Instagram } from "./ui/SocialIcons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { GYM } from "@/lib/constants";

const POSTS = [
  {
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    likes: "2.4k",
    comments: "182",
    isReel: true,
  },
  {
    img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    likes: "3.1k",
    comments: "264",
    isReel: false,
  },
  {
    img: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=800&q=80",
    likes: "1.8k",
    comments: "92",
    isReel: true,
  },
  {
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    likes: "4.2k",
    comments: "318",
    isReel: false,
  },
  {
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80",
    likes: "2.1k",
    comments: "144",
    isReel: true,
  },
  {
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    likes: "5.6k",
    comments: "401",
    isReel: false,
  },
];


export function InstagramWall() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -bottom-40 left-0 -z-10 size-[500px] rounded-full bg-fuchsia-500/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Daily Energy On The Gram"
          title="Live The"
          highlight="Lifestyle"
          subtitle="Workout reels, transformation stories and behind-the-scenes from the floor."
          variant="ice"
        />

        <Reveal delay={0.05} className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative size-16 rounded-full p-[2px] bg-[conic-gradient(from_180deg,#ff0033,#ff7a00,#f8ff2a,#00e5ff,#a855f7,#ff0033)]">
              <div className="size-full rounded-full bg-black grid place-items-center">
                <Instagram className="size-6 text-white" />
              </div>
            </div>
            <div>
              <div className="font-display text-2xl text-white uppercase">
                @powerfitness.sheikhpura
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/55 mt-0.5">
                12.4k Followers • 480 Posts
              </div>
            </div>
          </div>
          <a
            href={GYM.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fire inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold uppercase tracking-wider text-xs"
          >
            <Instagram className="size-4" />
            Follow Us
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {POSTS.map((p, i) => (
            <Reveal key={i} delay={(i % 6) * 0.04}>
              <PostTile post={p} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 text-center text-xs uppercase tracking-[0.3em] text-white/45">
          Tag #PowerFitnessSheikhpura to be featured
        </Reveal>
      </div>
    </section>
  );
}


function PostTile({ post }: { post: (typeof POSTS)[number] }) {
  return (
    <motion.a
      href="#"
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="group relative block aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c]"
    >
      <Image
        src={post.img}
        alt="Instagram post"
        fill
        className="object-cover scale-105 group-hover:scale-115 transition-transform duration-[1100ms] ease-out brightness-90"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
      />
      {post.isReel && (
        <div className="absolute top-2 right-2 size-6 grid place-items-center rounded-md glass-dark text-white">
          <Play className="size-3 fill-current" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute inset-x-0 bottom-0 p-3 flex items-center gap-3 text-xs text-white opacity-0 group-hover:opacity-100 transition">
        <span className="inline-flex items-center gap-1">
          <Heart className="size-3.5 fill-white" />
          {post.likes}
        </span>
        <span className="inline-flex items-center gap-1">
          <MessageCircle className="size-3.5" />
          {post.comments}
        </span>
      </div>
    </motion.a>
  );
}
