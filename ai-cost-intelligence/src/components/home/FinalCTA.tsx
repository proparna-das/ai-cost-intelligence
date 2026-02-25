"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { BarChart2, ArrowRight } from "lucide-react";

const fadeUp: any = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export const FinalCTA = () => {
  const { isDark, theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "60px" });

  return (
    <section
      ref={sectionRef}
      className={`w-full py-24 sm:py-32 flex flex-col items-center text-center px-6 ${
        isDark ? "bg-[#0c0c0c]" : "bg-white"
      }`}
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        {/* Headline */}
        <motion.h2
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] leading-tight mb-4 ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          Analyze Your Prompt
          <br />
          Before You Deploy.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`text-[15px] sm:text-[16px] leading-relaxed mb-10 ${
            isDark ? "text-white/45" : "text-black/50"
          }`}
        >
          Understand token usage, model cost, and scaling impact in seconds.
        </motion.p>

        {/* Primary Action */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Button
            variant="primary"
            className="h-14 px-12 group text-[14px] flex items-center gap-3"
          >
            <BarChart2 className="w-5 h-5" />
            Analyze Prompt
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        {/* Trust Micro-line */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`mt-6 font-mono text-[11px] tracking-[0.12em] uppercase ${
            isDark ? "text-white/20" : "text-black/25"
          }`}
        >
          No login required. No data stored.
        </motion.p>
      </div>
    </section>
  );
};
