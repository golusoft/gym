import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GYM } from "@/lib/constants";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(GYM.url),
  title: {
    default: `${GYM.name} | ${GYM.tagline}`,
    template: `%s | ${GYM.name}`,
  },
  description:
    "Power Fitness Gym is Sheikhpura's most premium fitness destination. Modern imported equipment, expert certified trainers, real body transformations, weight loss & muscle building programs. Visit us near Nagar Parishad, Khandpar.",
  keywords: [
    "best gym in Sheikhpura",
    "fitness center in Sheikhpura",
    "gym near me Sheikhpura",
    "Power Fitness Gym",
    "weight loss gym Sheikhpura",
    "bodybuilding gym Bihar",
    "personal trainer Sheikhpura",
    "modern gym in Bihar",
    "best fitness gym Bihar",
    "Khandpar gym",
    "Nagar Parishad gym",
  ],
  authors: [{ name: GYM.name }],
  creator: GYM.name,
  publisher: GYM.name,
  alternates: { canonical: "/" },
  category: "Health & Fitness",
  applicationName: GYM.name,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: GYM.url,
    siteName: GYM.name,
    title: `${GYM.name} - ${GYM.tagline}`,
    description:
      "Build the strongest version of yourself. Elite training, modern imported equipment, expert coaches and real body transformations - in Sheikhpura.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: `${GYM.name} - Premium Fitness Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${GYM.name} | ${GYM.tagline}`,
    description:
      "Sheikhpura's most premium gym. Imported equipment, expert coaches, transformation programs.",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HealthClub", "ExerciseGym"],
  "@id": `${GYM.url}#gym`,
  name: GYM.name,
  description:
    "Premium fitness destination in Sheikhpura with modern imported equipment, expert coaches and real body transformation programs.",
  url: GYM.url,
  telephone: GYM.phone,
  priceRange: "₹₹",
  image: [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${GYM.address.line1}, ${GYM.address.line2}`,
    addressLocality: "Sheikhpura",
    addressRegion: GYM.address.region,
    postalCode: GYM.address.pincode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GYM.geo.latitude,
    longitude: GYM.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "05:00",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "06:00",
      closes: "12:00",
    },
  ],
  sameAs: [
    GYM.socials.instagram,
    GYM.socials.facebook,
    GYM.socials.youtube,
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Imported Machines", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Weights", value: true },
    { "@type": "LocationFeatureSpecification", name: "Cardio Zone", value: true },
    { "@type": "LocationFeatureSpecification", name: "Functional Training", value: true },
    { "@type": "LocationFeatureSpecification", name: "Personal Training", value: true },
    { "@type": "LocationFeatureSpecification", name: "Lockers", value: true },
    { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Water Purifier", value: true },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "318",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebas.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="min-h-full bg-[var(--color-ink)] text-[var(--color-foreground)] selection:bg-[var(--color-neon-red)]/40">
        {children}
      </body>
    </html>
  );
}
