/**
 * content.ts — single source of truth for all portfolio data.
 * Ported from the original index.html so components stay declarative.
 */

/* ── Hero ── */
export const TYPING_ROLES = [
  'Software Engineer',
  'AI / ML Engineer',
  'Full-Stack Developer',
  'Data Engineer',
  'Research Engineer',
]

/* ── Experience visibility ──
   Archived for now: false hides the Experience section, its nav link, and the
   terminal's experience answers, and renumbers the sections that follow.
   The data (JOURNEY, below) is kept as-is; set true to bring it all back. */
export const SHOW_EXPERIENCE = true

/* ── Nav ── */
export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
].filter((l) => SHOW_EXPERIENCE || l.id !== 'journey')

export const SECTION_IDS = ['home', ...NAV_LINKS.map((l) => l.id)]

/** Two-digit number in a section's label ("01 About"), following the visible order. */
export const sectionNum = (id: string) => String(NAV_LINKS.findIndex((l) => l.id === id) + 1).padStart(2, '0')

/* ── Marquee ── */
export const MARQUEE_ITEMS: { text: string; hi?: boolean }[] = [
  { text: 'Full-Stack Engineering', hi: true },
  { text: 'Python · TypeScript · React · Next.js' },
  { text: 'AI / ML Research', hi: true },
  { text: 'IEEE Published · ICC-ROBINS 2024' },
  { text: 'LLMs & Fine-Tuning', hi: true },
  { text: 'QLoRA · RAG · LangGraph · pgvector' },
  { text: 'Production Systems', hi: true },
  { text: 'PostgreSQL · Docker · CI/CD · WebAssembly' },
]

/* ── About ── */
export const PHILOSOPHY = [
  { icon: '⟳', text: 'Iterate fast, ship with care' },
  { icon: '◎', text: 'Systems thinking, not just features' },
  { icon: '△', text: 'Research-informed engineering' },
]

export interface Pillar {
  title: string
  desc: string
  chips: string[]
}

export const PILLARS: Pillar[] = [
  {
    title: 'Full-Stack Engineering',
    desc: 'End-to-end systems from API design to production UIs. React, Next.js, Node.js, PostgreSQL, and FastAPI, shipped to production.',
    chips: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'FastAPI', 'Drizzle ORM'],
  },
  {
    title: 'AI / ML Research',
    desc: 'IEEE-published research in medical imaging, plus production ML rigor: CNN benchmarking, transformers, QLoRA-fine-tuned LLMs, calibration, and ONNX-served inference.',
    chips: ['TensorFlow', 'PyTorch', 'Hugging Face', 'BERT', 'QLoRA', 'Gemini API', 'ONNX Runtime'],
  },
  {
    title: 'Data Engineering & Analytics',
    desc: 'ETL pipelines, normalized schema design, forecasting, and decision-intelligence dashboards that turn raw datasets into auditable, actionable decisions.',
    chips: ['ETL', 'Airflow', 'Tableau', 'Apache ECharts', 'Forecasting', 'Statistical Modeling', 'SQL'],
  },
  {
    title: 'Cloud & Systems Design',
    desc: 'Cloud infrastructure, containerization, multi-tenant and real-time architecture, auth (OAuth, JWT, RBAC), and API design built for reliability.',
    chips: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Turborepo', 'Serverless', 'System Design'],
  },
]

export interface Education {
  degree: string
  school: string
  period: string
  gpa: string
  gpaLabel: string
  coursework: string[]
  delay: string
}

export const EDUCATION: Education[] = [
  {
    degree: 'Master of Science (MS) in Computer Science',
    school: 'Indiana University Bloomington, IN, USA',
    period: 'Aug 2024 – May 2026',
    gpa: '3.84/4.0',
    gpaLabel: 'GPA: 3.84 out of 4.0',
    coursework: [
      'Applied Machine Learning',
      'Advanced Database Concepts',
      'Applied Algorithms',
      'Engineering Cloud Computing',
      'Fundamentals of LLMs',
      'Software Engineering',
      'Computer Networks',
      'Distributed Systems',
    ],
    delay: '.15s',
  },
  {
    degree: 'Bachelor of Technology (BTech) in Computer Science & Engineering',
    school: 'Kalinga Institute of Industrial Technology (KIIT University), Bhubaneswar, India',
    period: 'Aug 2020 – May 2024',
    gpa: '8.85/10.0',
    gpaLabel: 'GPA: 8.85 out of 10.0',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Object-Oriented Programming',
      'Machine Learning',
    ],
    delay: '.22s',
  },
]

export interface Certification {
  issuer: string
  name: string
  /** Month and year earned, e.g. "Sep 2026". */
  date: string
  /** ISO year-month, for <time dateTime>. */
  datetime: string
  /** Public verification page, when the issuer provides one. */
  verify?: string
}

/** Featured: shown as full tiles, with a verification link. */
export const CERTIFICATIONS: Certification[] = [
  { issuer: 'Oracle University', name: 'Oracle Certified Foundations Associate - Agentic AI', date: 'Sep 2026', datetime: '2026-09', verify: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=2DF428C813E7A33DA925DB9E030385DA4FB6699D7109218C35E27AA01AEBF489' },
  { issuer: 'McKinsey.org', name: 'McKinsey.org Forward Program', date: 'Dec 2026', datetime: '2026-12', verify: 'https://www.credly.com/badges/1e4c3606-5739-4654-9e7a-0c7d2d756b65/linked_in_profile' },
  { issuer: 'DeepLearning.AI (Coursera)', name: 'Neural Networks and Deep Learning', date: 'Sep 2023', datetime: '2023-09', verify: 'https://coursera.org/verify/ZKQGVGVJGDX7' },
  { issuer: 'DeepLearning.AI (Coursera)', name: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization', date: 'Sep 2023', datetime: '2023-09', verify: 'https://coursera.org/verify/ZLN2LZ2YZNLE' },
  { issuer: 'AWS Academy', name: 'AWS Academy Graduate - AWS Academy Introduction to Cloud, Semester 1', date: 'Jul 2023', datetime: '2023-07', verify: 'https://credly.com/go/y7D2u8ge' },
]

/** Additional certifications and courses: a compact, collapsed list. */
export const ADDITIONAL_CERTIFICATIONS: Certification[] = [
  { issuer: 'DataCamp', name: 'Introduction to SQL', date: 'Aug 2025', datetime: '2025-08' },
  { issuer: 'DataCamp', name: 'Joining Data in SQL', date: 'Sep 2025', datetime: '2025-09' },
  { issuer: 'DataCamp', name: 'Introduction to Snowflake', date: 'Sep 2025', datetime: '2025-09' },
  { issuer: 'DataCamp', name: 'NoSQL Concepts', date: 'Oct 2025', datetime: '2025-10' },
  { issuer: 'LinkedIn Learning', name: 'Introduction to Neo4j', date: 'Oct 2025', datetime: '2025-10' },
  { issuer: 'LinkedIn Learning', name: 'Introduction to Cassandra', date: 'Nov 2025', datetime: '2025-11' },
  { issuer: 'HackerRank', name: 'React (Basic)', date: 'Jun 2023', datetime: '2023-06' },
  { issuer: 'HackerRank', name: 'Problem Solving (Intermediate)', date: 'Sep 2022', datetime: '2022-09' },
  { issuer: 'HackerRank', name: 'Problem Solving (Basic)', date: 'Sep 2022', datetime: '2022-09' },
]

/* ── Skills — six categorized groups, each with labeled sub-categories.
   Every skill from the knowledge-doc master list appears exactly once. ── */
export interface SkillSubGroup {
  label: string
  skills: string[]
}

export interface SkillCategory {
  id: string
  label: string
  blurb: string
  groups: SkillSubGroup[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Programming & Frontend",
    blurb: "Languages and the interface layer",
    groups: [
      { label: "Programming Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "C/C++", "SQL"] },
      { label: "Frontend", skills: ["React", "Next.js", "React Native", "Expo", "Vite", "HTML5", "CSS3", "Tailwind CSS", "React Query", "Zustand", "React Hook Form", "GSAP", "WebGL", "Monaco Editor", "Recharts", "Apache ECharts", "Web Accessibility (WCAG AA)", "Web Performance Optimization"] },
      { label: "Browser APIs", skills: ["MediaRecorder", "Canvas", "Web Speech API", "Web Crypto API", "Web Workers", "WebAssembly (Pyodide)", "IndexedDB"] },
    ],
  },
  {
    id: "backend",
    label: "Backend, APIs & Architecture",
    blurb: "Services, APIs, auth and system design",
    groups: [
      { label: "Backend & APIs", skills: ["Node.js", "Express.js", "Fastify", "FastAPI", "REST APIs", "Next.js Server Actions", "WebSockets", "Server-Sent Events", "Swagger/OpenAPI", "Zod", "Pydantic", "APScheduler"] },
      { label: "Auth & Security", skills: ["OAuth 2.0", "JWT", "bcrypt", "better-auth", "Role-Based Access Control", "Rate Limiting"] },
      { label: "Systems & Architecture", skills: ["System Design", "API Design", "Multi-Tenant Architecture", "Real-Time Systems", "Caching", "Fault Tolerance", "Serverless Architecture", "Monorepo Architecture"] },
    ],
  },
  {
    id: "data",
    label: "Databases & Data Engineering",
    blurb: "Storage, pipelines and analytics",
    groups: [
      { label: "Databases & Storage", skills: ["PostgreSQL", "Neon", "pgvector", "Oracle AI Vector Search", "DynamoDB", "MySQL", "MongoDB", "Redis", "Firebase (Auth, Firestore)", "Neo4j", "SQLite", "Drizzle ORM", "Prisma", "SQLAlchemy"] },
      { label: "Data Engineering & Analytics", skills: ["Pandas", "NumPy", "Matplotlib", "Tableau", "Apache Airflow", "ETL Pipelines", "Data Modeling", "Forecasting", "Statistical Modeling", "Backtesting", "A/B Testing"] },
    ],
  },
  {
    id: "ai",
    label: "AI, Machine Learning & LLMs",
    blurb: "Deep learning, LLMs and fine-tuning",
    groups: [
      { label: "AI / ML", skills: ["PyTorch", "TensorFlow/Keras", "Scikit-learn", "Transformers", "CNNs (VGG16, InceptionV3, EfficientNetB3)", "Transfer Learning", "Computer Vision (OpenCV)", "BERT", "ONNX Runtime", "Grad-CAM", "Prompt Engineering"] },
      { label: "LLMs & Fine-Tuning", skills: ["Qwen2.5", "LLM Fine-Tuning", "QLoRA", "PEFT/LoRA", "4-bit Quantization (bitsandbytes)", "lm-evaluation-harness", "Gemini API", "Ollama", "RAG", "LangChain", "LangGraph", "Multi-Agent Workflows", "Model Context Protocol (MCP)", "OpenAI Agents SDK", "OpenAI Responses API", "Tool Use & Function Calling", "Agent Handoffs", "Agent Guardrails & Safety", "Embeddings & Vector Search (sentence-transformers, pgvector/HNSW)", "Citation Grounding & Hallucination Checks", "LLM Evaluation (Recall@k, MRR, ROUGE-L, BERTScore)", "Structured Generation"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & Security",
    blurb: "Infra, delivery and DevSecOps",
    groups: [
      { label: "Cloud & DevOps", skills: ["AWS (EC2, S3, Lambda, RDS, CloudFront)", "Oracle Cloud Infrastructure (OCI)", "Vercel", "Render", "Cloudinary", "Expo EAS", "Docker", "CI/CD (GitHub Actions)", "Git", "pnpm Workspaces", "Turborepo", "ServiceNow"] },
      { label: "Security & DevSecOps", skills: ["Secrets Detection (SAST)", "Shannon Entropy Analysis", "Git History Auditing", "SARIF / GitHub Code Scanning", "Application Security Auditing (IDOR, Broken Access Control, Path Traversal)"] },
    ],
  },
  {
    id: "testing",
    label: "Testing, Quality & MLOps",
    blurb: "Tests, evaluation and reliability",
    groups: [
      { label: "Testing & Quality", skills: ["Vitest", "pytest", "Unit & Integration Testing", "TypeScript strict mode", "ESLint"] },
      { label: "MLOps & Experimentation", skills: ["Model Evaluation & Benchmarking", "Inference Optimization", "Experiment Tracking", "Hyperparameter Tuning", "Cross-Validation", "Error Analysis", "Data Leakage Auditing", "Confidence Calibration", "Uncertainty Estimation (Test-Time Augmentation)", "Robustness Testing", "OOD Testing", "Data Drift Detection", "Model Cards", "Hugging Face (Hub, Spaces, Inference)", "Gradio"] },
    ],
  },
]

/* ── Journey ── */
export interface JourneyEntry {
  period: string
  datetime: string
  type: string
  role: string
  company: string
  /** Omitted when not recorded (rendered only if present). */
  location?: string
  desc?: string
  current?: boolean
  bullets: string[]
  chips: string[]
  delay?: string
}

export const JOURNEY: JourneyEntry[] = [
  {
    period: "Jun 2026 – Present",
    datetime: "2026-06",
    type: "Full-Time · Remote",
    role: "Senior Consultant",
    company: "Heartland Community Network",
    location: "Indiana, United States · Remote",
    desc: "Technology consulting practice serving Indiana businesses with software engineering, AI, automation, and analytics work.",
    current: true,
    bullets: [
      "Architect and ship full-stack applications, REST APIs, dashboards, and workflow automations for Indiana business clients, owning delivery from design through testing, deployment, debugging, and maintenance",
      "Build AI-powered features and LLM-driven automations that cut manual work and speed up information retrieval for client teams",
      "Turn ambiguous business requirements into scalable technical designs, working directly with engineering, data, and operations stakeholders",
      "Deliver cross-platform mobile work (React Native, Expo, Node.js, AWS DynamoDB) on a confidential client app: closed a privilege-escalation flaw across 3 unprotected admin endpoints and unblocked a team-wide build failure",
      "Write solution architectures, technical roadmaps, and implementation docs that speed up handoff and long-term maintainability",
    ],
    chips: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "AWS DynamoDB", "LLMs / AI"],
  },
  {
    period: "Aug 2025 – Present",
    datetime: "2025-08",
    type: "Part-Time · On-site",
    role: "Consultant - University Information Technology Services (UITS)",
    company: "Indiana University",
    location: "Bloomington, Indiana, United States · On-site",
    desc: "Technical support and systems administration for university-wide infrastructure, including enterprise applications, identity systems, and end-user computing.",
    current: true,
    bullets: [
      "Resolve 100+ technical issues weekly across desktop, mobile, and enterprise applications using structured troubleshooting and root-cause analysis",
      "Support enterprise identity and access management, including authentication, authorization, account provisioning, and lifecycle workflows",
      "Diagnose hardware, software, and network failures to keep services reliable for a large user base",
      "Document recurring incidents and fixes in ServiceNow, improving knowledge reuse and consistency across the support team",
      "Coordinate escalations with cross-functional IT teams to restore service on complex incidents",
    ],
    chips: ["Identity & Access", "ServiceNow", "Troubleshooting", "Root-Cause Analysis", "Enterprise IT"],
    delay: ".1s",
  },
  {
    period: "Jan 2026 – Jun 2026",
    datetime: "2026-01",
    type: "Part-Time · Hybrid",
    role: "Software Engineer",
    company: "Global Health Impact Project · Indiana University",
    location: "Bloomington, IN, US",
    desc: "Global health analytics platform that models pharmaceutical intervention impact across populations (treatment coverage, efficacy, and outcomes) through large-scale forecasting workflows.",
    bullets: [
      "Built full-stack analytics features in React, TypeScript, and Python so researchers could evaluate pharmaceutical intervention coverage, efficacy, and population-level outcomes",
      "Developed backend services and data pipelines for treatment-coverage modeling and large-scale health forecasting",
      "Designed and maintained REST APIs connecting analytical services to interactive forecasting dashboards",
      "Optimized database queries and backend processing to keep the app responsive as analytical workloads grew",
      "Found and fixed bottlenecks and production issues across the stack, turning researcher requirements into reliable features",
    ],
    chips: ["React", "TypeScript", "Python", "REST APIs", "SQL", "Data Pipelines"],
    delay: ".2s",
  },
  {
    period: "Jan 2023 – Jul 2024",
    datetime: "2023-01",
    type: "Remote",
    role: "Software Engineer",
    company: "Mindfire Solutions",
    bullets: [
      "Developed backend services for a healthcare workflow platform using Django REST Framework and PostgreSQL, implementing role-based permissions, audit logging, and versioned REST APIs",
      "Improved database reporting performance through SQL query profiling, composite indexing, and materialized views for complex aggregations",
      "Integrated payment and notification systems using signed webhooks, idempotent event handlers, and Celery/Redis retry queues",
      "Prototyped document question-answering using FastAPI, OpenAI embeddings, and FAISS, evaluating retrieval accuracy and implementation trade-offs",
    ],
    chips: ["Python", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "FastAPI", "FAISS"],
    delay: ".3s",
  },
  {
    period: "Jan 2022 – Dec 2022",
    datetime: "2022-01",
    type: "Internship · Remote",
    role: "Software Engineering Intern",
    company: "Mindfire Solutions",
    bullets: [
      "Developed and maintained Django REST Framework endpoints, serializers, and PostgreSQL migrations under senior engineer supervision",
      "Investigated application defects using logs, implemented fixes, and added pytest regression tests to improve backend reliability",
    ],
    chips: ["Python", "Django REST Framework", "PostgreSQL", "pytest"],
    delay: ".4s",
  },
]

/* ── Projects ── */
export type ProjectType = 'fs' | 'ml' | 'dt' | 'sys'

export interface ProjectBadge {
  label: string
  cls: 'fs' | 'ml' | 'dt' | 'sys' | 'pub' | 'wip'
}

export interface ProjectStat {
  value: string
  suffix?: string
  label: string
}

/** Expanded case study shown in the project detail drawer. */
export interface ProjectCaseStudy {
  problem: string
  approach: string
  result: string
  highlights: string[]
}

export interface Project {
  /** A project can belong to more than one category. */
  types: ProjectType[]
  num: string
  title: string
  desc: string
  badges: ProjectBadge[]
  chips: string[]
  /** Screenshot shown in the case-study drawer. Omit and the figure is skipped. */
  image?: string
  live?: string
  repo?: string
  paper?: string
  model?: string
  /** Non-link footnote for internal/private work (e.g. university project). */
  note?: string
  stats?: ProjectStat[]
  study?: ProjectCaseStudy
  delay?: string
}

export const PROJECT_FILTERS: { id: ProjectType; label: string }[] = [
  { id: 'fs', label: 'Full-Stack & Software Engineering' },
  { id: 'ml', label: 'AI, Machine Learning & LLMs' },
  { id: 'dt', label: 'Data & Decision Intelligence' },
  { id: 'sys', label: 'Systems, Security & Infrastructure' },
]

export const PROJECTS: Project[] = [
  {
    types: ["ml", "sys"],
    num: "01",
    title: "NeuroClass - Agentic MRI Research & Explainability Platform",
    desc: "Research and education platform built on an IEEE 2024 brain-tumor MRI paper: the published benchmark preserved, a post-publication leakage audit and retrained model, and a $0 agentic platform that shows, for each MRI slice, calibrated confidence, Grad-CAM, a reliability level, citation-verified literature explanations, and human review. Not a medical device.",
    badges: [
      { label: "AI / ML", cls: "ml" },
      { label: "Systems", cls: "sys" },
      { label: "IEEE 2024", cls: "pub" },
    ],
    chips: ["Python", "ONNX Runtime", "LangGraph", "Gemini", "pgvector (Neon)", "FastAPI", "Next.js 16", "Hugging Face"],
    image: "/projects/braintumor.png",
    live: "https://neuroclass-lab.vercel.app",
    repo: "https://github.com/Udit013/Brain_Tumor_Classificatioin",
    paper: "https://doi.org/10.1109/ICC-ROBINS60238.2024.10533941",
    model: "https://huggingface.co/Udit013/brain-tumor-efficientnetb3",
    stats: [
      { value: "93.44", suffix: "%", label: "Retrained Accuracy" },
      { value: "241", label: "Papers in RAG" },
    ],
    study: {
      problem: "A published 99.844% is not something a researcher can trust about a single prediction. That figure was scored on 639 of 640 images, about half the test set, and nobody had checked whether test images had near-copies in training, whether the confidence meant anything, or why the model chose what it chose.",
      approach: "Audited the paper's benchmark and retrained the model honestly on a leakage-safe split, then built a LangGraph workflow around each analysis: ONNX inference with calibrated confidence and analytic Grad-CAM, deterministic reliability rules, hybrid retrieval over openly licensed literature, a verifier that removes unsupported claims, and human review that survives restarts.",
      result: "A live research platform (Next.js on Vercel, FastAPI on a free Hugging Face Space, Neon Postgres + pgvector, Gemini free tier) running at $0, with the paper's claims, the measured numbers, and the platform's limitations kept clearly separate.",
      highlights: [
        "Co-authored an IEEE ICC-ROBINS 2024 paper benchmarking 4 CNNs for 4-class brain-tumor MRI classification on 7,023 images, then audited it across 8.96M train/test image pairs, finding 44.6% of test images near-duplicated in training (95.9% vs 85.7% accuracy on leaked vs novel scans) and three silent correctness bugs, including a TensorFlow-Metal graph-mode defect worth 3.6 points",
        "Retrained the deployed classifier on a leakage-safe split, raising accuracy 90.25% → 93.44%, novel-image accuracy 85.7% → 89.4%, glioma recall 64.3% → 79.5%, and accuracy under 30 corruptions 67.3% → 90.7% (McNemar p = 1.4e-6), with calibration error cut 0.188 → 0.022",
        "Removed TensorFlow from serving by exporting an ONNX graph with the last conv map and computing Grad-CAM in closed form, cutting latency 89 → 41 ms and memory 803 → 262 MB per image, verified within 5e-6 of TensorFlow on all 1,600 test images",
        "Built a LangGraph analysis workflow (validate → infer → assess → retrieve → explain → verify → human review → report) with Postgres checkpoints whose paused reviews survive production restarts, and deterministic reliability rules that separate 96.0%-accurate \"standard\" results from 47.4% \"caution\" ones",
        "Built scientific RAG over 241 CC-licensed PubMed Central papers (7,355 chunks, pgvector on Neon) reaching recall@10 1.00 / MRR 0.953 at 27 ms, with a citation verifier; a live Gemini evaluation (68 free-tier calls, $0) raised fact recall 0.66 → 0.75 and citation precision 0.59 → 0.93, and exposed a verifier bug that was fixed and documented",
        "Shipped the platform at $0 (Vercel, Hugging Face Space, Neon Free, Gemini free tier) with a zero-billing LLM guard, reviewer-code authorization, data deletion and retention, 91 backend tests, 12/12 production browser journeys, and a 4-job CI that installs Hugging Face's exact dependency set",
      ],
    },
  },
  {
    types: ["ml", "sys"],
    num: "02",
    title: "Veritome - Biomedical RAG & QLoRA Assistant",
    desc: "Production biomedical research assistant answering clinical questions with grounded, cited evidence using RAG, a LangGraph multi-agent workflow, and a QLoRA-tuned Qwen2.5-7B on 100% free-tier infrastructure.",
    badges: [
      { label: "AI / ML", cls: "ml" },
      { label: "Systems", cls: "sys" },
    ],
    chips: ["Python", "Qwen2.5-7B", "QLoRA", "LangGraph", "RAG", "pgvector", "FastAPI"],
    image: "/projects/biomed.png",
    live: "https://huggingface.co/spaces/Udit013/biomed-assistant",
    repo: "https://github.com/Udit013/biomed-llm-peft",
    model: "https://huggingface.co/Udit013/qwen2.5-7b-medmcqa-qlora-5k",
    stats: [
      { value: "64.5", suffix: "%", label: "PubMedQA (OOD)" },
      { value: "3.4", suffix: "K", label: "RAG Chunks" },
    ],
    study: {
      problem: "A language model that answers a clinical question fluently but cannot show where the answer came from is unusable for research. The open question was narrower than \"does fine-tuning help\"; it was when fine-tuning helps, at what inference cost, and whether retrieval does more of the work.",
      approach: "Fine-tuned Qwen2.5-7B with 4-bit QLoRA, built a retrieval pipeline over real biomedical literature, and put both behind a LangGraph agent workflow that verifies each claim against retrieved sources, then measured all four combinations against each other.",
      result: "A live assistant returning grounded, [n]-cited answers with every factual claim checked against retrieved sources, served end to end (Gradio Space → FastAPI → Neon → Hugging Face Inference) on free-tier infrastructure.",
      highlights: [
        "QLoRA-fine-tuned Qwen2.5-7B-Instruct (4-bit NF4, r=16, only 0.92% of parameters trainable) on a 5K-question MedMCQA subset on a single free 16 GB Colab T4, publishing the adapter to the Hugging Face Hub with a model card",
        "Measured what fine-tuning actually buys on matched n=200 lm-evaluation-harness runs: +16.5 pp out-of-domain on PubMedQA (48.0% → 64.5%) but a within-noise +2.5 pp in-domain on MedMCQA (47.5% → 50.0%)",
        "Indexed 733 PubMed abstracts into 3,410 retrievable chunks in Neon PostgreSQL + pgvector (384-dim, HNSW) through NCBI E-utilities ingestion, sentence-aware chunking, bge-small embeddings, metadata filters, and optional cross-encoder reranking",
        "Built a LangGraph Planner → Retrieval → Answer → Verify workflow with embedding-based per-claim citation verification, eliminating false \"unsupported\" flags that word-overlap matching produced (0.74–0.86 cosine vs a 0.6 threshold)",
        "Fit the production serving path onto a 512 MB free instance by making it torch-free: local ONNX query embeddings, a vector-store abstraction, and the LLM called through Hugging Face Inference",
        "Built a 4-way evaluation harness (Base / Fine-tuned / Base + RAG / Fine-tuned + RAG) scoring retrieval (Recall@k, MRR), generation (citation coverage, groundedness, ROUGE-L, BERTScore), and cost (p50/p95 latency, tokens)",
      ],
    },
    delay: ".12s",
  },
  {
    types: ["fs", "ml"],
    num: "03",
    title: "PrepWise - AI Voice Interview Platform",
    desc: "AI interview platform running adaptive voice interviews with a conversational interviewer that follows up on what the candidate actually said and reacts to hesitation and confidence, plus live coding rounds with in-browser code execution, company-specific styles, and questions targeted at a pasted job description and/or résumé, entirely on browser-native and free-tier infrastructure.",
    badges: [
      { label: "Full-Stack", cls: "fs" },
      { label: "AI / ML", cls: "ml" },
    ],
    chips: ["Next.js 15", "TypeScript", "Gemini 3.5 Flash-Lite", "Vercel AI SDK v5", "Web Speech API", "Monaco Editor", "Pyodide / WASM", "Firebase"],
    image: "/projects/prepwise.png",
    live: "https://prepwise-studio.vercel.app",
    repo: "https://github.com/Udit013/ai_mock_interview_prep",
    stats: [
      { value: "5", label: "Interview Formats" },
      { value: "243", label: "Tests in CI" },
    ],
    study: {
      problem: "Interview practice tools ask scripted questions and score the words you type. They ignore how you actually come across under pressure, rarely follow up on what you just said, and cannot run a real coding round, the things that decide onsite outcomes.",
      approach: "Built a conversational interviewer on Gemini that follows up on the candidate's actual answers and measures how they speak, not just what they say, kept in line by deterministic guards the model can't override, and paired it with a CoderPad-style live coding round that executes real code in the browser: no paid speech services, no backend runners.",
      result: "Five interview formats (technical, behavioral, mixed, system design, and live coding) with replay, shareable reports, and progress tracking, running at $0 infrastructure cost.",
      highlights: [
        "Made the interviewer react to how candidates answer: the browser measures hesitation, pace, and filler density, and in live Gemini runs a hesitant answer dropped the confidence estimate from 50 to 20 and triggered a fundamentals probe while a composed one raised it to 80, all in one schema-validated LLM call per turn",
        "Raised free AI capacity from 20 to 1,000 requests/day and cut latency (question generation ~8–10 s → ~2.5 s, interview turns ~4–7 s → ~2–2.5 s), and turned raw Gemini overload errors into a one-line message with Try again through classified failures, exponential backoff with jitter, model failover, and a 40 s budget",
        "Built job-description–targeted interviews that mirror a real loop: a code-decided question split (2 / 2 / 1 for five questions) links the résumé to the role's requirements, probes gaps, and tests fit, with the pasted posting treated as untrusted input capped at 6,000 characters",
        "Made interviews feel like a conversation rather than a questionnaire with deterministic guards: a 3-turn cap per topic, a forward-only question index, one question per turn, stripped scripted openers, and content-word similarity scoring that eliminates reworded duplicate questions",
        "Cut per-interview speech costs to $0 across 5 formats with browser-native recognition and synthesis, and shipped live coding rounds that run JavaScript and Python in a terminable Web Worker with lazily loaded Pyodide (WASM), killing infinite loops at 5 s (JS) / 15 s (Python)",
        "Hardened the app with a nonce-based Content-Security-Policy (no unsafe-inline or unsafe-eval on any page), cut the public Server Action surface from 19 to 9 to close a class of IDOR flaws, added Google sign-in from server-verified tokens, and upgraded the AI SDK v4 → v5, all covered by a 243-test Vitest suite in CI",
      ],
    },
    delay: ".06s",
  },
  {
    types: ["fs", "ml", "dt"],
    num: "04",
    title: "CoreSightIQ - Decision Intelligence Engine",
    desc: "Unified decision-intelligence platform (ingest → score → recommend → report → advise) spanning product, retail, and market analytics on a reusable core engine, with walk-forward backtesting and calibration so every accuracy claim is auditable.",
    badges: [
      { label: "Full-Stack", cls: "fs" },
      { label: "AI / ML", cls: "ml" },
      { label: "Data", cls: "dt" },
    ],
    chips: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Apache ECharts", "Neon PostgreSQL", "Ollama"],
    image: "/projects/coresight.png",
    live: "https://coresightiq.vercel.app",
    repo: "https://github.com/Udit013/decision-intelligence-platform",
    stats: [
      { value: "105", label: "Unit Tests" },
      { value: "1.07", suffix: "M", label: "Transactions" },
    ],
    study: {
      problem: "Three separate analytics products (product, retail, and market expansion) had independently grown the same pipeline three times over: a normal-CDF implemented twice, three near-identical AI clients, three hand-rolled classifiers. None of them could prove their accuracy claims.",
      approach: "Extracted the shared pipeline into one reusable /core engine and rebuilt each product as a thin, pluggable domain module, then added the validation layer all three originals lacked.",
      result: "One platform proving a single pipeline (ingest → score → recommend → report → advise) generalizes across three very different domains, with every accuracy claim auditable.",
      highlights: [
        "Built a domain-agnostic core (forecasting, weighted multi-criteria scoring, recommendation synthesis, RFM segmentation, cohort retention, a two-proportion A/B engine) where one scoring primitive powers both Market (Expand/Investigate/Monitor/Avoid) and Product (RICE/ICE/WSJF) workflows, covered by 105 unit tests",
        "Engineered a walk-forward backtesting and confidence-calibration harness, with a reproducible failure-mode script proving it correctly reports a negative out-of-sample R² (−0.235) on white noise and a 0.77 ECE on a deliberately overconfident classifier",
        "Grounded the Operations module in the real UCI Online Retail II dataset (~1.07M transactions) and surfaced the honest walk-forward result (R² 0.072, MAPE 30.3% across 44 folds), retiring an unverified \"0.90 R² / 86% accuracy\" claim inherited from a legacy build",
        "Designed a bespoke design system from scratch to avoid generic dashboard patterns: masthead module tabs, a divided KPI ledger, a ranked-decision docket with animated confidence meters, and a transcript-style AI console",
        "Built a self-service data pipeline for 6 file formats (CSV, XLSX, JSON, TXT, PDF, DOCX) with per-file progress, heuristic column mapping, and a double-ingest guard that blocks repeat loads from doubling metrics",
        "Cut the Operations Decision Center from a ~5.4 s cold query to ~15 ms warm (~99.7%) with parallel SQL and tag-invalidated caching, keeping the AI advisor local-first via Ollama with a deterministic fallback",
      ],
    },
    delay: ".24s",
  },
  {
    types: ["fs", "dt", "sys"],
    num: "05",
    title: "RxFlow - Multi-Tenant Pharmacy ERP",
    desc: "India-first, globally configurable multi-tenant pharmacy ERP: inventory, tax-compliant billing, procurement, accounting, and payroll with real-time sync, role-based access, and transactionally consistent operations. Country-specific tax, formats, and regulation come from regional profiles rather than code, all on $0 free-tier infra.",
    badges: [
      { label: "Full-Stack", cls: "fs" },
      { label: "Data", cls: "dt" },
      { label: "Systems", cls: "sys" },
    ],
    chips: ["Next.js 16", "React 19", "TypeScript", "Fastify 5", "Prisma 7", "Neon PostgreSQL", "Turborepo", "SSE"],
    image: "/projects/rxflow.png",
    live: "https://rx-flow-web.vercel.app",
    repo: "https://github.com/Udit013/RxFlow",
    stats: [
      { value: "135", label: "API Routes" },
      { value: "6", label: "Regional Profiles" },
    ],
    study: {
      problem: "Pharmacies run on legacy desktop software like Marg and Tally: single-machine, no real-time sync across counters, and tax compliance bolted on. Replacing it means getting inventory, billing, accounting, and payroll correct in one system, for tenants who cannot afford downtime or data drift, and in more than one country.",
      approach: "Built a multi-tenant monorepo where every signup provisions an isolated tenant, made every money-and-stock operation atomic inside database transactions, pushed updates to every device over Server-Sent Events, and moved country-specific tax, formats, and regulation into configurable regional profiles.",
      result: "A production ERP covering inventory, tax-compliant billing, procurement, accounting, and payroll across 6 regional profiles, running on $0 free-tier infrastructure with full audit trails.",
      highlights: [
        "Architected a pnpm/Turborepo monorepo (Fastify API, Next.js 16 web app, shared Prisma, types, and regional packages) spanning 135 API routes across 22 modules and 38 Prisma models, where every signup provisions an isolated tenant and every query is tenant-scoped",
        "Made the platform adaptable to any country without code changes: 6 regional profiles (India, US, Canada, UK, UAE, international) and 4 pluggable tax engines (India GST, VAT, US sales tax, none), while keeping India's GST behaviour and GSTR-1/GSTR-3B filing data unchanged",
        "Built a multi-country medicine database of 2,257 products from official open data (FDA NDC Directory via openFDA, Health Canada Drug Product Database), with every ingredient verified against NLM RxNorm and 93.7% classified by ATC therapeutic group, through an import pipeline that fails the build on any route/form contradiction",
        "Closed a critical cross-tenant data-exposure path by signing refresh tokens with a separate key, enforced one shared 8-role matrix across 126 authenticated routes, and moved sessions into rotating httpOnly, SameSite=Strict cookies after finding bcrypt's 72-byte limit made every refresh token of a user interchangeable",
        "Kept stock and ledgers consistent under concurrent billing with single Prisma transactions and an in-decrement stock floor that stops overselling, and kept every counter in sync without polling via tenant-scoped Server-Sent Events",
        "Made deploys refuse destructive changes after discovering the schema sync had been planning to drop all 36 tables on every release, added a database-connection gate that keeps the previous release live on failure, and grew coverage from 32 to 131 Vitest tests plus an 80-check end-to-end API suite",
      ],
    },
    delay: ".30s",
  },
  {
    types: ["fs", "ml", "sys"],
    num: "06",
    title: "SnapCast Studio - Screen Recorder & Browser-Based Creative Studio",
    desc: "Screen recorder with a browser-based creative studio for creators and developers: record without rehearsing, tighten pauses and delete flubbed sentences from the transcript, then caption, mix, process, and reframe the result. Transcription, DSP, ML, and rendering run in the browser, with AI summaries, privacy-controlled sharing, and analytics on free-tier infrastructure.",
    badges: [
      { label: "Full-Stack", cls: "fs" },
      { label: "AI / ML", cls: "ml" },
      { label: "Systems", cls: "sys" },
    ],
    chips: ["Next.js", "React", "TypeScript", "Whisper (WASM)", "WebCodecs", "Web Audio / AudioWorklet", "Neon PostgreSQL", "Gemini"],
    image: "/projects/snapcast.png",
    live: "https://snapcast-studio.vercel.app",
    repo: "https://github.com/Udit013/screen_recording_sharing_app",
    stats: [
      { value: "4", label: "Caption Languages" },
      { value: "236", label: "Tests in CI" },
    ],
    study: {
      problem: "A clean recording usually takes rehearsal or several takes, and turning one into something publishable means a chain of separate tools for cutting, captioning, mixing, and reframing, most of which charge per minute processed on a server.",
      approach: "Kept the whole studio in the browser: Whisper transcription, adaptive pause detection, a single TypeScript DSP engine shared by the AudioWorklet preview and the export worker, on-device vocal separation, and WebCodecs rendering, while the server only stores a validated cut list so edits stay non-destructive and live on share links.",
      result: "SnapCast Studio: record, then tighten pauses and delete flubbed sentences from the transcript, add animated captions in four languages, correct pitch, mix music and voiceover, and reframe for Reels and YouTube, at $0 per minute processed.",
      highlights: [
        "Built a transcript-based video editor at $0 per minute processed by running Whisper, pause detection, and MP4 rendering in the browser (Web Workers + WASM), with the server only storing a validated cut list; the editor opens in ~1.6 s on a 10-minute recording",
        "Detected pauses with an adaptive loudness threshold that matched ffmpeg silencedetect on 8 of 8 pauses within ~60 ms, and fixed Whisper word timestamps running 0.2–0.5 s late, which left deleted sentences partly audible, by snapping word edges to measured pauses",
        "Built an audio studio whose single DSP engine runs in an AudioWorklet for preview and in the export worker, so preview matches export (EQ, compressor, gate, limiter, reverb, echo, and a pitch shifter within 0.5% of target), plus real-time pitch correction that cut residual vibrato from 23 to 3 cents",
        "Added captions in English, Hindi, Sanskrit, and Hinglish on multilingual Whisper, fixing the library silently translating Hindi into English and cutting Hinglish character error from 0.40 to 0.03 with a per-phrase Hindi/English splice",
        "Shipped multitrack audio and a Convert tool with on-device Spleeter vocal separation (vocals SDR 3.9 → 11.2 dB at 8× real time), and rendered edits to MP4 with WebCodecs after measuring Cloudinary splicing as unusable (26.4 s instead of 15 s)",
        "Closed 10 cross-user access flaws from a security audit, audited accessibility at 320–1280 px, and rebranded to SnapCast Studio with a token-based design system and Light/Dark/System themes, gated by 236 tests in CI",
      ],
    },
    delay: ".18s",
  },
  {
    types: ["sys"],
    num: "07",
    title: "CipherWatch - Credential Exposure Ledger",
    desc: "Credential exposure ledger for GitHub repositories: detects leaked credentials in current code and git history, collapses every copy into one record keyed by an HMAC fingerprint that never contains the secret, and tracks each to a decision (rotated, false positive, or accepted risk with an expiry), with a CI gate that fails only on new credentials and emits SARIF.",
    badges: [
      { label: "Systems", cls: "sys" },
    ],
    chips: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL / SQLite", "React", "TypeScript", "Docker", "GitHub Actions"],
    image: "/projects/cipherwatch.png",
    live: "https://cipherwatch-web.vercel.app",
    repo: "https://github.com/Udit013/automated-secrets-scanner",
    stats: [
      { value: "26", label: "Credential Types" },
      { value: "130", label: "Backend Tests" },
    ],
    study: {
      problem: "A credential committed once stays in git history until someone rotates it, and scanning only the current checkout misses it. Scanners also report every copy of a key as a separate finding with no memory of what was already triaged, so teams stop reading the report.",
      approach: "Fingerprinted every credential with a keyed HMAC so each copy across files and commits becomes one ledger record tracked to a decision, and gated CI only on credentials that are not already in a committed baseline.",
      result: "A credential exposure ledger with a CLI and composite GitHub Action that emit SARIF, a console with per-project triage and provider rotation links, and an optional private mode, running at $0 on free tiers.",
      highlights: [
        "Detected 26 credential types (8 critical, 17 high, 1 medium) across 40 file extensions plus 11 extensionless credential files (id_rsa, .npmrc, …) by pairing 23 format-specific regexes with Shannon-entropy gating and 14 placeholder rules; measured ~96K lines/sec single-threaded on v2.1 of the engine",
        "Turned line-level findings into a credential ledger with keyed HMAC-SHA256 fingerprints, so one key copied across files and commits is one record whose triage decision persists across rescans; accepted risks require a review date within 366 days and reopen automatically",
        "Built a CI gate that fails only on new credentials: a CLI (exit codes 0 / 1 / 2, text / JSON / SARIF 2.1.0) and a composite GitHub Action that passes inputs only through env vars, with baselines that store fingerprints, never secrets",
        "Added optional private mode covering all 22 HTTP endpoints plus the WebSocket, with the token kept out of URLs and access logs, and bounded the public demo with a per-IP sliding window (10 scans / 10 min) that can't be spoofed through X-Forwarded-For",
        "Found and fixed real defects by testing against PostgreSQL and real repositories, including scheduler timestamps Postgres rejected, fingerprints that changed every scan, and key files never scanned while .venv was (2,392 → 89 files)",
        "Verified every change with 130 backend tests plus 19 legacy tests on SQLite, PostgreSQL 18, and Python 3.11 in a 4-job GitHub Actions pipeline, with 0 known vulnerabilities from pip-audit and runtime npm audit, deployed at $0",
      ],
    },
    delay: ".36s",
  },
]

/* ── Contact ── */
export const CONTACT_LINKS = [
  {
    icon: '✉',
    label: 'Email',
    value: 'agarwaludit13@gmail.com',
    href: 'mailto:agarwaludit13@gmail.com',
    cursor: 'Email',
  },
  {
    icon: '☎',
    label: 'Phone',
    value: '+1 (930) 904-4901',
    href: 'tel:+19309044901',
    cursor: 'Call',
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/udit013',
    href: 'https://linkedin.com/in/udit013',
    cursor: 'LinkedIn',
    external: true,
  },
  {
    icon: '⌥',
    label: 'GitHub',
    value: 'github.com/Udit013',
    href: 'https://github.com/Udit013',
    cursor: 'GitHub',
    external: true,
  },
]
