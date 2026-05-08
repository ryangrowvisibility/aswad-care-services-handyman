import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "ASWAD Care Services — Handyman, Painting & Property Maintenance | Hamilton",
  description:
    "ASWAD Care Services offers handyman, painting, carpentry, property inspection, and home repair services in Hamilton and surrounding areas. 5.0 stars across 17 Google reviews.",
  keywords: ["handyman Hamilton", "painting Hamilton", "property maintenance", "carpentry", "home repair Ontario"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
