import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://alexis-krenz-portfolio.vercel.app/sitemap.xml",
  };
}
