import HeroSection from '../components/sections/HeroSection'
import AboutSection from '../components/sections/AboutSection'
import SkillsSection from '../components/sections/SkillsSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import JourneySection from '../components/sections/JourneySection'
import ResumeSection from '../components/sections/ResumeSection'
import BlogSection from '../components/sections/BlogSection'
import ContactSection from '../components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <ResumeSection />
      <BlogSection />
      <ContactSection />
    </>
  )
}
