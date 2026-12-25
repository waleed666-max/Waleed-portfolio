import { useEffect, useRef, useState } from "react";

const QUICK_PROMPTS = [
  "MERN & PHP skills?",
  "AI & Automation?",
  "Show projects",
  "Certifications?",
  "Available to hire?"
];

const INITIAL_MESSAGE = {
  role: "ai",
  text:
    "⚡ Welcome! I am Waleed Core AI (v2.7), Waleed Akhtar's portfolio assistant.\n\n" +
    "• Full-Stack Mastery: MERN Stack (React, Node, Express, MongoDB) & PHP / MySQL\n" +
    "• 2027 Edge: AI Integration, Prompt Workflows & Task Automation\n" +
    "• Verified Credentials: Meta Front-End, NAVTTC & Google DevTools\n\n" +
    "Select a quick topic below or ask me anything directly:"
};

function hasWord(text, words) {
  return words.some((w) => new RegExp(`\\b${w}\\b`, "i").test(text));
}

function findMentionedProject(q, projects = []) {
  const lower = q.toLowerCase();
  return projects.find((p) => {
    const title = (p.title || "").toLowerCase().trim();
    if (!title) return false;
    if (lower.includes(title)) return true;
    const words = title.split(/\s+/).filter((w) => w.length >= 4);
    return words.some((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower));
  });
}

function isRomanUrdu(text) {
  return /\b(kaisy|kaise|kesy|kaisa|kaisi|kesa|kesi|kya|kia|kiya|kon|kaun|mujhy|mujhe|mjhe|chaye|chahiye|batao|btao|btado|banwana|karwana|miljeye|miljayega|mil|haan|han|jee|shukriya|theek|thik|acha|haal|hall|hal|hum|tum|aap|mera|meri|apna|kuch|nahi|nhi|karo|bhai|yaar|yar|assalam|asslam|asalam|salam|aoa|he|hain)\b/i.test(
    text
  );
}

function localAnswer(question, projects = []) {
  const q = (question || "").trim().toLowerCase();
  const roman = isRomanUrdu(q);
  const matched = findMentionedProject(q, projects);
  if (matched) {
    const tech = (matched.tech || []).join(", ");
    return [
      `📌 ${matched.title}`,
      matched.description ? `\n${matched.description}` : "",
      tech ? `\n• Tech Stack: ${tech}` : "",
      matched.architecture ? `• Architecture: ${matched.architecture}` : "",
      matched.impact ? `• Impact: ${matched.impact}` : ""
    ].filter(Boolean).join("\n");
  }
  if (/assalam|asslam|asalam|\bsalam\b|\baoa\b|walaikum/i.test(q)) {
    return roman
      ? "Walaikum Assalam! Main bilkul theek hoon. Batayein main aapki kya madad kar sakta hoon?"
      : "Walaikum Assalam! Welcome to Waleed's portfolio — how can I help you today?";
  }
  if (/kaisy ho|kaise ho|kesy ho|kya haal|kiya hall|kiya hal|kya hal|kia haal|kia hall|how are you|how r u/i.test(q)) {
    return roman
      ? "Main bilkul theek hoon, shukriya! Aap batayein, kis cheez mein help chahiye?"
      : "I'm doing great, thanks for asking! How can I help you today?";
  }
  if (/waleed kaisa|kaisa hai waleed|kaisa ha waleed|how is waleed/i.test(q)) {
    return roman
      ? "Waleed bilkul theek hain aur naye projects aur full-stack roles ke liye available hain!"
      : "Waleed is doing great and is actively open to new full-stack projects and engineering roles!";
  }
  if (
    /want a project|need a project|want to build|need a website|need an app|project chaye|project chahiye|project banwana|mil jaye|mil jayega|miljeye/i.test(q) ||
    (hasWord(q, ["want", "need", "chaye", "chahiye", "banwana", "karwana"]) &&
      hasWord(q, ["project", "website", "app", "webapp", "site", "saas", "dashboard"]))
  ) {
    return roman
      ? "Jee bilkul, mil jayega! Waleed custom websites, MERN & PHP/MySQL apps, dashboards aur AI automation banate hain.\n\n• Contact form mein details bhejein ya email karein: waleedmaxeed63@gmail.com"
      : "Yes, definitely! Waleed builds custom websites, MERN & PHP/MySQL apps, dashboards, and AI automation.\n\n• Share your requirements in the Contact form below\n• Or email: waleedmaxeed63@gmail.com";
  }
  if (hasWord(q, ["jee", "ji", "haan", "han", "yes", "ok", "okay", "acha", "theek"]) && q.split(/\s+/).length <= 3) {
    return roman
      ? "Theek hai! Apna sawal ya project idea share karein, ya waleedmaxeed63@gmail.com par rabta karein."
      : "Sounds good! Feel free to share your question or project details, or email waleedmaxeed63@gmail.com.";
  }
  if (hasWord(q, ["hi", "hello", "hey"])) {
    return "Hello! Welcome to Waleed's portfolio. Ask me about his MERN, PHP/MySQL, AI & Automation work, projects, or hiring availability!";
  }
  if (hasWord(q, ["hire", "available", "availability", "job", "freelance", "work", "open", "remote", "rate", "price"])) {
    return "Yes, Waleed is open to full-time, remote, and freelance opportunities!\n\n• Email: waleedmaxeed63@gmail.com\n• Focus: Full-Stack (MERN / PHP) & AI Automation.";
  }
  if (hasWord(q, ["php", "mysql", "sql"])) {
    return "Yes! Alongside MERN, Waleed builds full-stack apps with PHP & MySQL — relational schemas, server-side logic, auth, and CRUD systems.";
  }
  if (hasWord(q, ["ai", "automation", "automate", "llm", "chatbot", "workflow"])) {
    return "Waleed integrates AI APIs, prompt workflows, webhooks, and task automation into modern web applications.";
  }
  if (hasWord(q, ["mern", "react", "node", "express", "mongodb", "firebase", "skills", "stack"])) {
    return "Core Stack:\n• Frontend: React 19, JS (ES6+), HTML/CSS, Bootstrap\n• Backend: Node.js, Express, PHP, REST APIs, JWT\n• DB: MongoDB, MySQL, Firestore.";
  }
  if (hasWord(q, ["project", "projects", "work", "demo"])) {
    const names = projects.slice(0, 5).map((p) => `• ${p.title}`).join("\n");
    return names
      ? `Live projects on this portfolio:\n${names}\n\nAsk about any project by name or click its card in Projects!`
      : "Scroll to the Projects section and click any card to view its Architecture & Case Study.";
  }
  if (hasWord(q, ["cert", "certs", "certification", "certifications", "meta", "navttc", "google"])) {
    return "Verified Credentials:\n• Meta Front-End Developer (Nov 2025)\n• NAVTTC Web Development (Sep–Nov 2025)\n• Google Chrome DevTools User (Jan 2026)";
  }
  if (hasWord(q, ["contact", "email", "linkedin", "github", "resume", "cv"])) {
    return "Reach Waleed at waleedmaxeed63@gmail.com, GitHub (@waleed666-max), or download his Resume PDF from the Hero section.";
  }
  return "Waleed Akhtar is a Full-Stack Software Engineer (MERN · PHP/MySQL · AI & Automation). Ask about his skills, projects, certifications, or hiring availability!";
}

export default function AiCopilot({ open, onOpen, onClose, onOpenTerminal, projects = [] }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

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
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function askQuestion(qText) {
    const q = qText.trim();
    if (!q || loading) return;

    const historySnapshot = messages.slice(-6);
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          history: historySnapshot,
          projects: projects.map((p) => ({
            title: p.title,
            description: p.description,
            tech: p.tech || [],
            architecture: p.architecture || "",
            impact: p.impact || "",
            link: p.link || "",
            github: p.github || ""
          }))
        })
      });
      if (!res.ok) throw new Error("api");
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data?.answer || localAnswer(q, projects) }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: localAnswer(q, projects) }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
  }

  return (
    <>
      <button
        type="button"
        className={`ai-fab ${open ? "is-open" : ""}`}
        onClick={() => (open ? onClose() : onOpen())}
        aria-label={open ? "Close AI Assistant" : "Open Ask AI Assistant"}
      >
        <span className="ai-fab-dot" />
        <span>{open ? "Close AI" : "Ask AI"}</span>
        <kbd>⌘K</kbd>
      </button>

      {open && (
        <section className="chat-dock" role="dialog" aria-label="Waleed Core AI Chat">
          <div className="chat-dock-head">
            <div className="chat-dock-title-wrap">
              <div className="term-dots chat-dots">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <div className="chat-dock-brand">
                <div className="chat-dock-name">
                  WALEED CORE AI <span className="chat-ver">v2.7</span>
                </div>
                <div className="chat-dock-sub">
                  <span className="chat-live-dot" /> Portfolio Grounded · Full-Stack
                </div>
              </div>
            </div>

            <div className="chat-dock-head-btns">
              <button
                type="button"
                className="chat-icon-btn"
                onClick={() => {
                  onClose();
                  onOpenTerminal();
                }}
                title="Open Terminal Mode"
                aria-label="Open Terminal Mode"
              >
                &gt;_
              </button>
              <button
                type="button"
                className="chat-icon-btn"
                onClick={handleReset}
                title="Reset chat"
                aria-label="Reset chat"
              >
                ↻
              </button>
              <button
                type="button"
                className="chat-icon-btn"
                onClick={onClose}
                title="Close (Esc)"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="chat-status-strip">
            <span>⚡ MERN · PHP/MySQL · AI</span>
            <span className="chat-status-right">Instant · Smart Engine</span>
          </div>

          <div className="chat-dock-body" ref={scrollRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble ${m.role === "user" ? "is-user" : "is-ai"}`}>
                <p>{m.text}</p>
              </div>
            ))}
            {loading && (
              <div className="chat-bubble is-ai">
                <p className="chat-typing">
                  <span className="typing-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  Thinking…
                </p>
              </div>
            )}
          </div>

          <div className="chat-quick-strip">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                className="chat-quick-chip"
                onClick={() => askQuestion(p)}
              >
                ⚡ {p}
              </button>
            ))}
          </div>

          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, PHP, AI, hiring..."
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              ↑
            </button>
          </form>
        </section>
      )}
    </>
  );
}
