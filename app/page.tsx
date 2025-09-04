import { EnhancedHeader } from "@/components/enhanced-header";
import { ScrollProgress } from "@/components/scroll-progress";
import { BackToTop } from "@/components/back-to-top";
import { AnimatedHeroSection } from "@/components/animated-hero-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import Experience from "@/components/experience";
import OpenSourceProject from "@/components/OpenSourceProject";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <EnhancedHeader />
      <AnimatedHeroSection />
      <SkillsSection />
      <Experience />
      <ProjectsSection />
      <OpenSourceProject />
      <AboutSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </main>
  );
}
