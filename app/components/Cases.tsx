"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cases = [
  {
    title: "Hotel Vista Mar",
    description: "Sistema de reservas + WhatsApp Bot",
    tags: ["Sistema de Reservas", "Automação"],
    result: "+180%",
    resultLabel: "em conversões",
    image: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  {
    title: "Clínica Vital",
    description: "Agendamento online integrado",
    tags: ["Landing Page", "Sistema de Reservas"],
    result: "500h/mês",
    resultLabel: "economizadas",
    image: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1f4037 100%)",
  },
  {
    title: "Restaurante Origens",
    description: "Cardápio digital + pedidos",
    tags: ["Web App", "Automação"],
    result: "+45%",
    resultLabel: "ticket médio",
    image: "linear-gradient(135deg, #2c1810 0%, #4a2c2a 50%, #1a1a1a 100%)",
  },
  {
    title: "Barbearia Modern",
    description: "Sistema completo de gestão",
    tags: ["Dashboard", "Sistema de Reservas"],
    result: "3x",
    resultLabel: "mais clientes",
    image: "linear-gradient(135deg, #1a1a1a 0%, #2a2a4a 50%, #1a1a2e 100%)",
  },
];

function CaseCard({
  caseItem,
  index,
}: {
  caseItem: (typeof cases)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#1A1A1A] border border-white/5 transition-all duration-500 hover:border-[#FF6B35]/20">
        {/* Project Image/Mockup */}
        <div
          className="relative h-56 md:h-64 overflow-hidden"
          style={{ background: caseItem.image }}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

          {/* Mockup elements */}
          <div className="absolute inset-4 flex items-center justify-center">
            <div className="w-full max-w-xs">
              {/* Browser mockup */}
              <div className="rounded-lg bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/10 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-[#1A1A1A] border-b border-white/5">
                  <div className="w-2 h-2 rounded-full bg-[#FF6B35]/60" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                </div>
                <div className="p-4 space-y-2">
                  <div className="h-2 w-3/4 bg-white/10 rounded" />
                  <div className="h-2 w-1/2 bg-white/10 rounded" />
                  <div className="h-8 w-full bg-[#FF6B35]/20 rounded mt-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Result badge */}
          <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-[#0A0A0A]/90 backdrop-blur-sm border border-[#FF6B35]/30">
            <span className="text-2xl font-bold text-[#FF6B35]">
              {caseItem.result}
            </span>
            <span className="text-xs text-[#8A8A8A] ml-1">
              {caseItem.resultLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {caseItem.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full bg-[#0A0A0A] text-[#8A8A8A] border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title & Description */}
          <h3 className="text-xl font-bold text-[#FAFAFA] mb-2 group-hover:text-[#FF6B35] transition-colors duration-300">
            {caseItem.title}
          </h3>
          <p className="text-[#6B6B6B] mb-4">{caseItem.description}</p>

          {/* CTA */}
          <button className="flex items-center gap-2 text-sm font-medium text-[#FF6B35] group/btn">
            <span>Ver projeto completo</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-200 group-hover/btn:translate-x-1"
            >
              <path
                d="M3.33337 8H12.6667M12.6667 8L8.00004 3.33334M12.6667 8L8.00004 12.6667"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B35]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </motion.article>
  );
}

export default function Cases() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="cases" className="py-20 md:py-32">
      <div className="container-nero">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
              Portfólio
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA]">
              Projetos que geram resultado
            </h2>
          </div>
          <button className="btn-secondary self-start md:self-auto">
            Ver todos os projetos
          </button>
        </motion.div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cases.map((caseItem, index) => (
            <CaseCard key={caseItem.title} caseItem={caseItem} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
