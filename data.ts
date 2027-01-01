import { CapabilityGroup, ContactLink, EducationItem, ExperienceItem, ProjectItem, UserInfo } from './types';

export const USER_INFO: UserInfo = {
  name: "Nicholas Borrello",
  firstName: "Nick",
  title: "AI & Software Engineer",
  location: "Durham, NC",
  status: "Open to local opportunities",
  positioning: "Agentic Systems & LLM Applications",
  summary: "I build software that connects AI models to real systems — agent workflows, document intelligence pipelines, developer tools, and the infrastructure that keeps them reliable.",
  bio: "I'm an AI & software engineer focused on building reliable systems with modern LLMs. My work spans bounded agent runtimes, data extraction pipelines, and developer tooling — bridging model capabilities with production software engineering.",
};

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-baystate",
    role: "AI & Software Engineer",
    company: "Bay State Pet & Garden",
    period: "Jul 2024 — Present",
    location: "Taunton, MA (Remote)",
    type: "Full-time",
    summary: "Building Catalog Studio, the workspace that turns register exports into reviewed online listings, and the AI research behind it.",
    achievements: [
      "Built Catalog Studio with Next.js and Supabase, taking new products from a register export through AI research and human review to a store-ready file.",
      "Develop with Claude Code day to day, using written project rules, custom skills, and automated test gates to check agent-written code before it merges.",
      "Wrote agent workflows that research products, classify them, and check their images, tying facts to sources and leaving uncertain results for a person to settle.",
      "Earlier, built retail CMS integrations (Bun/Hono, SQLite) and supplier data extraction pipelines (Docker, Playwright, Crawlee), with evaluation harnesses that benchmarked accuracy and latency against verified datasets.",
    ],
    skills: ["TypeScript", "Python", "Next.js", "Supabase", "PostgreSQL", "Docker", "Playwright", "AI Evaluation"],
  },
  {
    id: "exp-allegro",
    role: "Process Engineering Intern",
    company: "Allegro MicroSystems",
    period: "Jun 2023 — Aug 2023",
    location: "Manchester, NH",
    type: "Internship",
    summary: "Built automated test and deployment tooling for semiconductor test infrastructure.",
    achievements: [
      "Developed automated test and deployment services using Python, Java, and Docker to standardize driver updates across engineering equipment.",
      "Maintained Azure CI/CD pipelines that built drivers and deployed them to test equipment, replacing manual deployment, along with Node.js automation utilities.",
    ],
    skills: ["Python", "Java", "Docker", "Azure DevOps", "CI/CD", "Node.js"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-wpi-ms",
    degree: "M.S. Computer Science",
    school: "Worcester Polytechnic Institute",
    period: "Aug 2025",
    location: "Worcester, MA",
    highlights: [
      "Coursework: Machine Learning, Deep Learning, Algorithms, Database Management Systems, Operating Systems, Design of Software Systems, Human-Computer Interaction.",
    ],
  },
  {
    id: "edu-wpi-bs",
    degree: "B.S. Computer Science, With Distinction",
    school: "Worcester Polytechnic Institute",
    period: "May 2024",
    location: "Worcester, MA",
    highlights: [
      "Graduated With Distinction. Dean's List (Fall 2022).",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "p-baystate",
    title: "Bay State Catalog Studio",
    summary: "Product workspace that turns a pet and garden store's abbreviated register exports into accurate online listings. AI agents research each product, and a person approves it before it can be exported.",
    highlights: [
      "Research agents look for the exact product and size, and record the source page, date, and any conflicts. What they can't settle becomes a question for the reviewer.",
      "Each fact shows its source, and missing ones stay visibly blank. A background worker checks the listing again before an approval counts.",
      "Exports contain only approved listings. After an import, a fresh store download is compared with the export to show whether each product matches.",
    ],
    tech: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL", "Zod", "Python", "AI Agent Workflows", "Entity Resolution"],
    image: "/work/baystate-catalog-studio.png",
    imageAlt: "Catalog Studio review screen with made-up products: the batch list on the left, and one dog food's picture, sourced label facts, and Approve and next button on the right.",
    featured: true,
    startDate: "07-2024",
    endDate: "Present",
  },
  {
    id: "p-laplo",
    title: "Laplo",
    summary: "AI resume workspace that tailors a separate copy of your resume to each job posting. Every suggested edit appears as a diff to accept or reject before you export a PDF.",
    highlights: [
      "Structured model output becomes reviewable edit proposals, and the resume changes only when the user accepts one.",
      "Server-side grounding checks drop suggested edits that introduce numbers or technologies the user's own material doesn't support.",
      "Usage metering reserves each AI request, then finalizes or releases it, so retries can recover a lost reply and failed requests don't count against the user's allowance.",
    ],
    tech: ["Next.js", "TypeScript", "React", "Vercel AI SDK", "OpenAI", "Supabase", "PostgreSQL", "Zod"],
    link: "https://laplo.app",
    image: "/work/laplo-workspace.png",
    imageAlt: "Laplo workspace with a fictional sample resume beside the assistant panel, where a suggested edit shows the old and new wording with Reject and Accept buttons.",
    featured: true,
    startDate: "11-2026",
    endDate: "Present",
  },
  {
    id: "p-shopsite",
    title: "ShopSite MCP Server",
    summary: "Model Context Protocol server allowing AI agents to securely query orders, search products, and manage inventory over legacy e-commerce backends.",
    highlights: [
      "Typed tool layer wrapping XML/CGI requests and HMAC-SHA1 authentication into structured LLM tool interfaces.",
      "Typed tools with Zod-validated inputs constrain agent operations before requests reach ShopSite.",
      "Enables natural language querying and automated workflows without exposing direct API credentials.",
    ],
    tech: ["TypeScript", "Model Context Protocol", "Zod", "Node.js", "ShopSite XML/CGI"],
    featured: true,
    startDate: "01-2026",
    endDate: "01-2026",
  },
  {
    id: "p-asl",
    title: "ASL Gesture Recognition",
    summary: "CNN & Transformer models recognizing 100+ American Sign Language gestures using ResNet34 and MediaPipe landmark sequences.",
    tech: ["Python", "PyTorch", "ResNet34", "MediaPipe", "Computer Vision"],
    startDate: "01-2025",
    endDate: "05-2025",
  },
  {
    id: "p-axolotl",
    title: "Axol Auction",
    summary: "Serverless auction site on AWS, built with a team for a WPI design course. I built the authentication and role-based access control, so users could manage only their own listings.",
    tech: ["AWS CDK", "TypeScript", "React", "Node.js", "RBAC"],
    startDate: "11-2024",
    endDate: "11-2024",
  },
  {
    id: "p-nevi",
    title: "NEVI Search Tool",
    summary: "NLP-assisted document search for locating policy evidence across lengthy state NEVI plans using spaCy and keyword/fuzzy matching.",
    tech: ["Python", "spaCy", "PyMuPDF", "NLP", "PyQt6"],
    repoUrl: "https://github.com/nickborrello/NEVI-Search-Tool",
    startDate: "08-2022",
    endDate: "12-2022",
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "ai-applied",
    label: "AI & Applied ML",
    skills: [
      "LLM Agents",
      "Model Context Protocol (MCP)",
      "Tool Calling & Bounds",
      "Structured Outputs",
      "Routing & Fallbacks",
      "LLM Evaluation",
      "Claude Code & Codex",
      "Custom Agent Skills",
      "PyTorch",
    ],
  },
  {
    id: "languages-frameworks",
    label: "Languages & Frameworks",
    skills: [
      "TypeScript",
      "Python",
      "Java",
      "SQL",
      "React",
      "Next.js",
      "Node.js / Bun",
      "Hono",
      "Zod",
    ],
  },
  {
    id: "data-infra",
    label: "Data & Infrastructure",
    skills: [
      "PostgreSQL",
      "SQLite",
      "Supabase",
      "AWS",
      "Azure",
      "Docker",
      "Playwright",
      "Azure DevOps",
      "GitHub Actions",
      "Linux",
    ],
  },
];

export const CONTACTS: ContactLink[] = [
  { platform: "Email", handle: "nvborrello@gmail.com", link: "mailto:nvborrello@gmail.com" },
  { platform: "GitHub", handle: "github.com/nickborrello", link: "https://github.com/nickborrello" },
  { platform: "LinkedIn", handle: "linkedin.com/in/nicholasborrello", link: "https://www.linkedin.com/in/nicholasborrello" },
];

export const RESUME_URL = "/resume.pdf";
