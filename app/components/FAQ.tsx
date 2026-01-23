"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "Cada projeto é único e o investimento varia de acordo com a complexidade e escopo. Trabalhamos desde landing pages a partir de R$2.000 até sistemas complexos que podem ultrapassar R$100.000. Na nossa conversa inicial, entendemos sua necessidade e apresentamos uma proposta transparente, sem surpresas.",
  },
  {
    question: "Quanto tempo leva para entregar?",
    answer:
      "Depende do projeto. Uma landing page pode ficar pronta em 1-2 semanas. Sistemas mais complexos podem levar de 2 a 4 meses. Sempre trabalhamos com entregas parciais para você acompanhar e validar o progresso.",
  },
  {
    question: "Atendem minha região?",
    answer:
      "Trabalhamos 100% remoto, então atendemos clientes de qualquer lugar do Brasil e do mundo. Nossa comunicação é feita por videochamadas, WhatsApp e ferramentas colaborativas. A distância não é barreira para um bom projeto.",
  },
  {
    question: "E depois da entrega, como funciona?",
    answer:
      "Não sumimos depois do deploy. Oferecemos um período de garantia para ajustes e correções. Além disso, temos planos de manutenção e evolução contínua para quem quer uma parceria de longo prazo. 93% dos nossos clientes continuam conosco.",
  },
  {
    question: "Trabalham com projetos pequenos e grandes?",
    answer:
      "Sim. Atendemos desde o empreendedor individual que precisa de uma landing page até empresas que precisam de sistemas enterprise. Nossa estrutura flexível permite entregar qualidade em qualquer escala.",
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
      className={`border-b border-white/10 ${isOpen ? "bg-[#1A1A1A]/30" : ""} transition-colors duration-300`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-lg md:text-xl font-semibold text-[#FAFAFA] pr-8 group-hover:text-[#FF6B35] transition-colors duration-200">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
            isOpen
              ? "bg-[#FF6B35] text-white"
              : "bg-[#1A1A1A] text-[#6B6B6B] group-hover:text-[#FF6B35]"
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
            <p className="pb-6 text-[#8A8A8A] leading-relaxed max-w-3xl">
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
    <section ref={sectionRef} className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container-nero">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <span className="text-[#FF6B35] text-sm font-semibold tracking-wider uppercase mb-4 block">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-6">
              Perguntas frequentes
            </h2>
            <p className="text-[#8A8A8A] text-lg">
              Tire suas dúvidas sobre nosso trabalho. Não encontrou o que procura?{" "}
              <a
                href="#contato"
                className="text-[#FF6B35] hover:underline"
              >
                Entre em contato
              </a>
              .
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="lg:col-span-8">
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
