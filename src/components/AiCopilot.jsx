import { useEffect, useRef, useState } from "react";

const STARTER_PROMPTS = [
  "MERN & PHP experience?",
  "AI & Automation skills?",
  "Show best projects",
  "Certifications?",
  "Available to hire?"
];

export default function AiCopilot({ open, onOpen, onClose, onOpenTerminal, projects = [] }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I'm Waleed's Portfolio Copilot. Ask me about his MERN, PHP/MySQL, AI & automation work, or jump to any section."
    }
  ]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
        else onOpen();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpen, onClose]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  async function askQuestion(qText) {
    const q = qText.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          projects: projects.map((p) => ({
            title: p.title,
            description: p.description,
            tech: p.tech || []
          }))
        })
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data?.answer || "Waleed is a Full-Stack Engineer (MERN, PHP/MySQL, AI & Automation). Reach him at waleedmaxeed63@gmail.com."
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Waleed builds full-stack apps with MERN, PHP & MySQL, Firebase, and AI automation. Reach him at waleedmaxeed63@gmail.com."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function jumpTo(id) {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function copyEmail() {
    navigator.clipboard?.writeText("waleedmaxeed63@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <button
        type="button"
        className="ai-fab"
        onClick={onOpen}
        aria-label="Open Ask AI Copilot"
      >
        <span className="ai-fab-dot" />
        <span>Ask AI</span>
        <kbd>⌘K</kbd>
      </button>

      {open && (
        <div
          className="cmd-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="cmd-modal" role="dialog" aria-label="AI Portfolio Copilot and Command Palette">
            <div className="cmd-head">
              <span className="cmd-badge">AI COPILOT</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") askQuestion(input);
                }}
                placeholder="Ask anything about Waleed (MERN, PHP/MySQL, AI, projects)..."
              />
              <button type="button" className="cmd-esc" onClick={onClose}>
                Esc
              </button>
            </div>

            <div className="cmd-body">
              <div className="cmd-prompts">
                {STARTER_PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="cmd-prompt-chip"
                    onClick={() => askQuestion(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="cmd-messages">
                {messages.map((m, idx) => (
                  <div key={idx} className={`cmd-msg ${m.role === "user" ? "is-user" : "is-ai"}`}>
                    <span className="cmd-msg-role">{m.role === "user" ? "You" : "Waleed AI"}</span>
                    <p>{m.text}</p>
                  </div>
                ))}
                {loading && (
                  <div className="cmd-msg is-ai">
                    <span className="cmd-msg-role">Waleed AI</span>
                    <p>Thinking…</p>
                  </div>
                )}
              </div>

              <div className="cmd-actions">
                <span className="cmd-actions-label">Quick Actions</span>
                <div className="cmd-actions-row">
                  <button type="button" onClick={() => jumpTo("projects")}>Projects</button>
                  <button type="button" onClick={() => jumpTo("skills")}>Skills</button>
                  <button type="button" onClick={() => jumpTo("contact")}>Contact</button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenTerminal();
                    }}
                  >
                    &gt;_ Terminal
                  </button>
                  <button type="button" onClick={copyEmail}>
                    {copied ? "Copied Email!" : "Copy Email"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
