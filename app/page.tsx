import Navbar from "./components/Navbar";
import About from "./components/About";
import SkillsSection from "./components/SkillsSection";
import Profiles from "./components/Profiles";
import Certification from "./components/Certification";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import { getCertifications } from "./data/getCertifications";

export default async function Home() {
  const certifications = await getCertifications();
  return (
    <>
      <Navbar />
      <main className="pt-32 flex flex-col items-center justify-center min-h-screen text-center">
        <About />
        <Profiles />
        <SkillsSection certifications={certifications} />
        <Certification certifications={certifications} />
        <Projects />
        <Experience />
      </main>
    </>
  );
}
