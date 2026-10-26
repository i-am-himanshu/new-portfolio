import { SiteHeader } from "@/components/site-header";
import HeroSection from "@/components/hero-section";
import ExperienceSection from "@/components/experience-section";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 sm:px-10 md:py-12">
        <HeroSection />
        <ExperienceSection />
      </main>
    </div>
  );
}
