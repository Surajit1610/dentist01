import type { MetadataRoute } from "next";
import { preview, siteUrl } from "../config/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(preview ? { disallow: "/" } : { allow: "/" }) },
    sitemap: siteUrl && !preview ? new URL("/sitemap.xml", siteUrl).href : undefined,
  };
}
