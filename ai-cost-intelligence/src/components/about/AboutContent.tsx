"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  Scale,
  Gauge,
  Layers,
  Cpu,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  TrendingDown,
  Activity
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const considerations = [
  "Token usage per request",
  "Context window limits",
  "Output variability",
  "Model pricing structures",
  "Scaling behavior under real traffic",
  "Worst-case billing exposure",
];

const operationalQuestions = [
  "How much will this AI feature cost per request?",
  "What is the maximum possible cost if output hits the configured limit?",
  "How much will this cost monthly at my projected traffic?",
  "Which supported model is the most cost-efficient for this configuration?",
  "Am I wasting tokens through redundancy or oversized prompt structure?",
  "Will this approach scale financially?",
];

const answerBasis = [
  "Official tokenizer logic",
  "Structured pricing data",
  "Transparent mathematical calculation",
  "Clearly stated assumptions",
];

const doesNotDoItems = [
  "Rewrite prompts",
  "Generate AI suggestions",
  "Perform live model inference",
  "Scrape pricing dynamically using AI",
  "Guarantee output quality",
  "Recommend models based on subjective performance",
];

const fadeUpVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 24, mass: 1 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 24,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  title,
  subtitle,
  theme,
}: {
  title: string;
  subtitle?: string;
  theme: ReturnType<typeof useTheme>["theme"];
}) {
  return (
    <div className="mb-8">
      <Badge
        variant="outline"
        className={`mb-4 tracking-widest uppercase text-[10px] sm:text-xs font-mono rounded-full px-3 py-1 ${theme.borderMuted} ${theme.textPrimary} bg-transparent`}
      >
        {title}
      </Badge>
      {subtitle && (
        <h2
          className={`text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight ${theme.textPrimary}`}
        >
          {subtitle}
        </h2>
      )}
    </div>
  );
}

function ListCards({
  items,
  theme,
  icon: Icon = CheckCircle2,
  columns = 2,
}: {
  items: string[];
  theme: ReturnType<typeof useTheme>["theme"];
  icon?: any;
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={`grid grid-cols-1 ${columns === 2 ? "md:grid-cols-2" : ""
        } gap-3 sm:gap-4`}
    >
      {items.map((item, i) => (
        <motion.li
          variants={fadeUpVariants}
          key={i}
          className={`flex items-start gap-3 p-4 sm:p-5 rounded-xl border ${theme.borderMuted} ${theme.cardBg} group hover:${theme.borderPrimary} transition-colors duration-300`}
        >
          <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${theme.textPrimary}`} />
          <span className={`text-sm sm:text-base leading-snug ${theme.textPrimary}`}>
            {item}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

export function AboutContent() {
  const { theme, isDark } = useTheme();

  return (
    <div className={`relative min-h-screen ${theme.pageBg} selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black overflow-x-hidden`}>
      {/* HERO SECTION WITH ENHANCED GLOW SHADER */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative w-full flex flex-col items-center justify-center overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40 mb-20 sm:mb-32"
      >
        {/* ===== Small Colorful AI Halo Background ===== */}
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">

          {/* Outer Color Aura */}
          <motion.div
            animate={{
              scale: [1, 1.06, 1],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-[420px] h-[420px] rounded-full"
            style={{
              background: `
          radial-gradient(circle at center,
            rgba(99,102,241,0.35) 0%,     /* Indigo */
            rgba(168,85,247,0.30) 30%,    /* Purple */
            rgba(56,189,248,0.25) 60%,    /* Cyan */
            transparent 75%
          )
        `,
              filter: "blur(35px)",
            }}
          />

          {/* Inner Bright Core */}
          <motion.div
            animate={{
              scale: [1, 1.04, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-[240px] h-[240px] rounded-full"
            style={{
              background: `
          radial-gradient(circle at center,
            rgba(255,255,255,0.95) 0%,
            rgba(99,102,241,0.6) 40%,
            transparent 70%
          )
        `,
              filter: "blur(18px)",
            }}
          />

          {/* Subtle Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[480px] h-[480px] rounded-full"
            style={{
              background: `
          conic-gradient(
            from 0deg,
            transparent 0%,
            rgba(168,85,247,0.15) 25%,
            transparent 50%,
            rgba(56,189,248,0.15) 75%,
            transparent 100%
          )
        `,
              filter: "blur(8px)",
              mixBlendMode: "screen",
            }}
          />
        </div>

        {/* ===== Content ===== */}
        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-[1300px] mx-auto px-5 sm:px-8 lg:px-12">

          <motion.div variants={fadeUpVariants}>
            <Badge
              variant="outline"
              className={`mb-6 tracking-widest uppercase text-xs font-mono rounded-full px-4 py-1.5 ${theme.borderPrimary} ${theme.textPrimary} bg-background/50 backdrop-blur-sm`}
            >
              System Overview
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUpVariants}
            className={`text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] ${theme.textPrimary} mb-8`}
          >
            Engineering Clarity <br className="hidden sm:block" />
            <span className={theme.textMuted}>for AI Deployment.</span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className={`max-w-2xl text-lg sm:text-xl leading-relaxed ${theme.textSecondary}`}
          >
            A deterministic engineering utility for rigorous token accounting,
            cost simulation, and prompt measurement before deployment decisions
            are finalized.
          </motion.p>

        </div>
      </motion.section>

      <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        {/* PILLARS / METRICS */}
        <FadeIn className="mb-24 sm:mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              className={`${theme.cardBg} ${theme.borderMuted} rounded-3xl shadow-none hover:shadow-lg transition-all duration-500`}
            >
              <CardHeader className="pb-4">
                <Cpu className={`w-8 h-8 mb-4 ${theme.textPrimary}`} />
                <CardTitle className={`text-xl ${theme.textPrimary}`}>Scope</CardTitle>
                <CardDescription className={`text-base mt-2 ${theme.textSecondary}`}>
                  Prompt configuration, token accounting, cost projection, and
                  model comparison.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card
              className={`${theme.cardBg} ${theme.borderMuted} rounded-3xl shadow-none hover:shadow-lg transition-all duration-500`}
            >
              <CardHeader className="pb-4">
                <BarChart3 className={`w-8 h-8 mb-4 ${theme.textPrimary}`} />
                <CardTitle className={`text-xl ${theme.textPrimary}`}>Method</CardTitle>
                <CardDescription className={`text-base mt-2 ${theme.textSecondary}`}>
                  Official tokenization formulas, structured pricing tables, and
                  transparent arithmetic.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card
              className={`${theme.cardBg} ${theme.borderMuted} rounded-3xl shadow-none hover:shadow-lg transition-all duration-500`}
            >
              <CardHeader className="pb-4">
                <Gauge className={`w-8 h-8 mb-4 ${theme.textPrimary}`} />
                <CardTitle className={`text-xl ${theme.textPrimary}`}>Outcome</CardTitle>
                <CardDescription className={`text-base mt-2 ${theme.textSecondary}`}>
                  Lowered deployment risk through measurable, repeatable, and
                  bias-free financial intelligence.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </FadeIn>

        <div className="space-y-24 sm:space-y-32">
          {/* INTRODUCTION */}
          <FadeIn>
            <SectionHeading
              title="1. Introduction"
              subtitle="The Operational Reality of LLMs"
              theme={theme}
            />
            <div className={`space-y-6 text-base sm:text-lg leading-relaxed ${theme.textSecondary}`}>
              <p>
                Modern AI development has introduced a new class of operational
                uncertainty. When integrating language models into production
                systems at scale, engineers must account for multidimensional constraints:
              </p>
            </div>
            <div className="mt-8">
              <ListCards items={considerations} theme={theme} icon={Activity} />
            </div>
            <div className={`mt-8 space-y-6 text-base sm:text-lg leading-relaxed ${theme.textSecondary}`}>
              <p>
                Despite the high stakes of these systems, the majority of
                deployment choices are made using rough estimates, informal
                spreadsheets, or fragmented documentation. This platform was
                built to remove that volatility.
              </p>
              <p className={`font-medium ${theme.textPrimary}`}>
                It provides absolute, deterministic analysis of prompt architecture,
                token overhead, and cost projection. It is a ruler, not a crystal ball.
              </p>
            </div>

            {/* Anti-features */}
            <div className={`mt-10 p-6 sm:p-8 rounded-2xl border ${theme.borderMuted} ${theme.cardBg}`}>
              <h3 className={`font-semibold mb-4 flex items-center gap-2 ${theme.textPrimary}`}>
                <AlertCircle className="w-5 h-5" />
                Explicitly Out of Scope
              </h3>
              <ul className={`grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-sm sm:text-base ${theme.textSecondary}`}>
                {doesNotDoItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className={theme.textMuted}>—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* WHY IT EXISTS */}
          <FadeIn>
            <SectionHeading
              title="2. Purpose"
              subtitle="Questions We Answer"
              theme={theme}
            />
            <div className={`mb-8 text-base sm:text-lg leading-relaxed ${theme.textSecondary}`}>
              <p>
                This utility does not guess. It provides exact formulas necessary
                to answer operational and financial deployment questions:
              </p>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <ListCards
                items={operationalQuestions}
                theme={theme}
                columns={1}
                icon={TrendingDown}
              />
            </motion.div>
          </FadeIn>

          {/* FOUNDATION */}
          <FadeIn>
            <SectionHeading
              title="3. Foundation"
              subtitle="The Basis of Output"
              theme={theme}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className={`text-base sm:text-lg leading-relaxed ${theme.textSecondary}`}>
                <p className="mb-6">
                  Every metric, chart, and projection provided by this system is
                  derived entirely from hard data constraints:
                </p>
                <div className="space-y-4">
                  {answerBasis.map((basis, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${theme.textPrimary} bg-current`} />
                      <span className={theme.textPrimary}>{basis}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Card className={`border-none shadow-none bg-transparent`}>
                <CardContent className="p-0">
                  <div className={`grid grid-cols-2 gap-4`}>
                    {[
                      { icon: ShieldCheck, label: "Deterministic" },
                      { icon: Scale, label: "Traceable Math" },
                      { icon: Gauge, label: "Scale Simulation" },
                      { icon: Layers, label: "Structured Inputs" },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col items-center justify-center p-6 rounded-2xl border ${theme.borderMuted} ${theme.cardBg}`}
                      >
                        <item.icon className={`w-6 h-6 mb-3 ${theme.textPrimary}`} />
                        <span className={`text-sm font-medium text-center ${theme.textPrimary}`}>
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </FadeIn>

          {/* CLOSING */}
          <FadeIn>
            <div className={`mt-20 pt-16 border-t ${theme.borderMuted}`}>
              <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-8 ${theme.textPrimary}`}>
                Nothing more. <br className="hidden sm:block" />
                <span className={theme.textMuted}>Nothing less.</span>
              </h2>
              <p className={`max-w-2xl text-lg leading-relaxed mb-12 ${theme.textSecondary}`}>
                AI systems introduce operational complexity. Engineering clarity
                reduces deployment risk. This platform exists to provide
                measurable, transparent insight before AI features hit production.
              </p>

              <div className="flex flex-wrap gap-4">
                {["It measures.", "It simulates.", "It compares.", "It clarifies."].map(
                  (line, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className={`px-4 py-2 text-sm sm:text-base font-medium rounded-full ${theme.cardBg} ${theme.textPrimary} border ${theme.borderMuted}`}
                    >
                      {line}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
