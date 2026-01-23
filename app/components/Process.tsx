"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Descoberta",
    description: "Entendemos seu negócio, desafios e objetivos. Uma conversa para mapear exatamente o que você precisa.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Estratégia",
    description: "Desenhamos a solução ideal para seu momento. Sem overengineering, só o que faz sentido para você agora.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description: "Construímos com qualidade e agilidade. Você acompanha o progresso e testa a cada entrega.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Entrega & Evolução",
    description: "Lançamos e continuamos melhorando juntos. Suporte pós-entrega para garantir o sucesso do projeto.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <path d="M22 4L12 14.01l-3-3" />
      </svg>
    ),
  },
];

function ProcessStep({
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
          className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
            isInView
              ? "bg-[#FF6B35] border-[#FF6B35] text-white"
              : "bg-[#1A1A1A] border-white/10 text-[#6B6B6B]"
          }`}
        >
          {step.icon}
        </motion.div>

        {/* Connector line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
            className="w-0.5 flex-1 bg-gradient-to-b from-[#FF6B35] to-[#1A1A1A] origin-top"
          />
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 ${!isLast ? "pb-16" : ""}`}>
        <span className="text-[#FF6B35] text-sm font-semibold mb-2 block">
          {step.number}
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-[#FAFAFA] mb-4">
          {step.title}
        </h3>
        <p className="text-[#8A8A8A] text-lg max-w-lg">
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

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="py-20 md:py-32 bg-[#0A0A0A]"
    >
      <div className="container-nero">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20"
        >
          <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
            Como trabalhamos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-6">
            Do problema à solução
          </h2>
          <p className="text-[#8A8A8A] text-lg">
            Um processo simples e transparente. Você sempre sabe em que pé está o projeto.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <ProcessStep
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
