"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

export const MadeInIndia = () => {
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-20px" });

  return (
    <section
      ref={sectionRef}
      className={`relative w-full py-20 flex flex-col items-center justify-center border-t overflow-hidden ${
        isDark
          ? "bg-[#0c0c0c] border-white/[0.05]"
          : "bg-white border-black/[0.05]"
      }`}
    >
      {/* Background Depth Effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)"
            : "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.01) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <div className="flex items-center gap-3.5 mb-5">
          <div className="flex flex-col w-6 h-4 rounded-[2px] overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/5">
            <div className="h-1/3 bg-[#FF9933]" />
            <div className="h-1/3 bg-white flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-[#000080]" />
            </div>
            <div className="h-1/3 bg-[#138808]" />
          </div>

          <h3
            className={`font-mono text-[10px] tracking-[0.3em] uppercase font-semibold ${
              isDark ? "text-white/30" : "text-black/35"
            }`}
          >
            Mission Engineering
          </h3>
        </div>

        <h2
          className={`text-2xl sm:text-3xl font-bold tracking-tight mb-4 ${isDark ? "text-white/90" : "text-black/90"}`}
        >
          Proudly Made in INDIA
        </h2>

        <p
          className={`text-[14px] leading-relaxed max-w-[460px] ${
            isDark ? "text-white/25" : "text-black/30"
          }`}
        >
          Engineered with precision to simplify AI economics for the global
          developer ecosystem.
        </p>
      </motion.div>
    </section>
  );
};
