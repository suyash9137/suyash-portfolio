export const profile = {
  name: "Suyash Thorat",
  shortName: "Suyash",
  initials: "ST",
  domain: "suyashthorat.dev",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  coordinates: "19.08° N, 72.88° E",
  degree: "B.Tech Information Technology",
  college: "Vasantdada Patil Pratishthan's College of Engineering",
  collegeShort: "VPPCOE, Mumbai",
  graduationYear: "2029",
  cgpa: "8.6 CGPA",
  roleLine:
    "Full-stack Developer | AI & ML Engineer | Data Science & Analytics | Product Designer",
  roleCompact:
    "Full-stack developer · AI & ML engineer · Data analyst · Product designer",
  email: "9g43.suyashthorat@gmail.com",
  portrait: "/images/suyash-portrait.png",
  github: "https://github.com/suyashh9137/",
  linkedin: "https://www.linkedin.com/in/suyashh9137/",
  availability:
    "Open to internships, engineering roles & international freelance collaborations",
};

export type DisciplineId =
  | "full-stack"
  | "ai-ml"
  | "data-science"
  | "design";

export interface Discipline {
  id: DisciplineId;
  index: string;
  label: string;
  shortLabel: string;
  craftTitle: string;
  tagline: string;
  headline: string;
  headlineAccent: string;
  summary: string;
  bullets: string[];
  tools: string[];
  accentHex: string;
  bgHex: string;
  surfaceHex: string;
  relatedFilter: string;
}

export const disciplines: Discipline[] = [
  {
    id: "full-stack",
    index: "01",
    label: "Full-Stack Development",
    shortLabel: "Full-stack",
    craftTitle: "FULL-STACK SYSTEMS",
    tagline: "WEB APPS · BACKENDS · DATABASES",
    headline: "Full-Stack",
    headlineAccent: "Systems",
    summary:
      "Designing and shipping end-to-end web applications, structured REST APIs, and reliable database schemas from interface to deployment.",
    bullets: [
      "Component-driven interfaces with React, Next.js & Tailwind CSS",
      "Typed API services & data persistence with FastAPI and MongoDB",
      "Authentication flows, QR workflows, and responsive mobile-first layouts",
    ],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "MongoDB", "Git"],
    accentHex: "#7cf0b4",
    bgHex: "#142a1d",
    surfaceHex: "#1b3626",
    relatedFilter: "Full-Stack",
  },
  {
    id: "ai-ml",
    index: "02",
    label: "AI & Machine Learning",
    shortLabel: "AI & ML",
    craftTitle: "AI ENGINEERING",
    tagline: "INTELLIGENT PIPELINES · APPLIED ML",
    headline: "AI & Machine",
    headlineAccent: "Learning",
    summary:
      "Building practical machine learning systems and intelligent workflows that connect real-world inputs with automated reasoning and generation.",
    bullets: [
      "Applied ML pipelines for IoT sensor classification and generative audio",
      "Conservative, deterministic retrieval engines without unnecessary overhead",
      "Integrating model outputs cleanly into usable web interfaces",
    ],
    tools: ["Python", "Machine Learning", "Applied AI", "IoT Integration", "Retrieval Systems"],
    accentHex: "#ff9eb5",
    bgHex: "#2e0f1d",
    surfaceHex: "#3e1729",
    relatedFilter: "AI & ML",
  },
  {
    id: "data-science",
    index: "03",
    label: "Data Science & Analytics",
    shortLabel: "Data & Analytics",
    craftTitle: "DATA SCIENCE & ANALYTICS",
    tagline: "CLEANING · MODELING · INSIGHTS",
    headline: "Data Science",
    headlineAccent: "& Analytics",
    summary:
      "Transforming raw, noisy datasets into structured analysis, clear visual narratives, and evidence-backed product decisions.",
    bullets: [
      "Data cleaning, feature exploration, and structured analytical workflows",
      "Turning operational and sensor data into readable metrics",
      "Python-first pipelines for exploratory analysis and reporting",
    ],
    tools: ["Python", "Data Analytics", "SQL", "Exploratory Analysis", "Visualization"],
    accentHex: "#5ce1e6",
    bgHex: "#0b1a33",
    surfaceHex: "#122647",
    relatedFilter: "Data & Systems",
  },
  {
    id: "design",
    index: "04",
    label: "UI/UX & Product Design",
    shortLabel: "Product Design",
    craftTitle: "INTERFACE DESIGN",
    tagline: "EDITORIAL · SYSTEMS · MOTION",
    headline: "Interface",
    headlineAccent: "Design",
    summary:
      "Shaping interfaces with clear hierarchy, typographic contrast, and purposeful motion so complex software feels effortless to use.",
    bullets: [
      "Grid-driven editorial layouts and reusable design token systems",
      "Interactive prototyping, micro-interactions, and motion choreography",
      "Accessible, responsive experiences across desktop and mobile",
    ],
    tools: ["UI/UX Design", "Design Systems", "Framer Motion", "Prototyping", "Typography"],
    accentHex: "#f4b860",
    bgHex: "#24150b",
    surfaceHex: "#352012",
    relatedFilter: "Design",
  },
];

export type ProjectCategory = "Full-Stack" | "AI & ML" | "Data & Systems" | "Design";

export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  disciplines: string[];
  flagship?: boolean;
  classification: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  features: string[];
  pipeline: { step: string; label: string; detail: string }[];
  link?: string;
  repo?: string;
  accentHex: string;
}

export const projects: Project[] = [
  {
    slug: "uniflow",
    number: "01",
    title: "Uniflow",
    subtitle: "Flagship Committee Operations Platform",
    category: "Full-Stack",
    disciplines: ["Full-Stack", "Product Design"],
    flagship: true,
    classification: "FLAGSHIP // FULL-STACK PLATFORM",
    overview:
      "A centralized college committee operations platform designed to bring structure, security, and clarity to student organization workflows.",
    problem:
      "College committees often coordinate events, approvals, and member responsibilities across scattered chats and spreadsheets, leading to lost context and fragmented handoffs.",
    solution:
      "Uniflow consolidates committee operations into a dedicated, role-aware web platform with structured workflows and a clean interface built for day-to-day student teams.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    features: [
      "Role-aware committee workspace and operations dashboard",
      "Centralized task, event, and coordination flows",
      "Edge-hosted server architecture for responsive access",
    ],
    pipeline: [
      { step: "01", label: "Auth & Roles", detail: "Committee member verification" },
      { step: "02", label: "Workspace", detail: "Structured task & event state" },
      { step: "03", label: "Edge API", detail: "Worker-backed request routing" },
      { step: "04", label: "Sync UI", detail: "Live operational overview" },
    ],
    link: "https://uniflow-server.uniflow-app.workers.dev",
    accentHex: "#d6ff3d",
  },
  {
    slug: "elora",
    number: "02",
    title: "ELORA",
    subtitle: "AI-Powered IoT Smart Composting & Marketplace",
    category: "AI & ML",
    disciplines: ["AI & ML", "Full-Stack", "Data & Systems"],
    classification: "AI + IOT // CIRCULAR ECONOMY",
    overview:
      "An AI-powered IoT smart composting system paired with a decentralized organic waste-to-compost marketplace.",
    problem:
      "Organic waste management is frequently disconnected from local compost demand, while manual composting lacks consistent monitoring of environmental conditions.",
    solution:
      "ELORA pairs sensor-driven composting intelligence with a marketplace layer that connects organic waste generators, smart composting units, and compost buyers.",
    stack: ["Python", "IoT Sensors", "Machine Learning", "Web Platform"],
    features: [
      "Smart composting telemetry and condition monitoring",
      "AI-assisted tracking of composting stages",
      "Decentralized marketplace connecting waste supply and compost output",
    ],
    pipeline: [
      { step: "01", label: "IoT Telemetry", detail: "Moisture & temp readings" },
      { step: "02", label: "ML Analysis", detail: "Compost readiness tracking" },
      { step: "03", label: "Batch Ledger", detail: "Verified organic output" },
      { step: "04", label: "Marketplace", detail: "Local compost exchange" },
    ],
    accentHex: "#ff9eb5",
  },
  {
    slug: "ai-music-generator",
    number: "03",
    title: "AI Music Generator",
    subtitle: "AI-Powered Music Generation Platform",
    category: "AI & ML",
    disciplines: ["AI & ML", "Product Design"],
    classification: "GENERATIVE AI // AUDIO PLATFORM",
    overview:
      "An AI-powered music generation platform built to make expressive audio synthesis accessible through a clean, intuitive web interface.",
    problem:
      "Many audio generation tools expose raw model parameters without thoughtful UX, creating friction for creators who want to iterate quickly on musical ideas.",
    solution:
      "Designed and engineered a streamlined prompt-to-audio experience that bridges generative music models with approachable playback and iteration controls.",
    stack: ["Python", "Generative AI", "Audio Processing", "Web UI"],
    features: [
      "Prompt-driven music generation workflow",
      "Integrated audio preview and playback interface",
      "Iterative generation controls tailored for creators",
    ],
    pipeline: [
      { step: "01", label: "Prompt Input", detail: "Mood & style conditioning" },
      { step: "02", label: "Model Inference", detail: "Audio sequence synthesis" },
      { step: "03", label: "Post-Process", detail: "Waveform normalization" },
      { step: "04", label: "Playback UI", detail: "Interactive audio player" },
    ],
    accentHex: "#ff9eb5",
  },
  {
    slug: "hotel-trp-system",
    number: "04",
    title: "Hotel TRP System",
    subtitle: "Virtual Menu & QR-Based Mobile Ordering",
    category: "Full-Stack",
    disciplines: ["Full-Stack", "Design"],
    classification: "HOSPITALITY // QR ORDERING",
    overview:
      "A virtual menu and QR-code table ordering system built for seamless mobile dining experiences without requiring app downloads.",
    problem:
      "Traditional paper menus and manual order taking slow down table turnover and make real-time menu updates cumbersome for hospitality staff.",
    solution:
      "Hotel TRP System lets guests scan a table QR code to browse a live digital menu and place orders directly, backed by a FastAPI and MongoDB service.",
    stack: ["FastAPI", "MongoDB", "Mobile Web UI", "QR Workflows"],
    features: [
      "Instant QR-code table identification and menu access",
      "Mobile-first digital menu browsing and cart flow",
      "FastAPI backend with MongoDB order persistence",
    ],
    pipeline: [
      { step: "01", label: "QR Scan", detail: "Table context resolution" },
      { step: "02", label: "Digital Menu", detail: "Live item catalog" },
      { step: "03", label: "FastAPI", detail: "Order validation & routing" },
      { step: "04", label: "MongoDB", detail: "Persistent table orders" },
    ],
    accentHex: "#7cf0b4",
  },
  {
    slug: "faq-engine",
    number: "05",
    title: "FAQ Engine",
    subtitle: "Conservative Keyword-Based Retrieval Engine",
    category: "Data & Systems",
    disciplines: ["Data & Systems", "Full-Stack"],
    classification: "RETRIEVAL // DETERMINISTIC SEARCH",
    overview:
      "A conservative, keyword-based retrieval engine engineered to answer structured FAQ queries accurately without relying on LLMs or vector embeddings.",
    problem:
      "LLM- and embedding-based search pipelines can introduce hallucination risk, latency, and unnecessary infrastructure cost for well-defined FAQ corpora.",
    solution:
      "Built a deterministic keyword-matching and scoring engine that prioritizes precision, predictability, and zero-hallucination retrieval.",
    stack: ["Python", "Keyword Indexing", "Information Retrieval", "Text Processing"],
    features: [
      "Zero-LLM, zero-embedding deterministic retrieval",
      "Conservative matching to avoid false-positive answers",
      "Lightweight, inspectable scoring and ranking pipeline",
    ],
    pipeline: [
      { step: "01", label: "Normalize", detail: "Tokenization & cleanup" },
      { step: "02", label: "Keyword Match", detail: "Weighted term lookup" },
      { step: "03", label: "Threshold", detail: "Conservative confidence gate" },
      { step: "04", label: "Response", detail: "Exact verified FAQ entry" },
    ],
    accentHex: "#5ce1e6",
  },
  {
    slug: "luxbyte",
    number: "06",
    title: "Luxbyte",
    subtitle: "Digital Restaurant Platform",
    category: "Design",
    disciplines: ["Design", "Full-Stack"],
    classification: "DIGITAL PRODUCT // HOSPITALITY",
    overview:
      "A digital restaurant platform crafted to elevate online menu discovery, brand storytelling, and guest interaction.",
    problem:
      "Many restaurant websites feel dated or cluttered, failing to reflect the dining atmosphere or guide guests cleanly toward menus and reservations.",
    solution:
      "Luxbyte pairs refined editorial presentation with a structured digital restaurant experience focused on visual clarity and smooth navigation.",
    stack: ["Next.js", "UI/UX Design", "Tailwind CSS", "Responsive Web"],
    features: [
      "Editorial visual hierarchy tailored for hospitality",
      "Structured digital menu and dining showcase",
      "Responsive layout engineered for mobile and desktop guests",
    ],
    pipeline: [
      { step: "01", label: "Brand System", detail: "Typography & tone" },
      { step: "02", label: "Menu UI", detail: "Scannable dish hierarchy" },
      { step: "03", label: "Responsive", detail: "Mobile-ready layout" },
      { step: "04", label: "Interaction", detail: "Smooth page transitions" },
    ],
    accentHex: "#f4b860",
  },
];

export interface ExperienceItem {
  id: string;
  badge: string;
  title: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
  isCurrent?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    id: "ds-ai-internship",
    badge: "CURRENT INTERNSHIP",
    title: "DATA SCIENCE & AI INTERN",
    role: "Data Science & AI Engineering Intern",
    period: "Present",
    location: "Data Science & AI",
    isCurrent: true,
    highlights: [
      "Currently working in Data Science & AI, applying analytical and machine learning workflows to practical problems.",
      "Exploring structured datasets, model experimentation, and evaluation pipelines to support engineering decisions.",
      "Bridging data exploration, applied intelligence, and clean software architecture.",
    ],
    tags: ["Python", "Data Science", "AI & ML"],
  },
  {
    id: "intl-freelance",
    badge: "FREELANCE",
    title: "INDEPENDENT FREELANCER",
    role: "International Client Collaborations",
    period: "Freelance · Editable",
    location: "International Clients (Outside India)",
    highlights: [
      "Worked with clients from outside India on freelance digital and technology projects.",
      "Delivered end-to-end technical and product solutions tailored to remote stakeholder requirements.",
      "Client specifics, project scopes, and timelines remain cleanly editable here in lib/data.ts.",
    ],
    tags: ["International Clients", "Full-Stack", "Product Design"],
  },
  {
    id: "qskill-intern",
    badge: "PROJECT INTERNSHIP",
    title: "QSKILL",
    role: "Project-based Intern",
    period: "Completed",
    location: "Web Engineering",
    highlights: [
      "Built a translation web application using React, Tailwind CSS, Next.js, and Git.",
      "Focused on clean component structure, responsive styling, and collaborative version control.",
      "Delivered frontend workflows aligned with practical user interaction.",
    ],
    tags: ["React", "Next.js", "Tailwind CSS", "Git"],
  },
];

export const atAGlance = [
  {
    value: "2025–29",
    title: "B.Tech Information Technology",
    subtitle: "VPPCOE, Mumbai · Expected 2029",
    detail: "Undergraduate engineering focus across software, AI, and systems.",
  },
  {
    value: "8.6 CGPA",
    title: "Academic Standing",
    subtitle: "Consistent Engineering Record",
    detail: "Balancing coursework with hands-on product and systems building.",
  },
  {
    value: "INTL",
    title: "Freelance Collaborations",
    subtitle: "Clients Outside India",
    detail: "Worked independently with international clients on digital and technology builds.",
  },
  {
    value: "SIH LEAD",
    title: "Smart India Hackathon",
    subtitle: "Team Leadership",
    detail: "Leading multidisciplinary team coordination, architecture, and delivery.",
  },
];

export const skillGroups = [
  {
    title: "FULL-STACK",
    accent: "#7cf0b4",
    items: [
      { code: "RE", name: "React" },
      { code: "NX", name: "Next.js" },
      { code: "TS", name: "TypeScript" },
      { code: "TW", name: "Tailwind CSS" },
      { code: "FA", name: "FastAPI" },
      { code: "MG", name: "MongoDB" },
    ],
  },
  {
    title: "AI & ML",
    accent: "#ff9eb5",
    items: [
      { code: "PY", name: "Python" },
      { code: "ML", name: "Machine Learning" },
      { code: "IR", name: "Keyword Retrieval" },
      { code: "AU", name: "Generative Audio" },
      { code: "IO", name: "Smart IoT + AI" },
    ],
  },
  {
    title: "DATA & ANALYTICS",
    accent: "#5ce1e6",
    items: [
      { code: "DA", name: "Data Analytics" },
      { code: "ED", name: "Exploratory Analysis" },
      { code: "SQ", name: "Structured Querying" },
      { code: "VZ", name: "Data Visualization" },
      { code: "PP", name: "Data Pipelines" },
    ],
  },
  {
    title: "DESIGN & CRAFT",
    accent: "#f4b860",
    items: [
      { code: "UI", name: "Interface Design" },
      { code: "UX", name: "Product Thinking" },
      { code: "DS", name: "Design Systems" },
      { code: "FM", name: "Framer Motion" },
      { code: "GT", name: "Git & Workflows" },
    ],
  },
];

export const beyondTerminal = [
  {
    tag: "LEADERSHIP",
    meta: "SIH Team Lead",
    title: "Smart India Hackathon",
    description:
      "Led team problem framing, system architecture decisions, and cross-functional execution under hackathon constraints.",
    gradient: "from-lime/20 via-emerald-500/10 to-transparent",
    rotate: "-rotate-2",
  },
  {
    tag: "SYSTEMS",
    meta: "Flagship Builder",
    title: "End-to-End Product Craft",
    description:
      "Enjoy taking ambiguous operational problems—from campus committees to hospitality—and turning them into clean software.",
    gradient: "from-sky-400/20 via-cyan-500/10 to-transparent",
    rotate: "rotate-1",
  },
  {
    tag: "RESEARCH",
    meta: "AI & Data",
    title: "Pragmatic Intelligence",
    description:
      "Exploring where deterministic retrieval outperforms heavy LLMs, alongside applied ML for IoT and creative audio.",
    gradient: "from-pink-400/20 via-rose-500/10 to-transparent",
    rotate: "-rotate-1",
  },
  {
    tag: "DESIGN",
    meta: "Editorial UI",
    title: "Typography & Motion",
    description:
      "Deep interest in editorial grid systems, expressive serif/sans pairings, and tactile web micro-interactions.",
    gradient: "from-amber-400/20 via-orange-500/10 to-transparent",
    rotate: "rotate-2",
  },
];
