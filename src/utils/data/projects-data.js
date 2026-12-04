export const projectsData = [
  {
    id: 1,
    name: "ChainTrust – Decentralized Escrow Marketplace",
    category: "Full-Stack Web App",
    description:
      "Architected a 15+ endpoint REST API with Express and Mongoose schemas (Users, Contracts, Disputes) governed by an 8-state finite state machine (Created → Assigned → Funded → Submitted → Approved → Paid, with Disputed/Resolved branches). Implemented JWT auth with bcrypt, 3-role RBAC, Helmet, CORS, and rate limiting.",
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Vite"],
    cover_image: "/projects/chaintrust.svg",
    code: "https://github.com/Pravin1821/Chaintrust-decentralized-escrow",
    demo: "https://chaintrust-decentralized-escrow.vercel.app/",
    demoLabel: "Live",
  },
  {
    id: 2,
    name: "codepi – AI Project Intelligence CLI",
    category: "Open-Source npm CLI",
    description:
      "Built and published an open-source CLI tool giving AI coding assistants persistent memory across sessions, preventing duplicate code generation and cutting token usage by 93% via smart context injection. Features local Xenova vector embeddings with cosine similarity and a unified multi-provider interface (Ollama, NVIDIA, Anthropic, OpenAI).",
    tools: ["Node.js", "TypeScript", "SQLite", "Vector Embeddings", "Commander.js"],
    cover_image: "/projects/codepi.svg",
    code: "https://github.com/Pravin1821/codepi",
    demo: "https://www.npmjs.com/package/%40pravin_sk/codepi",
    demoLabel: "npm",
  },
  {
    id: 3,
    name: "LinkForge – URL Shortener & Analytics Platform",
    category: "Full-Stack Analytics",
    description:
      "Built a full-stack URL shortening platform featuring globally unique case-insensitive custom aliases, QR code generation, and automatic link expiration. Engineered a non-blocking click-analytics pipeline capturing browser, OS, device, and country via User-Agent parsing and IP geolocation without slowing 302 redirects.",
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    cover_image: "/projects/linkforge.svg",
    code: "https://github.com/Pravin1821/LinkForge",
    demo: "https://link-forge-pi.vercel.app/login",
    demoLabel: "Live",
  },
  {
    id: 4,
    name: "EyFi Reward Ladder",
    category: "Web Application",
    description:
      "Interactive reward ladder application implementing tiered progression levels, milestone tracking, and responsive user flows. Explore the GitHub repository for source code and implementation details.",
    tools: ["Reward System", "Progression UI", "GitHub"],
    cover_image: "/projects/eyfi-reward-ladder.svg",
    code: "https://github.com/Pravin1821/eyfi-reward-ladder",
    demo: "",
    demoLabel: "Live",
  },
  {
    id: 5,
    name: "ReachInbox Email Scheduler",
    category: "Backend / Scheduling",
    description:
      "Automated email scheduling platform designed to manage queued outreach jobs, timed delivery workflows, and campaign execution. Check the GitHub repository for architecture and setup details.",
    tools: ["Email Scheduler", "Job Queue", "Automation", "GitHub"],
    cover_image: "/projects/reachinbox-email-scheduler.svg",
    code: "https://github.com/Pravin1821/reachinbox-email-scheduler",
    demo: "",
    demoLabel: "Live",
  },
  {
    id: 6,
    name: "Sensor Telemetry Backend",
    category: "Backend API",
    description:
      "Backend service built to ingest, process, and serve sensor telemetry streams with structured API endpoints and reliable data handling. View the GitHub repository for full source code.",
    tools: ["Telemetry", "REST API", "Backend Service", "GitHub"],
    cover_image: "/projects/sensor-telemetry-backend.svg",
    code: "https://github.com/Pravin1821/sensor-telemetry-backend",
    demo: "",
    demoLabel: "Live",
  },
];
