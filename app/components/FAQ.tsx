"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
  {
    question: "Para que tipo de empresa vocês trabalham?",
    answer:
      "Trabalhamos com empresas que faturam R$100k/mês ou mais e que enfrentam gargalos operacionais que custam dinheiro ou travam o crescimento. Podem ser e-commerces, prestadores de serviços, industriais, imobiliárias, clínicas, hotéis — o que importa é que a empresa já tem tração e quer escalar com inteligência.",
  },
  {
    question: "Qual o investimento médio de um projeto?",
    answer:
      "Cada projeto é orçado com base no escopo e no retorno esperado. Não trabalhamos com tabela de preços fixos porque não fazemos produto de prateleira. O que garantimos é que o ROI seja claro antes de assinar qualquer contrato — se o projeto não se paga em 6 a 12 meses, não fazemos.",
  },
  {
    question: "Qual a diferença para uma fábrica de software?",
    answer:
      "Fábricas de software recebem um requisito e entregam código. Nós entendemos o seu negócio primeiro, propomos a solução mais eficiente (que às vezes é mais simples do que você imaginava), construímos com time sênior e ficamos ao lado para garantir que o resultado seja real. Somos parceiros de resultado, não fornecedores de horas.",
  },
  {
    question: "Em quanto tempo fica pronto?",
    answer:
      "A maioria dos projetos sai em 3 a 5 semanas: 1 semana de diagnóstico e arquitetura, 2 a 3 semanas de desenvolvimento, 1 semana de entrega e ajustes. Projetos maiores são divididos em fases com entregas incrementais — você começa a ter resultado antes do projeto terminar.",
  },
  {
    question: "E depois da entrega?",
    answer:
      "Não sumimos. Oferecemos contratos de suporte e evolução contínua, com horas mensais dedicadas para ajustes, novas funcionalidades e otimizações. Muitos clientes evoluem o sistema junto conosco por meses ou anos.",
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: { faq: (typeof faqs)[0]; index: number; isOpen: boolean; onToggle: () => void }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "bg-linear-to-br from-[#141414] to-[#0F0F0F] border-blue-500/15"
          : "bg-[#080808] border-white/5 hover:bg-[#0D0D0D]"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`text-lg md:text-xl font-semibold pr-8 transition-colors duration-200 ${isOpen ? "text-[#FAFAFA]" : "text-[#8A8A8A] group-hover:text-[#FAFAFA]"}`}>
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
            isOpen
              ? "bg-linear-to-br from-blue-600 to-blue-500 text-white"
              : "bg-[#141414] text-[#6B6B6B] group-hover:text-blue-400"
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
            <p className="px-6 pb-6 text-[#8A8A8A] leading-relaxed">{faq.answer}</p>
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
    <section ref={sectionRef} id="faq" className="py-20 md:py-32 bg-[#080808]">
      <div className="container-kairo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 block">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-6">
              Perguntas
              <br />
              <span className="bg-linear-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">diretas</span>
            </h2>
            <p className="text-[#8A8A8A] text-lg mb-8">
              As dúvidas de quem já chegou longe e está avaliando o próximo
              movimento com critério.
            </p>
            <a href="#contato" className="inline-flex items-center gap-2 text-blue-400 font-medium group">
              <span>Prefere conversar diretamente?</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
                <path d="M4.16669 10H15.8334M15.8334 10L10 4.16669M15.8334 10L10 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>

          <div className="lg:col-span-8 space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
