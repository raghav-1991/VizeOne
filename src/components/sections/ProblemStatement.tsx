"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Clock,
  Search,
  Users,
  AlertTriangle,
  XCircle,
  ArrowRight,
  CheckCircle,
  Zap,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";

const painPoints = [
  {
    icon: Clock,
    title: "Hours Wasted Searching",
    description: "Technicians spend 30% of their time hunting for the right information across scattered PDFs and outdated manuals.",
    color: "#ef4444",
  },
  {
    icon: Users,
    title: "Senior Engineer Bottleneck",
    description: "Troubleshooting requires experts who aren't always available — creating delays and dependency.",
    color: "#f97316",
  },
  {
    icon: AlertTriangle,
    title: "Knowledge Gets Lost",
    description: "Expertise walks out the door when employees leave. Tribal knowledge never gets documented.",
    color: "#eab308",
  },
  {
    icon: XCircle,
    title: "Inconsistent Training",
    description: (<>Different teams, different methods. Quality and <br/>safety suffer from lack of standardization.</>),
    color: "#a855f7",
  },
];

const transformations = [
  { before: "Machines have documentation", after: "Teams can't access it quickly" },
  { before: "Information exists", after: "It's not searchable" },
  { before: "Experts know the answers", after: "They're not available everywhere" },
];

export function ProblemStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20">
      {/* Background with overflow-hidden */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#121212]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent" />
      </div>

      {/* Animated gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

      <div className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6"
          >
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">The Problem</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Your Knowledge is
            <br />
            <span className="text-red-400">Trapped & Inaccessible</span>
          </h2>

          <p className="text-lg text-white/50 max-w-3xl mx-auto">
            Most manufacturing and industrial companies rely on bulky manuals, scattered PDFs,
            outdated SOPs, and siloed training videos. The result? <span className="text-white/80">Downtime, slow repairs,
            inconsistent training, and higher operational costs.</span>
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="relative group"
            >
              <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-red-500/30 transition-all duration-300">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${point.color}15` }}
                >
                  <point.icon className="w-6 h-6" style={{ color: point.color }} />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{point.title}</h3>
                <p className="text-sm text-white/50">{point.description}</p>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${point.color}08, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* The Gap - Visual Transformation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-r from-white/[0.02] via-white/[0.05] to-white/[0.02] rounded-2xl border border-white/10 p-8 md:p-12">
            <h3 className="text-xl md:text-2xl font-bold text-center text-white mb-8">
              The Reality Gap
            </h3>

            <div className="space-y-6">
              {transformations.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.15 }}
                  className="flex flex-col md:flex-row items-center gap-4 md:gap-6"
                >
                  <div className="flex-1 text-right">
                    <span className="text-white/70">{item.before}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                      <XCircle className="w-4 h-4 text-red-400" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/30" />
                  </div>
                  <div className="flex-1">
                    <span className="text-red-400">{item.after}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Solution Teaser */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 }}
              className="mt-10 pt-8 border-t border-white/10 text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-4">
                <Zap className="w-4 h-4 text-[#4EBABD]" />
                <span className="text-sm text-[#4EBABD]">The Solution</span>
              </div>
              <p className="text-xl md:text-2xl font-semibold text-white">
                What companies need is <GradientText>instant, intelligent, reliable access</GradientText>
                <br className="hidden md:block" />
                to all their knowledge — <span className="text-white/80">anytime, anywhere.</span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
