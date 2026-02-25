"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, BarChart2 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { WorkflowModalSpeech } from "@/components/home/WorkflowModalWithSpeech";

import { useCurrency } from "@/context/CurrencyContext";

const metrics = [
  { label: "INPUT TOKENS", value: "3,842", isCurrency: false },
  { label: "OUTPUT TOKENS", value: "1,200", isCurrency: false },
  { label: "COST / REQUEST", value: 0.014, isCurrency: true },
  { label: "MONTHLY (5K)", value: 70.0, isCurrency: true },
];

const breakdown = [
  { key: "input_price_1k", val: 0.005, suffix: " / 1K" },
  { key: "output_price_1k", val: 0.015, suffix: " / 1K" },
  { key: "prompt_overhead", val: "31.2%", isStatic: true },
];

export const Hero = () => {
  const { theme, isDark } = useTheme();
  const { formatPrice } = useCurrency();
  const sectionRef = useRef<HTMLElement>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 320, damping: 30 };
  const rotateX = useSpring(mouseY, springConfig);
  const rotateY = useSpring(mouseX, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relX * 40);
    mouseY.set(-relY * 35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([".h-badge", ".h-headline", ".h-sub", ".h-btns", ".h-trust"], {
        opacity: 0,
        y: 20,
      });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(".h-badge", { opacity: 1, y: 0, duration: 0.55, delay: 0.1 })
        .to(".h-headline", { opacity: 1, y: 0, duration: 0.75 }, "-=0.25")
        .to(".h-sub", { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .to(".h-btns", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to(".h-trust", { opacity: 1, y: 0, duration: 0.45 }, "-=0.2");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-[90vh] flex items-center overflow-hidden`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: "900px",
          height: "320px",
          background: isDark
            ? "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(255,255,255,0.04) 0%, transparent 70%)"
            : "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(0,0,0,0.03) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)"
            : "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-16 py-32 grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-16 lg:gap-20 items-center">
        <div className="flex flex-col gap-8 lg:gap-9">
          <div className="h-badge">
            <Badge
              variant="outline"
              className="font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full"
            >
              AI Cost Intelligence
            </Badge>
          </div>
          <div className="ml-2">
            <WorkflowModalSpeech />
          </div>

          <h1
            className={`h-headline text-[2.8rem] sm:text-[3.5rem] lg:text-[4.15rem] font-bold leading-[1.04] tracking-[-0.035em] ${theme.heroHeading}`}
          >
            Know Your AI Cost
            <br />
            Before You Deploy
          </h1>

          <p
            className={`h-sub text-[1.0625rem] leading-[1.8] max-w-[560px] ${theme.heroSub}`}
          >
            Analyze token usage, simulate real deployment cost, compare models
            side-by-side, and detect prompt inefficiencies before shipping your
            AI feature.
          </p>

          <div className="h-btns flex flex-row flex-wrap gap-4 items-center">
            <Button
              variant="primary"
              className="inline-flex items-center gap-2 min-w-[180px] h-12 text-[13.5px] font-semibold"
            >
              <BarChart2 className="w-4 h-4 shrink-0" />
              Analyze Prompt
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Button>

            <Button
              variant="outline"
              className="min-w-[180px] h-12 text-[13.5px] font-semibold"
            >
              Compare Models
            </Button>
          </div>

          <p
            className={`h-trust font-mono text-[11px] tracking-[0.14em] uppercase ${theme.heroTrust}`}
          >
            No login required · No prompts stored · Deterministic calculations
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="w-full hidden lg:block"
          style={{ perspective: "700px" }}
        >
          <div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="cursor-pointer"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
            >
              <Card
                className="rounded-2xl overflow-hidden bg-white text-black border border-black/10 shadow-xl"
                style={{ transform: "translateZ(40px)" }}
              >
                {/* Window Bar */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b border-black/10 bg-white">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>

                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase ml-1 text-black/90">
                    cost-estimate.json
                  </span>

                  <div className="ml-auto flex items-center gap-1.5">
                    <motion.div
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                    />
                    <span className="font-mono text-[9px] tracking-widest uppercase text-black/85">
                      live
                    </span>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-px bg-black/5">
                  {metrics.map((m) => (
                    <div
                      key={m.label}
                      className="bg-white px-6 py-5 border border-black/5"
                    >
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase mb-2 text-black/85">
                        {m.label}
                      </p>
                      <p className="font-mono text-[1.6rem] font-light tabular-nums leading-none text-black">
                        {m.isCurrency
                          ? formatPrice(m.value as number)
                          : m.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Breakdown */}
                <div className="px-6 py-5 border-t border-black/10">
                  <p className="font-mono text-[9px] tracking-[0.2em] uppercase mb-4 text-black/85">
                    Breakdown
                  </p>

                  <div className="space-y-3">
                    {breakdown.map((b) => (
                      <div
                        key={b.key}
                        className="flex items-center justify-between"
                      >
                        <span className="font-mono text-[11px] tracking-wide text-black/90">
                          {b.key}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-black">
                          {b.isStatic
                            ? b.val
                            : `${formatPrice(b.val as number)}${b.suffix}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-6 py-3.5 border-t border-black/10 bg-white">
                  <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-black/85">
                    Model
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-black">
                    gpt-4o · us-east-1
                  </span>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
