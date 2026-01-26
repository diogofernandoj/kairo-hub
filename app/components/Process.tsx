"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, MotionValue } from "framer-motion";

const steps = [
  {
    number: "01",
    phase: "Dia 1",
    title: "Diagnóstico",
    description:
      "Entendemos os gargalos da sua operação e onde você está perdendo dinheiro. Mapeamos processos, identificamos oportunidades de automação e definimos prioridades.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6" />
        <path d="M8 11h6" />
      </svg>
    ),
  },
  {
    number: "02",
    phase: "Semana 1",
    title: "Arquitetura",
    description:
      "Desenhamos a solução ideal, focada em UX e conversão. Wireframes, fluxos de usuário e arquitetura técnica aprovados antes de começar o desenvolvimento.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    number: "03",
    phase: "Semana 2-3",
    title: "Desenvolvimento Ágil",
    description:
      "Implementação com as tecnologias mais avançadas do mercado. Sprints semanais com entregas incrementais para você acompanhar cada evolução.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    number: "04",
    phase: "Semana 4",
    title: "Entrega e Evolução",
    description:
      "Seu sistema vai para o ar e nossa IA começa a aprender e otimizar seus resultados. Treinamento da equipe e suporte contínuo para garantir o sucesso.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <path d="M22 4L12 14.01l-3-3" />
      </svg>
    ),
  },
];

function ProcessStepInner({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={stepRef}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative flex gap-6 md:gap-10"
    >
      {/* Timeline */}
      <div className="relative flex flex-col items-center">
        {/* Node */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
          style={{
            background: `linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212))`,
          }}
          className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-[0_0_30px_rgba(59,130,246,0.5)]"
        >
          {step.icon}
          {/* Neon glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 blur-xl opacity-50 -z-10" />
        </motion.div>

        {/* Connector line */}
        {!isLast && (
          <div className="relative w-1 flex-1 bg-[#1A1A1A] overflow-hidden rounded-full">
            <motion.div
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : { height: "0%" }}
              transition={{ duration: 1, delay: index * 0.3 + 0.5, ease: "easeOut" }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 ${!isLast ? "pb-20" : ""}`}>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-sm font-bold px-3 py-1 rounded-full bg-blue-500/20 text-blue-400">
            {step.phase}
          </span>
          <span className="text-sm font-medium text-cyan-400">
            {step.number}
          </span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#FAFAFA]">
          {step.title}
        </h3>
        <p className="text-lg max-w-lg text-[#8A8A8A]">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progressValue = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="processo"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-transparent blur-3xl" />
      </div>

      <div className="container-scatto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            O Caminho Scatto
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-6">
            Da visão à execução em{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              4 semanas
            </span>
          </h2>
          <p className="text-[#8A8A8A] text-lg">
            Um processo claro e previsível. Você sabe exatamente onde estamos e
            o que vem a seguir.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            style={{ scaleY: progressValue }}
            className="absolute left-[31px] md:left-[31px] top-0 w-1 h-full origin-top"
          >
            <div className="w-full h-full bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-blue-500/0" />
          </motion.div>

          {steps.map((step, index) => (
            <ProcessStepInner
              key={step.number}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
