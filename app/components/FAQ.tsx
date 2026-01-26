"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
  {
    question: "É muito caro?",
    answer:
      "Nosso foco é ROI. Se o sistema não se paga economizando seu tempo ou trazendo novos clientes, nós nem começamos. Trabalhamos sempre com escopo claro e valor mensurável. O investimento se paga em semanas, não em anos.",
  },
  {
    question: "A IA não vai alucinar ou falar besteira?",
    answer:
      "Utilizamos protocolos de segurança e curadoria humana para garantir que a tecnologia siga exatamente as regras do seu negócio. Cada agente de IA é treinado com seu contexto específico, tem limites claros de atuação e passa por testes rigorosos antes de ir ao ar. Você aprova tudo antes.",
  },
  {
    question: "Como funciona o processo de desenvolvimento?",
    answer:
      "Trabalhamos em sprints semanais com entregas incrementais. Você acompanha cada evolução, valida protótipos e participa das decisões importantes. Nada de surpresas no final. Em 4 semanas típicas: diagnóstico (dia 1), arquitetura (semana 1), desenvolvimento (semanas 2-3), entrega e otimização (semana 4).",
  },
  {
    question: "E se eu precisar de mudanças depois?",
    answer:
      "Sistemas evoluem, e estamos preparados para isso. Oferecemos pacotes de suporte contínuo com horas dedicadas para ajustes, novas features e otimizações. A IA também continua aprendendo e melhorando com o tempo. Não te deixamos na mão.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`border border-white/5 rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border-blue-500/20"
          : "bg-[#0A0A0A] hover:bg-[#0F0F0F]"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className={`text-lg md:text-xl font-semibold pr-8 transition-colors duration-200 ${
            isOpen
              ? "text-[#FAFAFA]"
              : "text-[#8A8A8A] group-hover:text-[#FAFAFA]"
          }`}
        >
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
            isOpen
              ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white"
              : "bg-[#1A1A1A] text-[#6B6B6B] group-hover:text-blue-400"
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8 3.333v9.334M3.333 8h9.334" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[#8A8A8A] leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="faq" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container-scatto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-6">
              Perguntas
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                frequentes
              </span>
            </h2>
            <p className="text-[#8A8A8A] text-lg mb-8">
              As dúvidas mais comuns de quem está prestes a transformar sua
              operação.
            </p>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 text-blue-400 font-medium group"
            >
              <span>Ainda tem dúvidas? Fale conosco</span>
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

          {/* FAQ Items */}
          <div className="lg:col-span-8 space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
