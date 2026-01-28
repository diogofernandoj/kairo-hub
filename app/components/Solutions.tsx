"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const solutions = [
  {
    number: "01",
    title: "Venda enquanto eles dormem.",
    subtitle: "Atendimento Inteligente (IA)",
    description:
      "Integramos agentes de IA no seu WhatsApp e Instagram que qualificam leads, tiram dúvidas e agendam reuniões. Não é um robô travado; é um vendedor que aprende com seu negócio.",
    gradient: "from-blue-500 to-cyan-500",
    glowColor: "blue",
    features: [
      "Atendimento 24/7 sem pausas",
      "Qualificação automática de leads",
      "Aprende com seu histórico de vendas",
    ],
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
        <path d="M25 7h2a2 2 0 012 2v16l-4-4h-8a2 2 0 01-2-2v-2" />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
        <circle cx="14" cy="10" r="1" fill="currentColor" />
        <circle cx="18" cy="10" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Software que não engasga.",
    subtitle: "Sistemas Web Sob Medida",
    description:
      "Landing pages de alta conversão, sistemas de reserva, dashboards financeiros e plataformas de gestão. Construímos a espinha dorsal digital da sua empresa com tecnologia de ponta.",
    gradient: "from-violet-500 to-purple-500",
    glowColor: "violet",
    features: [
      "Performance de carregamento < 2s",
      "Dashboards em tempo real",
      "Arquitetura escalável",
      "Design focado em conversão",
    ],
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="26" height="18" rx="2" />
        <path d="M3 9h26" />
        <path d="M7 7h.01" />
        <path d="M11 7h.01" />
        <path d="M3 23h26v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2z" />
        <path d="M10 15l3 3-3 3" />
        <path d="M17 18h5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Elimine o trabalho braçal.",
    subtitle: "Automação de Processos",
    description:
      "Conectamos suas ferramentas. Emissão de notas, relatórios de comissão e controle de estoque integrados. Menos erro humano, mais margem de lucro.",
    gradient: "from-emerald-500 to-teal-500",
    glowColor: "emerald",
    features: [
      "Integração com ERPs e CRMs",
      "Relatórios automáticos",
      "Fluxos de trabalho otimizados",
      "Redução de erros operacionais",
    ],
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 4v6a2 2 0 01-2 2H4" />
        <path d="M28 12v6a2 2 0 01-2 2h-6" />
        <path d="M20 28v-6a2 2 0 012-2h6" />
        <path d="M4 20v-6a2 2 0 012-2h6" />
        <circle cx="16" cy="16" r="4" />
        <path d="M16 12v-2" />
        <path d="M16 22v-2" />
        <path d="M12 16h-2" />
        <path d="M22 16h-2" />
      </svg>
    ),
  },
];

function StickyCard({
  solution,
  index,
}: {
  solution: (typeof solutions)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="sticky"
      style={{
        top: `${100 + index * 24}px`,
        zIndex: 10 + index,
      }}
    >
      <div
        className={`relative rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#0A0A0A] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 hover:border-white/20`}
      >
        {/* Gradient glow on top */}
        <div
          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${solution.gradient}`}
        />

        {/* Background glow */}
        <div
          className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${solution.gradient} opacity-5 blur-3xl pointer-events-none`}
        />

        <div className="relative p-8 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span
                  className={`text-5xl font-bold bg-gradient-to-r ${solution.gradient} bg-clip-text text-transparent opacity-50`}
                >
                  {solution.number}
                </span>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${solution.gradient} bg-opacity-20 flex items-center justify-center text-white`}
                >
                  {solution.icon}
                </div>
              </div>

              <span className="text-[#6B6B6B] text-sm font-medium uppercase tracking-wider mb-2 block">
                {solution.subtitle}
              </span>

              <h3
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r ${solution.gradient} bg-clip-text text-transparent leading-tight`}
              >
                {solution.title}
              </h3>

              <p className="text-[#8A8A8A] text-lg leading-relaxed mb-8 max-w-lg">
                {solution.description}
              </p>

              {/* Features */}
              <ul className="space-y-3">
                {solution.features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3 text-[#FAFAFA]"
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-gradient-to-br ${solution.gradient} flex items-center justify-center`}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 3L4.5 8.5 2 6" />
                      </svg>
                    </span>
                    <span className="text-sm md:text-base">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Visual */}
            <div className="relative hidden lg:block">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-10 blur-3xl scale-150`}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative"
              >
                {/* Abstract visual representation */}
                <div className="relative w-full aspect-square max-w-md mx-auto">
                  {/* Outer ring */}
                  <div
                    className={`absolute inset-0 rounded-full border-2 border-dashed opacity-20 ${
                      solution.glowColor === "blue"
                        ? "border-blue-500"
                        : solution.glowColor === "violet"
                          ? "border-violet-500"
                          : "border-emerald-500"
                    }`}
                  />
                  {/* Middle ring */}
                  <div
                    className={`absolute inset-8 rounded-full border opacity-30 ${
                      solution.glowColor === "blue"
                        ? "border-cyan-500"
                        : solution.glowColor === "violet"
                          ? "border-purple-500"
                          : "border-teal-500"
                    }`}
                  />
                  {/* Inner circle */}
                  <div
                    className={`absolute inset-16 rounded-full bg-gradient-to-br ${solution.gradient} opacity-20`}
                  />
                  {/* Center icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center text-white shadow-2xl`}
                    >
                      <div className="scale-150">{solution.icon}</div>
                    </div>
                  </div>
                  {/* Floating elements */}
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 20 + i * 5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0"
                      style={{ transform: `rotate(${i * 90}deg)` }}
                    >
                      <div
                        className={`absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br ${solution.gradient}`}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Solutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="solucoes"
      className="py-20 md:py-32 bg-[#0A0A0A] relative"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="container-scatto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            O Ecossistema Scatto
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-6">
            Tecnologia que trabalha por você
          </h2>
          <p className="text-[#8A8A8A] text-lg max-w-2xl mx-auto">
            Três pilares que transformam sua operação: inteligência artificial,
            sistemas sob medida e automação inteligente.
          </p>
        </motion.div>

        {/* Sticky Cards */}
        <div className="space-y-8 pb-40">
          {solutions.map((solution, index) => (
            <StickyCard
              key={solution.number}
              solution={solution}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
