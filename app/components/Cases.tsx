"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

export default function Cases() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mockupY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={sectionRef}
      id="cases"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="container-scatto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Case de Sucesso
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] max-w-4xl mx-auto">
            Do checkout automático ao atendimento via IA
          </h2>
        </motion.div>

        {/* Case Study Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#0F0F0F] to-[#0A0A0A] border border-white/10 overflow-hidden">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/10 pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-8 md:p-12 lg:p-16">
              {/* Content Side */}
              <div className="flex flex-col justify-center order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    Hotel & Hospitalidade
                  </div>

                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#FAFAFA] mb-6 leading-tight">
                    Como transformamos a operação de um{" "}
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Hotel em 20 dias
                    </span>
                  </h3>

                  <p className="text-[#8A8A8A] text-lg mb-8 leading-relaxed">
                    Sistema completo de gestão com check-in digital, atendimento
                    24h via WhatsApp com IA, e dashboard de ocupação em tempo
                    real. O hotel passou a capturar 100% dos leads e reduziu
                    custos operacionais drasticamente.
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.9 }
                      }
                      transition={{ duration: 0.5, delay: 0.6 }}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative p-5 rounded-xl bg-[#0A0A0A] border border-white/5 group-hover:border-blue-500/30 transition-colors duration-300">
                        <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                          24/7
                        </div>
                        <div className="text-sm text-[#6B6B6B]">
                          Atendimento Ativo
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.9 }
                      }
                      transition={{ duration: 0.5, delay: 0.7 }}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-green-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative p-5 rounded-xl bg-[#0A0A0A] border border-white/5 group-hover:border-emerald-500/30 transition-colors duration-300">
                        <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-1">
                          0%
                        </div>
                        <div className="text-sm text-[#6B6B6B]">
                          Leads Perdidos
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* CTA */}
                  <motion.a
                    href="#contato"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="inline-flex items-center gap-2 text-blue-400 font-medium group"
                  >
                    <span>Quero resultados assim</span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path
                        d="M4.16669 10H15.8334M15.8334 10L10 4.16669M15.8334 10L10 15.8334"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.a>
                </motion.div>
              </div>

              {/* Mockup Side */}
              <motion.div
                style={{ y: mockupY }}
                className="relative order-1 lg:order-2 flex items-center justify-center"
              >
                <div className="relative">
                  {/* Glow behind devices */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-cyan-500/20 to-transparent blur-3xl scale-150" />

                  {/* MacBook */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, rotateY: -10 }}
                    animate={
                      isInView
                        ? { opacity: 1, y: 0, rotateY: 0 }
                        : { opacity: 0, y: 20, rotateY: -10 }
                    }
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative z-10"
                  >
                    <div className="relative w-[320px] md:w-[400px] lg:w-[480px]">
                      {/* MacBook Frame */}
                      <div className="relative rounded-t-xl bg-[#2A2A2A] border border-white/10 overflow-hidden shadow-2xl">
                        {/* Screen bezel */}
                        <div className="absolute top-0 left-0 right-0 h-6 bg-[#1A1A1A] flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-[#3A3A3A]" />
                        </div>
                        {/* Screen content */}
                        <div className="mt-6 aspect-[16/10] bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] p-4">
                          {/* Dashboard mockup */}
                          <div className="h-full rounded-lg bg-[#0F0F0F] border border-white/5 p-4 overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                                </div>
                                <div className="h-3 w-24 rounded bg-white/10" />
                              </div>
                              <div className="flex gap-2">
                                <div className="h-6 w-16 rounded bg-blue-500/20" />
                                <div className="h-6 w-6 rounded bg-white/10" />
                              </div>
                            </div>
                            {/* Stats row */}
                            <div className="grid grid-cols-3 gap-2 mb-4">
                              <div className="p-2 rounded-lg bg-[#1A1A1A]">
                                <div className="h-2 w-8 rounded bg-white/10 mb-1" />
                                <div className="h-4 w-12 rounded bg-blue-500/30" />
                              </div>
                              <div className="p-2 rounded-lg bg-[#1A1A1A]">
                                <div className="h-2 w-8 rounded bg-white/10 mb-1" />
                                <div className="h-4 w-10 rounded bg-emerald-500/30" />
                              </div>
                              <div className="p-2 rounded-lg bg-[#1A1A1A]">
                                <div className="h-2 w-8 rounded bg-white/10 mb-1" />
                                <div className="h-4 w-14 rounded bg-amber-500/30" />
                              </div>
                            </div>
                            {/* Chart area */}
                            <div className="h-20 rounded-lg bg-[#1A1A1A] p-2">
                              <div className="flex items-end justify-around h-full gap-1">
                                {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85].map(
                                  (h, i) => (
                                    <div
                                      key={i}
                                      className="w-full rounded-t bg-gradient-to-t from-blue-500/50 to-cyan-500/30"
                                      style={{ height: `${h}%` }}
                                    />
                                  ),
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* MacBook base */}
                      <div className="h-3 bg-gradient-to-b from-[#3A3A3A] to-[#2A2A2A] rounded-b-xl" />
                      <div className="h-1 bg-[#1A1A1A] mx-auto w-1/4 rounded-b-lg" />
                    </div>
                  </motion.div>

                  {/* iPhone */}
                  <motion.div
                    initial={{ opacity: 0, x: 30, y: 20 }}
                    animate={
                      isInView
                        ? { opacity: 1, x: 0, y: 0 }
                        : { opacity: 0, x: 30, y: 20 }
                    }
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="absolute -bottom-4 -right-4 md:-right-8 z-20"
                  >
                    <div className="relative w-[100px] md:w-[140px]">
                      {/* iPhone Frame */}
                      <div className="relative rounded-[20px] md:rounded-[28px] bg-[#1A1A1A] border-4 border-[#2A2A2A] overflow-hidden shadow-2xl">
                        {/* Dynamic Island */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 rounded-full bg-black z-10" />
                        {/* Screen content */}
                        <div className="aspect-[9/19] bg-gradient-to-br from-[#0A0A0A] to-[#0F0F0F] p-3 pt-8">
                          {/* Chat mockup */}
                          <div className="space-y-2">
                            <div className="flex justify-end">
                              <div className="px-3 py-1.5 rounded-2xl rounded-br-sm bg-blue-500 text-[6px] md:text-[8px] text-white max-w-[80%]">
                                Quero fazer reserva
                              </div>
                            </div>
                            <div className="flex justify-start">
                              <div className="px-3 py-1.5 rounded-2xl rounded-bl-sm bg-[#2A2A2A] text-[6px] md:text-[8px] text-white/80 max-w-[80%]">
                                Olá! Qual data?
                              </div>
                            </div>
                            <div className="flex justify-end">
                              <div className="px-3 py-1.5 rounded-2xl rounded-br-sm bg-blue-500 text-[6px] md:text-[8px] text-white max-w-[80%]">
                                15 a 20 de Março
                              </div>
                            </div>
                            <div className="flex justify-start">
                              <div className="px-3 py-1.5 rounded-2xl rounded-bl-sm bg-[#2A2A2A] text-[6px] md:text-[8px] text-white/80 max-w-[80%]">
                                Temos disponibilidade!
                              </div>
                            </div>
                          </div>
                          {/* Input */}
                          <div className="absolute bottom-3 left-3 right-3">
                            <div className="h-6 rounded-full bg-[#2A2A2A] border border-white/10" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Future cases hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-[#6B6B6B] text-sm">
            Seja a próxima história de transformação...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
