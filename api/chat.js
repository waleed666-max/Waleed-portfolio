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

function isRomanUrdu(text) {
  return /\b(kaisy|kaise|kesy|kaisa|kaisi|kya|kia|kon|kaun|mujhy|mujhe|mjhe|chaye|chahiye|batao|btado|banwana|karwana|miljeye|miljayega|mil|haan|han|jee|shukriya|theek|acha|haal|hum|tum|aap|mera|meri|apna|kuch|nahi|nhi|karo|bhai|yaar|yar|assalam|asslam|asalam|salam|aoa)\b/i.test(
    text
  );
}

function findMentionedProject(q, projects = []) {
  if (!Array.isArray(projects) || projects.length === 0) return null;
  const lower = q.toLowerCase();
  return projects.find((p) => {
    const title = (p.title || "").toLowerCase().trim();
    if (!title) return false;
    if (lower.includes(title)) return true;
    const words = title.split(/\s+/).filter((w) => w.length >= 4);
    return words.some((w) =>
      new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower)
    );
  });
}

function trySimpleMath(q) {
  const match = q.match(/^\s*(?:what is|calculate|solve)?\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*\??\s*$/i);
  if (!match) return null;
  const a = Number(match[1]);
  const op = match[2];
  const b = Number(match[3]);
  if (op === "/" && b === 0) return "Cannot divide by zero.";
  const res = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : a / b;
  return `${a} ${op} ${b} = ${Number.isInteger(res) ? res : res.toFixed(4).replace(/\.?0+$/, "")}`;
}

function groundedFallback(question, projects = []) {
  const raw = (question || "").trim();
  const q = raw.toLowerCase();
  const roman = isRomanUrdu(q);

  // 0. Math
  const mathAns = trySimpleMath(q);
  if (mathAns) return mathAns;

  // 1. Specific portfolio project by name
  const matchedProject = findMentionedProject(q, projects);
  if (matchedProject) {
    const techList = (matchedProject.tech || []).join(", ");
    return [
      `📌 ${matchedProject.title}`,
      matchedProject.description ? `\n${matchedProject.description}` : "",
      techList ? `\n• Tech Stack: ${techList}` : "",
      matchedProject.architecture ? `• Architecture: ${matchedProject.architecture}` : "",
      matchedProject.impact ? `• Impact: ${matchedProject.impact}` : "",
      matchedProject.link ? `• Live Demo: ${matchedProject.link}` : "",
      matchedProject.github ? `• GitHub: ${matchedProject.github}` : ""
    ]
      .filter(Boolean)
      .join("\n");
  }

  // 2. Salam / Greetings
  if (/assalam|asslam|asalam|\bsalam\b|\baoa\b|walaikum/i.test(q)) {
    return roman
      ? "Walaikum Assalam! Main bilkul theek hoon. Batayein main aapki kya madad kar sakta hoon — project, coding, ya Waleed ke baare mein kuch poochna hai?"
      : "Walaikum Assalam! Welcome to Waleed Akhtar's portfolio. How can I help you today?";
  }

  if (/kaisy ho|kaise ho|kesy ho|kya haal|how are you|how r u|whats up|what's up/i.test(q)) {
    return roman
      ? "Main bilkul theek hoon, shukriya! Aap batayein, kis cheez mein help chahiye?"
      : "I'm doing great, thanks for asking! How can I help you today — with a project, a tech question, or Waleed's work?";
  }

  if (/waleed kaisa|kaisa hai waleed|kaisa ha waleed|how is waleed/i.test(q)) {
    return roman
      ? "Waleed bilkul theek hain aur naye projects aur full-stack opportunities ke liye available hain! Wo MERN, PHP/MySQL aur AI automation par kaam karte hain."
      : "Waleed is doing great and is actively open to new full-stack projects and engineering roles!";
  }

  // 3. Project Request / Want to build a project
  if (
    /want a project|need a project|want to build|need a website|need an app|build me|make a website|project chaye|project chahiye|project banwana|kaam karwana|mil jaye|mil jayega|miljeye|hire you|for my project/i.test(
      q
    ) ||
    (hasWord(q, ["want", "need", "chaye", "chahiye", "banwana", "karwana", "create", "develop"]) &&
      hasWord(q, ["project", "website", "app", "webapp", "site", "saas", "dashboard", "bot", "chatbot", "system"]))
  ) {
    return roman
      ? "Jee bilkul, mil jayega! Waleed custom websites, full-stack web apps (MERN & PHP/MySQL), dashboards aur AI automation banate hain.\n\n• Neeche Contact form mein apni details bhejein\n• Ya direct email karein: waleedmaxeed63@gmail.com"
      : "Yes, definitely! Waleed builds custom websites, full-stack web apps (MERN & PHP/MySQL), dashboards, and AI automation.\n\n• Share your requirements in the Contact form below\n• Or email directly: waleedmaxeed63@gmail.com\n\nTell me what kind of project you have in mind!";
  }

  // 4. Short affirmations
  if (hasWord(q, ["jee", "ji", "haan", "han", "yes", "ok", "okay", "acha", "theek", "sure", "alright"]) && q.split(/\s+/).length <= 3) {
    return roman
      ? "Theek hai! Aap apna sawal ya project idea share karein, ya waleedmaxeed63@gmail.com par rabta karein."
      : "Sounds good! Feel free to share your question or project details, or reach out at waleedmaxeed63@gmail.com.";
  }

  // 5. Thanks / Jokes / Casual / AI Identity
  if (hasWord(q, ["thanks", "thank", "shukriya", "thx", "awesome", "great", "nice", "cool", "bye"])) {
    return roman
      ? "Shukriya! Agar aur koi sawal ho toh zaroor poochein."
      : "You're welcome! Let me know if there's anything else I can help you with.";
  }
  if (/who made you|who built you|who created you|what are you|your name/i.test(q)) {
    return "I'm Waleed Core AI, built by Waleed Akhtar to assist visitors with his portfolio, project inquiries, and general tech questions.";
  }
  if (/joke|funny/i.test(q)) {
    return "Why do programmers prefer dark mode? Because light attracts bugs!";
  }
  if (/date|today|day is it/i.test(q)) {
    return `Today's date (UTC) is ${new Date().toUTCString().slice(0, 16)}.`;
  }

  // 6. General Tech / Coding Knowledge Q&A (Idar udar ke tech sawal)
  if (/what is mern|mern stack|explain mern/i.test(q)) {
    return "MERN stands for MongoDB (NoSQL database), Express.js (backend framework), React (frontend UI library), and Node.js (JavaScript runtime). It lets developers build full-stack web apps using JavaScript end-to-end.";
  }
  if (/what is react|why react/i.test(q)) {
    return "React is a component-based JavaScript library for building fast, interactive user interfaces using a virtual DOM and reusable state-driven components.";
  }
  if (/php vs node|node vs php|mern vs php/i.test(q)) {
    return "Node.js/MERN excels at real-time, event-driven apps and single-language JS stacks, while PHP + MySQL is battle-tested for relational data, rapid server-rendered apps, and traditional hosting. Waleed works comfortably with both!";
  }
  if (/sql vs nosql|mysql vs mongodb|mongodb vs mysql/i.test(q)) {
    return "MySQL (SQL) uses structured tables and strict relations — great for financial/relational data. MongoDB (NoSQL) stores flexible JSON-like documents — great for rapid iteration and unstructured data.";
  }
  if (/what is rest|rest api|what is an api|\bapi\b/i.test(q) && !hasWord(q, ["waleed", "skills", "stack"])) {
    return "An API (Application Programming Interface) lets different software systems talk to each other. A REST API uses standard HTTP methods (GET, POST, PUT, DELETE) and JSON to exchange data cleanly between frontend and backend.";
  }
  if (/what is jwt|json web token/i.test(q)) {
    return "JWT (JSON Web Token) is a compact, cryptographically signed token used for stateless authentication — the server verifies the token on each request without storing session state in memory.";
  }

  // 7. General Greetings
  if (hasWord(q, ["hi", "hello", "hey", "hola", "yo"])) {
    return "Hello! Welcome to Waleed Akhtar's portfolio. Ask me about his MERN, PHP/MySQL, AI & Automation work, projects, hiring, or any general tech question!";
  }

  // 8. Portfolio-specific intents
  if (hasWord(q, ["service", "services", "saas", "ecommerce", "dashboard", "website", "webapp", "crm", "cms", "landing", "custom", "banwana"])) {
    return "Waleed builds end-to-end web solutions:\n\n• Full-Stack Web Apps: SaaS dashboards, admin panels, portals & e-commerce (MERN or PHP/MySQL)\n• Real-Time Systems: Firebase/Firestore live apps & role-based auth\n• AI & Automation: Custom AI chatbots, API integrations, webhooks & workflows.";
  }

  if (hasWord(q, ["hire", "available", "availability", "job", "freelance", "work", "open", "remote", "rate", "price", "cost", "budget", "timeline", "charge", "paisa"])) {
    return "Yes, Waleed is open to full-time, remote, and freelance opportunities!\n\n• Engagement: Full-time roles, contract builds, or MVP development\n• Direct Contact: waleedmaxeed63@gmail.com\n\nShare your project scope or role details in the Contact form below.";
  }

  if (hasWord(q, ["contact", "email", "mail", "reach", "phone", "linkedin", "github", "location", "where", "pakistan", "city"])) {
    return "You can reach Waleed Akhtar (Pakistan) via:\n\n• Email: waleedmaxeed63@gmail.com\n• GitHub: github.com/waleed666-max\n• LinkedIn: linkedin.com/in/waleed-akhtar-682892284";
  }

  if (hasWord(q, ["resume", "cv", "download", "pdf"])) {
    return "You can download Waleed's Resume PDF directly from the Hero section ('Download Resume' button) at the top of the page.";
  }

  if (hasWord(q, ["auth", "authentication", "security", "jwt", "login", "role", "rbac", "middleware"])) {
    return "Waleed implements production-grade auth & security: JWT middleware in Node/Express, PHP session & prepared SQL queries, Firebase Auth rules, and serverless email verification.";
  }

  if (hasWord(q, ["php", "mysql", "sql", "laravel", "xampp"])) {
    return "Yes! Alongside MERN, Waleed builds full-stack apps with PHP & MySQL — relational schemas, optimized SQL queries, session auth, and CRUD backends.";
  }

  if (hasWord(q, ["ai", "automation", "automate", "llm", "gemini", "openai", "gpt", "claude", "chatbot", "agent", "prompt", "workflow", "webhook"])) {
    return "Waleed integrates AI APIs, prompt workflows, webhooks, and task automation into modern web apps to help teams and products move faster.";
  }

  if (hasWord(q, ["mern", "react", "node", "nodejs", "express", "mongodb", "mongoose", "firebase", "firestore", "frontend", "backend", "stack", "skills", "tech"])) {
    return "Waleed's core stack:\n\n• Frontend: React 19, JavaScript (ES6+), HTML5/CSS3, Bootstrap\n• Backend: Node.js, Express.js, PHP, REST APIs, JWT Auth\n• Databases: MongoDB, MySQL, Mongoose, Firebase / Firestore\n• AI & Tools: AI Workflows, Git/GitHub, Chrome DevTools, Postman, Vercel.";
  }

  if (hasWord(q, ["project", "projects", "work", "built", "build", "demo", "portfolio", "case"])) {
    if (projects.length > 0) {
      const list = projects
        .slice(0, 6)
        .map((p) => `• ${p.title}${p.tech?.length ? ` (${p.tech.slice(0, 3).join(", ")})` : ""}`)
        .join("\n");
      return `Waleed has ${projects.length} live projects on his portfolio:\n\n${list}\n\nAsk about any project by name, or click its card in Projects to open the Case Study!`;
    }
    return "Scroll to the Projects section and click any card to view its full Architecture & Case Study.";
  }

  if (hasWord(q, ["cert", "certs", "certificate", "certification", "certifications", "meta", "coursera", "navttc", "google", "devtools"])) {
    return "Waleed holds 3 verified credentials:\n\n• Meta Front-End Developer (Coursera, Nov 2025)\n• Web Development — NAVTTC (Sep–Nov 2025)\n• Chrome DevTools User (Google Developer Program, Jan 2026)";
  }

  if (hasWord(q, ["who", "waleed", "about", "bio", "experience", "why", "introduce", "intro"])) {
    return "Waleed Akhtar is a Full-Stack Software Engineer from Pakistan building with MERN, PHP & MySQL, Firebase, and AI automation — certified by Meta, NAVTTC, and Google.";
  }

  // 9. Honest, helpful fallback for completely open-ended off-topic questions
  return roman
    ? `Abhi main portfolio + tech questions ke liye grounded mode par chal raha hoon. "${raw.slice(0, 50)}" jaise har open-ended sawal ka jawab dene ke liye Vercel mein GEMINI_API_KEY add karein — ya mujhse coding, MERN, PHP, AI ya Waleed ke projects ke baare mein poochein!`
    : `I'm currently running in fast grounded mode (portfolio & tech knowledge). To unlock full open-ended answers for "${raw.slice(0, 50)}", add a free GEMINI_API_KEY in Vercel Environment Variables — or ask me about web dev, MERN, PHP/MySQL, AI automation, or Waleed's projects!`;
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

    const prompt = `You are Waleed Core AI, a smart, helpful assistant on Waleed Akhtar's developer portfolio.
Rules:
1. Answer ANY question the user asks — whether about Waleed's portfolio, hiring/projects, coding/tech concepts, or general everyday questions.
2. ALWAYS match the user's language: if the user writes in English, reply strictly in English; if the user writes in Roman Urdu or Urdu, reply naturally in Roman Urdu/Urdu.
3. For facts about Waleed, stay accurate to the profile and projects below (never invent fake companies or metrics).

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
          generationConfig: { maxOutputTokens: 350, temperature: 0.6 }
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
