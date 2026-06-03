"use client";

import { motion } from "framer-motion";
import {Twitter, Linkedin, Instagram , Mail, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

const platformLinks = [
  { name: "Features", href: "#features" },
  { name: "AI Knowledge", href: "#ai-knowledge" },
  { name: "AR/VR & 3D", href: "#arvr" },
  { name: "Video Intelligence", href: "#video" },
  { name: "QR Support", href: "#qr-support" },
];

const solutionLinks = [
  { name: "OEMs", href: "#" },
  { name: "Manufacturing", href: "#" },
  { name: "Field Service", href: "#" },
  { name: "After-Sales", href: "#" },
];

const informationLinks = [
  { name: "Terms of Service", href: "/terms-of-service" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Refund & Cancellation", href: "/refund-cancellation-policy" },
  { name: "Disclaimer Policy", href: "/disclaimer-policy" },
];



const socialLinks = [
  { icon: Twitter, href: "https://x.com/Vize_One", label: "Twitter" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/vize-1/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/Vizeone_official", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#08080c] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#4EBABD]/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#4EBABD]/20 to-transparent" />
        {/* Floating Orbs */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -left-32 w-64 h-64 bg-[#4EBABD]/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#2C7181]/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative section-container">
        {/* Top Section - Brand Statement */}
        <div className="pt-20 pb-16 border-b border-white/5">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            {/* Left - Large Brand Text */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <span className="text-[#4EBABD] text-sm font-medium tracking-wider uppercase">
                  Ready to Transform?
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
              >
                Empower your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4EBABD] to-[#2C7181]">
                  after-sales
                </span>{" "}
                excellence
              </motion.h2>
            </div>

            {/* Right - CTA Button */}
            <motion.a
              href="#cta"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r bg-[#4EBABD] rounded-full text-white font-semibold transition-all hover:shadow-lg hover:shadow-[#4EBABD]/20"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </div>

        {/* Middle Section - Links & Info */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo & Contact */}
          <div className="lg:col-span-1">
            <motion.a
              href="/"
              className="flex items-center gap-2.5 mb-5"
              whileHover={{ scale: 1.02 }}
            >
              <Image src="/logo.svg" alt="VizeONE" width={32} height={32} className="w-8 h-8" />
              <span className="text-lg font-bold text-white">
                Vize<span className="text-[#4EBABD]">One</span>
              </span>
            </motion.a>
            
            <p className="text-white/40 text-sm mb-6 leading-relaxed">
              AI-powered documentation & AR guidance for OEMs
            </p>

            <div className="space-y-3">
              <a
                href="mailto:sales@vizeone.com"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-[#4EBABD] transition-colors"
              >
                <Mail className="w-4 h-4" />
                sales@vizeone.com
              </a>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <MapPin className="w-4 h-4" />
                Hyderabad, India
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Platform</h4>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Solutions</h4>
            <ul className="space-y-3">
              {solutionLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Information */}
                <div>
                  <h4 className="text-white font-semibold mb-5 text-sm">
                    Information
                  </h4>

                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                    {informationLinks.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-sm text-white/40 hover:text-white transition-colors"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

          {/* Newsletter / Social */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Stay Connected</h4>
            <p className="text-sm text-white/40 mb-4">
              Follow us for product updates and industry insights.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2.5 rounded-lg bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} VizeONE Technologies. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy
            </a>
            <span className="text-white/10">•</span>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms
            </a>
            <span className="text-white/10">•</span>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
