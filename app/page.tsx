import Navbar from "../src/components/layout/Navbar";
import Hero from "../src/components/sections/Hero";
import About from "../src/components/sections/About";
import Education from "../src/components/sections/Education";
import Skills from "../src/components/sections/Skills";
import Projects from "../src/components/sections/Projects";
import Experience from "../src/components/sections/Experience";
import Certificates from "../src/components/sections/Certificates";
import Contact from "../src/components/sections/Contact";
import Footer from "../src/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col bg-[#F8FAFF] pt-[72px] font-sans text-[#17233F] transition-colors duration-200 dark:bg-[#081124] dark:text-[#F1F5FF]">
        <main className="flex w-full flex-1 flex-col">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Experience />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
