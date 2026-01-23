"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const stats = [
  {
    number: "47+",
    label: "projetos entregues",
    description:
      "De reservas online a automações WhatsApp, cada solução pensada para escalar seu negócio",
    gradient: "from-[#1A1A1A] to-[#1A1A1A]",
  },
  {
    number: "93%",
    label: "dos clientes renovam",
    description:
      "Parceria de longo prazo. Não entregamos e sumimos, evoluímos juntos",
    gradient: "from-[#1A1A1A] to-[#0A0A0A]",
  },
  {
    number: "R$0",
    label: "até R$100k+",
    description:
      "Flexibilidade para atender sua barbearia ou fechar projetos enterprise",
    gradient: "from-[#0A0A0A] to-[#0A0A0A]",
  },
];

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative rounded-2xl p-8 md:p-12 bg-gradient-to-b ${stat.gradient} border border-white/5`}
      style={{
        position: "sticky",
        top: `${100 + index * 20}px`,
        zIndex: index + 1,
      }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FF6B35]/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-[#FAFAFA]"
            >
              {stat.number}
            </motion.span>
            <p className="text-xl md:text-2xl font-semibold text-[#FAFAFA] mt-2">
              {stat.label}
            </p>
          </div>
          <p className="text-[#8A8A8A] max-w-md text-lg">
            {stat.description}
          </p>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-6 right-6 w-3 h-3 rounded-full bg-[#FF6B35] opacity-60" />
    </motion.div>
  );
}

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-20 md:py-32">
      <div className="container-nero">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
            Nossos números
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA]">
            Resultados que falam por si
          </h2>
        </motion.div>

        {/* Stats Cards */}
        <div className="space-y-6 pb-40">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Progress indicator (mobile only, for scroll feedback) */}
        <div className="fixed bottom-0 left-0 right-0 h-1 bg-[#1A1A1A] md:hidden z-50">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-[#FF6B35]"
          />
        </div>
      </div>
    </section>
  );
}
