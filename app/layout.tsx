import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kairo Hub | Software Sob Demanda e Automações para Empresas",
  description:
    "Desenvolvemos software sob demanda e automações de alta performance para empresas que faturam alto. Elimine gargalos operacionais, reduza custos e multiplique a capacidade do seu time.",
  keywords: [
    "software sob demanda",
    "automação empresarial",
    "desenvolvimento de sistemas",
    "inteligência artificial para empresas",
    "automação de processos",
    "software personalizado",
    "agência de software B2B",
    "integração de sistemas",
    "RPA automação",
    "software para empresas",
  ],
  authors: [{ name: "Kairo Hub" }],
  openGraph: {
    title: "Kairo Hub | Software Sob Demanda e Automações para Empresas",
    description:
      "Software sob demanda e automações que eliminam gargalos, multiplicam a capacidade do seu time e protegem sua margem. Para empresas que não aceitam mediocridade.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kairo Hub | Software Sob Demanda e Automações para Empresas",
    description:
      "Software sob demanda e automações que eliminam gargalos, multiplicam a capacidade do seu time e protegem sua margem.",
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
