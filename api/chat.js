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

function groundedFallback(question, projects = []) {
  const q = (question || "").trim().toLowerCase();

  // 1. Greetings
  if (hasWord(q, ["hi", "hello", "hey", "salam", "assalam", "aoa", "hola", "yo"])) {
    return "Hello! Welcome to Waleed Akhtar's portfolio.\n\n• Role: Full-Stack Software Engineer (Pakistan)\n• Stack: MERN (React, Node, Express, MongoDB), PHP & MySQL, Firebase\n• Edge: AI Integration & Workflow Automation\n\nAsk me anything about his projects, skills, certifications, or hiring availability!";
  }

  // 2. Availability / Hiring / Freelance / Rates
  if (hasWord(q, ["hire", "available", "availability", "job", "freelance", "work", "open", "remote", "rate", "price", "cost", "budget", "book"])) {
    return "Yes, Waleed is actively open to new opportunities!\n\n• Full-Time / Remote Roles: Full-Stack, Frontend (React), or Backend (Node/PHP)\n• Freelance & Contract: Web apps, custom dashboards, API integrations & AI automation\n• Direct Contact: waleedmaxeed63@gmail.com\n\nYou can also use the Contact form below or click Copy Email.";
  }

  // 3. Contact / Email / Socials / Location
  if (hasWord(q, ["contact", "email", "mail", "reach", "phone", "linkedin", "github", "location", "where", "pakistan", "city"])) {
    return "Here is how you can reach Waleed Akhtar (based in Pakistan):\n\n• Email: waleedmaxeed63@gmail.com\n• GitHub: github.com/waleed666-max\n• LinkedIn: linkedin.com/in/waleed-akhtar-682892284\n\nUse the Contact section at the bottom of the page to send a verified message directly.";
  }

  // 4. Resume / CV
  if (hasWord(q, ["resume", "cv", "download", "pdf"])) {
    return "You can download Waleed's latest resume PDF directly from the Hero section ('Download Resume' button) at the top of this page. It covers his MERN, PHP/MySQL, AI automation work, and certifications.";
  }

  // 5. PHP & MySQL specifically
  if (hasWord(q, ["php", "mysql", "sql", "laravel", "xampp"])) {
    return "Yes! Alongside the MERN stack, Waleed builds full-stack web applications with PHP & MySQL:\n\n• Relational database design, joins & optimized SQL queries\n• Server-side PHP logic, session/auth handling & CRUD backends\n• Clean integration with responsive frontends.";
  }

  // 6. AI & Automation specifically
  if (hasWord(q, ["ai", "automation", "automate", "llm", "gemini", "openai", "gpt", "chatbot", "agent", "prompt", "workflow", "webhook"])) {
    return "Waleed brings practical AI & Automation capabilities:\n\n• AI API Integration: Embedding LLMs & smart copilots into web apps\n• Workflow Automation: Connecting APIs, webhooks & background tasks\n• AI-Assisted Engineering: Rapid prototyping, debugging & shipping faster.";
  }

  // 7. MERN / Frontend / Backend / Database / Full-Stack
  if (hasWord(q, ["mern", "react", "node", "nodejs", "express", "mongodb", "mongoose", "firebase", "firestore", "jwt", "api", "frontend", "backend", "stack", "skills", "tech"])) {
    return "Waleed's core engineering stack:\n\n• Frontend: React 19, JavaScript (ES6+), HTML5/CSS3, Bootstrap\n• Backend: Node.js, Express.js, PHP, REST APIs, JWT Auth\n• Databases: MongoDB, MySQL, Mongoose, Firebase / Firestore\n• AI & Tools: AI Workflows, Git/GitHub, Chrome DevTools, Postman, Vercel.";
  }

  // 8. Projects / Portfolio / Case Studies
  if (hasWord(q, ["project", "projects", "work", "built", "build", "demo", "portfolio", "case"])) {
    if (projects.length > 0) {
      const list = projects
        .slice(0, 5)
        .map((p) => `• ${p.title}${p.tech?.length ? ` (${p.tech.slice(0, 3).join(", ")})` : ""}`)
        .join("\n");
      return `Waleed currently has ${projects.length} live projects on his portfolio:\n\n${list}\n\nClick any project card in the Projects section to open its full Architecture & Case Study drawer!`;
    }
    return "Waleed builds full-stack MERN, PHP/MySQL, and Firebase web apps — including this real-time Firestore portfolio with a protected Admin dashboard. Scroll to the Projects section and click any card for its Case Study.";
  }

  // 9. Certifications / Education / Learning
  if (hasWord(q, ["cert", "certs", "certificate", "certification", "certifications", "meta", "coursera", "navttc", "google", "devtools", "education", "study"])) {
    return "Waleed holds 3 verified credentials:\n\n• Meta Front-End Developer (Meta via Coursera, Nov 2025)\n• Web Development — NAVTTC (PM's IT Training Program, Sep–Nov 2025)\n• Chrome DevTools User (Google Developer Program, Jan 2026)";
  }

  // 10. Who is Waleed / About / Experience / Why hire
  if (hasWord(q, ["who", "waleed", "about", "bio", "experience", "why", "introduce", "intro", "yourself"])) {
    return "Waleed Akhtar is a Full-Stack Software Engineer from Pakistan.\n\n• Builds end-to-end apps with MERN Stack, PHP & MySQL, and Firebase\n• Integrates AI & workflow automation for modern 2027-ready products\n• Certified by Meta, NAVTTC, and Google Developer Program\n• Focused on clean, secure code and smooth user experience.";
  }

  // 11. Catch-all helpful response
  return `Great question! Here's a quick overview of Waleed Akhtar:\n\n• Role: Full-Stack Software Engineer (MERN · PHP/MySQL · AI & Automation)\n• Projects: ${projects.length > 0 ? `${projects.length} live projects (click any card for Case Study)` : "Full-stack & real-time Firebase apps"}\n• Credentials: Meta Front-End, NAVTTC & Google Chrome DevTools\n• Contact: waleedmaxeed63@gmail.com\n\nTry asking about his MERN/PHP skills, AI automation, projects, or hiring availability!`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { question, projects = [] } = req.body || {};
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
      .slice(0, 8)
      .map((p) => `- ${p.title}: ${p.description} (Tech: ${(p.tech || []).join(", ")})`)
      .join("\n");

    const prompt = `You are Waleed Core AI, Waleed Akhtar's portfolio assistant. Answer concisely, helpfully, and accurately using the facts below (if a visitor asks a general tech/hiring question, answer it helpfully in context of Waleed's skills). Use clean bullet points where helpful.

${WALEED_PROFILE}
Live Projects:
${projectSummary || "See portfolio projects section."}

Visitor Question: ${question.trim()}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 240, temperature: 0.45 }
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
