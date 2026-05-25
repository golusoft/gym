/**
 * Power Fitness Gym - central brand & content constants.
 * Single source of truth for contact info, plans, programs, etc.
 */

export const GYM = {
  name: "Power Fitness Gym",
  tagline: "Sheikhpura's Most Premium & Advanced Fitness Destination",
  shortPitch:
    "Elite Training • Modern Equipment • Expert Coaches • Real Body Transformations",
  address: {
    line1: "Near Nagar Parishad",
    line2: "Khandpar, Sheikhpura",
    region: "Bihar",
    pincode: "811105",
    country: "India",
    full: "Near Nagar Parishad, Khandpar, Sheikhpura, Bihar 811105, India",
  },
  geo: {
    // Approximate centre of Sheikhpura - sufficient for embed/schema
    latitude: 25.1397,
    longitude: 85.8454,
  },
  phone: "+919771688692",
  phoneDisplay: "+91 97716 88692",
  whatsapp: "919771688692",
  email: "info@powerfitnesssheikhpura.in",
  hours: [
    { day: "Mon - Fri", time: "5:00 AM - 10:30 PM" },
    { day: "Saturday", time: "5:00 AM - 10:30 PM" },
    { day: "Sunday", time: "6:00 AM - 12:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    twitter: "https://twitter.com/",
  },
  url: "https://powerfitnesssheikhpura.in",
} as const;

export const WHATSAPP_LINK = `https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(
  "Hi Power Fitness Gym! I'd like to know more about your membership and free trial."
)}`;

export const HERO_STATS = [
  { value: 1200, suffix: "+", label: "Active Members" },
  { value: 480, suffix: "+", label: "Transformations" },
  { value: 25, suffix: "+", label: "Pro Trainers" },
  { value: 8, suffix: " yrs", label: "Of Excellence" },
] as const;

export const PROGRAMS = [
  {
    title: "Muscle Building",
    desc: "Hypertrophy splits engineered for serious mass and aesthetic muscle.",
    icon: "Dumbbell",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Weight Loss",
    desc: "Cardio-strength fusion plus diet coaching for visible fat-loss.",
    icon: "Flame",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Strength Training",
    desc: "Powerlifting fundamentals - squat, bench, deadlift mastery.",
    icon: "Anvil",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Athletic Conditioning",
    desc: "Sport-specific power, speed and explosiveness programming.",
    icon: "Zap",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Functional Training",
    desc: "Real-world movement, mobility and stability for everyday strength.",
    icon: "Activity",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "HIIT",
    desc: "High-intensity intervals that torch calories in under 30 minutes.",
    icon: "Timer",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cardio Zone",
    desc: "Endurance, heart-health and sustained calorie burn protocols.",
    icon: "Heart",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Personal Training",
    desc: "1-on-1 coaching with a certified expert and a personalised plan.",
    icon: "UserRound",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Women Fitness",
    desc: "Strength, toning and confidence in a comfortable, supportive space.",
    icon: "Sparkles",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Beginner Transformation",
    desc: "Zero-to-hero blueprint - posture, basics, habit-building.",
    icon: "Rocket",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Competition Prep",
    desc: "Elite peak-week protocols for stage-ready physique athletes.",
    icon: "Trophy",
    accent: "red",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Nutrition Guidance",
    desc: "Indian-meal-first diet plans tuned to your body & goal.",
    icon: "Apple",
    accent: "blue",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export const TRAINERS = [
  {
    name: "Rahul Verma",
    role: "Head Coach • Strength & Conditioning",
    cert: "ACE-CPT • IFBB Certified",
    experience: "9 yrs",
    specialty: "Powerlifting, Bodybuilding",
    bio: "Former state-level powerlifter. 200+ transformations delivered.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Priya Singh",
    role: "Women's Fitness & Fat Loss",
    cert: "K11 Certified Nutritionist",
    experience: "6 yrs",
    specialty: "Women fitness, Pre/Post natal",
    bio: "Specialised in body recomposition for women - sustainable, sculpted, strong.",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Amit Kumar",
    role: "Hypertrophy & Aesthetics",
    cert: "ISSA-CPT",
    experience: "7 yrs",
    specialty: "Bodybuilding, Competition prep",
    bio: "Sculpts national-level competition physiques with science-backed splits.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Suresh Yadav",
    role: "Functional & HIIT",
    cert: "NASM-CPT",
    experience: "5 yrs",
    specialty: "Athletic, Functional, HIIT",
    bio: "Brings athletic-grade conditioning to every member, every session.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export const FACILITIES = [
  {
    title: "Imported Strength Machines",
    desc: "Hammer Strength inspired plate-loaded equipment for next-level muscle stimulus.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Heavy Free Weights",
    desc: "Olympic barbells, dumbbells up to 50kg, full power racks & benches.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Functional Training Arena",
    desc: "Battle ropes, kettlebells, plyo boxes, sleds and rig - movement, unlocked.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cardio Zone",
    desc: "Treadmills, ellipticals, rowers and assault bikes with entertainment displays.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Stretching & Recovery",
    desc: "Dedicated mobility area, foam rollers and massage guns for recovery.",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Premium Lockers & Showers",
    desc: "Spotless changing rooms, secure lockers and refreshing showers.",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export const PLANS = [
  {
    name: "Monthly",
    price: 1499,
    per: "/ month",
    badge: null as string | null,
    features: [
      "Full gym floor access",
      "All cardio & strength zones",
      "Locker room access",
      "Free WiFi & water",
    ],
    cta: "Start Now",
    accent: "white" as const,
  },
  {
    name: "Quarterly",
    price: 3999,
    per: "/ 3 months",
    badge: "Save ₹500",
    features: [
      "Everything in Monthly",
      "Personalised workout plan",
      "Body composition test",
      "Nutrition starter guide",
    ],
    cta: "Choose Quarterly",
    accent: "white" as const,
  },
  {
    name: "Half-Yearly",
    price: 7499,
    per: "/ 6 months",
    badge: "Most Popular",
    features: [
      "Everything in Quarterly",
      "Monthly trainer review",
      "Priority class booking",
      "Bi-monthly progress photos",
      "1 free guest pass / month",
    ],
    cta: "Get Half-Yearly",
    accent: "fire" as const,
  },
  {
    name: "Yearly",
    price: 13999,
    per: "/ year",
    badge: "Best Value",
    features: [
      "Everything in Half-Yearly",
      "4 PT sessions included",
      "Premium diet consultation",
      "Free gym merchandise kit",
      "Locker reserved",
    ],
    cta: "Go Yearly",
    accent: "ice" as const,
  },
  {
    name: "VIP Transformation",
    price: 24999,
    per: "/ 12 weeks",
    badge: "Elite",
    features: [
      "Dedicated head coach",
      "Custom workout & diet plan",
      "Weekly 1-on-1 reviews",
      "Body composition tracking",
      "WhatsApp 24/7 support",
      "Guaranteed results or extension",
    ],
    cta: "Apply for VIP",
    accent: "vip" as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Aarav Mehta",
    role: "Lost 18 kg in 6 months",
    quote:
      "I was skeptical about gyms in Sheikhpura - Power Fitness completely changed my mind. Equipment is world-class and the coaches actually care.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Neha Sharma",
    role: "Toned & Confident",
    quote:
      "As a woman, I always felt out of place in regular gyms. Here the energy is pure motivation. Priya ma'am made me believe I can be strong.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Vikash Kumar",
    role: "+12 kg lean muscle",
    quote:
      "I've trained in Patna and even Delhi. This gym matches them - imported machines, real trainers, no nonsense. Worth every rupee.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kajal Raj",
    role: "Beginner to Athlete",
    quote:
      "Joined as a complete beginner. Three months later I'm doing things I never thought possible. The community here is unmatched.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Manish Raj",
    role: "Stage-Ready Physique",
    quote:
      "Coach Amit prepared me for my first competition. Discipline, science and hustle - that's Power Fitness in three words.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
  },
] as const;

export const TRANSFORMATIONS = [
  {
    name: "Rohan",
    months: 5,
    before: "92 kg",
    after: "74 kg",
    label: "Fat Loss",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sneha",
    months: 6,
    before: "Soft",
    after: "Toned",
    label: "Body Recomp",
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Aman",
    months: 8,
    before: "63 kg",
    after: "78 kg",
    label: "Muscle Gain",
    image:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ravi",
    months: 4,
    before: "Skinny",
    after: "Athletic",
    label: "Lean Build",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export const NAV_LINKS = [
  { href: "#programs", label: "Programs" },
  { href: "#trainers", label: "Trainers" },
  { href: "#facilities", label: "Facilities" },
  { href: "#pricing", label: "Pricing" },
  { href: "#transformations", label: "Results" },
  { href: "#contact", label: "Contact" },
] as const;
