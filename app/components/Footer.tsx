"use client";

import Link from "next/link";

function KairoIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 28 28" fill="none" className={className}>
      <line x1="14" y1="11" x2="14" y2="4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="17" x2="7.5" y2="23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="17" x2="20.5" y2="23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="14" cy="14" r="3.2" fill="currentColor" />
      <circle cx="14" cy="3" r="2" fill="currentColor" />
      <circle cx="6.5" cy="25" r="2" fill="currentColor" />
      <circle cx="21.5" cy="25" r="2" fill="currentColor" />
    </svg>
  );
}

const footerLinks = {
  navigation: [
    { label: "Cases", href: "#cases" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Processo", href: "#processo" },
    { label: "FAQ", href: "#faq" },
  ],
  contact: [
    {
      label: "contato@kairohub.com.br",
      href: "mailto:contato@kairohub.com.br",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2.667 2.667h10.666c.734 0 1.334.6 1.334 1.333v8c0 .733-.6 1.333-1.334 1.333H2.667c-.734 0-1.334-.6-1.334-1.333V4c0-.733.6-1.333 1.334-1.333z" />
          <path d="M14.667 4L8 8.667 1.333 4" />
        </svg>
      ),
    },
    {
      label: "(16) 99745-9170",
      href: "https://wa.me/5516997459170",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.116.133-.231.148-.428.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.116-.198-.014-.304.087-.403.087-.088.197-.231.296-.346.1-.116.133-.198.198-.33.068-.133.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.116-.007-.248-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.908.13 1.25.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.116-.943-.05-.084-.182-.133-.38-.232z" />
        </svg>
      ),
    },
    {
      label: "@kairohub",
      href: "https://instagram.com/kairohub",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 1.441c2.136 0 2.389.008 3.233.047 2.168.099 3.181 1.126 3.28 3.28.038.844.046 1.097.046 3.232s-.008 2.389-.046 3.233c-.099 2.148-1.106 3.18-3.28 3.28-.844.038-1.097.046-3.233.046s-2.388-.008-3.232-.046c-2.174-.1-3.181-1.132-3.28-3.28-.039-.844-.047-1.097-.047-3.233s.008-2.388.047-3.232c.099-2.153 1.11-3.181 3.28-3.28.844-.039 1.096-.047 3.232-.047zM8 0C5.827 0 5.555.01 4.702.048 1.797.182.182 1.794.048 4.702.01 5.555 0 5.827 0 8s.01 2.445.048 3.298c.134 2.905 1.746 4.52 4.654 4.654.853.038 1.125.048 3.298.048s2.445-.01 3.298-.048c2.902-.134 4.522-1.746 4.654-4.654.038-.853.048-1.125.048-3.298s-.01-2.445-.048-3.298C15.82 1.798 14.206.182 11.298.048 10.445.01 10.173 0 8 0zm0 3.892a4.108 4.108 0 1 0 0 8.216 4.108 4.108 0 0 0 0-8.216zm0 6.775a2.667 2.667 0 1 1 0-5.334 2.667 2.667 0 0 1 0 5.334zm4.27-7.896a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92z" />
        </svg>
      ),
    },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-white/5 py-10">
      <div className="container-kairo">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 group mb-6 block">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                <KairoIcon />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Kairo</span>
                <span className="text-xl font-light tracking-tight text-[#4A4A4A]">Hub</span>
              </div>
            </Link>
            <p className="text-[#6B6B6B] mb-8 text-sm leading-relaxed max-w-xs">
              Software sob demanda e automações para empresas que faturam alto e
              não podem perder tempo com tecnologia medíocre.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] uppercase tracking-wider mb-6">Navegação</h4>
            <ul className="space-y-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[#6B6B6B] hover:text-[#FAFAFA] transition-colors duration-200 text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] uppercase tracking-wider mb-6">Contato</h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 text-[#6B6B6B] hover:text-[#FAFAFA] transition-colors duration-200 text-sm"
                  >
                    <span className="text-blue-400">{link.icon}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#3A3A3A] text-sm">
            Kairo Hub © {currentYear} — Software sob demanda para quem não aceita mediocridade
          </p>
          <div className="flex items-center gap-8 text-sm text-[#3A3A3A]">
            <Link href="#" className="hover:text-[#FAFAFA] transition-colors duration-200">Política de Privacidade</Link>
            <Link href="#" className="hover:text-[#FAFAFA] transition-colors duration-200">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
