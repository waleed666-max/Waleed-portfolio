import { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar({ onOpenAi, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    function handleNavClick(e, href) {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveSection(href.slice(1));
    setOpen(false);

    const startY = window.scrollY;
    const navbarOffset = href === "#home" ? 0 : 88;
    const targetY = Math.max(0, target.getBoundingClientRect().top + startY - navbarOffset);
    const distance = targetY - startY;
    const duration = Math.min(750, Math.max(380, Math.abs(distance) * 0.45));
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.history.replaceState(null, "", href);
      }
    }

    requestAnimationFrame(step);
  }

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
    function handleNavClick(e, href) {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveSection(href.slice(1));
    setOpen(false);

    const startY = window.scrollY;
    const navbarOffset = href === "#home" ? 0 : 88;
    const targetY = Math.max(0, target.getBoundingClientRect().top + startY - navbarOffset);
    const distance = targetY - startY;
    const duration = Math.min(750, Math.max(380, Math.abs(distance) * 0.45));
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.history.replaceState(null, "", href);
      }
    }

    requestAnimationFrame(step);
  }

  return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function handleNavClick(e, href) {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveSection(href.slice(1));
    setOpen(false);

    const startY = window.scrollY;
    const navbarOffset = href === "#home" ? 0 : 88;
    const targetY = Math.max(0, target.getBoundingClientRect().top + startY - navbarOffset);
    const distance = targetY - startY;
    const duration = Math.min(750, Math.max(380, Math.abs(distance) * 0.45));
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.history.replaceState(null, "", href);
      }
    }

    requestAnimationFrame(step);
  }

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
              onClick={(e) => handleNavClick(e, l.href)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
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
              onClick={(e) => handleNavClick(e, l.href)}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}