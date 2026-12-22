import { useEffect, useRef, useState } from "react";

const QUICK_CMDS = ["whoami", "skills", "projects", "certs", "contact", "clear"];

export default function TerminalModal({ open, onClose, projects = [] }) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([
    { type: "sys", text: "WaleedOS v2027.1 — Interactive Developer Terminal" },
    { type: "muted", text: "Type 'help' or click a command below. Press Esc to exit." }
  ]);
  const inputRef = useRef(null);
  const outRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (outRef.current) {
      outRef.current.scrollTop = outRef.current.scrollHeight;
    }
  }, [lines]);

  if (!open) return null;

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }

    let reply = `Command not found: '${cmd}'. Try 'help'.`;
    if (cmd === "help") {
      reply = "Available: whoami | skills | projects | certs | contact | clear | exit";
    } else if (cmd === "whoami") {
      reply =
        "Waleed Akhtar — Full-Stack Software Engineer (Pakistan). Building with MERN Stack, PHP & MySQL, Firebase, and AI/Automation workflows.";
    } else if (cmd === "skills") {
      reply =
        "Frontend: React 19, JS (ES6+), HTML/CSS, Bootstrap | Backend: Node.js, Express, PHP, JWT | DB: MongoDB, MySQL, Firestore | AI: Prompt Design, Workflow Automation, Webhooks";
    } else if (cmd === "projects") {
      reply =
        projects.length > 0
          ? projects.map((p, i) => `[${i + 1}] ${p.title} (${(p.tech || []).join(", ")})`).join("  •  ")
          : "Projects are loading from Firestore — check the Projects section!";
    } else if (cmd === "certs") {
      reply =
        "Meta Front-End Developer (Nov 2025) | NAVTTC Web Development (Sep–Nov 2025) | Google Chrome DevTools User (Jan 2026)";
    } else if (cmd === "contact") {
      reply = "Email: waleedmaxeed63@gmail.com | GitHub: github.com/waleed666-max";
    }

    setLines((prev) => [
      ...prev,
      { type: "cmd", text: cmd },
      { type: "out", text: reply }
    ]);
  }

  return (
    <div
      className="cmd-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="term-modal" role="dialog" aria-label="Developer Terminal">
        <div className="term-head">
          <div className="term-dots">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
            <span className="term-title">waleed@portfolio:~</span>
          </div>
          <button type="button" className="cmd-esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="term-output" ref={outRef}>
          {lines.map((l, i) => (
            <div key={i} className={`term-line term-${l.type}`}>
              {l.type === "cmd" ? (
                <>
                  <span className="term-prompt">waleed@2027:~$</span> {l.text}
                </>
              ) : (
                l.text
              )}
            </div>
          ))}
        </div>

        <div className="term-input-row">
          <span className="term-prompt">waleed@2027:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                runCommand(input);
                setInput("");
              }
            }}
            placeholder="Type a command (e.g. skills, projects)..."
          />
        </div>

        <div className="term-chips">
          {QUICK_CMDS.map((c) => (
            <button key={c} type="button" onClick={() => runCommand(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
