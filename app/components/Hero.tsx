"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const chatMessages = [
  { type: "user", text: "Preciso de um relatório de fechamento" },
  { type: "ai", text: "Gerando relatório de outubro..." },
  { type: "user", text: "E o comparativo com setembro?" },
  { type: "ai", text: "+18% receita. Enviei no seu email." },
];

const liveMetrics = [
  { label: "Receita Processada", value: 847, suffix: "k" },
  { label: "Tarefas Automatizadas", value: 2340, suffix: "" },
  { label: "Economia Mensal", value: 34, suffix: "%" },
];

const notifications = [
  { icon: "💰", text: "Fechamento automático gerado", time: "agora" },
  { icon: "⚡", text: "3 processos eliminados hoje", time: "2s" },
  { icon: "📊", text: "Relatório enviado para o board", time: "5s" },
  { icon: "🔗", text: "ERP + CRM sincronizados", time: "12s" },
];

export default function Hero() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayedMessages, setDisplayedMessages] = useState<typeof chatMessages>([]);
  const [metricValues, setMetricValues] = useState(liveMetrics.map((m) => m.value));
  const [activeNotification, setActiveNotification] = useState(0);

  useEffect(() => {
    if (currentMessageIndex < chatMessages.length) {
      const timer = setTimeout(() => {
        setDisplayedMessages((prev) => [...prev, chatMessages[currentMessageIndex]]);
        setCurrentMessageIndex((prev) => prev + 1);
      }, currentMessageIndex === 0 ? 1500 : 2000);
      return () => clearTimeout(timer);
    } else {
      const resetTimer = setTimeout(() => {
        setDisplayedMessages([]);
        setCurrentMessageIndex(0);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentMessageIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetricValues((prev) =>
        prev.map((val, i) => {
          if (i === 0) return val + Math.floor(Math.random() * 3);
          if (i === 1) return val + Math.floor(Math.random() * 5);
          return Math.min(99, val + (Math.random() > 0.7 ? 1 : 0));
        }),
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNotification((prev) => (prev + 1) % notifications.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080808] pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px]" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/7 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px]" />
        </div>
        <div className="absolute inset-0 grid-pattern" />
      </div>

      {/* pt-24 on mobile/tablet pushes content below the fixed header; on desktop the flex centering handles it with pt-20 offset */}
      <div className="container-kairo relative z-10 py-16 lg:py-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 xl:gap-20 items-center">

          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Software sob demanda · Automações
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold text-[#FAFAFA] leading-[1.08] tracking-tight mb-6"
            >
              Sistemas que eliminam{" "}
              <span className="bg-linear-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
                gargalos.
              </span>
              <br />
              Automações que{" "}
              <span className="bg-linear-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
                multiplicam seu time.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#6B6B6B] max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Software sob demanda desenvolvido por time sênior — do diagnóstico
              à operação em semanas, não meses. Com ROI claro antes de começar.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-3 justify-center lg:justify-start"
            >
              <Link href="#contato" className="group relative w-full sm:w-auto">
                <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-blue-400 rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                <span className="relative w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-linear-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap">
                  Agendar Diagnóstico Gratuito
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5 shrink-0">
                    <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
              <Link
                href="#cases"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[#8A8A8A] font-medium rounded-xl border border-white/10 hover:border-blue-500/30 hover:text-[#FAFAFA] transition-all duration-300 whitespace-nowrap"
              >
                Ver cases
              </Link>
            </motion.div>

            {/* Trust signal */}
            <motion.p variants={itemVariants} className="mt-6 text-xs text-[#3A3A3A] text-center lg:text-left">
              30 minutos de diagnóstico. Sem compromisso. Proposta em 24h.
            </motion.p>
          </motion.div>

          {/* Right — Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-linear-to-r from-blue-600/15 via-blue-500/8 to-indigo-600/15 rounded-3xl blur-3xl opacity-60" />

              {/* Browser */}
              <div className="relative bg-[#0C0C0C] rounded-2xl border border-white/8 shadow-2xl shadow-black/60 overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#141414] border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-2 px-4 py-1 rounded-lg bg-[#080808] border border-white/5">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-xs text-[#6B6B6B]">hub.kairohub.com.br/dashboard</span>
                    </div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-4 sm:p-6 space-y-4">
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3">
                    {liveMetrics.map((metric, i) => (
                      <div key={metric.label} className="bg-[#141414] rounded-xl p-3 sm:p-4 border border-white/5">
                        <div className="text-[10px] sm:text-xs text-[#6B6B6B] mb-1">{metric.label}</div>
                        <div className="flex items-baseline gap-1">
                          <motion.span
                            key={metricValues[i]}
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-lg sm:text-2xl font-bold text-[#FAFAFA]"
                          >
                            {metricValues[i]}
                          </motion.span>
                          <span className="text-xs text-blue-400">{metric.suffix}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* AI Chat */}
                    <div className="bg-[#141414] rounded-xl border border-white/5 overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-xs font-medium text-[#FAFAFA]">Assistente IA</span>
                        <span className="text-[10px] text-blue-400 ml-auto">Online</span>
                      </div>
                      <div className="p-3 h-[140px] sm:h-[160px] overflow-hidden flex flex-col gap-2">
                        <AnimatePresence mode="popLayout">
                          {displayedMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.3 }}
                              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs ${
                                msg.type === "user"
                                  ? "bg-blue-600 text-white rounded-br-none"
                                  : "bg-[#1E1E1E] text-[#FAFAFA] rounded-bl-none"
                              }`}>
                                {msg.text}
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                        {currentMessageIndex < chatMessages.length && displayedMessages.length > 0 && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="flex gap-1 px-3 py-2 bg-[#1E1E1E] rounded-xl rounded-bl-none">
                              {[0, 0.2, 0.4].map((delay, i) => (
                                <motion.span key={i} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay }} className="w-1.5 h-1.5 bg-[#6B6B6B] rounded-full" />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Activity */}
                    <div className="bg-[#141414] rounded-xl border border-white/5 overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
                        <span className="text-xs font-medium text-[#FAFAFA]">Automações Ativas</span>
                        <span className="text-[10px] text-blue-400 ml-auto">Ao vivo</span>
                      </div>
                      <div className="p-3 h-[140px] sm:h-[160px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeNotification}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center gap-3 p-3 bg-[#080808] rounded-lg border border-white/5"
                          >
                            <span className="text-2xl">{notifications[activeNotification].icon}</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-[#FAFAFA] truncate">{notifications[activeNotification].text}</div>
                              <div className="text-[10px] text-[#6B6B6B]">{notifications[activeNotification].time}</div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                        <div className="mt-3 flex items-end gap-1 h-12">
                          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 80].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 0.5, delay: 1 + i * 0.05 }}
                              className="flex-1 bg-linear-to-t from-blue-600/50 to-blue-400/25 rounded-t"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status bar */}
                  <div className="flex items-center justify-between px-4 py-3 bg-[#141414] rounded-xl border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-xs text-[#6B6B6B]">Sistemas integrados e operando</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-[#6B6B6B]">99.9% uptime</span>
                      <span className="text-xs text-[#6B6B6B]">IA ativa</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute -top-4 -right-4 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-[#141414] border border-white/10 rounded-xl px-4 py-3 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                      <span className="text-lg">💰</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#FAFAFA]">Custo operacional reduzido</div>
                      <div className="text-[10px] text-blue-400">-R$ 23.400/mês</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20, x: -20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.8, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="bg-[#141414] border border-white/10 rounded-xl px-4 py-3 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
                      <span className="text-lg">⚡</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#FAFAFA]">Entregue em 3 semanas</div>
                      <div className="text-[10px] text-indigo-400">Do diagnóstico ao ar</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <div className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1 rounded-full bg-blue-400"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
