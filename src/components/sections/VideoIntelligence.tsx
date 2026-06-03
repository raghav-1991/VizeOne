"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Video,
  Play,
  Pause,
  SkipForward,
  Volume2,
  Maximize,
  MessageSquare,
  FileText,
  Captions,
  Search,
  Wand2,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";

const videoFeatures = [
  {
    icon: Captions,
    title: "Auto Transcription",
    description: "Automatic speech-to-text with 99% accuracy",
  },
  {
    icon: Search,
    title: "Scene Detection",
    description: "AI-powered scene and object recognition",
  },
  {
    icon: MessageSquare,
    title: "Video Q&A",
    description: "Ask questions, get timestamp-based answers",
  },
  {
    icon: Wand2,
    title: "Multi-Video Reasoning",
    description: "Query across your entire video library",
  },
];

const transcriptItems = [
  { time: "0:00", text: "Begin by disconnecting the power supply..." },
  { time: "0:45", text: "Remove the four mounting bolts using a 10mm socket..." },
  { time: "1:30", text: "Carefully lift the cover panel and set aside..." },
  { time: "2:15", text: "Locate the filter housing on the left side..." },
];

export function VideoIntelligence() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTimestamp, setActiveTimestamp] = useState(0);

  return (
    <section id="video" ref={ref} className="relative py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[#121212] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4EBABD]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#2C7181]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
            <Video className="w-4 h-4 text-[#4EBABD]" />
            <span className="text-sm text-[#4EBABD]">Video Intelligence</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ask Questions,
            <br />
            <GradientText gradient="purple">Get Video Answers</GradientText>
          </h2>

          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Transform your training videos into an intelligent knowledge base. Our AI
            transcribes, indexes, and lets you query videos like documents.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Video Player Mock */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="bg-[#1a1a1a] rounded-2xl border border-white/10 overflow-hidden">
              {/* Video Area */}
              <div className="relative aspect-video bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a]">
                {/* Placeholder Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: isPlaying ? [1, 1.2, 1] : 1 }}
                    transition={{ duration: 2, repeat: isPlaying ? Infinity : 0 }}
                    className="relative"
                  >
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#4EBABD]/30 to-[#2C7181]/30 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4EBABD]/50 to-[#2C7181]/50 flex items-center justify-center">
                        <Video className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    {/* Animated rings */}
                    {isPlaying && (
                      <>
                        <motion.div
                          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full border-2 border-[#4EBABD]/50"
                        />
                        <motion.div
                          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                          className="absolute inset-0 rounded-full border-2 border-[#2C7181]/50"
                        />
                      </>
                    )}
                  </motion.div>
                </div>

                {/* Timestamp Overlay */}
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-lg text-sm text-white">
                  {transcriptItems[activeTimestamp].time}
                </div>

                {/* AI Badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 px-3 py-1.5 bg-[#4EBABD]/20 backdrop-blur-sm rounded-lg text-xs text-[#4EBABD] flex items-center gap-1"
                >
                  <Wand2 className="w-3 h-3" />
                  AI Analyzing
                </motion.div>
              </div>

              {/* Progress Bar */}
              <div className="px-4 py-2">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#4EBABD] to-[#2C7181]"
                    initial={{ width: "0%" }}
                    animate={{ width: isPlaying ? "100%" : "30%" }}
                    transition={{ duration: isPlaying ? 10 : 0 }}
                  />
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between px-4 pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <SkipForward className="w-5 h-5 text-white/60" />
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Volume2 className="w-5 h-5 text-white/60" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Captions className="w-5 h-5 text-white/60" />
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Maximize className="w-5 h-5 text-white/60" />
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Transcript Card - Now positioned relative to video container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-4 lg:absolute lg:mt-0 lg:-bottom-4 lg:-right-4 lg:w-72 bg-[#1a1a1a] rounded-xl border border-white/10 p-4 shadow-2xl z-10"
            >
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-[#4EBABD]" />
                <span className="text-sm font-medium text-white">
                  Live Transcript
                </span>
              </div>
              <div className="space-y-2">
                {transcriptItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className={`flex gap-2 text-xs p-2 rounded-lg transition-colors cursor-pointer ${
                      index === activeTimestamp
                        ? "bg-[#4EBABD]/20 text-[#4EBABD]"
                        : "text-white/50 hover:bg-white/5"
                    }`}
                    onClick={() => setActiveTimestamp(index)}
                  >
                    <span className="text-[#4EBABD] font-mono">{item.time}</span>
                    <span className="line-clamp-1">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="space-y-6 mb-8">
              {videoFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#4EBABD]/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#4EBABD]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/50">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Q&A Demo */}
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4 text-[#4EBABD]" />
                <span className="text-sm text-white/70">Try asking:</span>
              </div>
              <div className="space-y-2">
                {[
                  "Show me how to replace the filter",
                  "What tools do I need?",
                  "Jump to safety instructions",
                ].map((question, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-3 py-2 text-sm text-white/60 bg-white/5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  >
                    "{question}"
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
