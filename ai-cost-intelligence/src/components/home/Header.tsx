"use client";
import { useEffect, useRef, useState } from "react";
import {
  BrainCircuit,
  ChevronDown,
  ExternalLink,
  Menu,
  Sun,
  Moon,
  User,
  LayoutDashboard,
  BookmarkCheck,
  BarChart3,
  Settings,
  LogOut,
  Cpu,
  Layers,
  Database,
  Calculator,
  Binary,
  Zap,
  HelpCircle,
  Globe,
} from "lucide-react";
import gsap from "gsap";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { useTheme } from "@/context/ThemeContext";
import type { AppTheme } from "@/context/ThemeContext";
import { useCurrency, currencies } from "@/context/CurrencyContext";
import { WorkflowModal } from "@/components/home/WorkflowModal";

/* ── Static data ──────────────────────────────────────────────────── */
const modelsItems = [
  { label: "All Models", href: "/models", icon: Cpu },
  { label: "Pricing Sources", href: "/models/pricing-sources", icon: Database },
  { label: "Context Limits", href: "/models/context-limits", icon: Layers },
];

const docsItems = [
  {
    label: "How Cost Is Calculated",
    href: "/docs/cost-calculation",
    icon: Calculator,
  },
  { label: "Tokenization Method", href: "/docs/tokenization", icon: Binary },
  { label: "Prompt Analysis Method", href: "/docs/prompt-analysis", icon: Zap },
  { label: "FAQ", href: "/docs/faq", icon: HelpCircle },
];

const profileItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Saved Prompts", href: "/saved-prompts", icon: BookmarkCheck },
  { label: "Usage", href: "/usage", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

/* ── Hover Dropdown ───────────────────────────────────────────────── */
interface HoverDropdownProps {
  label: string;
  items: { label: string; href: string; icon: any }[];
  width?: string;
  theme: AppTheme;
}

function HoverDropdown({
  label,
  items,
  width = "w-52",
  theme,
}: HoverDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const onEnter = () => {
    clearTimeout(leaveTimer.current);
    setIsOpen(true);
  };

  const onLeave = () => {
    leaveTimer.current = setTimeout(() => setIsOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {/* Trigger */}
      <button
        className={`
          flex items-center gap-1.5 px-3 h-9 rounded-md text-sm font-medium
          transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer
          ${theme.navLinkText} ${theme.navLinkHover}
        `}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Panel — animates in/out with scale + opacity + translate */}
      <div
        className={`
          absolute top-[calc(100%+10px)] left-0 z-50 ${width}
          ${theme.dropdownPanel}
          transform-gpu transition-all duration-200 ease-out origin-top
          ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 -translate-y-2 scale-95  pointer-events-none"
          }
        `}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2.5 ${theme.dropdownItem}`}
          >
            <item.icon className="w-4 h-4 opacity-70" />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function HoverPanel({
  trigger,
  children,
  width = "w-52",
  align = "left",
  theme,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  width?: string;
  align?: "left" | "right";
  theme: AppTheme;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const onEnter = () => {
    clearTimeout(leaveTimer.current);
    setIsOpen(true);
  };

  const onLeave = () => {
    leaveTimer.current = setTimeout(() => setIsOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {trigger}
      <div
        className={`
          absolute top-[calc(100%+10px)] z-50 ${width}
          ${align === "right" ? "right-0" : "left-0"}
          ${theme.dropdownPanel}
          transform-gpu transition-all duration-200 ease-out origin-top
          ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}

/* ── Plain nav link (no dropdown) ────────────────────────────────── */
function NavLink({
  href,
  children,
  external,
  theme,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  theme: AppTheme;
}) {
  const cls = `
    flex items-center gap-1.5 px-3 h-9 rounded-md text-sm font-medium
    transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer
    ${theme.navLinkText} ${theme.navLinkHover}
  `;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/* ── Header ───────────────────────────────────────────────────────── */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);
  const [mobileModelsOpen, setMobileModelsOpen] = useState(false);
  const [mobileDocsOpen, setMobileDocsOpen] = useState(false);
  const { selectedCurrency, setSelectedCurrency } = useCurrency();
  const { isDark, toggleTheme, theme } = useTheme();
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const isReady = status !== "loading";
  const user = session?.user;
  const displayName = user?.name || "Account";
  const displayEmail = user?.email || "No email";
  const headerActionMotion = "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";

  useEffect(() => {
    if (!headerRef.current || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    gsap.fromTo(
      headerRef.current,
      { y: -24, opacity: 0 },
      {
        duration: 0.55,
        y: 0,
        opacity: 1,
        ease: "power2.out",
        clearProps: "transform,opacity",
      },
    );
  }, []);

  return (
    <header
      ref={headerRef}
      className={`z-50 border-b transition-all duration-300 ${theme.headerBg} ${theme.borderMuted}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group cursor-pointer shrink-0"
        >
          <div
            className={`flex items-center justify-center w-8 h-8 ${theme.logoBg}`}
          >
            <BrainCircuit className="w-4 h-4" />
          </div>
          <span
            className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}
          >
            cost-intel.ai
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden lg:flex items-center gap-0.5">
          <NavLink href="/analyze" theme={theme}>
            Analyze
          </NavLink>
          <NavLink href="/compare" theme={theme}>
            Compare
          </NavLink>
          <NavLink href="/about" theme={theme}>
            About
          </NavLink>

          <HoverDropdown
            label="Models"
            items={modelsItems}
            width="w-52"
            theme={theme}
          />
          <HoverDropdown
            label="Docs"
            items={docsItems}
            width="w-60"
            theme={theme}
          />
        </nav>

        {/* ── Desktop Right ── */}
        <div className="hidden lg:flex items-center gap-1">
          {/* <NavLink href="/changelog" theme={theme}>
            Changelog
          </NavLink>
          <NavLink href="https://github.com" external theme={theme}>
            GitHub <ExternalLink className="w-3 h-3" />
          </NavLink> */}

          {/* Currency Rate Indicator */}
          {selectedCurrency.code !== "USD" && (
            <div
              className={`hidden xl:flex items-center px-3 font-mono text-[10px] tracking-wider uppercase opacity-80 ${theme.textPrimary}`}
            >
              1 USD = {selectedCurrency.rate.toFixed(2)} {selectedCurrency.code}
            </div>
          )}

          {/* Currency Selector */}
          <HoverPanel
            align="right"
            width="w-48"
            theme={theme}
            trigger={
              <button
                type="button"
                className={`h-9 flex items-center gap-2 px-3 font-medium rounded-md text-sm ${headerActionMotion} ${theme.navLinkText} ${theme.navLinkHover}`}
                suppressHydrationWarning
              >
                <Globe className="w-3.5 h-3.5 opacity-60" />
                <span>{selectedCurrency.code}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>
            }
          >
            {currencies.map((c) => (
              <button
                key={c.code}
                type="button"
                className={`w-full flex items-center justify-between ${theme.dropdownItem}`}
                onClick={() => setSelectedCurrency(c)}
              >
                <span>{c.label}</span>
                {selectedCurrency.code === c.code && (
                  <div className="w-1 h-1 rounded-full bg-current" />
                )}
              </button>
            ))}
          </HoverPanel>

          <div className={`h-6 w-px mx-1 ${theme.separatorMuted}`} />
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-9 h-9 ${theme.borderPrimary} ${theme.textPrimary} ${theme.navLinkHover}`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>

          {/* Separator */}
          <div className={`h-6 w-px mx-1 ${theme.separatorMuted}`} />

          {/* Auth */}
          {!isReady ? (
            <div className="h-9 w-24 rounded-lg bg-muted/50" />
          ) : !isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" className={`px-3 h-9 text-sm font-medium ${headerActionMotion} ${theme.navLinkText} ${theme.navLinkHover}`}>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button asChild variant="primary" className={`h-9 px-4 ${headerActionMotion}`}>
                <Link href="/auth/register">Sign Up</Link>
              </Button>
            </div>
          ) : (
            /* Profile dropdown — click is fine here */
            <HoverPanel
              align="right"
              width="w-56"
              theme={theme}
              trigger={
                <button
                  type="button"
                  className={`gap-2 px-3 py-1.5 border rounded-xl h-9 inline-flex items-center ${headerActionMotion} ${theme.borderMuted} ${theme.textPrimary}`}
                  suppressHydrationWarning
                >
                  <Avatar className={`w-6 h-6 border ${theme.borderPrimary}`}>
                    <AvatarFallback
                      className={`text-xs ${theme.avatarFallbackBg}`}
                    >
                      <User className="w-3.5 h-3.5" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{displayName}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              }
            >
              <div
                className={`px-3 py-3 border-b ${theme.borderMuted} ${theme.userInfoBg}`}
              >
                <p className={`text-sm font-bold ${theme.textPrimary}`}>
                  {displayName}
                </p>
                <p className={`text-xs ${theme.textMuted}`}>{displayEmail}</p>
              </div>
              {profileItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 ${theme.dropdownItem}`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
              <div className={`my-1 h-px ${theme.separatorMuted}`} />
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className={`w-full text-left ${theme.dropdownItemDanger}`}
              >
                <span className="flex items-center gap-2.5">
                  <LogOut className="w-4 h-4" />
                  Logout
                </span>
              </button>
            </HoverPanel>
          )}
        </div>

        {/* ── Mobile: Sheet ── */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              aria-label="Open menu"
              suppressHydrationWarning
              className={`lg:hidden w-9 h-9 ${theme.borderPrimary} ${theme.textPrimary} ${theme.navLinkHover}`}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className={`w-[300px] ${theme.headerBg} border-l-2 ${theme.borderPrimary} p-0`}
            showCloseButton
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

            {/* Mobile header */}
            <div className="flex items-center gap-2.5 px-6 pt-6 pb-4">
              <div
                className={`flex items-center justify-center w-8 h-8 ${theme.logoBg}`}
              >
                <BrainCircuit className="w-4 h-4" />
              </div>
              <span
                className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}
              >
                cost-intel.ai
              </span>
            </div>

            <div className={`h-[2px] ${theme.separatorPrimary}`} />

            <div className="flex flex-col px-4 py-4 gap-1">
              <SheetClose asChild>
                <Link
                  href="/analyze"
                  className={`flex items-center px-3 h-9 rounded-md text-sm font-medium transition-colors ${theme.navLinkText} ${theme.navLinkHover}`}
                >
                  Analyze
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  href="/compare"
                  className={`flex items-center px-3 h-9 rounded-md text-sm font-medium transition-colors ${theme.navLinkText} ${theme.navLinkHover}`}
                >
                  Compare
                </Link>
              </SheetClose>

              {/* Models accordion */}
              <div>
                <Button
                  variant="ghost"
                  className={`
                    w-full flex items-center justify-between px-3 h-9 text-sm font-medium
                    ${theme.navLinkText}
                    ${mobileModelsOpen ? theme.mobileAccordionActive : theme.navLinkHover}
                  `}
                  onClick={() => setMobileModelsOpen((v) => !v)}
                >
                  Models
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      mobileModelsOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileModelsOpen
                      ? "max-h-48 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`ml-4 mt-1 border-l-2 ${theme.borderPrimary}`}
                  >
                    {modelsItems.map((item) => (
                      <SheetClose key={item.href} asChild>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 ${theme.textSecondary}`}
                        >
                          <item.icon className="w-4 h-4 opacity-60" />
                          {item.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </div>

              {/* Docs accordion */}
              <div>
                <Button
                  variant="ghost"
                  className={`
                    w-full flex items-center justify-between px-3 h-9 text-sm font-medium
                    ${theme.navLinkText}
                    ${mobileDocsOpen ? theme.mobileAccordionActive : theme.navLinkHover}
                  `}
                  onClick={() => setMobileDocsOpen((v) => !v)}
                >
                  Docs
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      mobileDocsOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileDocsOpen
                      ? "max-h-64 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`ml-4 mt-1 border-l-2 ${theme.borderPrimary}`}
                  >
                    {docsItems.map((item) => (
                      <SheetClose key={item.href} asChild>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 ${theme.textSecondary}`}
                        >
                          <item.icon className="w-4 h-4 opacity-60" />
                          {item.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`my-2 h-px ${theme.separatorMuted}`} />

              <SheetClose asChild>
                <Link
                  href="/changelog"
                  className={`flex items-center px-3 h-9 rounded-md text-sm font-medium transition-colors ${theme.navLinkText} ${theme.navLinkHover}`}
                >
                  Changelog
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 px-3 h-9 rounded-md text-sm font-medium transition-colors ${theme.navLinkText} ${theme.navLinkHover}`}
                >
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
              </SheetClose>

              <div className={`my-2 h-px ${theme.separatorMuted}`} />

              <div className="px-3 py-2">
                <WorkflowModal />
              </div>

              <div className={`my-2 h-px ${theme.separatorMuted}`} />
              <div className="px-3 py-1">
                <p
                  className={`text-[10px] font-mono tracking-widest uppercase mb-2 opacity-70 ${theme.textPrimary}`}
                >
                  Currency
                </p>
                <div className="flex flex-wrap gap-2">
                  {currencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setSelectedCurrency(c)}
                      className={`
                        px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                        ${
                          selectedCurrency.code === c.code
                            ? `${theme.borderPrimary} ${theme.textPrimary} bg-white/5`
                            : `${theme.borderMuted} ${theme.textMuted} hover:border-white/20`
                        }
                      `}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
                {selectedCurrency.code !== "USD" && (
                  <p
                    className={`mt-3 font-mono text-[9px] tracking-wider uppercase opacity-70 ${theme.textPrimary}`}
                  >
                    Rate: 1 USD = {selectedCurrency.rate.toFixed(2)}{" "}
                    {selectedCurrency.code}
                  </p>
                )}
              </div>

              {/* Theme toggle */}
              <Button
                variant="ghost"
                onClick={toggleTheme}
                className={`w-full justify-start gap-2 px-3 h-9 text-sm font-medium ${theme.navLinkText} ${theme.navLinkHover}`}
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                {isDark ? "Light Mode" : "Dark Mode"}
              </Button>

              <div className={`my-2 h-px ${theme.separatorMuted}`} />

              {/* Auth */}
              {!isReady ? (
                <div className="h-9 w-full rounded-lg bg-muted/50" />
              ) : !isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <SheetClose asChild>
                    <Button asChild variant="ghost" className={`justify-start px-3 h-9 text-sm font-medium ${theme.navLinkText} ${theme.navLinkHover}`}>
                      <Link href="/auth/login">Login</Link>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild variant="primary" className="w-full h-9">
                      <Link href="/auth/register">Sign Up</Link>
                    </Button>
                  </SheetClose>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3 px-4 py-3">
                    <Avatar
                      className={`w-8 h-8 border-2 ${theme.borderPrimary}`}
                    >
                      <AvatarFallback className={theme.avatarFallbackBg}>
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className={`text-sm font-bold ${theme.textPrimary}`}>
                        {displayName}
                      </p>
                      <p className={`text-xs ${theme.textMuted}`}>
                        {displayEmail}
                      </p>
                    </div>
                  </div>

                  {profileItems.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2.5 px-3 h-9 rounded-md text-sm font-medium transition-colors ${theme.navLinkText} ${theme.navLinkHover}`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}

                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className={`w-full justify-start gap-2.5 px-3 h-9 text-sm font-medium ${theme.textDanger} hover:bg-red-600 hover:text-white`}
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </Button>
                  </SheetClose>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
