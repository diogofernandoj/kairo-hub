import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nero Digital | Software Sob Medida",
  description:
    "Software sob medida para negócios que querem escalar. Da landing page ao sistema complexo, transformamos ideias em produtos digitais que geram resultado.",
  keywords: [
    "software house",
    "desenvolvimento web",
    "landing page",
    "sistema de reservas",
    "automação whatsapp",
    "dashboards",
    "software sob medida",
  ],
  authors: [{ name: "Nero Digital" }],
  openGraph: {
    title: "Nero Digital | Software Sob Medida",
    description:
      "Software sob medida para negócios que querem escalar. Da landing page ao sistema complexo.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nero Digital | Software Sob Medida",
    description:
      "Software sob medida para negócios que querem escalar. Da landing page ao sistema complexo.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
