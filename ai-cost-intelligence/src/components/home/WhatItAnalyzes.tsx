"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { useCurrency } from "@/context/CurrencyContext";

/* ─── data ────────────────────────────────────────────────────── */
const blocks = [
  {
    id: "token-accounting",
    title: "Token Accounting",
    description:
      "Separates system and user prompts. Calculates estimated output tokens. Displays total per-request token usage.",
    rows: [
      { key: "System", val: "412" },
      { key: "User", val: "1,204" },
      { key: "Output", val: "1,200" },
      { key: "Total", val: "2,816" },
    ],
  },
  {
    id: "context-window",
    title: "Context Window Evaluation",
    description:
      "Measures prompt size against model context limits and flags truncation risk.",
    rows: [
      { key: "Model Context", val: "128,000" },
      { key: "Usage", val: "2.2%" },
      { key: "Risk", val: "Low" },
    ],
  },
  {
    id: "cost-simulation",
    title: "Deployment Cost Simulation",
    description:
      "Projects cost per request and at scale using verified model pricing.",
    rows: [
      { key: "Per Request", val: 0.014, isCurrency: true },
      { key: "Monthly @ 5K", val: 70, isCurrency: true },
      { key: "Worst Case", val: 0.021, isCurrency: true },
    ],
  },
  {
    id: "prompt-structure",
    title: "Prompt Structure Review",
    description:
      "Detects redundancy, large JSON payloads, and token-heavy sections.",
    rows: [
      { key: "Redundancy", val: "18%" },
      { key: "JSON Weight", val: "26%" },
      { key: "Efficiency Score", val: "72/100" },
    ],
  },
];

/* ─── mock card data ──────────────────────────────────────────── */
const cardTokens = [
  { key: "system", val: "412" },
  { key: "user", val: "1,204" },
  { key: "output (est)", val: "1,200" },
  { key: "total", val: "2,816" },
];
const cardCost = [
  { key: "input_price / 1K", val: 0.005, isCurrency: true },
  { key: "output_price / 1K", val: 0.015, isCurrency: true },
  { key: "per_request", val: 0.014, isCurrency: true },
  { key: "monthly @ 5k req", val: 70.0, isCurrency: true },
];
const cardContext = [
  { key: "model_limit", val: "128,000" },
  { key: "used_tokens", val: "2,816" },
  { key: "utilization", val: "2.2%" },
  { key: "truncation_risk", val: "LOW" },
];

/* ─── animation variants ──────────────────────────────────────── */
const fadeUp: any = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 },
  }),
};

/* ─── sub-components ──────────────────────────────────────────── */
function MonoTable({
  rows,
  isDark,
  formatPrice,
}: {
  rows: any[];
  isDark: boolean;
  formatPrice: (val: number) => string;
}) {
  return (
    <div
      className={`mt-3 rounded-lg border font-mono text-[11.5px] leading-[1.6] overflow-hidden ${
        isDark
          ? "border-white/10 bg-white/[0.03]"
          : "border-black/8 bg-black/[0.025]"
      }`}
    >
      {rows.map((r, i) => (
        <div
          key={r.key}
          className={`flex items-center justify-between px-3.5 py-2 ${
            i < rows.length - 1
              ? isDark
                ? "border-b border-white/[0.07]"
                : "border-b border-black/[0.06]"
              : ""
          }`}
        >
          <span className={isDark ? "text-white/40" : "text-black/40"}>
            {r.key}
          </span>
          <span
            className={`tabular-nums ${isDark ? "text-white/85" : "text-black/80"}`}
          >
            {r.isCurrency ? formatPrice(r.val) : r.val}
          </span>
        </div>
      ))}
    </div>
  );
}

function AnalysisBlock({
  block,
  index,
  isDark,
  formatPrice,
}: {
  block: (typeof blocks)[0];
  index: number;
  isDark: boolean;
  formatPrice: (val: number) => string;
}) {
  return (
    <motion.div
      custom={index + 2}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={`rounded-xl border p-5 ${
        isDark
          ? "border-white/[0.08] bg-white/[0.02]"
          : "border-black/[0.07] bg-black/[0.015]"
      }`}
    >
      <p
        className={`text-[11px] font-mono tracking-[0.16em] uppercase mb-1.5 ${
          isDark ? "text-white/35" : "text-black/35"
        }`}
      >
        {block.id}
      </p>
      <h3
        className={`text-[14.5px] font-semibold tracking-tight mb-2 ${
          isDark ? "text-white/90" : "text-black/90"
        }`}
      >
        {block.title}
      </h3>
      <p
        className={`text-[13px] leading-[1.75] ${
          isDark ? "text-white/45" : "text-black/50"
        }`}
      >
        {block.description}
      </p>
      <MonoTable rows={block.rows} isDark={isDark} formatPrice={formatPrice} />
    </motion.div>
  );
}

function CardSection({
  label,
  rows,
  isDark,
  formatPrice,
}: {
  label: string;
  rows: any[];
  isDark: boolean;
  formatPrice: (val: number) => string;
}) {
  return (
    <div>
      <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase mb-2.5 text-black/35">
        {label}
      </p>
      <div className="rounded-lg border border-black/8 overflow-hidden">
        {rows.map((r, i) => (
          <div
            key={r.key}
            className={`flex items-center justify-between px-4 py-2.5 font-mono text-[11px] ${
              i < rows.length - 1 ? "border-b border-black/[0.07]" : ""
            } bg-white/50`}
          >
            <span className="text-black/40">{r.key}</span>
            <span className="tabular-nums text-black/80">
              {r.isCurrency ? formatPrice(r.val) : r.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── main export ─────────────────────────────────────────────── */
export function WhatItAnalyzes() {
  const { isDark } = useTheme();
  const { formatPrice } = useCurrency();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "80px" });

  return (
    <section
      ref={sectionRef}
      id="what-it-analyzes"
      className={`w-full ${isDark ? "bg-[#0c0c0c]" : "bg-white"}`}
      style={{ paddingTop: "100px", paddingBottom: "40px" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-8">
        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-20 items-start">
          {/* ─── LEFT COLUMN ─── */}
          <div>
            {/* Section label */}
            <motion.p
              custom={0}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`font-mono text-[10.5px] tracking-[0.22em] uppercase mb-5 ${
                isDark ? "text-white/25" : "text-black/30"
              }`}
            >
              Section 02 — Capabilities
            </motion.p>

            {/* Title */}
            <motion.h2
              custom={1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.032em] leading-[1.15] mb-5 ${
                isDark ? "text-white" : "text-black"
              }`}
            >
              Deterministic Prompt &amp;
              <br className="hidden sm:block" /> Cost Analysis
            </motion.h2>

            {/* Sub paragraph */}
            <motion.p
              custom={1.5}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className={`text-[14.5px] leading-[1.85] max-w-[520px] mb-10 ${
                isDark ? "text-white/45" : "text-black/50"
              }`}
            >
              This utility evaluates token usage, context limits, and deployment
              cost using structured pricing data and official tokenization
              methods. No AI inference is used in analysis.
            </motion.p>

            {/* 4 analysis blocks — 2 × 2 grid on md+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {blocks.map((block, i) => (
                <AnalysisBlock
                  key={block.id}
                  block={block}
                  index={i}
                  isDark={isDark}
                  formatPrice={formatPrice}
                />
              ))}
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Mock Analysis Card ─── */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:sticky lg:top-24 w-full"
          >
            <div
              className={`rounded-2xl border overflow-hidden ${
                isDark
                  ? "border-white/10 bg-[#111111]"
                  : "border-black/10 bg-[#fafafa]"
              }`}
            >
              {/* Card header */}
              <div
                className={`flex items-center justify-between px-5 py-4 border-b ${
                  isDark
                    ? "border-white/[0.08] bg-[#0e0e0e]"
                    : "border-black/[0.07] bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {/* Traffic lights */}
                  <div className="flex items-center gap-1.5">
                    {["bg-black/15", "bg-black/15", "bg-black/15"].map(
                      (cls, i) => (
                        <div
                          key={i}
                          className={`w-2.5 h-2.5 rounded-full ${cls}`}
                        />
                      ),
                    )}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-black/50 ml-1">
                    analysis-output.json
                  </span>
                </div>
                <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-black/35">
                  v1.0.0
                </span>
              </div>

              {/* Model badge */}
              <div
                className={`px-5 py-3.5 border-b ${
                  isDark
                    ? "border-white/[0.07] bg-[#111]"
                    : "border-black/[0.06] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-black/35">
                    Model
                  </span>
                  <span className="font-mono text-[11.5px] tracking-wide text-black/75 font-medium">
                    GPT-4o
                  </span>
                </div>
              </div>

              {/* Three data sections */}
              <div className="p-5 space-y-6">
                <CardSection
                  label="Tokens"
                  rows={cardTokens}
                  isDark={isDark}
                  formatPrice={formatPrice}
                />
                <CardSection
                  label="Cost"
                  rows={cardCost}
                  isDark={isDark}
                  formatPrice={formatPrice}
                />
                <CardSection
                  label="Context"
                  rows={cardContext}
                  isDark={isDark}
                  formatPrice={formatPrice}
                />
              </div>

              {/* Footer */}
              <div
                className={`px-5 py-3.5 border-t flex items-center justify-between ${
                  isDark
                    ? "border-white/[0.07] bg-[#0e0e0e]"
                    : "border-black/[0.06] bg-white"
                }`}
              >
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-black/30">
                  Computed
                </span>
                <span className="font-mono text-[9.5px] tracking-wide text-black/45">
                  deterministic · no inference
                </span>
              </div>
            </div>

            {/* Below card — small note */}
            <p
              className={`mt-4 font-mono text-[10.5px] tracking-[0.12em] text-center ${
                isDark ? "text-white/18" : "text-black/25"
              }`}
            >
              Sample output — actual values reflect your prompt
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
