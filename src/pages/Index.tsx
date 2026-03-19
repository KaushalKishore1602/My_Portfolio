import { useState } from "react";
import Navbar from "@/components/Navbar";
import DataScienceBackground from "@/components/DataScienceBackground";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import InternshipSection from "@/components/InternshipSection";
import CertificationsSection from "@/components/CertificationsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [activeSection, setActiveSection] = useState("Home");

  const renderSection = () => {
    switch (activeSection) {
      case "Home": return <HeroSection setActiveSection={setActiveSection} />;
      case "About": return <AboutSection />;
      case "Skills": return <SkillsSection />;
      case "Projects": return <ProjectsSection />;
      case "Internship Training": return <InternshipSection />;
      case "Certifications": return <CertificationsSection />;
      case "Achievements": return <AchievementsSection />;
      case "Education": return <EducationSection />;
      case "Contact": return <ContactSection />;
      default: return <HeroSection setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <DataScienceBackground />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="pt-16">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
