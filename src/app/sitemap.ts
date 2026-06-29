import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/internship",
  "/skills",
  "/projects",
  "/education",
  "/faq",
  "/contact",
  "/sitemap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://portfolio-five-zeta-hk4c8tu2dc.vercel.app";

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
