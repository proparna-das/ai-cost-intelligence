"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Headphones } from "lucide-react";
import { StoryExperienceModal } from "./StoryExperienceModal";

export function FloatingAudioPlayer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
        {/* We keep the wrapper around AnimatePresence in case we want to hide button when modal opens */}
        <AnimatePresence mode="wait">
          {!isModalOpen && (
            <motion.div
              key="launcher"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-3 bg-primary text-primary-foreground px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-primary/20 backdrop-blur-md"
              >
                <Headphones className="w-5 h-5" />
                <span className="font-semibold text-sm tracking-wide">
                  Experience Our Story
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <StoryExperienceModal onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
