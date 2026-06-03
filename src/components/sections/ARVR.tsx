"use client";

import { useRef } from "react";
import Image from "next/image";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Glasses,
  Box,
  Layers,
  RotateCcw,
  Maximize2,
  Play,
  Headphones,
  Monitor,
  Smartphone,
  CheckCircle,
  Wrench,
  Settings,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";

const features3D = [
  {
    icon: Wrench,
    title: "Installation Workflows",
    description: "Step-by-step AR-guided assembly",
    color: "#22d3ee",
  },
  {
    icon: Layers,
    title: "Exploded Views",
    description: "Interactive part identification",
    color: "#a855f7",
  },
  {
    icon: AlertTriangle,
    title: "Troubleshooting Mode",
    description: "Visual fault diagnosis overlays",
    color: "#f97316",
  },
  {
    icon: Glasses,
    title: "On-Site AR Guidance",
    description: "Hands-free field service support",
    color: "#10b981",
  },
];

const platforms = [
  { icon: Monitor, label: "Web Browser" },
  { icon: Smartphone, label: "Mobile AR" },
  { icon: Glasses, label: "Smart Glasses" },
  { icon: Headphones, label: "VR Training" },
];

export function ARVR() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <section id="arvr" ref={ref} className="relative py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Animated Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#4EBABD]/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - 3D Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            {/* Floating Feature Cards */}
            <div className="absolute -top-4 -right-4 z-10">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="p-4 bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl"
              >
                <Wrench className="w-8 h-8 text-cyan-400" />
              </motion.div>
            </div>

            <div className="absolute -bottom-4 -left-4 z-10">
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="p-4 bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl"
              >
                <Glasses className="w-8 h-8 text-purple-400" />
              </motion.div>
            </div>

            {/* 3D Preview Card */}
            <motion.div
              style={{ rotateY }}
              className="relative bg-[#1a1a1a] rounded-2xl border border-white/10 p-6"
            >
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  <span className="text-sm text-white/70">Equipment Viewer</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <RotateCcw className="w-4 h-4 text-white/60" />
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Maximize2 className="w-4 h-4 text-white/60" />
                  </button>
                </div>
              </div>

              
              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#1a1a1a]">
                          <Image
                            src="/globe.svg"   // put your image in public/images/
                            alt="AR Equipment Demo"
                            fill
                            className="object-cover"
                            priority
                          />
                        </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-xs bg-[#4EBABD]/20 text-[#4EBABD] rounded-lg">
                    Installation
                  </button>
                  <button className="px-3 py-1.5 text-xs bg-white/5 text-white/50 rounded-lg hover:bg-white/10">
                    Troubleshoot
                  </button>
                  <button className="px-3 py-1.5 text-xs bg-white/5 text-white/50 rounded-lg hover:bg-white/10">
                    Exploded
                  </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#2C7181]/20 text-[#4EBABD] rounded-lg text-xs">
                  <Play className="w-3 h-3" />
                  Guide
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
              <Glasses className="w-4 h-4 text-[#4EBABD]" />
              <span className="text-sm text-[#4EBABD]">AR-Guided Service</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              AR/VR & 3D
              <br />
              <GradientText gradient="purple">Visualization</GradientText>
            </h2>

            <p className="text-lg text-white/50 mb-8">
              Guide technicians through installations with AR overlays. Enable
              visual troubleshooting, interactive exploded views, and immersive
              training—reducing errors and accelerating service excellence.
            </p>

            {/* 3D Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features3D.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-4 bg-white/5 rounded-xl border border-white/5"
                >
                  <feature.icon
                    className="w-6 h-6 mb-2"
                    style={{ color: feature.color }}
                  />
                  <h4 className="text-sm font-semibold text-white mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-white/50">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Supported Platforms */}
            <div className="mb-8">
              <p className="text-sm text-white/40 mb-3">Deploy Anywhere Your Technicians Work</p>
              <div className="flex flex-wrap gap-3">
                {platforms.map((platform, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/5"
                  >
                    <platform.icon className="w-4 h-4 text-white/60" />
                    <span className="text-xs text-white/70">{platform.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              icon={<Glasses className="w-5 h-5" />}
              iconPosition="left"
            >
              Try AR Guidance Demo
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
