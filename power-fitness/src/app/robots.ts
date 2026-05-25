import type { MetadataRoute } from "next";
import { GYM } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${GYM.url}/sitemap.xml`,
    host: GYM.url,
  };
}
