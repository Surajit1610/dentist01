import type { Metadata } from "next";
import localFont from "next/font/local";
import { motionSettings } from "../config/motion";
import { clinic, preview, siteUrl } from "../config/clinic";
import "./globals.css";

const editorial = localFont({ src: [{ path: "../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-normal.woff2", weight: "400 900", style: "normal" }, { path: "../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-italic.woff2", weight: "400 900", style: "italic" }], display: "swap", variable: "--font-editorial" });
const interfaceFont = localFont({ src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2", weight: "200 800", display: "swap", variable: "--font-interface" });
const description = "Explore dental care, learn what to expect at a consultation, and get to know IVORA Dental Studio.";

export const metadata: Metadata = {
  title: clinic.name,
  description,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: { title: clinic.name, description, type: "website", locale: "en_IN", images: siteUrl ? ["/images/hero.jpg"] : undefined },
  robots: { index: !preview, follow: !preview },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" data-motion={motionSettings.enabled ? "on" : "off"} className={editorial.variable + " " + interfaceFont.variable}><body>{children}</body></html>;
}

