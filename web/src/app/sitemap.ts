import type { MetadataRoute } from "next";

const BASE_URL = "https://esurpys.vercel.app";
const LAST_MODIFIED = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/navigator",
    "/world-navigator",
    "/countries",
    "/countries/united-states",
    "/countries/united-kingdom",
    "/countries/germany",
    "/countries/canada",
    "/countries/australia",
    "/countries/netherlands",
    "/us",
    "/uk",
    "/de",
    "/ca",
    "/au",
    "/nl",
    "/about",
    "/disclaimer",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/navigator" ? 0.9 : 0.8,
  }));
}