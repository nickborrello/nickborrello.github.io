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
    summary: "Engineering AI extraction pipelines, retail CMS data workflows, and automated evaluation harnesses.",
    achievements: [
      "Built automated evaluation test harnesses to benchmark extraction accuracy and model latency against verified datasets before catalog publishing.",
      "Engineered retail CMS integrations (Bun/Hono, SQLite) to synchronize external supplier data directly into inventory and publishing workflows.",
      "Maintained high-throughput extraction pipelines using Docker, Playwright, and Crawlee.",
    ],
    skills: ["TypeScript", "Python", "Bun / Hono", "SQLite", "Docker", "Playwright", "AI Evaluation"],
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
      "Maintained Azure DevOps CI/CD pipelines and Node.js automation utilities, replacing manual deployment processes.",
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
    title: "AI Product Data Onboarding Pipeline",
    summary: "Production AI pipeline turning messy vendor documents into review-ready catalog records via OCR, entity resolution, bounded agent tool-calling, model routing/fallback, and human-in-the-loop review.",
    highlights: [
      "Ingestion pipeline classifying and extracting data from vendor PDFs, images, and spreadsheets using OCR and vision-language document parsing.",
      "Agentic execution layer with 25 bounded tools resolving product and variant identity across distributor catalogs under privacy, deadline, and token budgets.",
      "Model routing and fallback with fail-closed schema validation on every structured output before human review publishes edits to the retail CMS.",
    ],
    tech: ["TypeScript", "Python", "Bun / Hono", "SQLite", "Docker", "Playwright / Crawlee", "OCR & Document Parsing", "Entity Resolution"],
    image: "/work/baystate-onboarding-review.png",
    imageAlt: "Bay State onboarding review board: vendor product cards moving through discovery, extraction, and human review stages with evidence states and batch progress.",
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
      "RAG & Embeddings",
      "LLM Evaluation",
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
