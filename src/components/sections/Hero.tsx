"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Bot, FileText, Video, Box, QrCode, Brain, Sparkles, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

// Typewriter effect component
function TypewriterText({ text, delay = 0, speed = 30, onComplete }: {
  text: string;
  delay?: number;
  speed?: number;
  onComplete?: () => void;
}) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [started, text, speed, onComplete]);

  return (
    <span>
      {displayedText}
      {started && displayedText.length < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-3 bg-current ml-0.5"
        />
      )}
    </span>
  );
}

// Animated Chat Demo component
function AnimatedChatDemo() {
  const [chatState, setChatState] = useState<"typing-question" | "typing-answer" | "complete">("typing-question");
  const [cycleKey, setCycleKey] = useState(0);

  const handleQuestionComplete = useCallback(() => {
    setTimeout(() => setChatState("typing-answer"), 500);
  }, []);

  const handleAnswerComplete = useCallback(() => {
    setChatState("complete");
    // Reset after showing complete state
    setTimeout(() => {
      setCycleKey(k => k + 1);
      setChatState("typing-question");
    }, 4000);
  }, []);

  const question = "How do I fix error code E-500?";
  const answer = "Found in Manual p.47: Reset the controller...";

  return (
    <div className="bg-[#1a1a1a]/95 backdrop-blur-md rounded-xl border border-white/10 p-4 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#4EBABD] to-[#2C7181] flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
        <span className="text-xs font-medium text-white/70">VizeONE Assistant</span>
        <div className="ml-auto flex items-center gap-1">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-green-400"
          />
          <span className="text-[10px] text-green-400">Online</span>
        </div>
      </div>

      {/* Question */}
      <div className="flex items-start gap-2 mb-3" key={`q-${cycleKey}`}>
        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
          <span className="text-xs">👤</span>
        </div>
        <div className="text-xs text-white/80 bg-white/5 rounded-lg px-3 py-2 max-w-[200px]">
          <TypewriterText
            text={question}
            delay={500}
            speed={40}
            onComplete={handleQuestionComplete}
          />
        </div>
      </div>

      {/* Answer */}
      <AnimatePresence mode="wait">
        {(chatState === "typing-answer" || chatState === "complete") && (
          <motion.div
            key={`a-${cycleKey}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4EBABD] to-[#2C7181] flex items-center justify-center flex-shrink-0">
              <Bot className="w-3 h-3 text-white" />
            </div>
            <div className="text-xs text-white/90 bg-[#4EBABD]/15 border border-[#4EBABD]/20 rounded-lg px-3 py-2 max-w-[200px]">
              {chatState === "typing-answer" ? (
                <TypewriterText
                  text={answer}
                  delay={0}
                  speed={25}
                  onComplete={handleAnswerComplete}
                />
              ) : (
                <span>
                  <span className="text-[#4EBABD] font-medium">Found in Manual p.47:</span>{" "}
                  Reset the controller...
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Typing indicator while waiting for answer */}
      {chatState === "typing-question" && (
        <div className="flex items-center gap-2 mt-2 opacity-0">
          <div className="w-6 h-6" />
          <div className="h-6" />
        </div>
      )}
    </div>
  );
}

// Floating orb component
function FloatingOrb({ delay, duration, size, color, blur, top, left }: {
  delay: number;
  duration: number;
  size: number;
  color: string;
  blur: number;
  top: string;
  left: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        filter: `blur(${blur}px)`,
        top,
        left,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Neural connection line
function NeuralLine({ startX, startY, endX, endY, delay }: {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay: number;
}) {
  return (
    <motion.line
      x1={startX}
      y1={startY}
      x2={endX}
      y2={endY}
      stroke="url(#lineGradient)"
      strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: [0, 0.6, 0.3] }}
      transition={{
        pathLength: { duration: 2, delay, ease: "easeInOut" },
        opacity: { duration: 3, delay, repeat: Infinity, repeatType: "reverse" },
      }}
    />
  );
}

// Floating icon component for multi-modal representation
function FloatingIcon({ icon: Icon, color, angle, radius, delay, label }: {
  icon: LucideIcon;
  color: string;
  angle: number;
  radius: number;
  delay: number;
  label: string;
}) {
  const x = Math.round(Math.cos((angle * Math.PI) / 180) * radius);
  const y = Math.round(Math.sin((angle * Math.PI) / 180) * radius);

  return (
    // Outer positioning wrapper - NOT animated, handles centering transform
    <div
      className="absolute"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Inner animated content */}
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: delay + 0.5, duration: 0.5, type: "spring" }}
      >
        <motion.div
          className="relative"
          animate={{
            y: [0, -8, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Icon container */}
          <motion.div
            className="relative w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-sm border"
            style={{
              background: `linear-gradient(135deg, ${color}20, ${color}05)`,
              borderColor: `${color}30`,
              boxShadow: `0 0 30px ${color}20`,
            }}
            whileHover={{ scale: 1.1, boxShadow: `0 0 40px ${color}40` }}
          >
            <Icon className="w-6 h-6" style={{ color }} />

            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-2xl border"
              style={{ borderColor: color }}
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay }}
            />
          </motion.div>
        </motion.div>

        {/* Label */}
        <motion.span
          className="text-[11px] font-semibold whitespace-nowrap px-2 py-0.5 rounded-full"
          style={{
            color: '#fff',
            backgroundColor: `${color}30`,
            textShadow: '0 1px 2px rgba(0,0,0,0.5)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 1 }}
        >
          {label}
        </motion.span>
      </motion.div>
    </div>
  );
}

// Data stream particle
function DataParticle({ delay, angle }: { delay: number; angle: number }) {
  const radius = 180;
  const startX = Math.round(Math.cos((angle * Math.PI) / 180) * radius);
  const startY = Math.round(Math.sin((angle * Math.PI) / 180) * radius);

  return (
    <motion.div
      className="absolute w-1.5 h-1.5 rounded-full bg-[#4EBABD]"
      style={{
        left: `calc(50% + ${startX}px)`,
        top: `calc(50% + ${startY}px)`,
        boxShadow: "0 0 10px #4EBABD",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        x: [-startX, 0],
        y: [-startY, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        ease: "easeIn",
      }}
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      setMousePosition({
        x: (clientX - innerWidth / 2) / 50,
        y: (clientY - innerHeight / 2) / 50,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const multiModalIcons = [
    { icon: FileText, color: "#4EBABD", angle: -60, label: "PDFs & Docs" },
    { icon: Video, color: "#6dd3d6", angle: 0, label: "Videos" },
    { icon: Box, color: "#2C7181", angle: 60, label: "3D Models" },
    { icon: QrCode, color: "#4EBABD", angle: 120, label: "QR Access" },
    { icon: Brain, color: "#6dd3d6", angle: 180, label: "Manuals" },
    { icon: Zap, color: "#2C7181", angle: 240, label: "Instant AI" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#121212] overflow-hidden"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(78, 186, 189, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(78, 186, 189, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Dynamic Gradient Orbs */}
      <FloatingOrb delay={0} duration={6} size={600} color="rgba(78, 186, 189, 0.15)" blur={150} top="20%" left="10%" />
      <FloatingOrb delay={2} duration={8} size={500} color="rgba(44, 113, 129, 0.15)" blur={120} top="60%" left="70%" />
      <FloatingOrb delay={4} duration={7} size={400} color="rgba(109, 211, 214, 0.1)" blur={100} top="40%" left="50%" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#121212]/50 to-[#121212]" />

      {/* Main Content Container */}
      <motion.div
        style={{
          opacity,
          scale,
          y,
          x: mousePosition.x,
        }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-left space-y-8">
            {/* Enterprise Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#1a1a1a]/80 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-[#4EBABD]" />
                  <motion.div
                    className="absolute inset-0 w-2 h-2 rounded-full bg-[#4EBABD]"
                    animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
                <span className="text-sm text-white/80 font-medium tracking-wide">
                  Enterprise AI Platform
                </span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <span className="text-xs text-[#4EBABD] font-semibold uppercase tracking-wider">
                Multi-Modal
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
                <span className="text-white">One AI Agent.</span>
                <br />
                <span className="relative inline-block mt-2">
                  <motion.span
                    className="bg-gradient-to-r from-[#4EBABD] via-[#6dd3d6] to-[#2C7181] bg-clip-text text-transparent bg-[length:200%_auto]"
                    animate={{ backgroundPosition: ["0% center", "200% center"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    Instant Answers.
                  </motion.span>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-[#4EBABD] to-[#2C7181]"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                  />
                </span>
              </h1>
            </motion.div>

            {/* Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-xl"
            >
              <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-4">
                VizeONE understands your entire knowledge base &mdash;
                <span className="text-white font-medium"> documents</span>,
                <span className="text-white font-medium"> manuals</span>,
                <span className="text-white font-medium"> videos</span>, and
                <span className="text-white font-medium"> 3D models</span>.
              </p>
              <p className="text-base md:text-lg text-white/50 leading-relaxed">
                Ask any question. Get instant, accurate answers with source citations.
                No more digging through folders. No more wasted time.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start justify-start gap-4 pt-2"
            >
              <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Start Free Trial
              </Button>
              <Button
                variant="primary"
                size="lg"
                icon={<Play className="w-5 h-5" />}
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4"
            >
              <div className="inline-flex items-center gap-6 lg:gap-8 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                {[
                  { value: "<3s", label: "Response" },
                  { value: "100+", label: "Formats" },
                  { value: "99.2%", label: "Accuracy" },
                  { value: "24/7", label: "Available" },
                ].map((stat, index) => (
                  <div key={index} className="flex items-center gap-6 lg:gap-8">
                    <div className="text-center">
                      <div className="text-xl md:text-2xl font-bold text-white">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-white/40 uppercase tracking-wider font-medium">
                        {stat.label}
                      </div>
                    </div>
                    {index < 3 && (
                      <div className="h-8 w-px bg-white/10" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side - AI Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-[500px] h-[500px] hidden lg:flex items-center justify-center mx-auto overflow-visible"
            style={{
              transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)`,
            }}
          >
            {/* Central AI Core */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Outer rotating ring */}
              <motion.div
                className="absolute w-80 h-80 rounded-full border border-[#4EBABD]/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full bg-[#4EBABD]"
                    style={{
                      left: `calc(50% + ${Math.round(Math.cos((angle * Math.PI) / 180) * 160)}px - 6px)`,
                      top: `calc(50% + ${Math.round(Math.sin((angle * Math.PI) / 180) * 160)}px - 6px)`,
                      boxShadow: "0 0 15px #4EBABD",
                    }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}
              </motion.div>

              {/* Middle pulsing ring */}
              <motion.div
                className="absolute w-60 h-60 rounded-full border-2 border-[#2C7181]/30"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Inner glowing ring */}
              <motion.div
                className="absolute w-40 h-40 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(78, 186, 189, 0.2) 0%, transparent 70%)",
                  boxShadow: "0 0 60px rgba(78, 186, 189, 0.3)",
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Central VizeONE Logo */}
              <motion.div
                className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#4EBABD]/20 to-[#2C7181]/20 flex items-center justify-center backdrop-blur-sm border border-[#4EBABD]/40"
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(78, 186, 189, 0.3)",
                    "0 0 60px rgba(78, 186, 189, 0.5)",
                    "0 0 30px rgba(78, 186, 189, 0.3)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* Static Logo - no animation */}
                <div className="relative w-16 h-16">
                  <Image
                    src="/logo.svg"
                    alt="VizeONE AI"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Rotating scanner ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, transparent, #4EBABD, transparent)",
                    opacity: 0.3,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* Processing dots around logo */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-[#4EBABD]"
                    style={{
                      left: `calc(50% + ${Math.round(Math.cos((i * 45 * Math.PI) / 180) * 48)}px - 4px)`,
                      top: `calc(50% + ${Math.round(Math.sin((i * 45 * Math.PI) / 180) * 48)}px - 4px)`,
                      boxShadow: "0 0 10px #4EBABD",
                    }}
                    animate={{
                      scale: [0.5, 1, 0.5],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>

              {/* "AI Processing" Status */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute top-[calc(50%+80px)] left-1/2 -translate-x-1/2"
              >
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a]/80 backdrop-blur-sm rounded-full border border-[#4EBABD]/30"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-3 h-3 border-2 border-[#4EBABD] border-t-transparent rounded-full"
                  />
                  <span className="text-xs text-[#4EBABD] font-medium">AI Processing...</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Floating Multi-Modal Icons - positioned outside the outer ring */}
            {multiModalIcons.map((item, index) => (
              <FloatingIcon
                key={index}
                icon={item.icon}
                color={item.color}
                angle={item.angle}
                radius={210}
                delay={index * 0.2}
                label={item.label}
              />
            ))}

            {/* Data stream particles */}
            {[...Array(12)].map((_, i) => (
              <DataParticle key={i} delay={i * 0.5} angle={i * 30} />
            ))}

            {/* Mini Chat Demo - Shows Ask → Answer flow with typing animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-[-165px] left-1/2 -translate-x-1/2 w-[280px] z-20"
            >
              <AnimatedChatDemo />
            </motion.div>

            {/* Neural network SVG overlay */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4EBABD" stopOpacity="0" />
                  <stop offset="50%" stopColor="#4EBABD" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#4EBABD" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Neural connection lines */}
              <NeuralLine startX={250} startY={250} endX={150} endY={150} delay={0} />
              <NeuralLine startX={250} startY={250} endX={350} endY={150} delay={0.3} />
              <NeuralLine startX={250} startY={250} endX={150} endY={350} delay={0.6} />
              <NeuralLine startX={250} startY={250} endX={350} endY={350} delay={0.9} />
            </svg>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/40 font-medium">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-[#4EBABD]/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#4EBABD]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#121212] to-transparent pointer-events-none" />
    </section>
  );
}
