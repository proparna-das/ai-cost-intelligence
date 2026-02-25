"use client";
import { useTheme } from "@/context/ThemeContext";

export const PunchLineLoop = () => {
  const { isDark } = useTheme();
  const words = ["EVERY ", "TOKEN ", "HAS ", "A ", "COST."];

  return (
    <section
      className={`w-full h-[100px] sm:h-[150px] border-y overflow-hidden flex items-center justify-center relative z-20 ${
        isDark ? "bg-[#0c0c0c] border-white/10" : "bg-white border-black/10"
      }`}
    >
      <style>{`
        @keyframes reveal-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          12% { opacity: 1; transform: translateY(0); }
          88% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(0); }
        }

        @keyframes shimmer-sweep-pass {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .phrase-container {
          display: flex;
          gap: 2em;
          align-items: center;
          justify-content: center;
        }

        .word-reveal-wrapper {
          display: inline-block;
          opacity: 0;
          animation: reveal-fade-up 8s infinite ease-in-out;
        }

        .shimmer-text-inner {
          font-family: inherit;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          font-size: 2rem; /* Mobile default */
          
          /* Colors */
          color: ${isDark ? "white" : "black"};
          
          /* Shimmer Effect */
          background: linear-gradient(
            to right,
            ${isDark ? "#666" : "#aaa"} 20%,
            ${isDark ? "#eee" : "#111"} 40%,
            ${isDark ? "#fff" : "#000"} 50%,
            ${isDark ? "#eee" : "#111"} 60%,
            ${isDark ? "#666" : "#aaa"} 80%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          
          animation: shimmer-sweep-pass 4s infinite linear;
        }

        @media (min-width: 640px) {
          .shimmer-text-inner {
            font-size: 3.6rem;
          }
        }
      `}</style>

      <div className="phrase-container">
        {words.map((word, i) => (
          <div
            key={i}
            className="word-reveal-wrapper"
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <span className="shimmer-text-inner">{word}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
