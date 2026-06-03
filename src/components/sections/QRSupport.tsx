"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  QrCode,
  FileText,
  Video,
  Box,
  Wrench,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  Users,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";

const benefits = [
  {
    icon: Clock,
    title: "Instant Access",
    stat: "< 3 sec",
    description: "From scan to solution",
  },
  {
    icon: Users,
    title: "Engineer Independence",
    stat: "85%",
    description: "Reduced dependency",
  },
  {
    icon: Zap,
    title: "First-Time Fix Rate",
    stat: "94%",
    description: "On-site resolution",
  },
];

const contentTypes = [
  { icon: FileText, label: "Manuals", color: "#4EBABD" },
  { icon: Video, label: "Videos", color: "#2C7181" },
  { icon: Box, label: "3D Models", color: "#4EBABD" },
  { icon: Wrench, label: "Guides", color: "#2C7181" },
];

export function QRSupport() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [scanState, setScanState] = useState<"idle" | "scanning" | "complete">("idle");

  const handleScan = () => {
    setScanState("scanning");
    setTimeout(() => setScanState("complete"), 2000);
    setTimeout(() => setScanState("idle"), 5000);
  };

  return (
    <section id="qr-support" ref={ref} className="relative py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#4EBABD]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#2C7181]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
              <QrCode className="w-4 h-4 text-[#4EBABD]" />
              <span className="text-sm text-[#4EBABD]">Field Support</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Scan. Solve.
              <br />
              <GradientText gradient="cyan">Done.</GradientText>
            </h2>

            <p className="text-lg text-white/50 mb-8">
              Every machine gets a unique QR code. Technicians scan and instantly
              access troubleshooting steps, manuals, videos, and 3D models. No
              searching, no waiting.
            </p>

            {/* Content Types */}
            <div className="flex flex-wrap gap-3 mb-8">
              {contentTypes.map((type, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10"
                >
                  <type.icon
                    className="w-5 h-5"
                    style={{ color: type.color }}
                  />
                  <span className="text-sm text-white/70">{type.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Benefits Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center p-4 bg-white/5 rounded-xl border border-white/5"
                >
                  <benefit.icon className="w-6 h-6 text-[#4EBABD] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white mb-1">
                    {benefit.stat}
                  </div>
                  <div className="text-xs text-white/50">{benefit.description}</div>
                </motion.div>
              ))}
            </div>

            {/* <Button
              variant="primary"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Generate QR Codes
            </Button> */}
          </motion.div>

          {/* Right - Interactive Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Floating QR - Positioned relative to container */}
            <div className="absolute top-0 left-0 lg:left-8 z-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="p-4 bg-white rounded-xl shadow-2xl"
              >
                <QrCode className="w-16 h-16 text-[#0f172a]" />
              </motion.div>
            </div>

            {/* Phone Mockup */}
            <div className="relative w-72 mt-8">
              {/* Phone Frame */}
              <div className="relative bg-[#1a1a1a] rounded-[3rem] p-3 shadow-2xl">
                {/* Screen */}
                <div className="relative bg-[#121212] rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between px-6 py-2 bg-black/50">
                    <span className="text-xs text-white">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 border border-white/50 rounded-sm">
                        <div className="w-3/4 h-full bg-[#4EBABD] rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="p-4">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4EBABD] to-[#2C7181] flex items-center justify-center">
                        <span className="text-white font-bold text-xs">V</span>
                      </div>
                      <span className="text-white font-semibold">VizeONE</span>
                    </div>

                    <AnimatePresence mode="wait">
                      {scanState === "idle" && (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-center"
                        >
                          {/* QR Scanner Frame */}
                          <div className="relative mx-auto w-48 h-48 mb-6">
                            <div className="absolute inset-0 border-2 border-[#4EBABD]/50 rounded-2xl" />
                            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#4EBABD] rounded-tl-xl" />
                            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#4EBABD] rounded-tr-xl" />
                            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#4EBABD] rounded-bl-xl" />
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#4EBABD] rounded-br-xl" />

                            {/* Scan Line */}
                            <motion.div
                              animate={{ y: [0, 180, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-[#4EBABD] to-transparent"
                            />

                            {/* QR Code Placeholder */}
                            <div className="absolute inset-8 flex items-center justify-center">
                              <QrCode className="w-24 h-24 text-white/20" />
                            </div>
                          </div>

                          <p className="text-sm text-white/50 mb-4">
                            Point camera at machine QR code
                          </p>

                          <button
                            onClick={handleScan}
                            className="px-6 py-3 bg-[#4EBABD] text-white rounded-xl font-semibold text-sm"
                          >
                            Simulate Scan
                          </button>
                        </motion.div>
                      )}

                      {scanState === "scanning" && (
                        <motion.div
                          key="scanning"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-center py-12"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-16 h-16 mx-auto mb-4 border-4 border-[#4EBABD]/30 border-t-[#4EBABD] rounded-full"
                          />
                          <p className="text-white/70">Scanning...</p>
                        </motion.div>
                      )}

                      {scanState === "complete" && (
                        <motion.div
                          key="complete"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          {/* Success */}
                          <div className="flex items-center gap-2 mb-4 p-3 bg-[#4EBABD]/20 rounded-xl">
                            <CheckCircle className="w-5 h-5 text-[#4EBABD]" />
                            <span className="text-sm text-[#4EBABD]">
                              CNC-7500 Detected
                            </span>
                          </div>

                          {/* Quick Actions */}
                          <div className="space-y-2">
                            <button className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-colors">
                              <AlertTriangle className="w-5 h-5 text-orange-400" />
                              <div>
                                <p className="text-sm text-white">
                                  Troubleshoot Issue
                                </p>
                                <p className="text-xs text-white/40">
                                  Step-by-step guide
                                </p>
                              </div>
                            </button>

                            <button className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-colors">
                              <FileText className="w-5 h-5 text-[#4EBABD]" />
                              <div>
                                <p className="text-sm text-white">View Manual</p>
                                <p className="text-xs text-white/40">
                                  Full documentation
                                </p>
                              </div>
                            </button>

                            <button className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-colors">
                              <Video className="w-5 h-5 text-[#4EBABD]" />
                              <div>
                                <p className="text-sm text-white">
                                  Training Videos
                                </p>
                                <p className="text-xs text-white/40">12 videos</p>
                              </div>
                            </button>

                            <button className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-colors">
                              <Box className="w-5 h-5 text-[#4EBABD]" />
                              <div>
                                <p className="text-sm text-white">3D Model</p>
                                <p className="text-xs text-white/40">
                                  Interactive view
                                </p>
                              </div>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
