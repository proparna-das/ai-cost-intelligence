import { FloatingAudioPlayer } from "@/components/home/FloatingAudioPlayer";
import { Hero } from "@/components/home/Hero";
import { FeatureCards } from "@/components/home/FeatureCards";
import { WhatItAnalyzes } from "@/components/home/WhatItAnalyzes";
import { PunchLineLoop } from "@/components/home/PunchLineLoop";
import { SupportedModels } from "@/components/home/SupportedModels";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FinalCTA } from "@/components/home/FinalCTA";
import { MadeInIndia } from "@/components/home/MadeInIndia";
import { Footer } from "@/components/home/Footer";

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <FloatingAudioPlayer />
      <FeatureCards />
      <WhatItAnalyzes />
      <PunchLineLoop />
      <SupportedModels />
      <HowItWorks />
      <FinalCTA />
      <MadeInIndia />
      <Footer />
    </main>
  );
}
