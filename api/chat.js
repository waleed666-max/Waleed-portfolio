const WALEED_PROFILE = `
Name: Waleed Akhtar
Role: Full-Stack Software Engineer (Pakistan)
Core Stack: MERN Stack (MongoDB, Express.js, React 19, Node.js), PHP & MySQL, Firebase / Firestore, JWT Auth, REST APIs.
AI & Automation: AI-Assisted Engineering, Workflow Automation, AI API & Prompt Design, Webhooks & Integrations.
Certifications:
- Meta Front-End Developer (Meta via Coursera, Nov 2025)
- Web Development — NAVTTC Prime Minister's IT Training Program (Sep-Nov 2025)
- Chrome DevTools User (Google Developer Program, Jan 2026)
Contact: waleedmaxeed63@gmail.com | GitHub: https://github.com/waleed666-max | LinkedIn: https://www.linkedin.com/in/waleed-akhtar-682892284/
Availability: Open to full-time roles, remote opportunities, and freelance full-stack/automation projects.
`;

function hasWord(text, words) {
  return words.some((w) => new RegExp(`\\b${w}\\b`, "i").test(text));
}

function findMentionedProject(q, projects = []) {
  if (!Array.isArray(projects) || projects.length === 0) return null;
  const lower = q.toLowerCase();
  return projects.find((p) => {
    const title = (p.title || "").toLowerCase().trim();
    if (!title) return false;
    if (lower.includes(title)) return true;
    const words = title.split(/\s+/).filter((w) => w.length >= 4);
    return words.some((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower));
  });
}

function groundedFallback(question, projects = []) {
  const q = (question || "").trim().toLowerCase();

  // 0. Specific project inquiry by name (e.g. iNotebook, FoodNest, SkyCast, Daily News Hub)
  const matchedProject = findMentionedProject(q, projects);
  if (matchedProject) {
    const techList = (matchedProject.tech || []).join(", ");
    const lines = [
      `📌 ${matchedProject.title}`,
      matchedProject.description ? `\n${matchedProject.description}` : "",
      techList ? `\n• Tech Stack: ${techList}` : "",
      matchedProject.architecture ? `• Architecture: ${matchedProject.architecture}` : "",
      matchedProject.impact ? `• Impact: ${matchedProject.impact}` : "",
      matchedProject.link ? `• Live Demo: ${matchedProject.link}` : "",
      matchedProject.github ? `• GitHub: ${matchedProject.github}` : ""
    ].filter(Boolean);
    return lines.join("\n");
  }

  // 1. Salam / Islamic greetings
  if (/assalam|asslam|asalam|\bsalam\b|\baoa\b|walaikum/i.test(q)) {
    return "Walaikum Assalam! Welcome to Waleed Akhtar's portfolio. I'm doing great — tell me what you're looking for (a new project, hiring Waleed, or checking his skills & work)?";
  }

  // 2. "How are you" / "Kaisy ho" / "Waleed kaisa hai"
  if (/kaisy ho|kaise ho|kesy ho|kya haal|how are you|how r u|whats up|what's up/i.test(q)) {
    return "Main bilkul theek hoon, shukriya! I'm Waleed Core AI — how can I help you today? You can ask about hiring Waleed, starting a project, or exploring his tech stack.";
  }
  if (/waleed kaisa|kaisa hai waleed|kaisa ha waleed|how is waleed/i.test(q)) {
    return "Waleed bilkul theek hain aur naye projects aur full-stack opportunities ke liye available hain! He's a dedicated Full-Stack Engineer (MERN, PHP/MySQL, AI & Automation) focused on clean, reliable work.";
  }

  // 3. Project Request / Want to build a project ("i want a project", "mujhy aik project chaye", "project banwana")
  if (
    /want a project|need a project|want to build|need a website|need an app|build me|make a website|project chaye|project chahiye|project banwana|kaam karwana|mil jaye|mil jayega|miljeye|hire you|for my project/i.test(q) ||
    (hasWord(q, ["want", "need", "chaye", "chahiye", "banwana", "karwana", "create", "develop"]) &&
      hasWord(q, ["project", "website", "app", "webapp", "site", "saas", "dashboard", "bot", "chatbot", "system"]))
  ) {
    return "Jee bilkul, mil jayega! Waleed builds custom websites, full-stack web apps (MERN & PHP/MySQL), dashboards, and AI automation.\n\n• Share your idea or requirements in the Contact form below\n• Or email directly: waleedmaxeed63@gmail.com\n\nTell me what kind of project you need and I can guide you!";
  }

  // 4. Short affirmations ("jee", "haan", "yes", "ok", "acha")
  if (hasWord(q, ["jee", "ji", "haan", "han", "yes", "ok", "okay", "acha", "theek", "sure", "alright"]) && q.split(/\s+/).length <= 3) {
    return "Great! Let me know what you'd like to do next — share your project details, ask about Waleed's MERN/PHP/AI skills, or message him at waleedmaxeed63@gmail.com.";
  }

  // 5. Thanks / Closing
  if (hasWord(q, ["thanks", "thank", "shukriya", "thx", "awesome", "great", "nice", "good", "cool", "bye"])) {
    return "You're welcome! Let me know if you'd like to explore Waleed's projects, check his tech stack, or send him a message via the Contact form.";
  }

  // 6. General Greetings
  if (hasWord(q, ["hi", "hello", "hey", "hola", "yo"])) {
    return "Hello! Welcome to Waleed Akhtar's portfolio.\n\n• Role: Full-Stack Software Engineer (Pakistan)\n• Core Stack: MERN (React, Node, Express, MongoDB), PHP & MySQL, Firebase\n• 2027 Edge: AI Integration & Workflow Automation\n\nAsk me anything about his projects, skills, services, or availability!";
  }

  // 3. Services / What can Waleed build / E-commerce / SaaS / Dashboards
  if (hasWord(q, ["service", "services", "saas", "ecommerce", "dashboard", "website", "webapp", "app", "crm", "cms", "landing", "custom", "banwana", "karna"])) {
    return "Here is what Waleed can build for you end-to-end:\n\n• Full-Stack Web Apps: SaaS dashboards, admin panels, portals & e-commerce (MERN or PHP/MySQL)\n• Real-Time Systems: Firebase/Firestore live apps & role-based auth (JWT / Sessions)\n• AI & Automation: Custom AI chatbots, API integrations, webhooks & automated workflows\n• Deployment: Production hosting on Vercel/cloud with clean, responsive UI.";
  }

  // 4. Availability / Hiring / Freelance / Rates / Timeline
  if (hasWord(q, ["hire", "available", "availability", "job", "freelance", "work", "open", "remote", "rate", "price", "cost", "budget", "timeline", "time", "charge", "paisa", "book"])) {
    return "Yes, Waleed is actively open to full-time, remote, and freelance opportunities!\n\n• Engagement: Full-time roles, contract builds, or MVP development\n• Turnaround: Fast, milestone-based delivery with clean code\n• Direct Contact: waleedmaxeed63@gmail.com\n\nShare your project scope or role details in the Contact section below to get started.";
  }

  // 5. Contact / Email / Socials / Location
  if (hasWord(q, ["contact", "email", "mail", "reach", "phone", "linkedin", "github", "location", "where", "pakistan", "city"])) {
    return "You can reach Waleed Akhtar (based in Pakistan) via:\n\n• Email: waleedmaxeed63@gmail.com\n• GitHub: github.com/waleed666-max\n• LinkedIn: linkedin.com/in/waleed-akhtar-682892284\n\nUse the Contact form at the bottom of the page to send a verified message directly.";
  }

  // 6. Resume / CV
  if (hasWord(q, ["resume", "cv", "download", "pdf"])) {
    return "You can download Waleed's latest Resume PDF directly from the Hero section ('Download Resume' button) at the top of the page. It includes his MERN, PHP/MySQL, AI automation work, and certifications.";
  }

  // 7. Authentication / Security / Backend architecture
  if (hasWord(q, ["auth", "authentication", "security", "jwt", "login", "role", "rbac", "middleware", "protect", "encryption"])) {
    return "Waleed implements production-grade authentication and backend security:\n\n• Stateless JWT authentication & protected Express/Node middleware\n• PHP session-based auth & prepared SQL statements against injection\n• Firebase Auth + Firestore rules for real-time admin dashboards\n• Input validation & serverless email verification (like /api/contact on this site).";
  }

  // 8. PHP & MySQL specifically
  if (hasWord(q, ["php", "mysql", "sql", "laravel", "xampp", "relational"])) {
    return "Yes! Alongside the MERN stack, Waleed builds full-stack web applications with PHP & MySQL:\n\n• Relational database schema design, foreign keys & optimized SQL queries\n• Server-side PHP business logic, session auth & REST/CRUD backends\n• Clean integration with responsive frontend interfaces.";
  }

  // 9. AI & Automation specifically
  if (hasWord(q, ["ai", "automation", "automate", "llm", "gemini", "openai", "gpt", "claude", "chatbot", "agent", "prompt", "workflow", "webhook"])) {
    return "Waleed builds practical AI & Automation solutions:\n\n• AI API Integration: Embedding LLMs (Gemini/OpenAI) & smart copilots into web apps\n• Workflow Automation: Connecting APIs, webhooks & automated pipelines\n• AI-Assisted Engineering: Rapid prototyping, code quality & faster shipping.";
  }

  // 10. MERN / Frontend / Backend / Database / Full-Stack
  if (hasWord(q, ["mern", "react", "node", "nodejs", "express", "mongodb", "mongoose", "firebase", "firestore", "api", "frontend", "backend", "stack", "skills", "tech", "css", "html", "javascript", "js", "bootstrap"])) {
    return "Waleed's core full-stack engineering toolkit:\n\n• Frontend: React 19, JavaScript (ES6+), HTML5/CSS3, Bootstrap, Responsive UI\n• Backend: Node.js, Express.js, PHP, REST APIs, JWT Auth\n• Databases: MongoDB, MySQL, Mongoose, Firebase / Firestore\n• AI & Tools: AI Workflows, Git/GitHub, Chrome DevTools, Postman, Vercel.";
  }

  // 11. Projects / Portfolio / Case Studies
  if (hasWord(q, ["project", "projects", "work", "built", "build", "demo", "portfolio", "case"])) {
    if (projects.length > 0) {
      const list = projects
        .slice(0, 6)
        .map((p) => `• ${p.title}${p.tech?.length ? ` (${p.tech.slice(0, 3).join(", ")})` : ""}`)
        .join("\n");
      return `Waleed has ${projects.length} live projects on his portfolio:\n\n${list}\n\nYou can ask me about any specific project by name, or click its card in the Projects section to open the Case Study drawer!`;
    }
    return "Waleed builds full-stack MERN, PHP/MySQL, and Firebase web apps — including this real-time Firestore portfolio with a protected Admin CMS. Scroll to Projects and click any card for its Case Study.";
  }

  // 12. Certifications / Education / Learning
  if (hasWord(q, ["cert", "certs", "certificate", "certification", "certifications", "meta", "coursera", "navttc", "google", "devtools", "education", "study", "degree"])) {
    return "Waleed holds 3 verified credentials:\n\n• Meta Front-End Developer (Meta via Coursera, Nov 2025)\n• Web Development — NAVTTC (PM's IT Training Program, Sep–Nov 2025)\n• Chrome DevTools User (Google Developer Program, Jan 2026)";
  }

  // 13. Who is Waleed / About / Why hire
  if (hasWord(q, ["who", "waleed", "about", "bio", "experience", "why", "introduce", "intro", "yourself", "strength", "best", "kaun", "kon"])) {
    return "Waleed Akhtar is a Full-Stack Software Engineer from Pakistan.\n\n• Builds end-to-end products with MERN Stack, PHP & MySQL, and Firebase\n• Integrates AI & workflow automation for modern 2027-ready apps\n• Certified by Meta, NAVTTC, and Google Developer Program\n• Focused on clean architecture, security, and polished UX.";
  }

  // 14. Smart catch-all for any other question
  return `Here's how Waleed Akhtar can help with "${question.trim().slice(0, 60)}":\n\n• Engineering Stack: MERN (React, Node, Express, MongoDB), PHP & MySQL, Firebase\n• Capabilities: Custom web apps, REST APIs, JWT/session auth & AI automation\n• Live Proof: ${projects.length > 0 ? `${projects.length} live projects in the Projects section` : "Full-stack & real-time apps"}\n• Contact: waleedmaxeed63@gmail.com\n\nAsk about a specific project (e.g. "${projects[0]?.title || "iNotebook"}"), tech stack, or hiring!`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { question, projects = [], history = [] } = req.body || {};
  if (!question || typeof question !== "string" || question.trim().length < 1) {
    return res.status(400).json({ error: "Please enter a valid question." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      answer: groundedFallback(question, projects),
      mode: "grounded"
    });
  }

  try {
    const projectSummary = (projects || [])
      .slice(0, 10)
      .map(
        (p) =>
          `- ${p.title}: ${p.description} | Tech: ${(p.tech || []).join(", ")}${p.architecture ? ` | Arch: ${p.architecture}` : ""}${p.impact ? ` | Impact: ${p.impact}` : ""}`
      )
      .join("\n");

    const recentHistory = (Array.isArray(history) ? history : [])
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Visitor" : "Waleed AI"}: ${m.text}`)
      .join("\n");

    const prompt = `You are Waleed Core AI, Waleed Akhtar's intelligent portfolio assistant.
Answer ANY question the visitor asks — whether about Waleed's skills, projects, services, hiring, pricing approach, or general web/AI engineering questions — clearly, concisely, and helpfully. Always stay accurate to Waleed's real profile below (never invent fake companies or metrics). If the user writes in Roman Urdu or Urdu, reply naturally in clear English or matching friendly tone. Use clean bullet points when listing items.

${WALEED_PROFILE}
Live Projects:
${projectSummary || "See portfolio projects section."}

Recent Conversation:
${recentHistory || "None"}

Visitor Question: ${question.trim()}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 300, temperature: 0.5 }
        })
      }
    );

    if (!response.ok) {
      return res.status(200).json({
        answer: groundedFallback(question, projects),
        mode: "grounded"
      });
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return res.status(200).json({
      answer: text || groundedFallback(question, projects),
      mode: text ? "gemini" : "grounded"
    });
  } catch {
    return res.status(200).json({
      answer: groundedFallback(question, projects),
      mode: "grounded"
    });
  }
}
