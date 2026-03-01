"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navItems = [
  { label: "Cases", href: "#cases" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Processo", href: "#processo" },
  { label: "FAQ", href: "#faq" },
];

// Hub icon: 3 nodes connected to a central point (represents Kairo Hub)
function KairoIcon({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      {/* Spokes */}
      <line x1="14" y1="11" x2="14" y2="4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="17" x2="7.5" y2="23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="17" x2="20.5" y2="23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* Center node */}
      <circle cx="14" cy="14" r="3.2" fill="currentColor" />
      {/* Outer nodes */}
      <circle cx="14" cy="3" r="2" fill="currentColor" />
      <circle cx="6.5" cy="25" r="2" fill="currentColor" />
      <circle cx="21.5" cy="25" r="2" fill="currentColor" />
    </svg>
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="container-kairo">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                <KairoIcon className="w-5 h-5" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Kairo</span>
                <span className="text-xl font-light tracking-tight text-[#4A4A4A] group-hover:text-blue-400 transition-colors duration-200">Hub</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-[#8A8A8A] hover:text-[#FAFAFA] transition-colors duration-200 animated-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="hidden md:block">
              <Link href="#contato" className="group relative inline-block">
                <span className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-500 rounded-lg blur opacity-25 group-hover:opacity-45 transition-opacity duration-200" />
                <span className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold rounded-lg hover:shadow-[0_8px_24px_rgba(59,130,246,0.35)] transition-all duration-200">
                  Agendar Diagnóstico
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
                    <path d="M3.33337 8H12.6667M12.6667 8L8.00004 3.33334M12.6667 8L8.00004 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 6 : 0 }} className="w-6 h-0.5 bg-[#FAFAFA] origin-center" />
                <motion.span animate={{ opacity: isMobileMenuOpen ? 0 : 1 }} className="w-6 h-0.5 bg-[#FAFAFA]" />
                <motion.span animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -6 : 0 }} className="w-6 h-0.5 bg-[#FAFAFA] origin-center" />
              </div>
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.nav
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              className="absolute top-20 left-0 right-0 bg-[#080808] border-b border-white/10"
            >
              <ul className="container-kairo py-6 flex flex-col gap-4">
                {navItems.map((item, index) => (
                  <motion.li key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 text-lg font-medium text-[#FAFAFA] hover:text-blue-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="pt-4">
                  <Link
                    href="#contato"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg"
                  >
                    Agendar Diagnóstico
                  </Link>
                </motion.li>
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
