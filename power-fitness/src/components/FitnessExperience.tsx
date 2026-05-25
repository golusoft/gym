"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Activity,
  Flame,
  Target,
  Zap,
  TrendingUp,
  Dumbbell,
  Heart,
  Salad,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

type Goal = "fat-loss" | "muscle-gain" | "strength" | "athletic";
type Activity = "low" | "moderate" | "high";

const GOALS: { id: Goal; title: string; desc: string; icon: typeof Flame }[] = [
  { id: "fat-loss", title: "Fat Loss", desc: "Carve a leaner, tighter physique", icon: Flame },
  { id: "muscle-gain", title: "Muscle Gain", desc: "Build size, density and strength", icon: Dumbbell },
  { id: "strength", title: "Pure Strength", desc: "Move heavier, dominate the rack", icon: TrendingUp },
  { id: "athletic", title: "Athletic", desc: "Speed, power, conditioning", icon: Zap },
];

const RECOMMENDATIONS: Record<Goal, { name: string; tag: string }[]> = {
  "fat-loss": [
    { name: "HIIT", tag: "4× / week" },
    { name: "Strength Training", tag: "3× / week" },
    { name: "Nutrition Coaching", tag: "Daily" },
  ],
  "muscle-gain": [
    { name: "Hypertrophy Split", tag: "5× / week" },
    { name: "Muscle Building", tag: "Progressive Overload" },
    { name: "Diet Plan", tag: "Surplus" },
  ],
  strength: [
    { name: "Powerlifting Program", tag: "5/3/1" },
    { name: "Strength Training", tag: "4× / week" },
    { name: "Recovery Protocol", tag: "Mandatory" },
  ],
  athletic: [
    { name: "Athletic Conditioning", tag: "3× / week" },
    { name: "Functional Training", tag: "2× / week" },
    { name: "HIIT Finishers", tag: "Optional" },
  ],
};

export function FitnessExperience() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [height, setHeight] = useState(170); // cm
  const [weight, setWeight] = useState(70); // kg
  const [age, setAge] = useState(28);
  const [sex, setSex] = useState<"male" | "female">("male");
  const [activity, setActivity] = useState<Activity>("moderate");
  const [goal, setGoal] = useState<Goal>("fat-loss");

  // BMI in metric
  const heightM = unit === "metric" ? height / 100 : (height * 2.54) / 100;
  const weightKg = unit === "metric" ? weight : weight / 2.205;
  const bmi = useMemo(() => +(weightKg / (heightM * heightM)).toFixed(1), [heightM, weightKg]);

  const bmiCategory =
    bmi < 18.5
      ? { label: "Underweight", color: "text-amber-300", bar: 0.18 }
      : bmi < 25
      ? { label: "Normal", color: "text-emerald-300", bar: 0.42 }
      : bmi < 30
      ? { label: "Overweight", color: "text-orange-300", bar: 0.7 }
      : { label: "Obese", color: "text-red-400", bar: 0.95 };

  // Mifflin-St Jeor BMR
  const bmr = useMemo(() => {
    const base = 10 * weightKg + 6.25 * heightM * 100 - 5 * age;
    return Math.round(sex === "male" ? base + 5 : base - 161);
  }, [weightKg, heightM, age, sex]);

  const activityMul = activity === "low" ? 1.375 : activity === "moderate" ? 1.55 : 1.725;
  const tdee = Math.round(bmr * activityMul);

  const goalCalories =
    goal === "fat-loss"
      ? tdee - 500
      : goal === "muscle-gain"
      ? tdee + 350
      : goal === "strength"
      ? tdee + 200
      : tdee;

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] grid-bg" />
      <div
        aria-hidden
        className="absolute -top-40 -left-32 -z-10 size-[500px] rounded-full bg-[var(--color-neon-red)]/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-32 -z-10 size-[600px] rounded-full bg-[var(--color-neon-blue)]/12 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="AI-Powered Fitness Lab"
          title="Calibrate Your"
          highlight="Body Engine"
          subtitle="Crunch your numbers in real time. BMI, calorie burn, and an AI-style program recommendation - all tuned to you."
          variant="ice"
        />

        <div className="mt-16 grid lg:grid-cols-12 gap-6">
          {/* Inputs */}
          <Reveal className="lg:col-span-5 glass-dark rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-red)] to-transparent" />
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl tracking-wide uppercase text-white">
                Your Profile
              </h3>
              <UnitToggle unit={unit} onChange={setUnit} />
            </div>

            <div className="space-y-5">
              <RangeRow
                label="Height"
                value={height}
                unit={unit === "metric" ? "cm" : "in"}
                min={unit === "metric" ? 140 : 55}
                max={unit === "metric" ? 210 : 83}
                step={1}
                onChange={setHeight}
              />
              <RangeRow
                label="Weight"
                value={weight}
                unit={unit === "metric" ? "kg" : "lb"}
                min={unit === "metric" ? 35 : 77}
                max={unit === "metric" ? 160 : 353}
                step={1}
                onChange={setWeight}
              />
              <RangeRow
                label="Age"
                value={age}
                unit="yrs"
                min={14}
                max={75}
                step={1}
                onChange={setAge}
              />

              <div className="grid grid-cols-2 gap-3">
                <SegBtn active={sex === "male"} onClick={() => setSex("male")}>Male</SegBtn>
                <SegBtn active={sex === "female"} onClick={() => setSex("female")}>Female</SegBtn>
              </div>

              <div>
                <Label>Activity Level</Label>
                <div className="grid grid-cols-3 gap-2">
                  <SegBtn active={activity === "low"} onClick={() => setActivity("low")}>Low</SegBtn>
                  <SegBtn active={activity === "moderate"} onClick={() => setActivity("moderate")}>Moderate</SegBtn>
                  <SegBtn active={activity === "high"} onClick={() => setActivity("high")}>High</SegBtn>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Outputs */}
          <Reveal delay={0.1} className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {/* BMI gauge */}
            <div className="glass-dark rounded-3xl p-6 sm:p-7 relative overflow-hidden sm:col-span-2">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--color-neon-blue)] to-transparent" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-white/55">
                    Body Mass Index
                  </div>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="font-display text-6xl text-gradient-fire">
                      {Number.isFinite(bmi) ? bmi : "--"}
                    </span>
                    <span className={`font-semibold ${bmiCategory.color}`}>
                      {bmiCategory.label}
                    </span>
                  </div>
                </div>
                <Activity className="size-9 text-[var(--color-neon-red)]" />
              </div>

              {/* BMI bar */}
              <div className="mt-5 relative h-3 rounded-full overflow-hidden bg-white/5 border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-300 via-emerald-400 via-orange-400 to-red-500 opacity-70" />
                <motion.span
                  className="absolute top-1/2 -translate-y-1/2 size-5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.95)] border-2 border-[var(--color-neon-red)]"
                  animate={{ left: `calc(${bmiCategory.bar * 100}% - 10px)` }}
                  transition={{ type: "spring", stiffness: 90, damping: 18 }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-white/45">
                <span>Under</span>
                <span>Normal</span>
                <span>Over</span>
                <span>Obese</span>
              </div>
            </div>

            {/* TDEE / BMR */}
            <MetricCard
              icon={<Flame className="size-7 text-[var(--color-neon-red)]" />}
              label="Daily Calorie Burn"
              value={tdee.toLocaleString()}
              unit="kcal"
              caption={`BMR ${bmr.toLocaleString()} kcal • ${activity} activity`}
            />
            <MetricCard
              icon={<Target className="size-7 text-[var(--color-neon-blue)]" />}
              label="Goal Target"
              value={goalCalories.toLocaleString()}
              unit="kcal"
              caption={`Calibrated for ${GOALS.find((g) => g.id === goal)?.title}`}
              variant="ice"
            />

            {/* Goal selector */}
            <div className="glass-dark rounded-3xl p-6 sm:p-7 sm:col-span-2 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display text-xl tracking-wide uppercase text-white">
                  Pick Your Goal
                </h4>
                <span className="text-xs uppercase tracking-[0.25em] text-white/45 inline-flex items-center gap-2">
                  <Sparkles className="size-3.5 text-[var(--color-neon-yellow)]" />
                  AI Recommendation
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GOALS.map((g) => {
                  const Icon = g.icon;
                  const active = g.id === goal;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setGoal(g.id)}
                      className={`group relative text-left p-4 rounded-2xl border transition overflow-hidden ${
                        active
                          ? "border-[var(--color-neon-red)] bg-[var(--color-neon-red)]/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Icon
                        className={`size-5 mb-3 ${
                          active ? "text-[var(--color-neon-red)]" : "text-white/70"
                        }`}
                      />
                      <div className="font-semibold text-sm text-white">{g.title}</div>
                      <div className="text-xs text-white/55 mt-0.5">{g.desc}</div>
                      {active && (
                        <motion.span
                          layoutId="goal-pill"
                          className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-[var(--color-neon-red)] bg-gradient-to-br from-[var(--color-neon-red)]/15 to-transparent"
                          transition={{ type: "spring", stiffness: 280, damping: 24 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Recommendations */}
              <div className="mt-5">
                <div className="text-xs uppercase tracking-[0.25em] text-white/55 mb-3">
                  Recommended Programs
                </div>
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={goal}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-wrap gap-2"
                  >
                    {RECOMMENDATIONS[goal].map((p) => (
                      <li
                        key={p.name}
                        className="px-3.5 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 border border-white/10 text-xs text-white/85 inline-flex items-center gap-2"
                      >
                        {p.name === "Nutrition Coaching" || p.name === "Diet Plan" ? (
                          <Salad className="size-3.5 text-emerald-300" />
                        ) : p.name === "Recovery Protocol" ? (
                          <Heart className="size-3.5 text-pink-300" />
                        ) : (
                          <Dumbbell className="size-3.5 text-[var(--color-neon-red)]" />
                        )}
                        {p.name}
                        <span className="text-white/40">• {p.tag}</span>
                      </li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ----------------- Subcomponents -----------------

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs uppercase tracking-[0.25em] text-white/55 mb-2">{children}</div>;
}

function UnitToggle({
  unit,
  onChange,
}: {
  unit: "metric" | "imperial";
  onChange: (u: "metric" | "imperial") => void;
}) {
  return (
    <div className="relative inline-flex p-1 rounded-full bg-white/5 border border-white/10 text-xs">
      {(["metric", "imperial"] as const).map((u) => (
        <button
          key={u}
          onClick={() => onChange(u)}
          className={`relative px-3 py-1.5 rounded-full uppercase tracking-wider ${
            unit === u ? "text-black" : "text-white/70"
          }`}
        >
          {unit === u && (
            <motion.span
              layoutId="unit-toggle"
              className="absolute inset-0 -z-0 bg-white rounded-full"
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
            />
          )}
          <span className="relative">{u}</span>
        </button>
      ))}
    </div>
  );
}

function SegBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider border transition ${
        active
          ? "bg-[var(--color-neon-red)] text-white border-[var(--color-neon-red)] shadow-[0_0_24px_-4px_rgba(255,0,51,0.6)]"
          : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function RangeRow({
  label,
  value,
  unit,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Label>{label}</Label>
        <span className="font-mono text-sm text-white">
          {value}
          <span className="text-white/50 ml-1">{unit}</span>
        </span>
      </div>
      <div className="relative">
        <div className="h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--color-neon-red)] to-[var(--color-neon-blue)]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
          aria-label={label}
        />
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  unit,
  caption,
  variant = "fire",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  caption: string;
  variant?: "fire" | "ice";
}) {
  return (
    <div className="glass-dark rounded-3xl p-6 sm:p-7 relative overflow-hidden">
      <div
        className={`absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent ${
          variant === "fire"
            ? "via-[var(--color-neon-red)]"
            : "via-[var(--color-neon-blue)]"
        } to-transparent`}
      />
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/55">{label}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              className={`font-display text-5xl ${
                variant === "fire" ? "text-gradient-fire" : "text-gradient-ice"
              }`}
            >
              {value}
            </span>
            <span className="text-white/55 text-sm">{unit}</span>
          </div>
        </div>
        {icon}
      </div>
      <div className="mt-3 text-xs text-white/55">{caption}</div>
    </div>
  );
}
