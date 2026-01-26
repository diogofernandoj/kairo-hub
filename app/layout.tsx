import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SCATTO | Tecnologia que trabalha por você",
  description:
    "Sites, sistemas e automações para quem não tem tempo a perder. Enquanto você cuida do seu negócio, a gente cuida da tecnologia.",
  keywords: [
    "site para autônomo",
    "sistema de agendamento",
    "automação whatsapp",
    "site para barbearia",
    "sistema para clínica",
    "landing page",
    "site para negócio local",
  ],
  authors: [{ name: "SCATTO" }],
  openGraph: {
    title: "SCATTO | Tecnologia que trabalha por você",
    description:
      "Sites, sistemas e automações para quem não tem tempo a perder. A tecnologia certa pro seu negócio crescer.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "SCATTO | Tecnologia que trabalha por você",
    description:
      "Sites, sistemas e automações para quem não tem tempo a perder. A tecnologia certa pro seu negócio crescer.",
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
