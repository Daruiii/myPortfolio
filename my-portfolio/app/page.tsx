import { Header } from "@/app/_components/Header";
import { Footer } from "@/app/_components/Footer";
import { Hero } from "@/app/_components/Hero";
import { Projects } from "@/app/_components/Projects";
import { EducationAndExperiences } from "@/app/_components/EducationAndExperiences";
import { Skills } from "@/app/_components/Skills";
import { AboutMe } from "@/app/_components/AboutMe";
import { ChapterBreak } from "@/app/_components/Section";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ChapterBreak />
      <Projects />
      <ChapterBreak />
      <EducationAndExperiences />
      <ChapterBreak />
      <Skills />
      <ChapterBreak />
      <AboutMe />
      <ChapterBreak />
      <Footer />
    </main>
  );
}
