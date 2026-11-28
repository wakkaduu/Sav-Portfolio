import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/metadata";
import { featuredProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/work", "/archive", "/about", "/contact",
    ...featuredProjects.map(({ slug }) => `/work/${slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
