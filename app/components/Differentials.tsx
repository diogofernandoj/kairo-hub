"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Differentials() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#080808] via-[#0D0D0D] to-[#080808]" />
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/4 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/4 blur-3xl rounded-full" />

      <div className="container-kairo relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-6 block"
          >
            Por que a Kairo Hub?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#FAFAFA] mb-8 leading-tight"
          >
            Não somos uma fábrica de software.{" "}
            <span className="text-[#3A3A3A]">
              Nem uma agência de marketing com site bonito.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl md:text-2xl text-[#8A8A8A] mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            Somos o{" "}
            <span className="text-[#FAFAFA] font-semibold">parceiro tecnológico estratégico</span>{" "}
            de empresas que já chegaram em um patamar onde tecnologia medíocre
            custa caro demais.{" "}
            <span className="bg-linear-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent font-semibold">
              Construímos o que você não encontra pronto.
            </span>
          </motion.p>

          {/* Tech badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {["Next.js", "React", "OpenAI", "Claude AI", "TypeScript", "Node.js", "PostgreSQL", "AWS"].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                className="px-4 py-2 rounded-full bg-[#141414] border border-white/8 text-sm text-[#6B6B6B] hover:text-[#FAFAFA] hover:border-blue-500/25 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="w-24 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent mx-auto my-16"
          />

          {/* Value props */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                ),
                title: "Parceiro de resultado",
                description: "Não entregamos e sumimos. Estamos do seu lado enquanto o negócio cresce.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: "Time sênior",
                description: "Nenhum junior aprendendo no seu projeto. Engenheiros experientes do início ao fim.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20V10M18 20V4M6 20v-4" />
                  </svg>
                ),
                title: "ROI mensurável",
                description: "Se não tem retorno claro, não começamos. Simples assim.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500/15 to-blue-400/5 flex items-center justify-center text-blue-400 mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#FAFAFA] mb-2">{item.title}</h3>
                <p className="text-[#6B6B6B] text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
