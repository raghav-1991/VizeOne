"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  gradient?: "primary" | "cyan" | "purple" | "rainbow";
  animate?: boolean;
}

export function GradientText({
  children,
  className,
  gradient = "primary",
  animate = false,
}: GradientTextProps) {
  const gradients = {
    primary: "from-[#4EBABD] via-[#2C7181] to-[#4EBABD]",
    cyan: "from-[#6dd3d6] via-[#4EBABD] to-[#2C7181]",
    purple: "from-[#4EBABD] to-[#2C7181]",
    rainbow: "from-[#4EBABD] via-[#2C7181] to-[#4EBABD]",
  };

  const Component = animate ? motion.span : "span";

  return (
    <Component
      className={cn(
        "bg-gradient-to-r bg-clip-text text-transparent",
        gradients[gradient],
        animate && "animate-gradient bg-[length:200%_auto]",
        className
      )}
      {...(animate && {
        initial: { backgroundPosition: "0% 50%" },
        animate: { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] },
        transition: { duration: 5, repeat: Infinity, ease: "linear" },
      })}
    >
      {children}
    </Component>
  );
}
