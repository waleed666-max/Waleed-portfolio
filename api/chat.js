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

function groundedFallback(question, projects = []) {
  const q = (question || "").toLowerCase();

  if (q.includes("php") || q.includes("mysql")) {
    return "Yes! Alongside the MERN stack, Waleed builds full-stack web applications with PHP and MySQL — covering relational database design, server-side logic, authentication, and CRUD systems.";
  }
  if (q.includes("ai") || q.includes("automation") || q.includes("workflow")) {
    return "Waleed integrates AI APIs, prompt workflows, and task automation into modern web apps — using AI-assisted engineering, webhooks, and automated pipelines to ship faster and smarter.";
  }
  if (q.includes("mern") || q.includes("react") || q.includes("node") || q.includes("stack")) {
    return "Waleed is a Full-Stack Engineer specializing in the MERN stack (React 19, Node.js, Express, MongoDB) as well as PHP/MySQL, Firebase/Firestore, JWT authentication, and AI-powered automation.";
  }
  if (q.includes("cert") || q.includes("meta") || q.includes("google") || q.includes("navttc")) {
    return "Waleed holds 3 verified credentials: Meta Front-End Developer (Coursera, Nov 2025), NAVTTC Web Development (PM's IT Training Program, Nov 2025), and Google Chrome DevTools User (Jan 2026).";
  }
  if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
    if (projects.length > 0) {
      const names = projects.slice(0, 4).map((p) => p.title).filter(Boolean).join(", ");
      return `Waleed has ${projects.length} live projects on his portfolio including ${names}. Click any project card to inspect its Architecture & Case Study!`;
    }
    return "Waleed builds full-stack MERN, PHP/MySQL, and Firebase applications — including this real-time Firestore-powered portfolio with a protected Admin CMS. Check the Projects section for live demos.";
  }
  if (q.includes("hire") || q.includes("available") || q.includes("contact") || q.includes("email")) {
    return "Waleed is available for full-time, remote, and freelance opportunities! You can reach him directly at waleedmaxeed63@gmail.com or via the Contact form below.";
  }
  return "Waleed Akhtar is a Full-Stack Software Engineer experienced in MERN (React, Node.js, Express, MongoDB), PHP & MySQL, Firebase, and AI/workflow automation. Ask about his stack, projects, certifications, or availability!";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { question, projects = [] } = req.body || {};
  if (!question || typeof question !== "string" || question.trim().length < 2) {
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

    const prompt = `You are Waleed Akhtar's portfolio AI assistant. Answer concisely (2-3 sentences max), professionally, and accurately using ONLY the facts below. Do not invent projects or metrics.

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
          generationConfig: { maxOutputTokens: 180, temperature: 0.4 }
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
