import { useCallback, useState } from "react";
import Starfield from "./components/Starfield";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AiCopilot from "./components/AiCopilot";
import TerminalModal from "./components/TerminalModal";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [aiOpen, setAiOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const handleProjectsLoaded = useCallback((list) => {
    setProjects(list);
  }, []);

  return (
    <>
      <Starfield />
      <Navbar
        onOpenAi={() => setAiOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <Hero onOpenAi={() => setAiOpen(true)} />
      <About />
      <Projects onProjectsLoaded={handleProjectsLoaded} />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
      <AiCopilot
        open={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        projects={projects}
      />
      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        projects={projects}
      />
    </>
  );
}