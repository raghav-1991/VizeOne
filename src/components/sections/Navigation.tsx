"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";

const navLinks = [
  {
    label: "Platform",
    href: "#platform",
    submenu: [
      { label: "AI Knowledge", href: "#ai-knowledge" },
      { label: "Video Intelligence", href: "#video" },
      { label: "AR/VR & 3D", href: "#arvr" },
    ],
  },
  {
    label: "Solutions",
    href: "#solutions",
    submenu: [
      { label: "Manufacturing", href: "#manufacturing" },
      { label: "Engineering", href: "#engineering" },
      { label: "Enterprise", href: "#enterprise" },
    ],
  },
  { label: "Features", href: "#features" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#121212]/95 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="container-xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <Image
                src="/logo.svg"
                alt="VizeONE"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white">
              Vize<span className="text-[#4EBABD]">One</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.submenu && setActiveMenu(link.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <a
                  href={link.href}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  {link.label}
                  {link.submenu && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeMenu === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.submenu && activeMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 pt-2 min-w-[200px]"
                    >
                      <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-2 shadow-2xl">
                        {link.submenu.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#signin"
              className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              Sign In
            </a>
            <a
              href="#demo"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r bg-[#4EBABD] rounded-lg hover:shadow-lg hover:shadow-[#4EBABD]/25 transition-all"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white/70 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1a1a1a] border-t border-white/5"
          >
            <div className="container-xl py-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    className="block py-2 text-lg font-medium text-white/80 hover:text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                  {link.submenu && (
                    <div className="ml-4 mt-2 space-y-2">
                      {link.submenu.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="block py-1.5 text-sm text-white/60 hover:text-white"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a
                  href="#signin"
                  className="block w-full py-3 text-center text-sm font-medium text-white/80 border border-white/10 rounded-lg hover:bg-white/5"
                >
                  Sign In
                </a>
                <a
                  href="#demo"
                  className="block w-full py-3 text-center text-sm font-semibold text-white bg-gradient-to-r from-[#4EBABD] to-[#2C7181] rounded-lg"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
