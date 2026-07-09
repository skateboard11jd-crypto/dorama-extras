import { createFileRoute } from "@tanstack/react-router";
import { MouseGlow } from "@/components/landing/MouseGlow";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

/**
 * Nova — landing page.
 * Order matches the marketing narrative: hook → value → mechanics →
 * proof → objections → conversion → nav.
 */
function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <MouseGlow />
      <Navbar />
      <main className="relative">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
