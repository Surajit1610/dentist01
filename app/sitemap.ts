import type { MetadataRoute } from "next";
import { preview, siteUrl } from "../config/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl && !preview ? [{ url: new URL("/", siteUrl).href }] : [];
}
