"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Link from "next/link";

// Hook to detect mobile
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

// Simulated chat messages for AI demo
const chatMessages = [
  { type: "user", text: "Olá, quero reservar um quarto" },
  { type: "ai", text: "Perfeito! Para qual data?" },
  { type: "user", text: "15 a 18 de março" },
  { type: "ai", text: "Temos suíte disponível. Confirmo?" },
];

// Simulated metrics that update
const liveMetrics = [
  { label: "Atendimentos Hoje", value: 847, suffix: "" },
  { label: "Taxa de Conversão", value: 34, suffix: "%" },
  { label: "Tempo Médio", value: 1.2, suffix: "min" },
];

// Notifications that pop up
const notifications = [
  { icon: "📥", text: "Nova reserva confirmada", time: "agora" },
  { icon: "🤖", text: "IA respondeu lead #4521", time: "2s" },
  { icon: "💰", text: "+R$ 2.400 em vendas", time: "5s" },
  { icon: "📊", text: "Meta diária atingida", time: "12s" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Disable scroll-based fade on mobile to keep dashboard visible
  const opacity = useTransform(scrollYProgress, [0, 0.5], isMobile ? [1, 1] : [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], isMobile ? [1, 1] : [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], isMobile ? [0, 0] : [0, 50]);

  // Animated chat state
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayedMessages, setDisplayedMessages] = useState<
    typeof chatMessages
  >([]);

  // Animated metrics
  const [metricValues, setMetricValues] = useState(
    liveMetrics.map((m) => m.value),
  );

  // Active notification
  const [activeNotification, setActiveNotification] = useState(0);

  // Chat animation
  useEffect(() => {
    if (currentMessageIndex < chatMessages.length) {
      const timer = setTimeout(
        () => {
          setDisplayedMessages((prev) => [
            ...prev,
            chatMessages[currentMessageIndex],
          ]);
          setCurrentMessageIndex((prev) => prev + 1);
        },
        currentMessageIndex === 0 ? 1500 : 2000,
      );
      return () => clearTimeout(timer);
    } else {
      // Reset after showing all
      const resetTimer = setTimeout(() => {
        setDisplayedMessages([]);
        setCurrentMessageIndex(0);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentMessageIndex]);

  // Metrics animation - subtle increments
  useEffect(() => {
    const interval = setInterval(() => {
      setMetricValues((prev) =>
        prev.map((val, i) => {
          if (i === 0) return val + Math.floor(Math.random() * 3);
          if (i === 1) return Math.min(99, val + (Math.random() > 0.7 ? 1 : 0));
          return val;
        }),
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Notification rotation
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
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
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
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-22 lg:pt-0 bg-[#0A0A0A]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[80px]" />
        </div>

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, scale, y }}
        className="container-scatto relative z-10 pt-24 pb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 text-center lg:text-left"
          >
            {/* Headlines */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FAFAFA] leading-[1.1] tracking-tight mb-4"
            >
              Sua operação no{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                piloto automático.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base text-[#6B6B6B] max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Engenharia de software + IA para criar sistemas que vendem,
              atendem e gerenciam 24/7.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <Link href="#contato" className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                <span className="relative inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5">
                  Agendar Consultoria
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3 8H13M13 8L8 3M13 8L8 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
              <Link
                href="#cases"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[#8A8A8A] font-medium rounded-xl border border-white/10 hover:border-white/20 hover:text-[#FAFAFA] transition-all duration-300"
              >
                Ver cases
              </Link>
            </motion.div>
          </motion.div>

          {/* Right side - Interactive Dashboard Demo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="lg:col-span-7 relative"
          >
            {/* Main Dashboard Container */}
            <div className="relative">
              {/* Glow effect behind */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-cyan-500/10 to-violet-500/20 rounded-3xl blur-3xl opacity-50" />

              {/* Browser Window */}
              <div className="relative bg-[#0C0C0C] rounded-2xl border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
                {/* Browser Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#1A1A1A] border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-2 px-4 py-1 rounded-lg bg-[#0A0A0A] border border-white/5">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        className="text-emerald-500"
                      >
                        <path
                          d="M2 6C2 3.79086 3.79086 2 6 2C8.20914 2 10 3.79086 10 6C10 8.20914 8.20914 10 6 10C3.79086 10 2 8.20914 2 6Z"
                          fill="currentColor"
                          fillOpacity="0.2"
                        />
                        <path
                          d="M6 4V6L7.5 7.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-xs text-[#6B6B6B]">
                        dashboard.scatto.tech
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-4 sm:p-6 space-y-4">
                  {/* Top Stats Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {liveMetrics.map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        className="bg-[#1A1A1A] rounded-xl p-3 sm:p-4 border border-white/5"
                      >
                        <div className="text-[10px] sm:text-xs text-[#6B6B6B] mb-1">
                          {metric.label}
                        </div>
                        <div className="flex items-baseline gap-1">
                          <motion.span
                            key={metricValues[i]}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-lg sm:text-2xl font-bold text-[#FAFAFA]"
                          >
                            {metricValues[i]}
                          </motion.span>
                          <span className="text-xs text-[#6B6B6B]">
                            {metric.suffix}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Main Content Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* AI Chat Demo */}
                    <div className="bg-[#1A1A1A] rounded-xl border border-white/5 overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-medium text-[#FAFAFA]">
                          Agente IA
                        </span>
                        <span className="text-[10px] text-emerald-500 ml-auto">
                          Online
                        </span>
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
                              <div
                                className={`max-w-[85%] px-3 py-2 rounded-xl text-xs ${
                                  msg.type === "user"
                                    ? "bg-blue-500 text-white rounded-br-none"
                                    : "bg-[#2A2A2A] text-[#FAFAFA] rounded-bl-none"
                                }`}
                              >
                                {msg.text}
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                        {currentMessageIndex < chatMessages.length &&
                          displayedMessages.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="flex justify-start"
                            >
                              <div className="flex gap-1 px-3 py-2 bg-[#2A2A2A] rounded-xl rounded-bl-none">
                                <motion.span
                                  animate={{ opacity: [0.4, 1, 0.4] }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: 0,
                                  }}
                                  className="w-1.5 h-1.5 bg-[#6B6B6B] rounded-full"
                                />
                                <motion.span
                                  animate={{ opacity: [0.4, 1, 0.4] }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: 0.2,
                                  }}
                                  className="w-1.5 h-1.5 bg-[#6B6B6B] rounded-full"
                                />
                                <motion.span
                                  animate={{ opacity: [0.4, 1, 0.4] }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: 0.4,
                                  }}
                                  className="w-1.5 h-1.5 bg-[#6B6B6B] rounded-full"
                                />
                              </div>
                            </motion.div>
                          )}
                      </div>
                    </div>

                    {/* Activity Feed */}
                    <div className="bg-[#1A1A1A] rounded-xl border border-white/5 overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
                        <span className="text-xs font-medium text-[#FAFAFA]">
                          Atividade
                        </span>
                        <span className="text-[10px] text-blue-400 ml-auto">
                          Ao vivo
                        </span>
                      </div>
                      <div className="p-3 h-[140px] sm:h-[160px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeNotification}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center gap-3 p-3 bg-[#0A0A0A] rounded-lg border border-white/5"
                          >
                            <span className="text-2xl">
                              {notifications[activeNotification].icon}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-[#FAFAFA] truncate">
                                {notifications[activeNotification].text}
                              </div>
                              <div className="text-[10px] text-[#6B6B6B]">
                                {notifications[activeNotification].time}
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>

                        {/* Mini chart placeholder */}
                        <div className="mt-3 flex items-end gap-1 h-12">
                          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 80].map(
                            (h, i) => (
                              <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{
                                  duration: 0.5,
                                  delay: 1 + i * 0.05,
                                }}
                                className="flex-1 bg-gradient-to-t from-blue-500/50 to-cyan-500/50 rounded-t"
                              />
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Status Bar */}
                  <div className="flex items-center justify-between px-4 py-3 bg-[#1A1A1A] rounded-xl border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-xs text-[#6B6B6B]">
                        Sistema operacional
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className="text-[#6B6B6B]"
                        >
                          <path
                            d="M7 1V3M7 11V13M1 7H3M11 7H13M2.75 2.75L4.16 4.16M9.84 9.84L11.25 11.25M2.75 11.25L4.16 9.84M9.84 4.16L11.25 2.75"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="text-xs text-[#6B6B6B]">
                          99.9% uptime
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className="text-[#6B6B6B]"
                        >
                          <path
                            d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-xs text-[#6B6B6B]">IA ativa</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              {/* Floating notification - top right */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute -top-4 -right-4 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-lg">✓</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#FAFAFA]">
                        Venda confirmada
                      </div>
                      <div className="text-[10px] text-emerald-500">
                        +R$ 1.890,00
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating element - bottom left */}
              <motion.div
                initial={{ opacity: 0, y: -20, x: -20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.8, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <span className="text-lg">🤖</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#FAFAFA]">
                        IA respondendo
                      </div>
                      <div className="text-[10px] text-blue-400">
                        3 conversas ativas
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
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
