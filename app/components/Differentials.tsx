"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const differentials = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.667 5L7.5 14.167 3.333 10" />
      </svg>
    ),
    title: "Código limpo e documentado",
    description: "Não vai virar legado. Qualquer dev consegue dar manutenção.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.667 5L7.5 14.167 3.333 10" />
      </svg>
    ),
    title: "Prazos realistas",
    description: "Sem promessas impossíveis. Entregamos o que combinamos.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.667 5L7.5 14.167 3.333 10" />
      </svg>
    ),
    title: "Comunicação clara",
    description: "Você sempre sabe o que está acontecendo com seu projeto.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.667 5L7.5 14.167 3.333 10" />
      </svg>
    ),
    title: "Suporte pós-entrega",
    description: "Não sumimos depois do deploy. Evoluímos juntos.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.667 5L7.5 14.167 3.333 10" />
      </svg>
    ),
    title: "Preço justo",
    description: "Você paga pelo valor entregue, não por hora de trabalho.",
  },
];

function CodeAnimation() {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
      {/* Terminal window */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-xl bg-[#0A0A0A] border border-white/10 overflow-hidden shadow-2xl"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#1A1A1A] border-b border-white/5">
          <div className="w-3 h-3 rounded-full bg-[#FF6B35]" />
          <div className="w-3 h-3 rounded-full bg-white/20" />
          <div className="w-3 h-3 rounded-full bg-white/20" />
          <span className="ml-4 text-xs text-[#6B6B6B] font-mono">
            nero-project
          </span>
        </div>

        {/* Terminal content */}
        <div className="p-4 font-mono text-sm">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-[#FF6B35]">$</span>
            <span className="text-[#8A8A8A]"> npm run build</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-3 text-[#6B6B6B]"
          >
            <p>Creating optimized build...</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className="mt-3"
          >
            <span className="text-green-500">&#10003;</span>
            <span className="text-[#8A8A8A]"> Compiled successfully</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
            className="mt-1"
          >
            <span className="text-green-500">&#10003;</span>
            <span className="text-[#8A8A8A]"> All tests passed</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
            className="mt-1"
          >
            <span className="text-green-500">&#10003;</span>
            <span className="text-[#8A8A8A]"> Ready for deploy</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.8 }}
            className="mt-4 flex items-center"
          >
            <span className="text-[#FF6B35]">$</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="ml-1 w-2 h-4 bg-[#FAFAFA]"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-10 w-20 h-20 rounded-xl bg-gradient-to-br from-[#FF6B35]/20 to-transparent border border-[#FF6B35]/20"
      />
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6B35]/10 to-transparent border border-white/5"
      />
    </div>
  );
}

export default function Differentials() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 md:py-32">
      <div className="container-nero">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <CodeAnimation />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
              Por que a Nero
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-8">
              Por que escolher a Nero?
            </h2>

            {/* Differentials list */}
            <ul className="space-y-6">
              {differentials.map((item, index) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#FF6B35]/10 flex items-center justify-center text-[#FF6B35]">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#FAFAFA] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[#8A8A8A]">{item.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
