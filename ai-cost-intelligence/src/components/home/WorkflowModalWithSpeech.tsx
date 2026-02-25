import React, { useState, useEffect, useRef } from "react";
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
  Pause,
  RotateCcw,
  Terminal,
  X,
  PlayCircle,
  Volume2,
  VolumeX,
  Cpu,
  Search,
  Database,
  BarChart3,
  Zap,
  CheckCircle2,
  FileCode2,
  Layers,
  AlertTriangle,
  ArrowRight,
  Shield,
  Activity,
  Box,
  Coins,
  Link,
  Lock,
} from "lucide-react";
import { SiOpenai, SiGooglegemini, SiAnthropic } from "react-icons/si";

interface Section {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
  content: React.ReactNode;
}

const sections: Section[] = [
  {
    title: "Introduction",
    subtitle: "What is Prompter.AI?",
    icon: <Zap className="w-5 h-5" />,
    accentColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    content: (
      <div className="space-y-8 mt-4">
        <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          Deterministic Engineering Utility
        </h3>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Built exclusively for developers and engineering teams who demand
          absolute financial clarity prior to deploying new AI-driven features
          to production.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="p-6 rounded-xl border border-border bg-background/50">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-4" />
            <h4 className="font-semibold mb-2">Pre-deployment Clarity</h4>
            <p className="text-sm text-muted-foreground">
              Catch expensive prompt structures before they hit your live
              billing cycle.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-background/50">
            <Activity className="w-6 h-6 text-blue-500 mb-4" />
            <h4 className="font-semibold mb-2">Built for Engineers</h4>
            <p className="text-sm text-muted-foreground">
              Focuses purely on computational efficiency rather than subjective
              prompt "quality".
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Core Function",
    subtitle: "What it does (and doesn't) do",
    icon: <Terminal className="w-5 h-5" />,
    accentColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    content: (
      <div className="space-y-8 mt-4">
        <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          We Calculate. We Don't Hallucinate.
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-red-500/20 bg-red-500/5">
            <AlertTriangle className="w-6 h-6 text-red-500 mb-4" />
            <h4 className="font-semibold mb-2 text-red-400">Not Marketing</h4>
            <p className="text-sm text-muted-foreground">
              No buzzwords, no subjective scoring models, no magic numbers.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-orange-500/20 bg-orange-500/5">
            <X className="w-6 h-6 text-orange-500 mb-4" />
            <h4 className="font-semibold mb-2 text-orange-400">No Rewrites</h4>
            <p className="text-sm text-muted-foreground">
              We never silently alter or "optimize" your underlying instruction
              logic.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
            <Cpu className="w-6 h-6 text-emerald-500 mb-4" />
            <h4 className="font-semibold mb-2 text-emerald-400">Pure Math</h4>
            <p className="text-sm text-muted-foreground">
              We rely strictly on structured pricing data, known tokenizer
              limits, and context rules.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Input Pipeline",
    subtitle: "Define the parameters",
    icon: <FileCode2 className="w-5 h-5" />,
    accentColor: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    content: (
      <div className="space-y-6 mt-4 w-full">
        <h3 className="text-3xl font-bold tracking-tight mb-4">
          Data Intake Mapping
        </h3>
        <p className="text-lg text-muted-foreground mb-8">
          Supply your raw application routing context to generate the baselines.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2 p-4 border border-border rounded-lg bg-card text-card-foreground">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              1. System Prompt
            </span>
            <span className="font-mono text-xs opacity-80 break-words line-clamp-2">
              "You are an expert AI..."
            </span>
          </div>
          <div className="flex flex-col gap-2 p-4 border border-border rounded-lg bg-card text-card-foreground">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              2. User Prompt Template
            </span>
            <span className="font-mono text-xs opacity-80 break-words line-clamp-2">
              "Analyze the following JSON payload {`{body}`}"
            </span>
          </div>
          <div className="flex flex-col gap-2 p-4 border border-border rounded-lg bg-card text-card-foreground">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              3. Target Model
            </span>
            <div className="flex items-center gap-2 mt-1">
              <SiOpenai className="w-4 h-4" />
              <span className="font-mono flex-1 text-xs">gpt-4o-mini</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 p-4 border border-border rounded-lg bg-card text-card-foreground">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              4. Expected Activity
            </span>
            <span className="font-mono text-sm font-semibold">
              5,000 req / day
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Deep Analysis",
    subtitle: "Tokenizing & Measurement",
    icon: <Search className="w-5 h-5" />,
    accentColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    content: (
      <div className="flex flex-col h-full mt-4">
        <h3 className="text-3xl font-bold tracking-tight mb-8">
          Structural Token Scan
        </h3>
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-background">
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Context Window Utilization</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Runs official tokenizer engines (e.g., cl100k_base) to measure
                exact token density against the model's hard limits.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-background">
            <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Truncation Risk Assessment</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Flags potential conversational breakpoints if projected input +
                expected output nears the ceiling (e.g., 128k context).
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-background">
            <div className="p-3 bg-rose-500/10 text-rose-500 rounded-lg">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Inefficiency Detection</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Identifies repeated constraints, bloated system formatting, and
                token-heavy artifacts that provide zero semantic value.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Cost Computation",
    subtitle: "Financial Projections",
    icon: <Coins className="w-5 h-5" />,
    accentColor: "text-green-400 bg-green-500/10 border-green-500/20",
    content: (
      <div className="mt-4">
        <h3 className="text-3xl font-bold tracking-tight mb-6">
          Cost Breakdown Matrix
        </h3>
        <p className="text-lg text-muted-foreground mb-8">
          Pinpoint exact billing scenarios down to the thousandth of a cent
          without surprise inference charges.
        </p>

        <div className="grid grid-cols-2 gap-px bg-border border border-border rounded-xl overflow-hidden">
          {/* Cell 1 */}
          <div className="bg-card p-6 flex flex-col items-center text-center justify-center">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              Input Cost (per 1K)
            </span>
            <span className="text-3xl font-bold font-mono text-primary">
              $0.005
            </span>
          </div>
          {/* Cell 2 */}
          <div className="bg-card p-6 flex flex-col items-center text-center justify-center">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              Output Cost (per 1K)
            </span>
            <span className="text-3xl font-bold font-mono text-primary">
              $0.015
            </span>
          </div>
          {/* Cell 3 */}
          <div className="bg-card p-6 flex flex-col items-center text-center justify-center">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              Cost Per Request
            </span>
            <span className="text-2xl font-bold font-mono opacity-90">
              $0.0142
            </span>
          </div>
          {/* Cell 4 */}
          <div className="bg-card p-6 flex flex-col items-center text-center justify-center border-t-4 border-rose-500/50">
            <span className="text-[10px] uppercase tracking-widest text-rose-500 mb-2">
              Worst-Case Daily Max
            </span>
            <span className="text-2xl font-bold font-mono text-rose-500">
              ~$412.00
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Model Intelligence",
    subtitle: "Provider Comparison",
    icon: <BarChart3 className="w-5 h-5" />,
    accentColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    content: (
      <div className="mt-4 w-full">
        <h3 className="text-3xl font-bold tracking-tight mb-8">
          Side-By-Side Intelligence
        </h3>
        <div className="w-full border border-border rounded-xl overflow-hidden text-sm">
          <table className="w-full text-left">
            <thead className="bg-muted uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-4 py-3">Provider</th>
                <th className="p-4 py-3">Context Fit</th>
                <th className="p-4 py-3">Cost at Scale</th>
                <th className="p-4 py-3">Latency Est.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="bg-primary/5">
                <td className="p-4 flex items-center gap-2 font-semibold">
                  <SiGooglegemini className="text-blue-500" /> Gemini 1.5 Flash
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 text-xs">
                    99% (Optimal)
                  </span>
                </td>
                <td className="p-4 font-mono">$14.00 / mo</td>
                <td className="p-4 font-mono">85ms</td>
              </tr>
              <tr>
                <td className="p-4 flex items-center gap-2 opacity-80">
                  <SiOpenai /> GPT-4o Mini
                </td>
                <td className="p-4 opacity-80">99%</td>
                <td className="p-4 font-mono opacity-80">$22.50 / mo</td>
                <td className="p-4 font-mono opacity-80">95ms</td>
              </tr>
              <tr>
                <td className="p-4 flex items-center gap-2 opacity-80">
                  <SiAnthropic /> Claude 3.5 Sonnet
                </td>
                <td className="p-4 opacity-80">95%</td>
                <td className="p-4 font-mono opacity-80">$70.00 / mo</td>
                <td className="p-4 font-mono opacity-80">120ms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    title: "Privacy & Architecture",
    subtitle: "Client-side execution",
    icon: <Shield className="w-5 h-5" />,
    accentColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    content: (
      <div className="mt-4">
        <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
          Zero-Trust Infrastructure
        </h3>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border">
            <Lock className="w-5 h-5 text-muted-foreground" />
            <div>
              <span className="block font-bold">Never Stored</span>
              <span className="text-sm text-muted-foreground">
                Everything runs directly in your local browser instance.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border">
            <Link className="w-5 h-5 text-muted-foreground" />
            <div>
              <span className="block font-bold">No Inference Calls (v1)</span>
              <span className="text-sm text-muted-foreground">
                We analyze structure via tokenizers, not by hitting language
                models.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border">
            <Shield className="w-5 h-5 text-muted-foreground" />
            <div>
              <span className="block font-bold">No Tracking</span>
              <span className="text-sm text-muted-foreground">
                Your intellectual property stays yours. No logins required.
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

const TOTAL_DURATION = 173; // 2m 53s audio length

export function WorkflowModalSpeech() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Independent slide state
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/PODCAST.mp3");
    audioRef.current.preload = "auto";
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(audio.duration || TOTAL_DURATION);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const reset = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveSectionIndex(0);
  };

  const handleClose = () => {
    setIsOpen(false);
    reset();
  };

  const progress = Math.min(100, (currentTime / TOTAL_DURATION) * 100);

  const formatTime = (t: number) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const activeSection = sections[activeSectionIndex];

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
          className="h-10 px-5 text-[14px] gap-2 font-medium font-mono min-w-[200px]"
        >
          <PlayCircle className="w-4 h-4" />
          Watch Explainer
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[100vw] w-[100vw] sm:max-w-[100vw] h-[100vh] sm:h-[100vh] p-0 flex flex-col font-sans overflow-hidden border-none rounded-none bg-background text-foreground">
        <DialogHeader className="sr-only">
          <DialogTitle>Prompter.AI Interactive Demo</DialogTitle>
        </DialogHeader>

        {/* TOP BAR */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-md z-50 shrink-0 h-16">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary border border-primary/20">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight uppercase">
                Prompter.AI Platform
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <span>INTERACTIVE DEMO</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>
                  SECTION {activeSectionIndex + 1} OF {sections.length}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs font-mono uppercase tracking-wider"
              onClick={() => {
                if (activeSectionIndex < sections.length - 1)
                  setActiveSectionIndex((prev) => prev + 1);
                else setActiveSectionIndex(0);
              }}
            >
              Next Slide <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
            <button
              onClick={handleClose}
              className="p-2 rounded hover:bg-accent transition-colors ml-4"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* MAIN CANVAS */}
        <div className="flex-1 relative overflow-hidden flex bg-muted/20">
          {/* LEFT: Manual Section Navigation */}
          <div className="w-[280px] shrink-0 border-r border-border overflow-y-auto p-4 space-y-2 bg-background z-10 flex flex-col">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-4 px-2">
              Table of Contents
            </div>
            {sections.map((s, i) => {
              const isActive = i === activeSectionIndex;
              return (
                <button
                  key={i}
                  onClick={() => setActiveSectionIndex(i)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-4 ${
                    isActive
                      ? `bg-background border border-primary/20 shadow-sm ${s.accentColor.split(" ")[0]}`
                      : "text-muted-foreground hover:bg-accent/50 border border-transparent"
                  }`}
                >
                  <span
                    className={`shrink-0 mt-0.5 p-2 rounded-lg ${isActive ? s.accentColor.split(" ").slice(1).join(" ") : "bg-muted"}`}
                  >
                    {React.cloneElement(s.icon as React.ReactElement, {
                      className: "w-4 h-4",
                    })}
                  </span>
                  <div className="flex flex-col gap-0.5 overflow-hidden">
                    <span
                      className={`font-semibold text-sm truncate ${isActive ? "" : "text-foreground"}`}
                    >
                      {s.title}
                    </span>
                    <span className="text-[11px] truncate opacity-70">
                      {s.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Active Section Content */}
          <div className="flex-1 overflow-y-auto p-8 relative flex items-center justify-center">
            {/* Decorative Background for Slide */}
            <div
              className="absolute inset-0 z-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at center, hsl(var(--foreground)/0.1) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeSectionIndex}
                initial={{ opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.03, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl bg-background border border-border shadow-2xl rounded-2xl p-10 md:p-14 min-h-[500px] flex flex-col relative z-10 overflow-hidden"
              >
                {/* Decorative accent top line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${sections[activeSectionIndex].accentColor.split(" ")[1]}`}
                />

                <div
                  className={`mb-8 flex items-center gap-3 ${activeSection.accentColor.split(" ")[0]}`}
                >
                  <div
                    className={`p-4 rounded-xl ${activeSection.accentColor.split(" ").slice(1).join(" ")}`}
                  >
                    {React.cloneElement(
                      activeSection.icon as React.ReactElement,
                      { className: "w-8 h-8" },
                    )}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest opacity-80 mb-1">
                      Chapter 0{activeSectionIndex + 1}
                    </div>
                    <h2 className="text-xl font-semibold opacity-90">
                      {activeSection.title}
                    </h2>
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  {activeSection.content}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM NOTIFICATION: Audio Player */}
        <div className="p-4 border-t border-border bg-background shrink-0 h-20 flex items-center justify-center relative z-50">
          <div className="w-full max-w-3xl flex items-center gap-6 bg-accent/30 border border-border rounded-full py-2 px-6 shadow-sm">
            <div className="flex items-center gap-3 min-w-[140px]">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                <Volume2 className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Prompter Podcast
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  Background Audio
                </span>
              </div>
            </div>

            <Button
              variant="default"
              size="icon"
              className="h-10 w-10 shrink-0 rounded-full hover:scale-105 transition-transform"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-1" />
              )}
            </Button>

            <span className="text-xs font-mono tabular-nums text-muted-foreground shrink-0 w-10 text-right">
              {formatTime(currentTime)}
            </span>

            <div
              className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden relative cursor-pointer group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = (e.clientX - rect.left) / rect.width;
                const newTime = ratio * TOTAL_DURATION;
                if (audioRef.current) {
                  audioRef.current.currentTime = newTime;
                  setCurrentTime(newTime);
                }
              }}
            >
              <div
                className="absolute left-0 top-0 bottom-0 bg-primary/30 w-full rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"
                style={{ transform: `translateX(${progress - 100}%)` }}
              />
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-primary rounded-full relative"
                animate={{ width: `${progress}%` }}
                initial={{ width: 0 }}
                transition={{ ease: "linear", duration: 0.1 }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow border-2 border-background opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>

            <span className="text-xs font-mono tabular-nums text-muted-foreground w-10 shrink-0">
              {formatTime(TOTAL_DURATION)}
            </span>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
