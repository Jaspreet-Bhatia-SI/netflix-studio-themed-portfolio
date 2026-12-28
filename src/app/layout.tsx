import type { Metadata } from "next";
import { Geist, Geist_Mono, UnifrakturMaguntia, Playfair_Display, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const blackletter = UnifrakturMaguntia({
  weight: "400",
  variable: "--font-blackletter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-editorial-display",
  subsets: ["latin"],
});

const baskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jbsi-netflix-studio.vercel.app"),
  title: "Jaspreet Bhatia — JBSI.TECHNOLOGIES | Full-Stack AI Developer",
  description:
    "Cinematic dark-studio portfolio of Jaspreet Bhatia — Full-Stack AI Developer & Cloud Engineer building autonomous AI agents, Curator AI & Foodzie.store.",
  keywords: [
    "Jaspreet Bhatia",
    "JBSI Technologies",
    "Full-Stack AI Developer",
    "Cloud Engineer",
    "Curator AI",
    "Foodzie",
  ],
  openGraph: {
    title: "JASPREET BHATIA — JBSI.TECHNOLOGIES",
    description:
      "Full-Stack AI Developer & Cloud Engineer • Autonomous AI agents, Next.js, FastAPI, Linux & Cloud.",
    url: "https://jbsi-netflix-studio.vercel.app",
    siteName: "JBSI.TECHNOLOGIES",
    type: "website",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Jaspreet Bhatia — JBSI.TECHNOLOGIES Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JASPREET BHATIA — JBSI.TECHNOLOGIES",
    description:
      "Full-Stack AI Developer & Cloud Engineer • Autonomous AI agents, Next.js, FastAPI, Linux & Cloud.",
    images: ["/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${blackletter.variable} ${playfair.variable} ${baskerville.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
