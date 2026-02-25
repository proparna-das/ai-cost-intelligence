import { Footer } from "@/components/home/Footer";
import { AboutContent } from "@/components/about/AboutContent";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <div>
        <AboutContent />
      </div>
      <Footer />
    </main>
  );
}
