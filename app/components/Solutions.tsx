"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const solutions = [
  {
    number: "01",
    title: "Software que escala com o seu negócio.",
    subtitle: "Desenvolvimento Sob Demanda",
    description:
      "Sistemas de gestão, portais internos, dashboards financeiros, ERPs e plataformas personalizadas. Construímos exatamente o que a sua operação precisa — sem compromisso com o que não faz sentido para você.",
    gradient: "from-blue-500 to-blue-400",
    gradientText: "from-blue-400 to-blue-300",
    borderHover: "hover:border-blue-500/20",
    glowColor: "bg-blue-500/8",
    features: [
      "Escopo e arquitetura definidos com você",
      "Dashboards e relatórios em tempo real",
      "Integração com sistemas legados",
      "Performance e segurança enterprise",
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="26" height="18" rx="2" />
        <path d="M3 9h26M7 7h.01M11 7h.01M3 23h26v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2z" />
        <path d="M10 15l3 3-3 3M17 18h5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Automações que eliminam trabalho manual.",
    subtitle: "Automação de Processos (RPA + IA)",
    description:
      "Conectamos seus sistemas e eliminamos tarefas repetitivas. Emissão de notas, conciliações, relatórios automáticos, gestão de estoque — tudo rodando sozinho enquanto seu time foca no que importa.",
    gradient: "from-violet-500 to-indigo-500",
    gradientText: "from-violet-400 to-indigo-400",
    borderHover: "hover:border-violet-500/20",
    glowColor: "bg-violet-500/8",
    features: [
      "Integração entre ERPs, CRMs e plataformas",
      "Relatórios automáticos para gestão e board",
      "Redução drástica de erros operacionais",
      "Fluxos que se adaptam ao crescimento",
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v6a2 2 0 01-2 2H4M28 12v6a2 2 0 01-2 2h-6M20 28v-6a2 2 0 012-2h6M4 20v-6a2 2 0 012-2h6" />
        <circle cx="16" cy="16" r="4" />
        <path d="M16 12v-2M16 22v-2M12 16h-2M22 16h-2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "IA aplicada onde gera retorno real.",
    subtitle: "Inteligência Artificial Aplicada",
    description:
      "Agentes de IA no WhatsApp, Instagram e email que qualificam leads e atendem 24h. IA em análise de dados, previsões e suporte à decisão — não como hype, mas como ferramenta de resultado.",
    gradient: "from-sky-500 to-cyan-500",
    gradientText: "from-sky-400 to-cyan-400",
    borderHover: "hover:border-sky-500/20",
    glowColor: "bg-sky-500/8",
    features: [
      "Atendimento 24/7 sem pausas ou erros",
      "Qualificação e nurturing automático",
      "Análise preditiva de dados operacionais",
      "IA treinada no contexto do seu negócio",
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
        <path d="M25 7h2a2 2 0 012 2v16l-4-4h-8a2 2 0 01-2-2v-2" />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
        <circle cx="14" cy="10" r="1" fill="currentColor" />
        <circle cx="18" cy="10" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

function SolutionCard({
  solution,
  index,
  isParentInView,
}: {
  solution: (typeof solutions)[0];
  index: number;
  isParentInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isParentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`group relative rounded-2xl bg-[#0D0D0D] border border-white/6 overflow-hidden transition-all duration-500 ${solution.borderHover}`}
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-linear-to-r ${solution.gradient} opacity-60`} />

      {/* Glow on hover */}
      <div className={`absolute top-0 right-0 w-64 h-64 ${solution.glowColor} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-full`} />

      <div className="relative p-8">
        {/* Header row */}
        <div className="flex items-start justify-between mb-6">
          <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${solution.gradient} flex items-center justify-center text-white shrink-0`}>
            {solution.icon}
          </div>
          <span className={`text-4xl font-black bg-linear-to-br ${solution.gradientText} bg-clip-text text-transparent opacity-20 select-none`}>
            {solution.number}
          </span>
        </div>

        {/* Text */}
        <p className={`text-xs font-semibold uppercase tracking-widest bg-linear-to-r ${solution.gradientText} bg-clip-text text-transparent mb-2`}>
          {solution.subtitle}
        </p>
        <h3 className="text-xl font-bold text-[#FAFAFA] mb-4 leading-snug">
          {solution.title}
        </h3>
        <p className="text-[#6B6B6B] text-sm leading-relaxed mb-6">
          {solution.description}
        </p>

        {/* Divider */}
        <div className="h-px bg-linear-to-r from-transparent via-white/8 to-transparent mb-6" />

        {/* Features */}
        <ul className="space-y-2.5">
          {solution.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span className={`mt-0.5 w-4 h-4 rounded-full bg-linear-to-br ${solution.gradient} flex items-center justify-center shrink-0`}>
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 3L4.5 8.5 2 6" />
                </svg>
              </span>
              <span className="text-sm text-[#8A8A8A]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Solutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="solucoes" className="py-20 md:py-32 bg-[#080808] relative">
      <div className="absolute inset-0 grid-pattern" />

      <div className="container-kairo relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            O que construímos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-6">
            Três frentes de resultado
          </h2>
          <p className="text-[#8A8A8A] text-lg max-w-2xl mx-auto">
            Software, automação e inteligência artificial aplicados onde há
            retorno mensurável. Sem hype, sem complexidade desnecessária.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={solution.number}
              solution={solution}
              index={index}
              isParentInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
