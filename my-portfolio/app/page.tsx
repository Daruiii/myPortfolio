import { Header } from "@/app/_components/Header";
import { Footer } from "@/app/_components/Footer";
import { Spacing } from "@/app/_components/Spacing";
import { Hero } from "@/app/_components/Hero";
import { EducationAndExperiences } from "@/app/_components/EducationAndExperiences";
import { Projects } from "@/app/_components/Projects";
import { Skills } from "@/app/_components/Skills";
import { AboutMe } from "@/app/_components/AboutMe";

export default function Home() {
  return (
    <main>
      <Header />
      <div id="hero" />
      <Spacing size="sm" />
      <Hero />
      <div id="projects" />
      <Spacing size="md" />
      <Projects />
      <div id="experience" />
      <Spacing size="md" />
      <EducationAndExperiences />
      <div id="engineering" />
      <Spacing size="md" />
      <AboutMe />
      <div id="skills" />
      <Spacing size="md" />
      <Skills />
      <Footer />
    </main>
  );
}
