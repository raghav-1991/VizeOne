"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Users,
  Search,
  QrCode,
  FileText,
  Activity,
  PieChart,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";

const metrics = [
  {
    label: "Document Views",
    value: "24,589",
    change: "+12.5%",
    trend: "up",
    icon: FileText,
  },
  {
    label: "Search Queries",
    value: "8,432",
    change: "+28.3%",
    trend: "up",
    icon: Search,
  },
  {
    label: "QR Scans",
    value: "3,891",
    change: "+45.2%",
    trend: "up",
    icon: QrCode,
  },
  {
    label: "Active Users",
    value: "1,247",
    change: "+8.1%",
    trend: "up",
    icon: Users,
  },
];

const barData = [65, 85, 45, 75, 90, 60, 80, 70, 95, 55, 85, 75];

export function Analytics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="analytics" ref={ref} className="relative py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#4EBABD]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#2C7181]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
              <BarChart3 className="w-4 h-4 text-[#4EBABD]" />
              <span className="text-sm text-[#4EBABD]">Analytics</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Insights That
              <br />
              <GradientText gradient="cyan">Drive Decisions</GradientText>
            </h2>

            <p className="text-lg text-white/50 mb-8">
              Comprehensive analytics across document usage, search patterns,
              technician performance, and QR scan data. Identify trends and optimize
              your knowledge operations.
            </p>

            {/* Metric Cards */}
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="p-4 bg-white/5 rounded-xl border border-white/5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <metric.icon className="w-5 h-5 text-white/40" />
                    <span
                      className={`flex items-center gap-1 text-xs ${
                        metric.trend === "up" ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {metric.trend === "up" ? (
                        <ArrowUp className="w-3 h-3" />
                      ) : (
                        <ArrowDown className="w-3 h-3" />
                      )}
                      {metric.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs text-white/50">{metric.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Floating Card - Team Performance (Top Right) */}
            <div className="absolute -top-4 -right-4 z-10">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
                className="w-56 bg-[#1a1a1a] rounded-xl border border-white/10 p-4 shadow-2xl"
              >
                <div className="flex items-center gap-2 mb-3">
                  <PieChart className="w-4 h-4 text-[#4EBABD]" />
                  <span className="text-sm font-medium text-white">By Team</span>
                </div>
                <div className="space-y-2">
                  {[
                    { team: "Engineering", pct: 45, color: "bg-[#4EBABD]" },
                    { team: "Operations", pct: 30, color: "bg-[#2C7181]" },
                    { team: "Training", pct: 25, color: "bg-[#6dd3d6]" },
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-white/60">{item.team}</span>
                        <span className="text-white/40">{item.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${item.pct}%` } : {}}
                          transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Floating Card - Top Searches (Bottom Left) */}
            <div className="absolute -bottom-4 -left-4 z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="w-64 bg-[#1a1a1a] rounded-xl border border-white/10 p-4 shadow-2xl"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Search className="w-4 h-4 text-[#4EBABD]" />
                  <span className="text-sm font-medium text-white">Top Searches</span>
                </div>
                <div className="space-y-2">
                  {[
                    { term: "maintenance schedule", count: "2,341" },
                    { term: "error code E-500", count: "1,892" },
                    { term: "calibration steps", count: "1,456" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-white/60">{item.term}</span>
                      <span className="text-white/40">{item.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Main Dashboard Card */}
            <div className="bg-[#1a1a1a] rounded-2xl border border-white/10 p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#4EBABD]" />
                  <span className="text-white font-semibold">Analytics Dashboard</span>
                </div>
                <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white/70">
                  <option>Last 30 days</option>
                </select>
              </div>

              {/* Main Chart */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-white/50 mb-1">Total Interactions</p>
                    <p className="text-3xl font-bold text-white">47,832</p>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">+23.5%</span>
                  </div>
                </div>

                {/* Bar Chart */}
                <div className="flex items-end gap-2 h-40">
                  {barData.map((value, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0 }}
                      animate={isInView ? { height: `${value}%` } : {}}
                      transition={{ delay: 0.5 + index * 0.05, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-[#4EBABD]/50 to-[#2C7181]/50 rounded-t-sm hover:from-[#4EBABD]/70 hover:to-[#2C7181]/70 transition-colors cursor-pointer"
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-white/30">Jan</span>
                  <span className="text-xs text-white/30">Dec</span>
                </div>
              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#4EBABD]" />
                    <span className="text-xs text-white/50">Documents</span>
                  </div>
                  <p className="text-lg font-semibold text-white">12,458</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#2C7181]" />
                    <span className="text-xs text-white/50">Videos</span>
                  </div>
                  <p className="text-lg font-semibold text-white">3,721</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#6dd3d6]" />
                    <span className="text-xs text-white/50">3D Models</span>
                  </div>
                  <p className="text-lg font-semibold text-white">891</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
