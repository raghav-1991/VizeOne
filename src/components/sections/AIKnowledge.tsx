"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  FileText,
  Video,
  Box,
  MessageSquare,
  Search,
  Layers,
  Workflow,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Bot,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";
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
    setDisplayedText("");
    setStarted(false);
    const startTimeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimeout);
  }, [delay, text]);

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

// Animated Knowledge Chat component
function AnimatedKnowledgeChat({ isInView }: { isInView: boolean }) {
  const [chatState, setChatState] = useState<"idle" | "typing-question" | "typing-answer" | "complete">("idle");
  const [cycleKey, setCycleKey] = useState(0);

  const question = "What's the maintenance schedule for the CNC-7500?";
  const answer = "Based on the CNC-7500 maintenance manual, here's the schedule:";

  useEffect(() => {
    if (isInView && chatState === "idle") {
      const timer = setTimeout(() => setChatState("typing-question"), 500);
      return () => clearTimeout(timer);
    }
  }, [isInView, chatState]);

  const handleQuestionComplete = useCallback(() => {
    setTimeout(() => setChatState("typing-answer"), 600);
  }, []);

  const handleAnswerComplete = useCallback(() => {
    setChatState("complete");
    setTimeout(() => {
      setCycleKey(k => k + 1);
      setChatState("typing-question");
    }, 6000);
  }, []);

  return (
    <div className="space-y-4 mb-6">
      {/* User Message */}
      <div className="flex justify-end" key={`q-${cycleKey}`}>
        <div className="bg-[#4EBABD]/20 border border-[#4EBABD]/30 rounded-2xl rounded-br-md px-4 py-3 max-w-[80%]">
          <p className="text-sm text-white/90">
            {chatState !== "idle" ? (
              <TypewriterText
                text={question}
                delay={0}
                speed={35}
                onComplete={handleQuestionComplete}
              />
            ) : null}
          </p>
        </div>
      </div>

      {/* AI Response */}
      <AnimatePresence mode="wait">
        {(chatState === "typing-answer" || chatState === "complete") && (
          <motion.div
            key={`a-${cycleKey}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-md px-4 py-3 max-w-[90%]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#4EBABD] to-[#2C7181] flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <span className="text-xs text-[#4EBABD]">VizeONE AI</span>
              </div>
              <p className="text-sm text-white/80 mb-3">
                {chatState === "typing-answer" ? (
                  <TypewriterText
                    text={answer}
                    delay={0}
                    speed={25}
                    onComplete={handleAnswerComplete}
                  />
                ) : (
                  answer
                )}
              </p>
              {chatState === "complete" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="space-y-2 text-xs text-white/60">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4EBABD]" />
                      <span>Daily: Coolant level check, chip removal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2C7181]" />
                      <span>Weekly: Lubrication system, way covers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4EBABD]" />
                      <span>Monthly: Spindle alignment, hydraulic filters</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <span className="text-xs text-[#4EBABD]">
                      📄 Source: CNC-7500 Manual, Page 47, Section 3.2
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const steps = [
  {
    icon: FileText,
    title: "Upload Documents",
    description: "Manuals, SOPs, guides, videos, CAD/3D files",
  },
  {
    icon: Workflow,
    title: "Auto Processing",
    description: "Intelligent chunking & embedding generation",
  },
  {
    icon: Layers,
    title: "Index & Store",
    description: "Vector database with hybrid search indexing",
  },
  {
    icon: MessageSquare,
    title: "Chat & Query",
    description: "Natural language interaction with citations",
  },
];

const capabilities = [
  "Chat with documents, images, and videos",
  "Multi-language support with 50+ languages",
  "Automatic metadata extraction",
  "Version control and document history",
  "Smart chunking for optimal retrieval",
  "Citation with page and section references",
];

export function AIKnowledge() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="ai-knowledge"
      ref={ref}
      className="relative py-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#121212] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Animated gradient background */}
        <motion.div
          style={{ y }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4EBABD]/10 rounded-full blur-[150px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#2C7181]/10 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#4EBABD]" />
              <span className="text-sm text-[#4EBABD]">AI-Powered</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Intelligent
              <br />
              <GradientText>Knowledge Management</GradientText>
            </h2>

            <p className="text-lg text-white/50 mb-8">
              Transform your documents into a searchable, intelligent knowledge base.
              Our AI understands context, relationships, and can answer complex
              questions across your entire document library.
            </p>

            {/* Capabilities List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-[#4EBABD] flex-shrink-0" />
                  <span className="text-sm text-white/70">{capability}</span>
                </motion.div>
              ))}
            </div>

            {/* <Button variant="primary" icon={<ArrowRight className="w-5 h-5" />}>
              Explore AI Features
            </Button> */}
          </motion.div>

          {/* Right Visual - Interactive Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Floating Elements - Positioned outside the main card */}
            <div className="absolute -top-4 -right-4 z-10">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="p-4 bg-[#1a1a1a] rounded-xl border border-white/10 shadow-xl"
              >
                <Video className="w-8 h-8 text-pink-400" />
              </motion.div>
            </div>

            <div className="absolute -bottom-4 -left-4 z-10">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="p-4 bg-[#1a1a1a] rounded-xl border border-white/10 shadow-xl"
              >
                <Box className="w-8 h-8 text-cyan-400" />
              </motion.div>
            </div>

            {/* Main Card */}
            <div className="relative bg-[#1a1a1a] rounded-2xl border border-white/10 p-6">
              {/* Header */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-white/40">VizeONE Knowledge Chat</span>
                </div>
              </div>

              {/* Chat Interface with Typing Animation */}
              <AnimatedKnowledgeChat isInView={isInView} />

              {/* Input Field */}
              <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/10">
                <Search className="w-5 h-5 text-white/30" />
                <input
                  type="text"
                  placeholder="Ask anything about your documents..."
                  className="flex-1 bg-transparent text-sm text-white/80 placeholder:text-white/30 outline-none"
                  readOnly
                />
                <button className="p-2 bg-[#4EBABD] rounded-lg">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="text-2xl font-bold text-center mb-12">
            How It Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="relative"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#4EBABD]/50 to-transparent" />
                )}

                <div className="relative z-10 text-center">
                  {/* Step Icon */}
                  <div className="relative inline-block">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#4EBABD]/20 to-[#2C7181]/20 border border-white/10 mb-4">
                      <step.icon className="w-8 h-8 text-[#4EBABD]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#4EBABD] flex items-center justify-center text-xs font-bold text-white">
                      {index + 1}
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-sm text-white/50">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
