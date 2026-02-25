"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
export type AppTheme = {
  // Backgrounds
  pageBg: string;
  headerBg: string;
  sectionBg: string;
  altSectionBg: string;
  cardBg: string;
  dropdownPanelBg: string;
  userInfoBg: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textDanger: string;

  // Borders
  borderPrimary: string;
  borderMuted: string;
  separatorPrimary: string;
  separatorMuted: string;

  // Brutal shadows
  shadowSm: string;
  shadowSmHover: string;
  shadowLg: string;

  // Composite tokens
  logoBg: string;
  dropdownPanel: string;
  dropdownItem: string;
  dropdownItemDanger: string;

  // Buttons
  primaryBtn: string;
  outlineBtn: string;
  ghostActiveBtn: string;

  // Misc
  iconCircleBg: string;
  avatarFallbackBg: string;
  mobileAccordionActive: string;

  // Nav items
  navLinkText: string;
  navLinkHover: string;

  // Links / footer
  mutedLink: string;
  socialIcon: string;

  // Hero section
  heroBg: string;
  heroHeading: string;
  heroSub: string;
  heroTrust: string;
  // Panel (always dark — inverted card aesthetic)
  heroPanel: string;
  heroPanelHeader: string;
  heroPanelGrid: string;
  heroPanelLabel: string;
  heroPanelValue: string;
  heroPanelFooter: string;
  heroPanelMeta: string;
  heroPanelSub: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;
};

type ThemeMode = "light" | "dark";

type ThemeContextType = {
  isDark: boolean;
  activeTheme: ThemeMode;
  toggleTheme: () => void;
  theme: AppTheme;
};

/* ─────────────────────────────────────────────
   Build theme object from activeTheme flag
───────────────────────────────────────────── */
function buildTheme(activeTheme: ThemeMode): AppTheme {
  const isDark = activeTheme === "dark";

  return {
    /* ---------- Backgrounds ---------- */
    pageBg: isDark ? "bg-gray-950" : "bg-white",
    headerBg: isDark ? "bg-gray-950" : "bg-white",
    sectionBg: isDark ? "bg-gray-950" : "bg-white",
    altSectionBg: isDark ? "bg-gray-900" : "bg-gray-50",
    cardBg: isDark ? "bg-gray-900" : "bg-gray-50",
    dropdownPanelBg: isDark ? "bg-gray-950" : "bg-white",
    userInfoBg: isDark ? "bg-gray-900" : "bg-gray-50",

    /* ---------- Text ---------- */
    textPrimary: isDark ? "text-white" : "text-black",
    textSecondary: isDark ? "text-gray-300" : "text-gray-700",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    textDanger: isDark ? "text-red-400" : "text-red-600",

    /* ---------- Borders ---------- */
    borderPrimary: isDark ? "border-white" : "border-black",
    borderMuted: isDark ? "border-gray-800" : "border-gray-200",
    separatorPrimary: isDark ? "bg-white" : "bg-black",
    separatorMuted: isDark ? "bg-gray-700" : "bg-gray-200",

    /* ---------- Brutal shadows ---------- */
    shadowSm: isDark
      ? "shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)]"
      : "shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
    shadowSmHover: isDark
      ? "hover:shadow-[0px_0px_0px_0px_rgba(255,255,255,0.8)]"
      : "hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)]",
    shadowLg: isDark
      ? "shadow-[4px_4px_0px_0px_rgba(255,255,255,0.8)]"
      : "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",

    /* ---------- Composite tokens ---------- */
    logoBg: isDark
      ? [
          "bg-gray-950 border-2 border-white text-white rounded-lg",
          "group-hover:bg-white group-hover:text-black",
          "transition-all duration-300",
          "shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)]",
          "group-hover:shadow-[0px_0px_0px_0px_rgba(255,255,255,0.8)]",
          "group-hover:translate-x-[2px] group-hover:translate-y-[2px]",
        ].join(" ")
      : [
          "bg-white border-2 border-black text-black rounded-lg",
          "group-hover:bg-black group-hover:text-white",
          "transition-all duration-300",
          "shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
          "group-hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)]",
          "group-hover:translate-x-[2px] group-hover:translate-y-[2px]",
        ].join(" "),

    dropdownPanel: isDark
      ? [
          "bg-[#18181b]",
          "border border-white/10",
          "rounded-xl",
          "shadow-[0_8px_30px_rgba(0,0,0,0.45),0_2px_8px_rgba(0,0,0,0.3)]",
          "p-1.5 overflow-hidden",
        ].join(" ")
      : [
          "bg-white",
          "border border-slate-200/80",
          "rounded-xl",
          "shadow-[0_8px_30px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)]",
          "p-1.5 overflow-hidden",
        ].join(" "),

    dropdownItem: isDark
      ? [
          "flex items-center px-3 py-2 text-[13.5px] font-medium",
          "text-slate-300",
          "rounded-lg cursor-pointer",
          "hover:bg-white/8 hover:text-white",
          "transition-colors duration-100",
        ].join(" ")
      : [
          "flex items-center px-3 py-2 text-[13.5px] font-medium",
          "text-slate-600",
          "rounded-lg cursor-pointer",
          "hover:bg-slate-50 hover:text-slate-900",
          "transition-colors duration-100",
        ].join(" "),

    dropdownItemDanger: isDark
      ? [
          "flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium",
          "text-red-400",
          "rounded-lg cursor-pointer",
          "hover:bg-red-500/10 hover:text-red-300",
          "transition-colors duration-100",
        ].join(" ")
      : [
          "flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium",
          "text-red-600",
          "rounded-lg cursor-pointer",
          "hover:bg-red-50 hover:text-red-700",
          "transition-colors duration-100",
        ].join(" "),

    /* ---------- Buttons ---------- */
    primaryBtn: isDark
      ? "bg-white text-black hover:bg-gray-100 text-sm font-normal px-8"
      : "bg-black text-white hover:bg-gray-800 text-sm font-normal px-8",

    outlineBtn: isDark
      ? "border-2 border-white text-white hover:bg-white hover:text-black text-sm font-normal px-8"
      : "border-2 border-gray-300 text-black hover:bg-gray-50 text-sm font-normal px-8",

    ghostActiveBtn: isDark ? "!bg-white !text-black" : "!bg-black !text-white",

    /* ---------- Misc ---------- */
    iconCircleBg: isDark ? "bg-gray-800" : "bg-gray-100",
    avatarFallbackBg: isDark
      ? "bg-gray-800 text-white"
      : "bg-gray-200 text-black",

    mobileAccordionActive: isDark
      ? "!bg-white !text-black"
      : "!bg-black !text-white",

    /* ---------- Footer / links ---------- */
    mutedLink: isDark
      ? "text-gray-400 hover:text-white transition-colors"
      : "text-gray-600 hover:text-black transition-colors",
    socialIcon: isDark
      ? "text-gray-400 hover:text-white transition-colors"
      : "text-gray-600 hover:text-black transition-colors",

    /* ---------- Nav items ---------- */
    navLinkText: isDark ? "text-white" : "text-gray-900",
    navLinkHover: isDark ? "hover:bg-white/10" : "hover:bg-black/5",

    /* ---------- Hero section ---------- */
    heroBg: isDark ? "bg-[#0c0c0c]" : "bg-white",
    heroHeading: isDark ? "text-white" : "text-[#0a0a0a]",
    heroSub: isDark ? "text-white/80" : "text-gray-500",
    heroTrust: isDark ? "text-white/80" : "text-gray-400",

    // Panel is always dark — terminal/code-editor aesthetic
    heroPanel: "bg-[#0a0a0a] border border-white/10",
    heroPanelHeader: "border-b border-white/6",
    heroPanelGrid: "bg-white/5", // grid divider color
    heroPanelLabel: "text-white/60",
    heroPanelValue: "text-white",
    heroPanelFooter: "border-t border-white/6",
    heroPanelMeta: "text-white/80",
    heroPanelSub: "text-white/80",

    heroPrimaryBtn: isDark
      ? "bg-white text-black hover:bg-gray-100"
      : "bg-black text-white hover:bg-gray-900",
    heroSecondaryBtn: isDark
      ? "border border-white/20 text-white/90 hover:border-white/45 hover:text-white bg-transparent"
      : "border border-black/20 text-black/90 hover:border-black/50 hover:text-black bg-transparent",
  };
}

/* ─────────────────────────────────────────────
   Context
───────────────────────────────────────────── */
const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  activeTheme: "light",
  toggleTheme: () => {},
  theme: buildTheme("light"),
});

/* ─────────────────────────────────────────────
   Provider
───────────────────────────────────────────── */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [activeTheme, setActiveTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const isHtmlDark = document.documentElement.classList.contains("dark");
    if (isHtmlDark) {
      setActiveTheme("dark");
    } else {
      setActiveTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = activeTheme === "dark" ? "light" : "dark";

    const applyTheme = (mode: ThemeMode) => {
      setActiveTheme(mode);
      document.documentElement.classList.remove("light", "dark");
      if (mode !== "light") {
        document.documentElement.classList.add(mode);
      }
      localStorage.setItem("theme", mode);
    };

    if (typeof document !== "undefined" && "startViewTransition" in document) {
      // @ts-ignore
      document.startViewTransition(() => applyTheme(nextMode));
    } else {
      applyTheme(nextMode);
    }
  };

  const theme = useMemo(() => buildTheme(activeTheme), [activeTheme]);

  return (
    <ThemeContext.Provider
      value={{
        isDark: activeTheme === "dark",
        activeTheme,
        toggleTheme,
        theme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/* ─────────────────────────────────────────────
   Hook
───────────────────────────────────────────── */
export function useTheme() {
  return useContext(ThemeContext);
}
