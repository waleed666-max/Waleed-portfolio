import { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" }
];

const THEMES = [
  { id: "violet", label: "Nebula Violet" },
  { id: "cyan", label: "Cyber Cyan" },
  { id: "gold", label: "Solar Gold" }
];

export default function Navbar({ onOpenAi, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem("space-theme");
    const idx = THEMES.findIndex((t) => t.id === saved);
    return idx >= 0 ? idx : 0;
  });

  useEffect(() => {
    const theme = THEMES[themeIndex];
    if (theme.id === "violet") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme.id;
    }
    localStorage.setItem("space-theme", theme.id);
  }, [themeIndex]);

  function cycleTheme() {
    setThemeIndex((i) => (i + 1) % THEMES.length);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    let ticking = false;

    function updateActive() {
      ticking = false;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 24) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      const offset = 150;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    }

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`navbar-float ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#home" className="nav-logo">
          Waleed<span>.dev</span>
        </a>

        <nav className="nav-links-desktop">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={activeSection === l.href.slice(1) ? "active" : ""}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`theme-orb orb-${THEMES[themeIndex].id}`}
            onClick={cycleTheme}
            title={`Theme: ${THEMES[themeIndex].label} (click to switch)`}
            aria-label={`Switch theme (current: ${THEMES[themeIndex].label})`}
          />
          <button
            type="button"
            className="nav-action-pill"
            onClick={onOpenTerminal}
            title="Open Developer Terminal"
            aria-label="Open Developer Terminal"
          >
            &gt;_
          </button>
          <button
            type="button"
            className="nav-action-pill nav-action-ai"
            onClick={onOpenAi}
            title="Open AI Copilot (Ctrl/Cmd + K)"
            aria-label="Open AI Copilot"
          >
            ⌘K
          </button>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-links-mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={activeSection === l.href.slice(1) ? "active" : ""}
              onClick={() => {
                setActiveSection(l.href.slice(1));
                setOpen(false);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}