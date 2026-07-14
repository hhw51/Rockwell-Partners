import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rockwellprop.com";

  // Core static/dynamic routes
  const routes = [
    "",
    "/zillow-solutions",
    "/airbnb-solutions",
    "/pricing",
    "/audit",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
