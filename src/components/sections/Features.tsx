"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain,
  Search,
  QrCode,
  Glasses,
  Video,
  Building2,
  Smartphone,
  Users,
  BarChart3,
  Puzzle,
  FileText,
  Globe,
  Bot,
  Shield,
  Clock,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Knowledge Management",
    description:
      "Upload manuals, SOPs, guides, videos, and CAD files. Auto-ingestion with intelligent chunking and embeddings.",
    color: "#6366f1",
    highlights: ["Multi-document chat", "Auto-indexing", "Multi-language"],
  },
  {
    icon: Search,
    title: "Multi-Modal RAG Engine",
    description:
      "Vector + BM25 hybrid search with citations, timestamps, and multi-document querying capabilities.",
    color: "#22d3ee",
    highlights: ["Hybrid search", "Citations", "Context retention"],
  },
  {
    icon: QrCode,
    title: "QR-Based Field Support",
    description:
      "Instant troubleshooting via QR scan. Auto-fetch manuals, images, videos & 3D models per machine.",
    color: "#10b981",
    highlights: ["Instant access", "Machine-specific", "Zero training"],
  },
  {
    icon: Glasses,
    title: "AR/VR & 3D Visualization",
    description:
      "Unity WebGL, Three.js support with interactive 3D manuals, exploded views, and VR training modules.",
    color: "#a855f7",
    highlights: ["3D manuals", "VR training", "AR overlays"],
  },
  {
    icon: Video,
    title: "Video Intelligence",
    description:
      "Auto transcription, scene detection, and timestamp-based answers. Query across multiple videos.",
    color: "#ec4899",
    highlights: ["Auto transcription", "Scene detection", "Video Q&A"],
  },
  {
    icon: Building2,
    title: "Enterprise Architecture",
    description:
      "Multi-tenant with role-based access, full data isolation, encryption, audit logs, and SSO support.",
    color: "#f97316",
    highlights: ["Multi-tenant", "RBAC", "SSO ready"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "iOS & Android apps with QR scanning, offline access (roadmap), AR interactions, and push notifications.",
    color: "#14b8a6",
    highlights: ["QR scanning", "Offline mode", "Push notifications"],
  },
  {
    icon: Users,
    title: "Collaborative Hub",
    description:
      "Annotations, comments, highlights, version control, document sharing, and approval workflows.",
    color: "#8b5cf6",
    highlights: ["Version control", "Annotations", "Workflows"],
  },
  {
    icon: BarChart3,
    title: "Enterprise Analytics",
    description:
      (<>Document usage, search trends, troubleshooting metrics, QR analytics, and  team <br/> dashboards.</>),
    color: "#06b6d4",
    highlights: ["Usage metrics", "Team dashboards", "Insights"],
  },
  {
    icon: Puzzle,
    title: "Extensible Architecture",
    description:
      "Custom embeddings, knowledge graph (roadmap), API-first design, and multi-LLM support.",
    color: "#f43f5e",
    highlights: ["API-first", "Custom models", "Multi-LLM"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-20" ref={ref}>
      {/* Background with overflow-hidden to contain gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212]" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        {/* Gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4EBABD]/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6"
          >
            <Bot className="w-4 h-4 text-[#4EBABD]" />
            <span className="text-sm text-[#4EBABD]">AI Agent Abilities</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            One Agent That
            <br />
            <GradientText>Does It All</GradientText>
          </h2>

          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            VizeONE understands PDFs, SOPs, guides, videos, images, and 3D models.
            It answers instantly through multi-modal RAG + reasoning — delivering exactly what your teams need.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard className="h-full group">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon
                    className="w-6 h-6"
                    style={{ color: feature.color }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-sm mb-4">{feature.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-full bg-white/5 text-white/60 border border-white/5"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Hover gradient */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${feature.color}08, transparent 70%)`,
                  }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { icon: FileText, value: "100M+", label: "Documents Processed" },
            { icon: Globe, value: "50+", label: "Languages Supported" },
            { icon: Shield, value: "SOC2", label: "Compliance Ready" },
            { icon: Clock, value: "<100ms", label: "Query Response" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 mb-4">
                <stat.icon className="w-6 h-6 text-[#4EBABD]" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
