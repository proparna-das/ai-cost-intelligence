"use client";
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Cpu,
  Terminal,
  Search,
  Database,
  BarChart3,
  X,
  FileCode2,
  Layers,
  Zap,
  PlayCircle,
  Settings2,
  AlertTriangle,
  ArrowRight,
  Pause,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { SiOpenai, SiGooglegemini, SiAnthropic } from "react-icons/si";

export function WorkflowModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [showLogic, setShowLogic] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      setProgress((prev) => (prev === 0 ? 0.1 : prev));
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            clearInterval(interval);
            return 100;
          }
          // Progress speed must slow near the end. Dashboard phase must last longest.
          // P1: 0-12, P2: 12-24, P3: 24-36, P4: 36-48, P5: 48-60, P6: 60-75 (Dashboard), P7: 75-85, P8: 85-100
          let inc = 0.25;
          if (prev >= 60 && prev < 75)
            inc = 0.06; // Dashboard takes ~12.5 seconds
          else if (prev >= 75 && prev < 85) inc = 0.12;
          else if (prev >= 85) inc = 0.08; // P8 slowly completes

          return prev + inc;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const reset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const getPhase = () => {
    if (progress === 0 && !isPlaying) return 0;
    if (progress < 12) return 1;
    if (progress < 24) return 2;
    if (progress < 36) return 3;
    if (progress < 48) return 4;
    if (progress < 60) return 5;
    if (progress < 75) return 6;
    if (progress < 85) return 7;
    return 8;
  };

  const phase = getPhase();
  const isComplete = progress === 100 && !isPlaying;

  const bgClass = isDark ? "bg-[#080808]" : "bg-slate-50";
  const borderClass = isDark ? "border-white/10" : "border-black/10";
  const textMuted = isDark ? "text-white/40" : "text-black/40";
  const textSubtle = isDark ? "text-white/70" : "text-black/70";

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(v) => {
        setIsOpen(v);
        if (!v) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="h-9 px-4 text-[13px] gap-2 font-medium"
          suppressHydrationWarning
        >
          <PlayCircle className="w-3.5 h-3.5" />
          See Workflow
        </Button>
      </DialogTrigger>

      <DialogContent
        className={`max-w-[100vw] w-[100vw] sm:max-w-[100vw] h-[100vh] sm:h-[100vh] p-0 flex flex-col font-mono overflow-hidden border-none rounded-none ${bgClass} text-foreground`}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Engineering Workflow Journey</DialogTitle>
        </DialogHeader>

        {/* TOP BAR / HEADER */}
        <div
          className={`flex items-center justify-between p-4 border-b ${borderClass} bg-background/50 backdrop-blur-md z-50`}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-primary/20 text-primary">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight uppercase">
                Optimization Engine
              </h2>
              <p
                className={`text-[10px] uppercase tracking-widest ${textMuted}`}
              >
                {phase === 0
                  ? "STATUS: IDLE"
                  : phase === 8 && isComplete
                    ? "STATUS: COMPLETE"
                    : !isPlaying && progress > 0
                      ? "STATUS: PAUSED"
                      : `STATUS: EXECUTING PHASE ${phase}/8`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {progress > 0 && progress < 100 && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className={`h-8 text-[11px] uppercase tracking-wider ${showLogic ? "bg-primary/10 border-primary/30 text-primary" : ""}`}
              onClick={() => setShowLogic(!showLogic)}
            >
              <Settings2 className="w-3.5 h-3.5 mr-2" />
              Logic Mode
            </Button>
            <button
              onClick={() => setIsOpen(false)}
              className={`p-2 rounded hover:bg-black/5 dark:hover:bg-white/5 transition-colors`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MAIN CANVAS */}
        <div className="flex-1 relative overflow-hidden flex map-bg">
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* ADVANCED LOGIC PANEL (OVERLAY) */}
          <AnimatePresence>
            {showLogic && phase > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`absolute right-4 top-4 w-72 p-4 rounded-xl border shadow-xl z-40 backdrop-blur-md ${isDark ? "bg-black/80 border-white/10" : "bg-white/80 border-black/10"}`}
              >
                <div className="flex items-center gap-2 mb-3 text-primary">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Internal Logic
                  </span>
                </div>
                <div className="space-y-3 text-[10px] leading-relaxed">
                  {phase === 1 && (
                    <div className="font-mono">
                      <span className="text-blue-400">Ruleset:</span> <br />
                      REGEX_SPLIT: /(System|User|Assistant):/
                      <br />
                      EXTRACT: payload.raw
                      <br />
                      VERIFY: encoding == utf-8
                    </div>
                  )}
                  {phase === 2 && (
                    <div className="font-mono">
                      <span className="text-emerald-400">Tokenizer Model:</span>{" "}
                      cl100k_base
                      <br />
                      EST_FN: ceil(chars / 4.2)
                      <br />
                      CONTEXT_LIMIT: 128,000
                      <br />
                      WARN_THRESH: {">"} 75% usage
                    </div>
                  )}
                  {phase === 3 && (
                    <div className="font-mono">
                      <span className="text-purple-400">Heuristics:</span>
                      <br />
                      Entropy H(X) = -Σ P(x) log₂ P(x)
                      <br />
                      Cosine Similarity {">"} 0.85 identifies overlaps
                      <br />
                      Redundancy Factor computed via AST nodes.
                    </div>
                  )}
                  {phase === 4 && (
                    <div className="font-mono">
                      <span className="text-orange-400">Scoring Function:</span>
                      <br />
                      S = (Fit * 0.4) + (1/Cst * 0.4) + (1/Lat * 0.2)
                      <br />
                      Penalty applied if Risk == High.
                    </div>
                  )}
                  {(phase === 5 || phase === 6) && (
                    <div className="font-mono">
                      <span className="text-sky-400">Financial Matrix:</span>
                      <br />
                      Monthly = (Req * InputCost) + (Req * OutputCost)
                      <br />
                      Savings = BestAlt - OptimalTarget
                    </div>
                  )}
                  {phase >= 7 && (
                    <div className="font-mono">
                      <span className="text-red-400">Diff Engine:</span>
                      <br />
                      Apply targeted deletion to lines mapped by Cosine
                      Similarity collision.
                      <br />
                      Recalculate token count post-compaction.
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative w-full h-full flex items-center justify-center p-8 z-10 overflow-y-auto">
            <AnimatePresence mode="wait">
              {/* START SCREEN */}
              {phase === 0 && (
                <motion.div
                  key="start"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center max-w-lg"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(true)}
                    className="w-24 h-24 mb-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:shadow-primary/20 transition-all border border-primary/20"
                  >
                    <Play className="w-10 h-10 fill-current ml-1" />
                  </motion.button>
                  <h3 className="text-2xl font-bold mb-2">
                    Initiate Analysis Sequence
                  </h3>
                  <p className={`text-sm ${textMuted}`}>
                    Launch the deterministic 8-phase engine to parse, evaluate,
                    simulate, and optimize your prompt topology.
                  </p>
                </motion.div>
              )}

              {/* PHASE 1: INPUT PARSING */}
              {phase === 1 && (
                <motion.div
                  key="p1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-3xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-4">
                    Phase 1 / Input Parsing
                  </div>
                  <div
                    className={`p-6 rounded-lg border ${borderClass} bg-black/5 dark:bg-white/5 shadow-inner`}
                  >
                    <div className="text-blue-500 mb-2 font-bold flex items-center gap-2">
                      <FileCode2 className="w-4 h-4" /> RAW_INPUT_STREAM
                    </div>
                    <div
                      className={`p-4 rounded border ${borderClass} ${textSubtle} break-words whitespace-pre-wrap leading-relaxed`}
                    >
                      {`SYSTEM: You are a helpful cost analysis assistant. You are an AI. You must respond accurately because you are an AI. You are a helpful cost analysis assistant.\nUSER: Estimate the token cost for a 5000 request volume using complex formatting.`}
                    </div>
                    <div className="mt-6 space-y-2 text-sm">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex gap-2"
                      >
                        <span className="text-emerald-500">[OK]</span>{" "}
                        <span>System block extracted.</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                        className="flex gap-2"
                      >
                        <span className="text-emerald-500">[OK]</span>{" "}
                        <span>User block extracted.</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.8 }}
                        className="flex gap-2 text-primary"
                      >
                        {">"} Initializing tokenizer module...
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 2: TOKENIZATION ENGINE */}
              {phase === 2 && (
                <motion.div
                  key="p2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-3xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-4">
                    Phase 2 / Tokenization Engine
                  </div>
                  <div
                    className={`p-8 rounded-lg border ${borderClass} bg-background`}
                  >
                    <div className="grid grid-cols-2 gap-8 mb-8">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>System Tokens</span>
                          <span>412</span>
                        </div>
                        <div
                          className={`h-2 rounded-full ${borderClass} overflow-hidden bg-black/10 dark:bg-white/10`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "30%" }}
                            className="h-full bg-blue-500"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>User Tokens</span>
                          <span>1,204</span>
                        </div>
                        <div
                          className={`h-2 rounded-full ${borderClass} overflow-hidden bg-black/10 dark:bg-white/10`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "60%" }}
                            className="h-full bg-indigo-500"
                          />
                        </div>
                      </div>
                      <div className="space-y-2 col-span-2">
                        <div className="flex justify-between text-xs">
                          <span>Estimated Output Tokens</span>
                          <span>1,200</span>
                        </div>
                        <div
                          className={`h-2 rounded-full ${borderClass} overflow-hidden bg-black/10 dark:bg-white/10`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "60%" }}
                            className="h-full bg-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={`pt-6 border-t ${borderClass}`}>
                      <div className="flex justify-between items-end mb-2">
                        <div className="text-sm font-bold uppercase">
                          Total Projected Context
                        </div>
                        <div className="text-xs">
                          2,816 / 128,000 limit{" "}
                          <span className="text-emerald-500">
                            (2.2% utilized)
                          </span>
                        </div>
                      </div>
                      <div
                        className={`h-1.5 rounded-full ${borderClass} overflow-hidden bg-black/10 dark:bg-white/10`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "2.2%" }}
                          transition={{ duration: 1 }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 3: CONTEXT INTELLIGENCE SCAN */}
              {phase === 3 && (
                <motion.div
                  key="p3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-3xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-4">
                    Phase 3 / Context Intelligence Scan
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className={`p-6 border ${borderClass} rounded-lg bg-background`}
                    >
                      <div className="text-xs uppercase opacity-50 mb-2 border-b pb-2">
                        Redundancy Density
                      </div>
                      <div className="text-4xl text-red-500 font-bold">18%</div>
                      <div className="text-xs opacity-50 mt-2">
                        Repeated instructions detected
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className={`p-6 border ${borderClass} rounded-lg bg-background`}
                    >
                      <div className="text-xs uppercase opacity-50 mb-2 border-b pb-2">
                        Overlap Clusters
                      </div>
                      <div className="text-4xl text-orange-500 font-bold">
                        3
                      </div>
                      <div className="text-xs opacity-50 mt-2">
                        Instruction overlap zones
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className={`p-6 border ${borderClass} rounded-lg bg-background`}
                    >
                      <div className="text-xs uppercase opacity-50 mb-2 border-b pb-2">
                        Entropy Score
                      </div>
                      <div className="text-4xl text-blue-500 font-bold">
                        0.82
                      </div>
                      <div className="text-xs opacity-50 mt-2">
                        High compression potential
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className={`p-6 border ${borderClass} rounded-lg bg-emerald-500/10 border-emerald-500/30`}
                    >
                      <div className="text-xs uppercase text-emerald-500/70 mb-2 border-b border-emerald-500/20 pb-2">
                        Optimization Target
                      </div>
                      <div className="text-4xl text-emerald-500 font-bold">
                        ~400
                      </div>
                      <div className="text-xs text-emerald-500/70 mt-2">
                        Tokens flagged removable
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 4: PROVIDER MATRIX */}
              {phase === 4 && (
                <motion.div
                  key="p4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-4xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-4">
                    Phase 4 / Provider Matrix Simulation
                  </div>
                  <div
                    className={`rounded-xl border ${borderClass} bg-background overflow-hidden`}
                  >
                    <table className="w-full text-left text-sm">
                      <thead
                        className={`bg-black/5 dark:bg-white/5 border-b ${borderClass} text-xs uppercase tracking-wider`}
                      >
                        <tr>
                          <th className="p-4 font-normal opacity-60">
                            Model Target
                          </th>
                          <th className="p-4 font-normal opacity-60">
                            Context Fit
                          </th>
                          <th className="p-4 font-normal opacity-60">
                            Est. Cost
                          </th>
                          <th className="p-4 font-normal opacity-60">
                            Latency
                          </th>
                          <th className="p-4 font-normal opacity-60">Risk</th>
                          <th className="p-4 font-normal opacity-60">Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className={`border-b ${borderClass}`}
                        >
                          <td className="p-4 flex items-center gap-2">
                            <SiAnthropic className="w-4 h-4 opacity-50" />{" "}
                            Claude 3.5 Sonnet
                          </td>
                          <td className="p-4">98%</td>
                          <td className="p-4">$70.00</td>
                          <td className="p-4">120ms</td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-500 text-[10px]">
                              LOW
                            </span>
                          </td>
                          <td className="p-4 font-bold opacity-50">64.2</td>
                        </motion.tr>
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6 }}
                          className={`border-b ${borderClass}`}
                        >
                          <td className="p-4 flex items-center gap-2">
                            <SiOpenai className="w-4 h-4 opacity-50" /> GPT-4o
                            Mini
                          </td>
                          <td className="p-4">99%</td>
                          <td className="p-4">$22.50</td>
                          <td className="p-4">95ms</td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-500 text-[10px]">
                              LOW
                            </span>
                          </td>
                          <td className="p-4 font-bold opacity-50">84.1</td>
                        </motion.tr>
                        <motion.tr
                          initial={{
                            opacity: 0,
                            backgroundColor: "transparent",
                          }}
                          animate={{
                            opacity: 1,
                            backgroundColor: isDark
                              ? "rgba(16, 185, 129, 0.1)"
                              : "rgba(16, 185, 129, 0.05)",
                          }}
                          transition={{ delay: 1.2, duration: 0.5 }}
                          className={`border border-emerald-500/30`}
                        >
                          <td className="p-4 flex items-center gap-2 font-bold text-emerald-600 dark:text-emerald-400">
                            <SiGooglegemini className="w-4 h-4" /> Gemini 1.5
                            Flash
                          </td>
                          <td className="p-4 text-emerald-600 dark:text-emerald-400">
                            99%
                          </td>
                          <td className="p-4 text-emerald-600 dark:text-emerald-400">
                            $14.00
                          </td>
                          <td className="p-4 text-emerald-600 dark:text-emerald-400">
                            85ms
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px]">
                              LOW
                            </span>
                          </td>
                          <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                            92.4 <CheckCircle2 className="w-4 h-4" />
                          </td>
                        </motion.tr>
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {/* PHASE 5: COST & LATENCY PROJECTION */}
              {phase === 5 && (
                <motion.div
                  key="p5"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-12 text-center"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-2">
                    Phase 5 / Cost & Latency Projection
                  </div>
                  <div className="flex gap-16">
                    <div className="flex flex-col items-center">
                      <div className="text-[10px] uppercase opacity-50 mb-4 tracking-widest">
                        Pricing Target Reached
                      </div>
                      <div className="text-6xl font-bold tracking-tighter tabular-nums flex items-end text-primary">
                        $
                        <motion.span animate={{ opacity: [0, 1] }}>
                          14.00
                        </motion.span>
                        <span className="text-xl font-normal opacity-40 ml-2 pb-1">
                          @ 5K req
                        </span>
                      </div>
                      <div className="mt-4 text-sm opacity-60">
                        Avg. $0.0028 per 1K Tokens
                      </div>
                    </div>
                    <div className="w-px h-32 bg-black/10 dark:bg-white/10" />
                    <div className="flex flex-col items-center">
                      <div className="text-[10px] uppercase opacity-50 mb-4 tracking-widest">
                        Projected Latency (p95)
                      </div>
                      <div className="text-6xl font-bold tracking-tighter tabular-nums flex items-end">
                        <motion.span animate={{ opacity: [0, 1] }}>
                          85
                        </motion.span>
                        <span className="text-xl font-normal opacity-40 ml-2 pb-1">
                          ms
                        </span>
                      </div>
                      <div className="mt-4 text-sm opacity-60">
                        Optimized routing assumed
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 6: INTELLIGENCE DASHBOARD (Long Pause) */}
              {phase === 6 && (
                <motion.div
                  key="p6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-5xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-6 flex items-center justify-between">
                    <span>Phase 6 / Intelligence Dashboard</span>
                    <span className="flex items-center gap-2 text-emerald-500">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
                      SYSTEM STABILIZED
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div
                      className={`p-6 rounded-xl border ${borderClass} bg-background`}
                    >
                      <div className="text-[10px] uppercase opacity-50 mb-2">
                        Selected Model
                      </div>
                      <div className="text-xl font-bold flex items-center gap-2">
                        <SiGooglegemini className="w-5 h-5 text-blue-500" />{" "}
                        Gemini Flash
                      </div>
                    </div>
                    <div
                      className={`p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5`}
                    >
                      <div className="text-[10px] uppercase text-emerald-500/70 mb-2">
                        Cost Savings (vs baseline)
                      </div>
                      <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                        $56.00 / mo
                      </div>
                    </div>
                    <div
                      className={`p-6 rounded-xl border ${borderClass} bg-background`}
                    >
                      <div className="text-[10px] uppercase opacity-50 mb-2">
                        Latency Improvement
                      </div>
                      <div className="text-xl font-bold">-35ms (-29%)</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                      className={`p-6 rounded-xl border ${borderClass} bg-background`}
                    >
                      <div className="text-[10px] uppercase opacity-50 mb-4">
                        Context Architecture
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-2">
                          <span className="text-sm">Headroom</span>
                          <span className="font-mono">125,184 tokens</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-2">
                          <span className="text-sm">Truncation Risk</span>
                          <span className="font-mono text-emerald-500 rounded bg-emerald-500/10 px-2 py-0.5 text-xs">
                            NONE
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`p-6 rounded-xl border ${borderClass} bg-background`}
                    >
                      <div className="text-[10px] uppercase opacity-50 mb-4">
                        Optimization Directives
                      </div>
                      <ul className="space-y-3 text-sm opacity-80 list-disc pl-4 marker:text-primary">
                        <li>
                          Remove 3 redundant persona declarations in system
                          block.
                        </li>
                        <li>
                          Compress output formatting instructions to JSON
                          schema.
                        </li>
                        <li>
                          System prompt carries 18% dead-weight. Proceed to
                          compaction.
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 7: PROMPT DEEP DIVE (Zoom) */}
              {phase === 7 && (
                <motion.div
                  key="p7"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.1, opacity: 0 }}
                  className="w-full max-w-4xl"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-6 flex justify-between">
                    <span>Phase 7 / Prompt Forensic Inspection</span>
                    <span className="text-orange-500 animate-pulse">
                      DETECTING REDUNDANCIES
                    </span>
                  </div>
                  <div
                    className={`p-8 rounded-xl border ${borderClass} bg-background shadow-2xl relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Search className="w-32 h-32" />
                    </div>
                    <div className="text-sm mb-4 font-bold border-b border-black/10 dark:border-white/10 pb-2">
                      System Block Analysis
                    </div>
                    <div className="font-mono text-xs leading-loose relative z-10 w-3/4">
                      "You are a helpful cost analysis assistant. You are an AI.{" "}
                      <br />
                      <motion.span
                        initial={{ backgroundColor: "transparent" }}
                        animate={{ backgroundColor: "rgba(239,68,68,0.2)" }}
                        transition={{ delay: 0.5 }}
                        className="relative group rounded -mx-1 px-1"
                      >
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: 1 }}
                          className="absolute top-1/2 left-0 h-px bg-red-500"
                        />
                        <span className="text-red-500/80">
                          You must respond accurately because you are an AI.
                        </span>
                      </motion.span>
                      <br />
                      <motion.span
                        initial={{ backgroundColor: "transparent" }}
                        animate={{ backgroundColor: "rgba(239,68,68,0.2)" }}
                        transition={{ delay: 0.7 }}
                        className="relative group rounded -mx-1 px-1"
                      >
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: 1.2 }}
                          className="absolute top-1/2 left-0 h-px bg-red-500"
                        />
                        <span className="text-red-500/80">
                          You are a helpful cost analysis assistant.
                        </span>
                      </motion.span>
                      "
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2 }}
                      className="mt-8 inline-block px-4 py-2 rounded bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold"
                    >
                      Identified 400 removable tokens
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* PHASE 8: OPTIMIZED PROMPT VIEW (Split Screen) */}
              {(phase === 8 || isComplete) && (
                <motion.div
                  key="p8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full max-h-[600px] flex flex-col"
                >
                  <div className="text-xs uppercase tracking-widest opacity-50 mb-4 flex justify-between shrink-0">
                    <span>Phase 8 / Prompt Optimization Topography</span>
                    {isComplete && (
                      <span className="text-emerald-500">
                        OPTIMIZATION SUCCESSFUL
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex gap-6 min-h-0">
                    {/* LEFT: ORIGINAL */}
                    <div
                      className={`flex-1 flex flex-col rounded-xl border border-red-500/20 bg-red-500/5 overflow-hidden`}
                    >
                      <div className="p-3 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider flex justify-between">
                        <span>Original Input</span>
                        <span className="opacity-70">2,816 Tokens</span>
                      </div>
                      <div className="p-4 font-mono text-[11px] leading-relaxed overflow-y-auto">
                        <span className="opacity-50">
                          SYSTEM: You are a helpful cost analysis assistant. You
                          are an AI.{" "}
                        </span>
                        <span className="bg-red-500/20 text-red-500 px-1 rounded block mt-1 line-through decoration-red-500/50">
                          You must respond accurately because you are an AI. You
                          are a helpful cost analysis assistant.
                        </span>
                        <span className="opacity-50 block mt-2">
                          USER: Estimate the token cost for a 5000 request
                          volume using complex formatting.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center shrink-0">
                      <ArrowRight className="w-6 h-6 opacity-30" />
                    </div>

                    {/* RIGHT: OPTIMIZED */}
                    <div
                      className={`flex-1 flex flex-col rounded-xl border border-emerald-500/30 bg-emerald-500/5 overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.1)]`}
                    >
                      <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider flex justify-between">
                        <span>Optimized Input</span>
                        <span>2,416 Tokens ▼</span>
                      </div>
                      <div className="p-4 font-mono text-[11px] leading-relaxed overflow-y-auto">
                        <span className="opacity-80">
                          SYSTEM: You are a helpful cost analysis assistant. You
                          are an AI.
                        </span>
                        <span className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-1 rounded block mt-1">
                          + Instruction payload compacted.
                        </span>
                        <span className="opacity-80 block mt-2">
                          USER: Estimate the token cost for a 5000 request
                          volume using complex formatting.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* FINAL METRICS */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className={`mt-6 shrink-0 p-4 rounded-xl border ${borderClass} bg-background flex justify-around text-center`}
                  >
                    <div>
                      <div className="text-[10px] uppercase opacity-50 mb-1">
                        Old Cost @ 5K
                      </div>
                      <div className="font-mono text-red-400 line-through">
                        $16.50
                      </div>
                    </div>
                    <div className="w-px bg-black/10 dark:bg-white/10" />
                    <div>
                      <div className="text-[10px] uppercase opacity-50 mb-1">
                        New Cost @ 5K
                      </div>
                      <div className="font-mono text-emerald-500 font-bold">
                        $12.00
                      </div>
                    </div>
                    <div className="w-px bg-black/10 dark:bg-white/10" />
                    <div>
                      <div className="text-[10px] uppercase opacity-50 mb-1">
                        Savings Margin
                      </div>
                      <div className="font-mono text-emerald-500 font-bold">
                        27.2% (
                        <a href="#" className="underline">
                          Details
                        </a>
                        )
                      </div>
                    </div>
                  </motion.div>

                  {/* Complete State Actions */}
                  {isComplete && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-6 flex justify-center gap-4 shrink-0"
                    >
                      <Button
                        variant="outline"
                        onClick={reset}
                        className="gap-2 uppercase text-xs tracking-wider"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retry Simulation
                      </Button>
                      <Button
                        onClick={() => setIsOpen(false)}
                        className="uppercase text-xs tracking-wider px-8"
                      >
                        Deploy Optimization
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM PROGRESS BAR */}
        <div className={`p-4 border-t ${borderClass} bg-background shrink-0`}>
          <div className="w-full flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest font-mono opacity-50 w-24">
              Process
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden relative">
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)]"
                animate={{ width: `${progress}%` }}
                initial={{ width: 0 }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
            <span className="text-[10px] font-mono tabular-nums opacity-50 w-8 text-right">
              {Math.min(100, Math.round(progress))}%
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
