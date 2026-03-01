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
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />

      <div className="container-kairo relative z-10">
        {/* Header */}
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
            Menos processo. Mais resultado.{" "}
            <span className="text-[#6B6B6B]">Em semanas.</span>
          </h2>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative rounded-3xl bg-linear-to-br from-[#141414] via-[#0F0F0F] to-[#080808] border border-white/8 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/8 via-transparent to-indigo-500/5 pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-8 md:p-12 lg:p-16">
              {/* Content */}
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
                    Operação de hotel transformada em{" "}
                    <span className="bg-linear-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                      40 dias
                    </span>
                  </h3>

                  <p className="text-[#8A8A8A] text-lg mb-8 leading-relaxed">
                    Sistema completo de gestão com check-in digital, atendimento
                    24h via WhatsApp com IA, e dashboard de ocupação em tempo
                    real. Zero lead perdido. Custo operacional reduzido em 40%.
                    Time focado no que realmente importa.
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      {
                        value: "24/7",
                        label: "Atendimento",
                        gradient: "from-blue-400 to-blue-300",
                        border: "hover:border-blue-500/25",
                      },
                      {
                        value: "0%",
                        label: "Leads perdidos",
                        gradient: "from-emerald-400 to-green-400",
                        border: "hover:border-emerald-500/25",
                      },
                      {
                        value: "-40%",
                        label: "Custo operacional",
                        gradient: "from-indigo-400 to-purple-400",
                        border: "hover:border-indigo-500/25",
                      },
                    ].map((m) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.9 }
                        }
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="relative p-4 rounded-xl bg-[#080808] border border-white/5 transition-colors duration-300 group"
                      >
                        <div
                          className={`text-2xl md:text-3xl font-bold bg-linear-to-r ${m.gradient} bg-clip-text text-transparent mb-1`}
                        >
                          {m.value}
                        </div>
                        <div className="text-xs text-[#6B6B6B]">{m.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  <a
                    href="#contato"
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
                  </a>
                </motion.div>
              </div>

              {/* Mockup */}
              <motion.div
                style={{ y: mockupY }}
                className="relative order-1 lg:order-2 flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500/20 via-blue-400/10 to-transparent blur-3xl scale-150" />

                  {/* MacBook */}
                  <div className="relative w-[320px] md:w-[400px] lg:w-[480px] z-10">
                    <div className="relative rounded-t-xl bg-[#2A2A2A] border border-white/10 overflow-hidden shadow-2xl">
                      <div className="absolute top-0 left-0 right-0 h-6 bg-[#1A1A1A] flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[#3A3A3A]" />
                      </div>
                      <div className="mt-6 aspect-[16/10] bg-linear-to-br from-[#080808] to-[#141414] p-4">
                        <div className="h-full rounded-lg bg-[#0F0F0F] border border-white/5 p-4 overflow-hidden">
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
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            {["blue", "emerald", "violet"].map((c) => (
                              <div
                                key={c}
                                className="p-2 rounded-lg bg-[#1A1A1A]"
                              >
                                <div className="h-2 w-8 rounded bg-white/10 mb-1" />
                                <div
                                  className={`h-4 w-12 rounded bg-${c}-500/30`}
                                />
                              </div>
                            ))}
                          </div>
                          <div className="h-20 rounded-lg bg-[#1A1A1A] p-2">
                            <div className="flex items-end justify-around h-full gap-1">
                              {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85].map(
                                (h, i) => (
                                  <div
                                    key={i}
                                    className="w-full rounded-t bg-linear-to-t from-blue-500/50 to-blue-400/20"
                                    style={{ height: `${h}%` }}
                                  />
                                ),
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-3 bg-linear-to-b from-[#3A3A3A] to-[#2A2A2A] rounded-b-xl" />
                    <div className="h-1 bg-[#1A1A1A] mx-auto w-1/4 rounded-b-lg" />
                  </div>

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
                      <div className="relative rounded-[20px] md:rounded-[28px] bg-[#1A1A1A] border-4 border-[#2A2A2A] overflow-hidden shadow-2xl">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 rounded-full bg-black z-10" />
                        <div className="aspect-[9/19] bg-linear-to-br from-[#080808] to-[#0F0F0F] p-3 pt-8">
                          <div className="space-y-2">
                            {[
                              {
                                side: "end",
                                bg: "bg-blue-600",
                                text: "Gerar relatório mensal",
                              },
                              {
                                side: "start",
                                bg: "bg-[#2A2A2A]",
                                text: "Pronto! Enviado ao board.",
                              },
                              {
                                side: "end",
                                bg: "bg-blue-600",
                                text: "Comparativo com set?",
                              },
                              {
                                side: "start",
                                bg: "bg-[#2A2A2A]",
                                text: "+18% de receita ✓",
                              },
                            ].map((m, i) => (
                              <div key={i} className={`flex justify-${m.side}`}>
                                <div
                                  className={`px-3 py-1.5 rounded-2xl ${m.side === "end" ? "rounded-br-sm" : "rounded-bl-sm"} ${m.bg} text-[6px] md:text-[8px] text-white max-w-[80%]`}
                                >
                                  {m.text}
                                </div>
                              </div>
                            ))}
                          </div>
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

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-[#3A3A3A] text-sm">
            Sua empresa pode ser o próximo case de transformação.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
