"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerLinks = {
  navigation: [
    { label: "Projetos", href: "#cases" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Sobre", href: "#sobre" },
    { label: "Blog", href: "#" },
  ],
  contact: [
    {
      label: "contato@nerodigital.com.br",
      href: "mailto:contato@nerodigital.com.br",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2.667 2.667h10.666c.734 0 1.334.6 1.334 1.333v8c0 .733-.6 1.333-1.334 1.333H2.667c-.734 0-1.334-.6-1.334-1.333V4c0-.733.6-1.333 1.334-1.333z" />
          <path d="M14.667 4L8 8.667 1.333 4" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/5511999999999",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M13.333 2.667a6.667 6.667 0 00-11.2 7.066L1.333 14l4.4-.867a6.667 6.667 0 007.6-10.466z" />
          <path d="M10.4 9.467c-.267.133-1.6.8-1.867.867-.266.067-.4.067-.533-.133-.134-.2-.534-.667-.667-.8-.133-.134-.267-.134-.4-.067-.133.067-.8.267-1.467.867-.533.467-.867.933-1 1.133-.133.2 0 .333.1.4.1.067.267.2.4.333.133.134.133.2.2.334.067.133.067.267 0 .4-.067.133-.533 1.266-.733 1.733-.2.467-.4.4-.534.4h-.466c-.133 0-.4-.067-.6-.333-.2-.267-.8-.8-.8-1.934 0-1.133.867-2.2.933-2.333.067-.133 1.6-2.533 3.934-3.467.533-.2.933-.333 1.267-.4.533-.133 1-.133 1.4-.067.433.067 1.333.534 1.533 1.067.2.533.2 1 .133 1.067-.067.067-.2.133-.467.267z" />
        </svg>
      ),
    },
  ],
  social: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/company/nerodigital",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M17.04 17.043h-2.962v-4.64c0-1.107-.023-2.531-1.544-2.531-1.544 0-1.78 1.204-1.78 2.449v4.722H7.793V7.5h2.844v1.3h.039c.397-.75 1.364-1.54 2.807-1.54 3.001 0 3.556 1.974 3.556 4.545v5.238zM4.449 6.194c-.954 0-1.72-.771-1.72-1.72s.766-1.72 1.72-1.72 1.72.771 1.72 1.72-.771 1.72-1.72 1.72zm1.484 10.85h-2.97V7.5h2.97v9.543zM18.522 0H1.476C.66 0 0 .645 0 1.441v17.114C0 19.352.66 20 1.476 20h17.042c.815 0 1.482-.648 1.482-1.441V1.44C20 .645 19.333 0 18.518 0h.004z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "https://instagram.com/nerodigital",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10 1.802c2.67 0 2.987.01 4.042.058 2.71.123 3.976 1.409 4.099 4.099.048 1.054.057 1.37.057 4.04 0 2.672-.01 2.988-.057 4.042-.124 2.687-1.387 3.975-4.1 4.099-1.054.048-1.37.058-4.041.058-2.67 0-2.987-.01-4.04-.058-2.718-.124-3.977-1.416-4.1-4.1-.048-1.054-.058-1.37-.058-4.041 0-2.67.01-2.986.058-4.04.124-2.69 1.387-3.977 4.1-4.1 1.054-.047 1.37-.057 4.04-.057zM10 0C7.284 0 6.944.012 5.878.06 2.246.227.228 2.242.06 5.877.012 6.944 0 7.284 0 10s.012 3.057.06 4.123c.167 3.632 2.182 5.65 5.817 5.817 1.067.048 1.407.06 4.123.06s3.057-.012 4.123-.06c3.629-.167 5.652-2.182 5.816-5.817.05-1.066.061-1.407.061-4.123s-.012-3.056-.06-4.122C19.777 2.249 17.76.228 14.124.06 13.057.012 12.716 0 10 0zm0 4.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: "https://github.com/nerodigital",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0110 4.836c.85.004 1.705.114 2.504.337 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.138 18.163 20 14.418 20 10c0-5.523-4.477-10-10-10z" />
        </svg>
      ),
    },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      <div className="container-nero py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-1 group mb-6">
              <span className="text-2xl font-extrabold tracking-tight text-[#FAFAFA]">
                NERO
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] group-hover:scale-125 transition-transform duration-200" />
            </Link>
            <p className="text-[#6B6B6B] mb-6">
              Software sob medida para negócios que querem escalar.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] uppercase tracking-wider mb-6">
              Navegação
            </h4>
            <ul className="space-y-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#8A8A8A] hover:text-[#FAFAFA] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] uppercase tracking-wider mb-6">
              Contato
            </h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-3 text-[#8A8A8A] hover:text-[#FAFAFA] transition-colors duration-200"
                  >
                    <span className="text-[#FF6B35]">{link.icon}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] uppercase tracking-wider mb-6">
              Redes sociais
            </h4>
            <div className="flex gap-4">
              {footerLinks.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#6B6B6B] hover:text-[#FAFAFA] hover:bg-[#FF6B35]/10 transition-all duration-200"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6B6B6B] text-sm">
            &copy; {currentYear} Nero Digital. CNPJ XX.XXX.XXX/0001-XX
          </p>
          <div className="flex items-center gap-6 text-sm text-[#6B6B6B]">
            <Link
              href="#"
              className="hover:text-[#FAFAFA] transition-colors duration-200"
            >
              Política de Privacidade
            </Link>
            <Link
              href="#"
              className="hover:text-[#FAFAFA] transition-colors duration-200"
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
