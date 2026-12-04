import AboutSection from "@/components/homepage/about";
import ContactSection from "@/components/homepage/contact";
import Education from "@/components/homepage/education";
import HeroSection from "@/components/homepage/hero-section";
import Projects from "@/components/homepage/projects";
import Skills from "@/components/homepage/skills";

function HomePage() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <Skills />
      <Projects />
      <Education />
      <ContactSection />
    </div>
  );
}

export default HomePage;
