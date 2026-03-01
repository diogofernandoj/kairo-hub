"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="contato" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-linear-to-b from-blue-600/8 via-blue-500/4 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-linear-to-t from-indigo-600/4 to-transparent rounded-full blur-3xl" />
      <div className="absolute inset-0 grid-pattern" />

      <div className="container-kairo relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAFAFA] mb-6 leading-tight"
          >
            Empresas que faturam alto
            <br />
            <span className="bg-linear-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
              não podem perder tempo.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-xl text-[#8A8A8A] mb-8 sm:mb-12 max-w-2xl mx-auto"
          >
            Agende um diagnóstico estratégico gratuito. Vamos analisar sua
            operação e identificar exatamente onde você está deixando dinheiro
            na mesa — ou travando o crescimento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8"
          >
            <Link
              href="https://wa.me/5516997459170"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block"
            >
              <span className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-500 rounded-xl blur-xl opacity-40 group-hover:opacity-65 transition-opacity duration-300" />
              <span className="relative inline-flex items-center gap-3 px-6 py-4 sm:px-10 sm:py-5 bg-linear-to-r from-blue-600 to-blue-500 text-white font-semibold text-base sm:text-lg rounded-xl hover:shadow-[0_20px_50px_rgba(59,130,246,0.35)] transition-all duration-300 hover:-translate-y-1">
                <span className="hidden sm:inline">Quero um diagnóstico da minha operação</span>
                <span className="sm:hidden">Quero um diagnóstico</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="mt-4 text-sm text-[#4A4A4A]"
            >
              30 minutos. Sem compromisso. Proposta em 24h.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-8 pt-12 border-t border-white/8"
          >
            {["Diagnóstico gratuito", "Proposta em 24h", "ROI claro antes de começar", "Código 100% seu"].map((text) => (
              <div key={text} className="flex items-center gap-2 text-[#6B6B6B]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-400">
                  <path d="M16.667 5L7.5 14.167 3.333 10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm">{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
