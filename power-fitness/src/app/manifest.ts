import type { MetadataRoute } from "next";
import { GYM } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: GYM.name,
    short_name: "Power Fitness",
    description: GYM.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    orientation: "portrait",
    categories: ["health", "fitness", "lifestyle"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
