import "./globals.css";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { SessionAuthProvider } from "@/context/SessionAuthProvider";
import { Header } from "@/components/home/Header";
import type { Metadata } from "next";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zypro — AI Cost Intelligence",
  description:
    "Analyze, compare, and optimize AI model costs with Zypro. Real-time pricing, tokenization insights, and prompt analysis in one place.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

/**
 * Inline script injected into <head> BEFORE React hydrates.
 *
 * It reads localStorage["theme"] (and falls back to OS preference),
 * then immediately adds/removes the "dark" class on <html>.
 *
 * Because this runs synchronously before the first paint:
 *   - No flash of wrong theme (FOUT)
 *   - By the time ThemeProvider's useState() runs on the client,
 *     document.documentElement already has the correct class,
 *     so the initial render matches SSR → no Radix ID hydration mismatch.
 */
const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e) {}
})();
`.trim();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply dark class before first paint — eliminates FOUT and hydration mismatch */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans bg-background text-foreground antialiased relative min-h-screen">
        <CurrencyProvider>
          <ThemeProvider>
            <SessionAuthProvider>
              <Header />
              {children}
            </SessionAuthProvider>
          </ThemeProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
