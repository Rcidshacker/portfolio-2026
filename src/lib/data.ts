export const SITE_URL = "https://portfolio-2026-bice-three.vercel.app";

export const personalInfo = {
  name: "Ruchit Das",
  role: "AI Engineer",
  tagline: "I build LLM systems and measure whether they work.",
  /** One checkable result, shown under the tagline. Name every baseline, the strong one too. The share image (src/app/opengraph-image.jpg) repeats it. */
  proof: "AuditBench, my EU AI Act pre-screener, missed 4.1% of violations across 120 expert-labelled files. One whole-file call to the small model it starts with missed 52%; one to the larger model, 6.8%.",
  highlights: ["Co-founder, 2 hospitals signed", "Top 3 of 8 teams, eIPL (IIT Bombay)", "B.Tech, AIML, May 2026"],
  /** Page metadata for search engines. */
  keywords: ["LLM evaluation", "RAG", "MCP", "LangGraph", "FastAPI", "pgvector"],
  openTo: "Open to AI engineer roles: remote, hybrid or on-site, with relocation within India.",
  location: "Thane, Maharashtra",
  email: "ruchitdas36@gmail.com",
  github: "https://github.com/Rcidshacker",
  linkedin: "https://linkedin.com/in/ruchit-das-ai",
  devto: "https://dev.to/rcids",
  /** Public copy of the CV, without the phone number. */
  resume: "/ruchit-das-resume.pdf",
  about: [
    "AI engineer with a B.Tech in Computer Engineering (AIML) from Ramrao Adik Institute of Technology, D.Y. Patil Deemed University. Graduated May 2026, CGPA 8.",
    "Co-founder and backend lead at Mitihar since April 2025: a FastAPI and PostgreSQL platform with about 160 endpoints, under a signed agreement with 2 hospitals. Before that, AI intern at Wayspire EdTech.",
    "I build by directing Claude Code, and I own the architecture, testing and review. Most of what I make starts from a real problem and ends with something running: locally, in Docker or behind an API.",
  ],
};

export const experience = [
  {
    title: "Co-founder and Backend Lead",
    org: "Mitihar",
    period: "Apr 2025 – Present",
    points: [
      "Lead the backend (3 co-founders): FastAPI and PostgreSQL, 11 routers, about 160 endpoints, 47 Alembic migrations.",
      "Moved an IIT Bombay national finals prototype into a B2B SaaS product with a signed agreement with 2 hospitals.",
      "Built role and subscription checks from JWT claims, and Redis rate limiting that fails open on outages.",
    ],
  },
  {
    title: "Artificial Intelligence Intern",
    org: "Wayspire EdTech (remote)",
    period: "Dec 2023 – Feb 2024",
    points: ["Contributed to applied AI workflows and production tooling."],
  },
];

export const education = {
  degree: "B.Tech in Computer Engineering, AIML specialization",
  school: "Ramrao Adik Institute of Technology, D.Y. Patil Deemed University",
  place: "Navi Mumbai",
  period: "Jul 2022 – May 2026",
  grade: "CGPA 8",
};

export type Project = {
  /** URL hash of the project (/#farmai) and its anchor on /read. */
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  metrics?: string[];
  /** Public repository. Leave it out when the code is private: the card then says so. */
  github?: string;
  /** Something a visitor can open and use. */
  live?: { label: string; url: string };
  featured?: boolean;
  category: "AI/ML" | "SaaS" | "Tooling" | "CV" | "Full-Stack";
  period: string;
};

/** Order: what a visitor can check for themselves comes first. */
export const projects: Project[] = [
  {
    slug: "auditbench",
    title: "AuditBench",
    subtitle: "EU AI Act Pre-Screener",
    description:
      "Solo build. Screens technical files against the EU AI Act one Article at a time: three parallel samples, a larger model when they disagree, then a human. It ties one whole-file call to the larger model on missed violations and raises more false alarms, and the report says so.",
    stack: ["Python", "FastAPI", "Nemotron 3 Nano + Ultra", "Nebius Token Factory", "Vercel"],
    metrics: ["Missed violations: 4.1%, vs 52% for one whole-file call to the small model", "120 expert-labelled files", "Re-tested under a pre-registered protocol"],
    github: "https://github.com/Rcidshacker/auditbench",
    live: { label: "Try the live demo", url: "https://auditbench-screener.vercel.app" },
    featured: true,
    category: "AI/ML",
    period: "Oct 2026",
  },
  {
    slug: "mitihar",
    title: "Mitihar",
    subtitle: "AI Health & Nutrition Platform",
    description:
      "Dietetics platform I co-founded and lead the backend for: about 160 endpoints behind a doctor dashboard and a patient app. Role and subscription checks read the JWT, so they need no database call. Gemini 2.5 Flash estimates macros for regional foods the platform does not recognise.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "React", "React Native", "Gemini 2.5 Flash", "Docker"],
    metrics: ["Signed agreement with 2 hospitals", "Local load test: 0 of 30,877 requests refused", "National Finalist, eYIC (IIT Bombay)"],
    featured: true,
    category: "SaaS",
    period: "Apr 2025 – Present",
  },
  {
    slug: "rocket-kun",
    title: "Rocket-kun",
    subtitle: "Reward Hacking, Studied on a Lunar Lander",
    description:
      "Teaches a lunar lander to land with PPO, then breaks its reward on purpose. With a gameable bonus one seed never lands at all; potential-based shaping removes the exploit. Copying a hand-written autopilot before practising cuts frames per landing by about 30% in all three seeds.",
    stack: ["Python", "PPO", "Stable-Baselines3", "Gymnasium"],
    metrics: ["275 mean score, 200 counts as solved", "3 seeds, 100 fresh flights each", "Trained on a laptop CPU"],
    github: "https://github.com/Rcidshacker/rocket-kun",
    live: { label: "Open the live chart", url: "https://rcidshacker.github.io/rocket-kun/" },
    featured: true,
    category: "AI/ML",
    period: "Oct 2026 – Nov 2026",
  },
  {
    slug: "farmai",
    title: "FarmAI",
    subtitle: "AI-Driven Pest Management System",
    description:
      "Pest-risk platform for custard apple farmers; I led full-stack development. A PyTorch model separates healthy from affected crops, then names one of 7 damage types. XGBoost forecasts pest risk from weather and satellite data, and a Q-learning agent schedules sprays.",
    stack: ["PyTorch", "XGBoost", "Q-Learning RL", "FastAPI", "React", "Python"],
    metrics: ["Top 3 of 8 teams, eIPL (IIT Bombay)", "Weather + satellite data", "Kisan Connect exhibition"],
    github: "https://github.com/Rcidshacker/FarmAI",
    featured: true,
    category: "AI/ML",
    period: "Dec 2025 – Mar 2026",
  },
  {
    slug: "parkinson-speech",
    title: "Parkinson\u2019s from Speech",
    subtitle: "Cross-Lingual Generalization Study",
    description:
      "Final-year capstone asking whether a model trained on Spanish Parkinson\u2019s speech works on English speech, and the reverse. Near-perfect scores inside one dataset drop sharply across languages. A smaller feature set with microphone differences removed helped Spanish to English, but not the reverse.",
    stack: ["Python", "scikit-learn", "openSMILE", "librosa", "XGBoost"],
    metrics: ["Spanish to English AUC: 0.642 to 0.752", "Tested across datasets, no overlap", "470 duplicate recordings removed"],
    github: "https://github.com/Rcidshacker/parkinson-speech-detection",
    featured: false,
    category: "AI/ML",
    period: "Jun 2026",
  },
  {
    slug: "symphony",
    title: "Symphony",
    subtitle: "AI-Powered Terminal Music Player",
    description:
      "Terminal music player built in Rust. Plays local files and YouTube, takes requests in plain language through Ollama or OpenRouter, and shows synced lyrics, a live spectrum and a status line for your shell. WASM plugins extend it.",
    stack: ["Rust", "ratatui", "Ollama", "OpenRouter", "WASM"],
    metrics: ["Natural language control", "313 automated tests", "CI on Linux, macOS and Windows"],
    github: "https://github.com/Rcidshacker/Symphony",
    featured: false,
    category: "Tooling",
    period: "Feb 2026 – Oct 2026",
  },
  {
    slug: "obsidian-mcp",
    title: "Obsidian MCP Server",
    subtitle: "Second Brain for Claude",
    description:
      "Gives Claude Desktop read and write access to a local Obsidian vault. Its \"brain\" tools look a topic up in one index file, then open at most three notes, so nothing has to scan or embed the whole vault.",
    stack: ["Node.js", "TypeScript", "Model Context Protocol", "Claude Desktop", "Obsidian"],
    metrics: ["17 tools", "No embeddings needed", "Server runs locally"],
    github: "https://github.com/Rcidshacker/Obsidian-MCP-server",
    featured: false,
    category: "Tooling",
    period: "May 2026",
  },
  {
    slug: "local-clara",
    title: "Local CLaRa Agent",
    subtitle: "Neuro-Symbolic RAG System",
    description:
      "RAG agent that runs on Ollama, inspired by Apple's CLaRa research. Combines vector search with a NetworkX knowledge graph, HyDE retrieval and a self-correcting web search fallback. A five-node state machine routes each query.",
    stack: ["DSPy", "LangGraph", "ChromaDB", "NetworkX", "Ollama", "Python"],
    metrics: ["Vector + graph memory", "HyDE retrieval", "Self-correcting fallback"],
    github: "https://github.com/Rcidshacker/local-clara-agent",
    featured: false,
    category: "AI/ML",
    period: "Dec 2025",
  },
  {
    slug: "tessera",
    title: "Tessera",
    subtitle: "AI-Powered Life Calendar",
    description:
      "Shows a life as 4,680 weeks, with journaling, mood tracking, milestones and a Llama 3.3 coach. Built full-stack in a 48-hour AI-assisted sprint, then hardened with rate limiting, a content security policy and input validation.",
    stack: ["Next.js 16", "Supabase", "React 19", "OpenRouter", "Llama 3.3", "TypeScript"],
    metrics: ["4,680-week grid", "npm audit findings cut from 19 to 2", "Multi-device sync"],
    github: "https://github.com/Rcidshacker/tessera-life-calendar",
    featured: false,
    category: "Full-Stack",
    period: "Feb 2026 – May 2026",
  },
  {
    slug: "multi-ai-agent",
    title: "Multi-AI-Agent Blog System",
    subtitle: "LangGraph Agentic Orchestration",
    description:
      "Four LangGraph agents research, write, review and file a tech blog post. The reviewer can send the text back up to three times. Approved posts reach Dev.to as drafts for a person to publish, and a Flutter app shows each stage.",
    stack: ["LangGraph", "Llama 3.1", "Flutter", "Python", "Dev.to API"],
    metrics: ["4-agent pipeline", "Up to 3 review rounds", "A person publishes the draft"],
    github: "https://github.com/Rcidshacker/Multi-AI-Agent",
    featured: false,
    category: "AI/ML",
    period: "Dec 2025",
  },
  {
    slug: "airmouse",
    title: "AirMouse",
    subtitle: "Gesture-Controlled Virtual Mouse",
    description:
      "Controls Windows from a webcam with MediaPipe hand tracking. The right hand moves, clicks, drags and scrolls; the left hand fires system shortcuts.",
    stack: ["Python", "MediaPipe", "OpenCV", "Computer Vision"],
    metrics: ["Two-handed gestures", "Just a webcam", "Runs on-device"],
    github: "https://github.com/Rcidshacker/airmouse",
    featured: false,
    category: "CV",
    period: "May 2026",
  },
];

export const skills = {
  "AI & LLM": ["LLM evaluation", "Model Context Protocol (MCP)", "LangGraph", "DSPy", "LangChain", "pgvector", "ChromaDB", "Ollama", "Gemini API", "Claude Code CLI"],
  "Frontend & Mobile": ["Next.js 16", "React 19", "React Native (Expo)", "Tailwind CSS v4", "TypeScript"],
  "Backend & Infra": ["FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker"],
  "ML & Research": ["PyTorch", "scikit-learn", "XGBoost", "Stable-Baselines3", "MediaPipe", "OpenCV", "NetworkX"],
  "Languages": ["Python", "TypeScript", "JavaScript", "Rust"],
};

export const achievements = [
  {
    title: "eIPL 2025-26 — Top 3 National Finalist",
    org: "IIT Bombay",
    description: "Advanced to the final 3 of 8 teams in eIPL — an exclusive accelerator for eYIC finalists — with FarmAI.",
    year: "Jan 2026",
  },
  {
    title: "eYIC 2024-25 — National Finalist",
    org: "IIT Bombay",
    description: "Built and pitched the Mitihar Health App prototype through to the national finals.",
    year: "Mar 2025",
  },
];

export const certifications = [
  { name: "Google Gen AI Academy", detail: "Vertex AI, Gemini APIs, Imagen, Multimodal RAG" },
  { name: "Oracle Cloud Infrastructure 2025", detail: "AI Foundations Certified" },
  { name: "IBM Certified", detail: "Prompt Engineering" },
  { name: "AWS Academy Graduate", detail: "Machine Learning Foundations" },
];
