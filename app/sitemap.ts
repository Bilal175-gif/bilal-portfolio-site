import type { MetadataRoute } from "next";

import { projects } from "@/content/profile";

const baseUrl = "https://bilal-portfolio-site.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/about", "/learning", "/contact"];
  return [
    ...routes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: "monthly" as const })),
    ...projects.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
    })),
  ];
}
