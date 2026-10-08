import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { films } from "@/data/portfolio";

// 静态导出（output: export）下需声明为完全静态。
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...films.map((film) => ({
      url: `${SITE_URL}/projects/${film.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
