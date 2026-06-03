"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Check,
  Sparkles,
  Building2,
  Rocket,
  Crown,
  ArrowRight,
} from "lucide-react";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    icon: Rocket,
    price: "499",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10 users",
      "5,000 documents",
      "Basic AI chat",
      "QR code generation",
      "Email support",
      "Standard analytics",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    icon: Sparkles,
    price: "1,499",
    description: "For growing teams with advanced needs",
    features: [
      "Up to 50 users",
      "25,000 documents",
      "Advanced RAG engine",
      "Video intelligence",
      "3D model support",
      "Priority support",
      "Custom branding",
      "API access",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "Custom",
    description: "For large organizations with complex needs",
    features: [
      "Unlimited users",
      "Unlimited documents",
      "Full AR/VR support",
      "On-premise deployment",
      "SSO & SAML",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "Training & onboarding",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");

  return (
    <section id="pricing" ref={ref} className="relative py-20">
      {/* Background with overflow-hidden to contain gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#121212]" />
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Gradient Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#4EBABD]/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4EBABD]/10 border border-[#4EBABD]/20 mb-6">
            <Building2 className="w-4 h-4 text-[#4EBABD]" />
            <span className="text-sm text-[#4EBABD]">Pricing</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Plans That Scale
            <br />
            <GradientText>With Your Business</GradientText>
          </h2>

          <p className="text-lg text-white/50 max-w-2xl mx-auto mb-8">
            Choose the plan that fits your needs. All plans include a 14-day free
            trial with no credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1 bg-white/5 rounded-xl">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                billingPeriod === "monthly"
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                billingPeriod === "yearly"
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
            >
              Yearly
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={cn(
                "relative rounded-2xl p-8 transition-all duration-300",
                plan.popular
                  ? "bg-gradient-to-b from-[#4EBABD]/20 to-[#2C7181]/10 border-2 border-[#4EBABD]/50"
                  : "bg-white/5 border border-white/10 hover:border-white/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#4EBABD] to-[#2C7181] rounded-full text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              {/* Plan Icon */}
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                  plan.popular ? "bg-[#4EBABD]/30" : "bg-white/10"
                )}
              >
                <plan.icon
                  className={cn(
                    "w-6 h-6",
                    plan.popular ? "text-[#4EBABD]" : "text-white/70"
                  )}
                />
              </div>

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-sm text-white/50 mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                {plan.price === "Custom" ? (
                  <span className="text-4xl font-bold text-white">Custom</span>
                ) : (
                  <>
                    <span className="text-4xl font-bold text-white">
                      ${billingPeriod === "yearly"
                        ? Math.round(parseInt(plan.price.replace(/,/g, "")) * 0.8).toLocaleString()
                        : plan.price}
                    </span>
                    <span className="text-white/50">/month</span>
                  </>
                )}
              </div>

              {/* CTA Button */}
              <Button
                variant={plan.popular ? "primary" : "secondary"}
                className="w-full mb-8"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                {plan.cta}
              </Button>

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check
                      className={cn(
                        "w-5 h-5 flex-shrink-0",
                        plan.popular ? "text-[#4EBABD]" : "text-[#4EBABD]"
                      )}
                    />
                    <span className="text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-white/50 mb-4">
            Need a custom solution for your organization?
          </p>
          <Button variant="outline">
            Schedule a Demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
