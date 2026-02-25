"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, X } from "lucide-react";
import { GalaxyBlackHoleBackground } from "./GalaxyBlackHoleBackground";
import { motion } from "framer-motion";

export function StoryExperienceModal({ onClose }: { onClose: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lock body scroll exactly as requested
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Audio setup
  useEffect(() => {
    audioRef.current = new Audio("/PODCAST.mp3");
    audioRef.current.preload = "auto";
    audioRef.current.volume = 0.8;

    const audio = audioRef.current;
    const onEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("ended", onEnded);

    // Auto-play requirement: "Audio auto-plays only after user clicks button"
    // Since clicking the button opens the modal, we autoplay here.
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((e) => console.log("Autoplay blocked", e));

    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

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

  const handleClose = () => {
    // Parent components should wrap this in AnimatePresence
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-[#020104] overflow-hidden"
    >
      {/* Background WebGL Black Hole with 200ms delayed fade in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <GalaxyBlackHoleBackground />
      </motion.div>

      {/* Minimal Close Button */}
      <button
        onClick={handleClose}
        className="absolute top-8 right-8 z-50 p-3 text-white/50 hover:text-white transition-colors outline-none"
        aria-label="Close experience"
      >
        <X className="w-8 h-8 stroke-[1.5]" />
      </button>

      {/* Audio Player Container - Bottom Right */}
      <div className="absolute bottom-8 right-8 z-50">
        <button
          onClick={togglePlay}
          className="relative w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:text-white hover:bg-white/20 hover:border-white/30 hover:scale-105 active:scale-95 transition-all outline-none shadow-2xl"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-1" />
          )}
        </button>
      </div>
    </motion.div>
  );
}
