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
import SpotlightEffect from "./components/SpotlightEffect";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [aiOpen, setAiOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [prefillInquiry, setPrefillInquiry] = useState(null);

  const handleProjectsLoaded = useCallback((list) => {
    setProjects(list);
  }, []);

  const handleBuyProject = useCallback((project) => {
    const title = project?.title || "E-Commerce Store";
    setPrefillInquiry({
      seq: Date.now(),
      text: `Hi Waleed, I'm interested in buying "${title}". Please share pricing, demo access, and setup details.`
    });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <Starfield />
      <SpotlightEffect />
      <Navbar
        onOpenAi={() => setAiOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <Hero onOpenAi={() => setAiOpen(true)} />
      <About />
      <Projects onProjectsLoaded={handleProjectsLoaded} onBuyProject={handleBuyProject} />
      <Skills />
      <Certifications />
      <Contact prefillInquiry={prefillInquiry} />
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