import { useState, useEffect } from "react";
import { lazy, Suspense } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WelcomeScreen from "@/components/WelcomeScreen";

// Lazy load heavy sections
const AboutSection = lazy(() => import("@/components/AboutSection"));
const SkillsSection = lazy(() => import("@/components/SkillsSection"));
const ProjectsSection = lazy(() => import("@/components/ProjectsSection"));
const HackathonSection = lazy(() => import("@/components/HackathonSection"));
const ResearchSection = lazy(() => import("@/components/ResearchSection"));
const ExperienceSection = lazy(() => import("@/components/ExperienceSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));


const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (window.location.hash === '#projects') {
      setShowWelcome(false);
    }
    setChecked(true);
  }, []);

  useEffect(() => {
    if (checked && window.location.hash === '#projects') {
      setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'auto' });
      }, 200);
    }
  }, [checked]);

  if (!checked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <Suspense fallback={<div className="h-20" />}>
        <AboutSection />
        <SkillsSection />
        <HackathonSection />
        <ProjectsSection />
        <ResearchSection />
        <ExperienceSection />
        <ContactSection />
      </Suspense>

    </div>
  );
};

export default Index;