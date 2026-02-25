"use client";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

/* ─── data ──────────────────────────────────────────────────────── */
const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Analyze Prompt", href: "#" },
      { label: "Compare Models", href: "#" },
      { label: "Supported Models", href: "#supported-models" },
      { label: "Scaling Simulator", href: "#" },
    ],
  },
  {
    title: "Documentation",
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Cost Calculation Method", href: "#" },
      { label: "Tokenization Method", href: "#" },
      { label: "Pricing Sources", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Changelog", href: "#" },
      { label: "Roadmap", href: "#" },
      { label: "GitHub", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Data Policy", href: "#" },
    ],
  },
];

export const Footer = () => {
  const { isDark, theme } = useTheme();

  return (
    <footer
      className={`w-full border-t py-16 sm:py-24 ${
        isDark
          ? "bg-[#0c0c0c] border-white/[0.06]"
          : "bg-white border-black/[0.06]"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* 🔹 Column 1 — Brand */}
          <div className="lg:col-span-1 flex flex-col items-start">
            {/* Logo matching Header */}
            <div
              className={`w-8 h-8 mb-6 flex items-center justify-center ${theme.logoBg}`}
            >
              <BrainCircuit className="w-4 h-4" />
            </div>

            <h2
              className={`font-semibold text-[15px] tracking-tight mb-2.5 ${
                isDark ? "text-white/90" : "text-black/90"
              }`}
            >
              cost-intel.ai
            </h2>

            <p
              className={`text-[13px] leading-[1.6] mb-8 max-w-[200px] ${
                isDark ? "text-white/40" : "text-black/45"
              }`}
            >
              Deterministic AI prompt and cost intelligence utility.
            </p>

            <span
              className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
                isDark ? "text-white/20" : "text-black/25"
              }`}
            >
              © 2026 cost-intel.ai
            </span>
          </div>

          {/* 🔹 Columns 2-5 — Links */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4
                className={`font-mono text-[10px] tracking-[0.22em] uppercase mb-6 ${
                  isDark ? "text-white/25" : "text-black/30"
                }`}
              >
                {group.title}
              </h4>
              <ul className="flex flex-col gap-3.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-[13.5px] transition-colors duration-200 ${
                        isDark
                          ? "text-white/45 hover:text-white"
                          : "text-black/50 hover:text-black"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Transparency / Data Policy Note */}
        <div
          className={`mt-20 pt-8 border-t ${
            isDark ? "border-white/[0.06]" : "border-black/[0.06]"
          }`}
        >
          <p
            className={`font-mono text-[11px] tracking-wide ${
              isDark ? "text-white/20" : "text-black/25"
            }`}
          >
            Experimental tools · Verified pricing data · No prompt history
            stored.
          </p>
        </div>
      </div>
    </footer>
  );
};
