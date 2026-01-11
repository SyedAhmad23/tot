import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TOT - Taste Of Tomorrow | Premium Burgers in Model Town, Lahore",
  description:
    "Experience premium smashed burgers, crispy sandos, and bold flavors at TOT Restaurant in Model Town, Lahore. Where every bite is an experience.",
  keywords: [
    "TOT",
    "restaurant",
    "burgers",
    "Model Town",
    "Lahore",
    "smashed burgers",
    "food",
    "Pakistani restaurant",
  ],
  openGraph: {
    title: "TOT - Taste Of Tomorrow",
    description:
      "Premium smashed burgers and bold flavors in Model Town, Lahore",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
