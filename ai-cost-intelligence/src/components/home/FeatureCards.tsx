"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

/* ─── data ──────────────────────────────────────────────────────── */
const cards = [
  {
    id: "prompt-cost-analyzer",
    label: "01",
    title: "Prompt & Cost Analyzer",
    items: [
      "Accurate token counts",
      "Cost per input & output",
      "Monthly cost projection",
      "Overflow risk alerts",
    ],
  },
  {
    id: "config-simulation",
    label: "02",
    title: "Advanced Config Simulation",
    items: [
      "System & user prompts",
      "Max tokens analysis",
      "Temperature tuning",
      "Context window usage",
    ],
    featured: true, // middle card gets a slightly elevated border
  },
  {
    id: "model-comparison",
    label: "03",
    title: "Model Comparison",
    items: [
      "Side-by-side pricing",
      "Context limits shown",
      "Best value detection",
      "Task-specific recommendations",
    ],
  },
] as const;

/* ─── animation ─────────────────────────────────────────────────── */
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.08 + i * 0.11,
    },
  }),
};

/* ─── component ─────────────────────────────────────────────────── */
export function FeatureCards() {
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "80px" });

  return (
    <section
      ref={sectionRef}
      id="feature-cards"
      className={`w-full ${isDark ? "bg-[#0c0c0c]" : "bg-white"}`}
    >
      {/* top hairline */}
      <div
        className={`w-full h-px ${
          isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"
        }`}
      />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-8 py-20 sm:py-24">
        {/* ── header ── */}
        <div className="text-center mb-16">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`font-mono text-[10.5px] tracking-[0.22em] uppercase mb-4 ${
              isDark ? "text-white/25" : "text-black/28"
            }`}
          >
            Section 01 — Overview
          </motion.p>

          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`text-[1.85rem] sm:text-[2.2rem] font-bold tracking-[-0.03em] leading-[1.18] mb-4 ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Intelligence at Scale
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`text-[14px] sm:text-[14.5px] leading-[1.8] max-w-[480px] mx-auto ${
              isDark ? "text-white/40" : "text-black/45"
            }`}
          >
            Precise token accounting and cost projection across all
            production-grade models, built for technical teams.
          </motion.p>
        </div>

        {/* three-column grid → stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {cards.map((card: any, i) => (
            <motion.div
              key={card.id}
              custom={i + 3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`
                relative rounded-xl border p-6 flex flex-col gap-5
                transition-colors duration-200
                ${
                  isDark
                    ? card.featured
                      ? "border-white/20 bg-white/[0.04]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/16 hover:bg-white/[0.035]"
                    : card.featured
                      ? "border-black/20 bg-black/[0.035]"
                      : "border-black/[0.08] bg-black/[0.015] hover:border-black/16 hover:bg-black/[0.03]"
                }
              `}
            >
              {/* top row: index label + title */}
              <div className="flex flex-col gap-2">
                <span
                  className={`font-mono text-[10px] tracking-[0.22em] uppercase ${
                    isDark ? "text-white/25" : "text-black/28"
                  }`}
                >
                  {card.label}
                </span>
                <h3
                  className={`text-[15px] font-semibold tracking-tight leading-snug ${
                    isDark ? "text-white/90" : "text-black/90"
                  }`}
                >
                  {card.title}
                </h3>
              </div>

              {/* divider */}
              <div
                className={`h-px w-full ${
                  isDark ? "bg-white/[0.08]" : "bg-black/[0.07]"
                }`}
              />

              {/* checklist */}
              <ul className="flex flex-col gap-3">
                {card.items.map((item: any) => (
                  <li key={item} className="flex items-start gap-3">
                    {/* checkmark */}
                    <span
                      className={`mt-[1px] shrink-0 w-4 h-4 flex items-center justify-center rounded-full border ${
                        isDark
                          ? "border-white/20 text-white/50"
                          : "border-black/15 text-black/40"
                      }`}
                    >
                      <svg
                        viewBox="0 0 10 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-2.5 h-2.5"
                      >
                        <polyline points="1 4 3.8 7 9 1" />
                      </svg>
                    </span>

                    <span
                      className={`text-[13.5px] leading-[1.6] ${
                        isDark ? "text-white/55" : "text-black/55"
                      }`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* bottom hairline */}
      <div
        className={`w-full h-px ${
          isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"
        }`}
      />
    </section>
  );
}
