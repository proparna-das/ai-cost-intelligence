"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { useCurrency } from "@/context/CurrencyContext";

/* ─── animation ─────────────────────────────────────────────────── */
const fadeUp: any = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};

/* ─── Step 1 visual — form preview ──────────────────────────────── */
function Step1Visual({ isDark }: { isDark: boolean }) {
  const fields = [
    {
      label: "System Prompt",
      value: "You are a cost analysis assistant…",
      mono: false,
    },
    {
      label: "User Prompt",
      value: "Estimate cost for 5,000 requests…",
      mono: false,
    },
    { label: "Model", value: "GPT-4o", mono: true },
    { label: "Max Tokens", value: "1,200", mono: true },
  ];

  return (
    <div
      className={`mt-5 rounded-xl border overflow-hidden text-[12px] ${
        isDark
          ? "border-white/[0.09] bg-white/[0.025]"
          : "border-black/[0.08] bg-black/[0.02]"
      }`}
    >
      {fields.map((f, i) => (
        <div
          key={f.label}
          className={`flex items-start justify-between gap-4 px-4 py-2.5 ${
            i < fields.length - 1
              ? isDark
                ? "border-b border-white/[0.06]"
                : "border-b border-black/[0.05]"
              : ""
          }`}
        >
          <span
            className={`shrink-0 leading-relaxed ${isDark ? "text-white/35" : "text-black/35"}`}
          >
            {f.label}
          </span>
          <span
            className={`text-right leading-relaxed truncate max-w-[140px] ${
              f.mono ? "font-mono" : ""
            } ${isDark ? "text-white/70" : "text-black/65"}`}
          >
            {f.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Step 2 visual — token + cost card ─────────────────────────── */
function Step2Visual({ isDark }: { isDark: boolean }) {
  const { formatPrice } = useCurrency();
  const tokenRows = [
    { k: "System", v: "412 tokens" },
    { k: "User", v: "1,204 tokens" },
    { k: "Total", v: "2,816 tokens" },
  ];
  const costRows = [
    { k: "Cost / Request", v: 0.014 },
    { k: "Monthly @ 5K", v: 70.0 },
  ];

  return (
    <div className="mt-5 space-y-3">
      {/* tokens */}
      <div
        className={`rounded-xl border overflow-hidden text-[12px] font-mono ${
          isDark
            ? "border-white/[0.09] bg-white/[0.025]"
            : "border-black/[0.08] bg-black/[0.02]"
        }`}
      >
        <p
          className={`px-4 py-2 border-b text-[9.5px] tracking-[0.18em] uppercase ${
            isDark
              ? "border-white/[0.06] text-white/25"
              : "border-black/[0.05] text-black/28"
          }`}
        >
          Tokens
        </p>
        {tokenRows.map((r, i) => (
          <div
            key={r.k}
            className={`flex justify-between px-4 py-2 ${
              i < tokenRows.length - 1
                ? isDark
                  ? "border-b border-white/[0.06]"
                  : "border-b border-black/[0.05]"
                : ""
            }`}
          >
            <span className={isDark ? "text-white/40" : "text-black/40"}>
              {r.k}
            </span>
            <span
              className={`tabular-nums ${isDark ? "text-white/75" : "text-black/70"}`}
            >
              {r.v}
            </span>
          </div>
        ))}
      </div>

      {/* cost */}
      <div
        className={`rounded-xl border overflow-hidden text-[12px] font-mono ${
          isDark
            ? "border-white/[0.09] bg-white/[0.025]"
            : "border-black/[0.08] bg-black/[0.02]"
        }`}
      >
        <p
          className={`px-4 py-2 border-b text-[9.5px] tracking-[0.18em] uppercase ${
            isDark
              ? "border-white/[0.06] text-white/25"
              : "border-black/[0.05] text-black/28"
          }`}
        >
          Cost
        </p>
        {costRows.map((r, i) => (
          <div
            key={r.k}
            className={`flex justify-between px-4 py-2 ${
              i < costRows.length - 1
                ? isDark
                  ? "border-b border-white/[0.06]"
                  : "border-b border-black/[0.05]"
                : ""
            }`}
          >
            <span className={isDark ? "text-white/40" : "text-black/40"}>
              {r.k}
            </span>
            <span
              className={`tabular-nums ${isDark ? "text-white/75" : "text-black/70"}`}
            >
              {formatPrice(r.v)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Step 3 visual — comparison table + slider mock ────────────── */
function Step3Visual({ isDark }: { isDark: boolean }) {
  const { formatPrice } = useCurrency();
  const tableRows = [
    { model: "GPT-4o", cost: 0.014, monthly: 70 },
    { model: "Gemini Flash", cost: 0.0028, monthly: 14 },
    { model: "Claude Haiku", cost: 0.004, monthly: 20 },
  ];

  return (
    <div className="mt-5 space-y-3">
      {/* comparison table */}
      <div
        className={`rounded-xl border overflow-hidden text-[12px] font-mono ${
          isDark
            ? "border-white/[0.09] bg-white/[0.025]"
            : "border-black/[0.08] bg-black/[0.02]"
        }`}
      >
        {/* header */}
        <div
          className={`grid grid-cols-3 px-4 py-2 border-b text-[9.5px] tracking-[0.16em] uppercase ${
            isDark
              ? "border-white/[0.06] text-white/25"
              : "border-black/[0.05] text-black/28"
          }`}
        >
          <span>Model</span>
          <span className="text-center">Cost</span>
          <span className="text-right">Monthly</span>
        </div>
        {tableRows.map((r, i) => (
          <div
            key={r.model}
            className={`grid grid-cols-3 px-4 py-2 ${
              i < tableRows.length - 1
                ? isDark
                  ? "border-b border-white/[0.06]"
                  : "border-b border-black/[0.05]"
                : ""
            }`}
          >
            <span className={isDark ? "text-white/55" : "text-black/55"}>
              {r.model}
            </span>
            <span
              className={`text-center tabular-nums ${isDark ? "text-white/70" : "text-black/65"}`}
            >
              {formatPrice(r.cost)}
            </span>
            <span
              className={`text-right tabular-nums ${isDark ? "text-white/70" : "text-black/65"}`}
            >
              {formatPrice(r.monthly, 0)}
            </span>
          </div>
        ))}
      </div>

      {/* slider mock */}
      <div
        className={`rounded-xl border px-4 py-3.5 ${
          isDark
            ? "border-white/[0.09] bg-white/[0.025]"
            : "border-black/[0.08] bg-black/[0.02]"
        }`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span
            className={`text-[9.5px] font-mono tracking-[0.16em] uppercase ${isDark ? "text-white/25" : "text-black/28"}`}
          >
            Requests / Day
          </span>
          <span
            className={`text-[11px] font-mono tabular-nums ${isDark ? "text-white/65" : "text-black/60"}`}
          >
            5,000
          </span>
        </div>
        {/* track */}
        <div
          className={`relative h-1.5 w-full rounded-full ${isDark ? "bg-white/10" : "bg-black/10"}`}
        >
          <div
            className={`absolute left-0 top-0 h-full rounded-full ${isDark ? "bg-white/30" : "bg-black/25"}`}
            style={{ width: "45%" }}
          />
          {/* thumb */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 ${
              isDark
                ? "bg-[#0c0c0c] border-white/50"
                : "bg-white border-black/35"
            }`}
            style={{ left: "calc(45% - 6px)" }}
          />
        </div>
        <div
          className={`flex justify-between mt-1.5 text-[9px] font-mono ${isDark ? "text-white/18" : "text-black/22"}`}
        >
          <span>0</span>
          <span>50,000</span>
        </div>
      </div>
    </div>
  );
}

/* ─── step definitions ───────────────────────────────────────────── */
const STEPS = [
  {
    number: "01",
    title: "Configure Your Prompt",
    description:
      "Enter system and user prompts. Select model and define output configuration.",
    Visual: Step1Visual,
  },
  {
    number: "02",
    title: "Analyze Token & Deployment Cost",
    description:
      "Token usage is calculated using official tokenizers. Cost projections are computed using verified pricing data.",
    Visual: Step2Visual,
  },
  {
    number: "03",
    title: "Compare Models & Simulate Scale",
    description:
      "Evaluate multiple models under the same configuration and simulate cost at scale.",
    Visual: Step3Visual,
  },
];

/* ─── section ────────────────────────────────────────────────────── */
export function HowItWorks() {
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "60px" });

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`w-full ${isDark ? "bg-[#0c0c0c]" : "bg-white"}`}
    >
      {/* top divider */}
      <div
        className={`w-full h-px ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"}`}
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
            Section 04 — Process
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
            How It Works
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`text-[14px] sm:text-[14.5px] leading-[1.8] max-w-[440px] mx-auto ${
              isDark ? "text-white/40" : "text-black/45"
            }`}
          >
            Three deterministic steps from prompt configuration to deployment
            cost output.
          </motion.p>
        </div>

        {/* ── three steps ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i + 3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`relative p-7 ${
                i < STEPS.length - 1
                  ? isDark
                    ? "lg:border-r border-white/[0.07]"
                    : "lg:border-r border-black/[0.06]"
                  : ""
              }`}
            >
              {/* step number */}
              <span
                className={`font-mono text-[11px] tracking-[0.22em] uppercase ${
                  isDark ? "text-white/20" : "text-black/22"
                }`}
              >
                Step {step.number}
              </span>

              {/* title */}
              <h3
                className={`mt-3 text-[15.5px] font-semibold tracking-tight leading-snug ${
                  isDark ? "text-white/90" : "text-black/90"
                }`}
              >
                {step.title}
              </h3>

              {/* description */}
              <p
                className={`mt-2.5 text-[13.5px] leading-[1.75] ${
                  isDark ? "text-white/45" : "text-black/50"
                }`}
              >
                {step.description}
              </p>

              {/* visual mock */}
              <step.Visual isDark={isDark} />
            </motion.div>
          ))}
        </div>

        {/* ── connector line between steps (desktop only) ── */}
        <div className="hidden lg:flex items-center justify-center -mt-1 mb-1 gap-0">
          {/* purely decorative — not needed; steps are separated by border-r */}
        </div>

        {/* ── closing statement ── */}
        <motion.p
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`text-center mt-14 font-mono text-[11.5px] tracking-[0.12em] max-w-[500px] mx-auto leading-relaxed ${
            isDark ? "text-white/22" : "text-black/28"
          }`}
        >
          All calculations are deterministic. No AI inference is used during
          analysis.
        </motion.p>
      </div>

      {/* bottom divider */}
      <div
        className={`w-full h-px ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"}`}
      />
    </section>
  );
}
