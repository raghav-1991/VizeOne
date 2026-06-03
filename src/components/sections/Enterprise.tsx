"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Users,
  Shield,
  Lock,
  Key,
  FileCheck,
  Activity,
  Network,
  Database,
  Cloud,
  Server,
  Fingerprint,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";
import { GlassCard } from "@/components/ui/GlassCard";

const securityFeatures = [
  {
    icon: Shield,
    title: "SOC 2 Type II",
    description: "Enterprise-grade compliance certification",
  },
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "AES-256 encryption at rest and in transit",
  },
  {
    icon: Key,
    title: "SSO Integration",
    description: "SAML 2.0, OAuth 2.0, OIDC support",
  },
  {
    icon: Fingerprint,
    title: "MFA Support",
    description: "Multi-factor authentication options",
  },
];

const architectureFeatures = [
  {
    icon: Building2,
    title: "Multi-Tenant",
    description: "Companies → Teams → Departments → Workspaces",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    description: "Super Admin, Admin, Manager, User roles",
  },
  {
    icon: Database,
    title: "Data Isolation",
    description: "Complete tenant data separation",
  },
  {
    icon: Activity,
    title: "Audit Logs",
    description: "Complete activity tracking & compliance",
  },
];

const deploymentOptions = [
  { icon: Cloud, label: "Cloud Hosted", description: "AWS, GCP, Azure" },
  { icon: Server, label: "On-Premise", description: "Self-hosted deployment" },
  { icon: Network, label: "Hybrid", description: "Mixed architecture" },
];

export function Enterprise() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="enterprise" ref={ref} className="relative py-20">
      {/* Background with overflow-hidden to contain gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#121212]" />
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Gradient Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4EBABD]/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
            <Building2 className="w-4 h-4 text-[#4EBABD]" />
            <span className="text-sm text-[#4EBABD]">Enterprise Ready</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Built for
            <br />
            <GradientText>Enterprise Scale</GradientText>
          </h2>

          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Multi-tenant architecture with enterprise-grade security, compliance, and
            scalability. Deploy on your terms.
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative bg-[#1a1a1a] rounded-2xl border border-white/10 p-8 overflow-hidden">
            {/* Grid Background */}
            <div className="absolute inset-0 grid-bg opacity-30" />

            <div className="relative">
              {/* Top Level - Organization */}
              <div className="flex justify-center mb-8">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#4EBABD]/20 to-[#2C7181]/20 border border-[#4EBABD]/30 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="w-6 h-6 text-[#4EBABD]" />
                    <div>
                      <p className="text-white font-semibold">Organization</p>
                      <p className="text-xs text-white/50">Enterprise Root</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Connection Lines */}
              <div className="flex justify-center mb-4">
                <div className="w-px h-8 bg-gradient-to-b from-[#4EBABD]/50 to-[#2C7181]/50" />
              </div>

              {/* Teams Level */}
              <div className="flex justify-center gap-8 mb-8">
                {["Engineering", "Operations", "Training"].map((team, index) => (
                  <motion.div
                    key={team}
                    initial={{ y: 20, opacity: 0 }}
                    animate={isInView ? { y: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="px-6 py-3 bg-[#4EBABD]/20 border border-[#4EBABD]/30 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#4EBABD]" />
                      <span className="text-sm text-white">{team}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Connection Lines */}
              <div className="flex justify-center gap-8 mb-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-px h-6 bg-[#4EBABD]/30" />
                ))}
              </div>

              {/* Workspaces Level */}
              <div className="flex justify-center gap-4 flex-wrap">
                {[
                  "CNC Machines",
                  "Assembly Line",
                  "Quality Control",
                  "Safety Training",
                  "Maintenance",
                ].map((workspace, index) => (
                  <motion.div
                    key={workspace}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg"
                  >
                    <span className="text-xs text-white/70">{workspace}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Security Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-400" />
              Security & Compliance
            </h3>
            <div className="space-y-4">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-white/50">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Architecture Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Network className="w-5 h-5 text-[#4EBABD]" />
              Architecture
            </h3>
            <div className="space-y-4">
              {architectureFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#4EBABD]/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-[#4EBABD]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-white/50">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Deployment Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-xl font-bold text-white mb-6">Deployment Options</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {deploymentOptions.map((option, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 px-6 py-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-colors"
              >
                <option.icon className="w-8 h-8 text-[#4EBABD]" />
                <div className="text-left">
                  <p className="text-white font-semibold">{option.label}</p>
                  <p className="text-xs text-white/50">{option.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
