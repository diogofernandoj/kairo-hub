"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const solutions = [
  {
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
        <rect x="4" y="4" width="24" height="24" rx="2" />
        <path d="M4 12h24" />
        <path d="M12 4v8" />
      </svg>
    ),
    title: "Landing Pages & Sites",
    description: "Presença digital que converte visitantes em clientes",
    features: ["Design responsivo", "SEO otimizado", "Alta performance"],
  },
  {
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
        <rect x="5" y="4" width="22" height="24" rx="2" />
        <path d="M12 9h8" />
        <path d="M12 14h8" />
        <path d="M12 19h4" />
      </svg>
    ),
    title: "Sistemas de Reserva",
    description: "Agendamento automatizado para clínicas, barbearias e espaços",
    features: ["Calendário inteligente", "Confirmações automáticas", "Integração pagamentos"],
  },
  {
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
      </svg>
    ),
    title: "Automação WhatsApp",
    description: "Chatbots e fluxos que escalam seu atendimento",
    features: ["Respostas 24/7", "Fluxos personalizados", "Integração CRM"],
  },
  {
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
        <rect x="3" y="3" width="26" height="26" rx="2" />
        <path d="M3 9h26" />
        <path d="M9 21V13" />
        <path d="M15 21V11" />
        <path d="M21 21V15" />
      </svg>
    ),
    title: "Dashboards & Internos",
    description: "Painéis de controle e sistemas sob medida para sua operação",
    features: ["Métricas em tempo real", "Relatórios automáticos", "Controle total"],
  },
];

function SolutionCard({
  solution,
  index,
}: {
  solution: (typeof solutions)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-full p-8 rounded-2xl bg-[#1A1A1A] border border-white/5 transition-all duration-300 hover:border-[#FF6B35]/30 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
        {/* Icon */}
        <motion.div
          className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FF6B35] mb-6 transition-transform duration-300 group-hover:rotate-[5deg]"
        >
          {solution.icon}
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-bold text-[#FAFAFA] mb-3">
          {solution.title}
        </h3>
        <p className="text-[#8A8A8A] mb-6">{solution.description}</p>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {solution.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-[#6B6B6B]"
            >
              <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Link */}
        <div className="flex items-center gap-2 text-[#FF6B35] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span>Saber mais</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            <path
              d="M3.33337 8H12.6667M12.6667 8L8.00004 3.33334M12.6667 8L8.00004 12.6667"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FF6B35]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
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
      className="py-20 md:py-32 bg-[#0A0A0A]"
    >
      <div className="container-nero">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-6">
            Soluções que transformam seu negócio
          </h2>
          <p className="text-[#8A8A8A] text-lg">
            Cada projeto é único. Desenvolvemos a solução ideal para o seu
            momento, do mais simples ao mais complexo.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <SolutionCard key={solution.title} solution={solution} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
