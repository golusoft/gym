"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, useTransform, motion } from "framer-motion";

type Props = {
  to: number;
  duration?: number;
  className?: string;
  formatter?: (n: number) => string;
};

/**
 * AnimatedCounter - smooth spring-based number counter that fires on view-enter.
 */
export function AnimatedCounter({ to, duration = 2, className, formatter }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18, mass: 1 });
  const display = useTransform(spring, (v) =>
    formatter ? formatter(v) : Math.round(v).toLocaleString()
  );

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);

  // duration is implicit via spring stiffness; keep the prop for caller intent
  void duration;

  return <motion.span ref={ref} className={className}>{display}</motion.span>;
}
