import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://alexis-krenz-portfolio.vercel.app",
      lastModified: new Date(),
    },
  ];
}
