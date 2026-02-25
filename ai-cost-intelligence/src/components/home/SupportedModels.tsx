"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

import {
  SiOpenai,
  SiAnthropic,
  SiGooglegemini,
  SiMeta,
  SiAlibabacloud,
  SiX,
} from "react-icons/si";
import { RxBoxModel } from "react-icons/rx";

/* ─────────────────────────────────────────────────────────────────
   Model data — two rows for dual-direction marquee
───────────────────────────────────────────────────────────────── */
type Model = {
  id: string;
  name: string;
  provider: string;
  icon: any;
  iconColor: string;
  bg: string;
};

const row1: Model[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    icon: SiOpenai,
    iconColor: "#ffffff",
    bg: "#000000",
  },
  {
    id: "claude-35-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    icon: SiAnthropic,
    iconColor: "#ffffff",
    bg: "#D97757",
  },
  {
    id: "gemini-15-pro",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    icon: SiGooglegemini,
    iconColor: "#ffffff",
    bg: "#4285F4",
  },
  {
    id: "llama-31-70b",
    name: "LLaMA 3.1 70B",
    provider: "Meta",
    icon: SiMeta,
    iconColor: "#ffffff",
    bg: "#0668E1",
  },
  {
    id: "mistral-large",
    name: "Mistral Large 2",
    provider: "Mistral",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#f3d1b6",
  },
  {
    id: "deepseek-v3",
    name: "DeepSeek-V3",
    provider: "DeepSeek",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#1b6fee",
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "OpenAI",
    icon: SiOpenai,
    iconColor: "#ffffff",
    bg: "#000000",
  },
  {
    id: "phi-35",
    name: "Phi-3.5 Medium",
    provider: "Microsoft",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#00a4ef",
  },
  {
    id: "command-r-plus",
    name: "Command R+",
    provider: "Cohere",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#39594d",
  },
  {
    id: "qwen-25-72b",
    name: "Qwen 2.5 72B",
    provider: "Alibaba",
    icon: SiAlibabacloud,
    iconColor: "#ffffff",
    bg: "#ff6a00",
  },
];

const row2: Model[] = [
  {
    id: "o3-mini",
    name: "o3-mini",
    provider: "OpenAI",
    icon: SiOpenai,
    iconColor: "#ffffff",
    bg: "#000000",
  },
  {
    id: "claude-35-haiku",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    icon: SiAnthropic,
    iconColor: "#ffffff",
    bg: "#D97757",
  },
  {
    id: "gemini-20-flash",
    name: "Gemini 2.0 Flash",
    provider: "Google",
    icon: SiGooglegemini,
    iconColor: "#ffffff",
    bg: "#4285F4",
  },
  {
    id: "llama-33-70b",
    name: "LLaMA 3.3 70B",
    provider: "Meta",
    icon: SiMeta,
    iconColor: "#ffffff",
    bg: "#0668E1",
  },
  {
    id: "mixtral-8x7b",
    name: "Mixtral 8×7B",
    provider: "Mistral",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#f3d1b6",
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek-R1",
    provider: "DeepSeek",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#1b6fee",
  },
  {
    id: "grok-2",
    name: "Grok 2",
    provider: "xAI",
    icon: SiX,
    iconColor: "#ffffff",
    bg: "#000000",
  },
  {
    id: "claude-3-opus",
    name: "Claude 3 Opus",
    provider: "Anthropic",
    icon: SiAnthropic,
    iconColor: "#ffffff",
    bg: "#D97757",
  },
  {
    id: "gemini-15-flash",
    name: "Gemini 1.5 Flash",
    provider: "Google",
    icon: SiGooglegemini,
    iconColor: "#ffffff",
    bg: "#4285F4",
  },
  {
    id: "groq-llama",
    name: "Groq (LLaMA)",
    provider: "Groq",
    icon: RxBoxModel,
    iconColor: "#ffffff",
    bg: "#f55036",
  },
];

/* ─────────────────────────────────────────────────────────────────
   ModelChip
───────────────────────────────────────────────────────────────── */
function ModelChip({ model, isDark }: { model: Model; isDark: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border shrink-0 select-none ${
        isDark
          ? "border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.16]"
          : "border-black/[0.08] bg-black/[0.02] hover:bg-black/[0.04] hover:border-black/[0.14]"
      } transition-colors duration-200`}
    >
      {/* Brand icon */}
      <div className="w-5 h-5 rounded-md shrink-0 overflow-hidden flex items-center justify-center p-0.5">
        {<model.icon />}
      </div>

      {/* Name */}
      <span
        className={`font-medium text-[13px] leading-none whitespace-nowrap ${
          isDark ? "text-white/80" : "text-black/75"
        }`}
      >
        {model.name}
      </span>

      {/* Provider badge */}
      <span
        className={`font-mono text-[10px] tracking-[0.1em] uppercase leading-none hidden sm:inline-block ${
          isDark ? "text-white/25" : "text-black/28"
        }`}
      >
        {model.provider}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Infinite Marquee Row — CSS animation via inline style tag
───────────────────────────────────────────────────────────────── */
function MarqueeRow({
  models,
  reverse,
  isDark,
}: {
  models: Model[];
  reverse?: boolean;
  isDark: boolean;
}) {
  // Duplicate for seamless loop
  const doubled = [...models, ...models];

  return (
    <div className="relative overflow-hidden w-full">
      {/* Left fade mask */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-20"
        style={{
          background: isDark
            ? "linear-gradient(to right, #0c0c0c, transparent)"
            : "linear-gradient(to right, white, transparent)",
        }}
      />
      {/* Right fade mask */}
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-20"
        style={{
          background: isDark
            ? "linear-gradient(to left, #0c0c0c, transparent)"
            : "linear-gradient(to left, white, transparent)",
        }}
      />

      <div
        className="flex gap-3 w-max"
        style={{
          animation: `${reverse ? "marquee-rtl" : "marquee-ltr"} 40s linear infinite`,
        }}
      >
        {doubled.map((model, i) => (
          <ModelChip key={`${model.id}-${i}`} model={model} isDark={isDark} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Keyframes injected once
───────────────────────────────────────────────────────────────── */
const KEYFRAMES = `
@keyframes marquee-ltr {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes marquee-rtl {
  from { transform: translateX(-50%); }
  to   { transform: translateX(0); }
}
`;

/* ─────────────────────────────────────────────────────────────────
   Section — main export
───────────────────────────────────────────────────────────────── */
const fadeUp: any = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export function SupportedModels() {
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "60px" });

  return (
    <section
      ref={sectionRef}
      id="supported-models"
      className={`w-full ${isDark ? "bg-[#0c0c0c]" : "bg-white"}`}
    >
      {/* inject CSS keyframes once */}
      <style>{KEYFRAMES}</style>

      <div className="pb-20 pt-10 sm:pb-24 sm:pt-12">
        {/* ── Header ── */}
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-8 mb-14 text-center">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`font-mono text-[10.5px] tracking-[0.22em] uppercase mb-4 ${
              isDark ? "text-white/25" : "text-black/28"
            }`}
          >
            Section 03 — Coverage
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
            Supported Models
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
            Pricing-accurate cost analysis and tokenization for 20+
            production-grade models. Updated as provider pricing changes.
          </motion.p>
        </div>

        {/* ── Dual-row marquee ── */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col gap-3"
        >
          <MarqueeRow models={row1} isDark={isDark} />
          <MarqueeRow models={row2} reverse isDark={isDark} />
          <MarqueeRow models={row1} isDark={isDark} />
        </motion.div>

        {/* ── Bottom note ── */}
        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`text-center mt-10 font-mono text-[11px] tracking-[0.14em] ${
            isDark ? "text-white/20" : "text-black/25"
          }`}
        >
          And more — pricing data updated regularly
        </motion.p>
      </div>

      {/* bottom divider */}
      <div
        className={`w-full h-px ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"}`}
      />
    </section>
  );
}
