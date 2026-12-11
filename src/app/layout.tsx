import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lalman — Commercial & Business Growth Professional",
  description:
    "Business development, sales and customer relationship experience built around thoughtful conversations, consistent follow-up and commercial execution.",
  applicationName: "Lalman",
  openGraph: {
    title: "Lalman — Building relationships. Creating opportunities.",
    description: "A commercial professional portfolio.",
    type: "website",
    images: [{ url: "/images/lalman-portrait.webp", width: 1280, height: 1280, alt: "Lalman, commercial professional" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalman — Commercial & Business Growth Professional",
    description: "Building relationships. Creating opportunities. Driving growth.",
    images: ["/images/lalman-portrait.webp"]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171916"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
