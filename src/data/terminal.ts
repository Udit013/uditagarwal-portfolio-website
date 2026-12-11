/**
 * terminal.ts — knowledge base + chat FAQ for the interactive terminal.
 * The string values may contain HTML (rendered via dangerouslySetInnerHTML,
 * exactly as in the original vanilla implementation — content is static/trusted).
 *
 * Per-project commands (`prepwise`, `cipherwatch`, …) and their chat answers
 * are generated from PROJECTS in content.ts, so the terminal can't drift from
 * the project cards and case-study drawers.
 */
import { ADDITIONAL_CERTIFICATIONS, CERTIFICATIONS, PROJECTS, SECTION_IDS, SHOW_EXPERIENCE, type Project } from './content'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const link = (href: string, text: string) =>
  `<a class="t-link" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`

/** First word of the name: "SnapCast Studio - …" → command "snapcast" */
export const projectKey = (p: Project) => p.title.split(' - ')[0].trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '')

function projectDetail(p: Project): string {
  const [name, subtitle] = p.title.split(' - ')
  const stats = (p.stats ?? []).map((s) => `<span class="t-hi">${esc(s.value + (s.suffix ?? ''))}</span> ${esc(s.label)}`).join('  ·  ')
  const links = [
    p.live && link(p.live, 'live'),
    p.repo && link(p.repo, 'code'),
    p.paper && link(p.paper, 'paper'),
    p.model && link(p.model, 'model'),
  ].filter(Boolean).join(' · ')
  return [
    `<span class="t-hi">${esc(name)}</span>${subtitle ? `  ·  ${esc(subtitle)}` : ''}`,
    esc(p.desc),
    stats,
    ...(p.study?.highlights ?? []).map((h) => `  → ${esc(h)}`),
    `<span class="t-sys">${esc(p.chips.join(' · '))}</span>`,
    links,
  ].filter(Boolean).join('\n')
}

/* Work history. Kept here but only served while SHOW_EXPERIENCE is on
   (content.ts); while it's off the commands, the help line, and the
   "Currently" roles in `about` are all left out. */
const EXPERIENCE = `<span class="t-hi">[ Jun 2026 – Present ]</span>  Senior Consultant
  Heartland Community Network · Indiana, US · Remote
  → Full-stack apps, REST APIs, dashboards &amp; workflow automations for Indiana business clients
  → AI-powered features and LLM-driven automations for client teams
  → Confidential client mobile app (React Native, Expo, Node.js, DynamoDB):
    closed a privilege-escalation flaw across 3 admin endpoints

<span class="t-hi">[ Aug 2025 – Present ]</span>  Consultant – University Information Technology Services (UITS)
  Indiana University · Bloomington, IN · On-site
  → 100+ technical issues/week across desktop, mobile &amp; enterprise apps
  → Identity &amp; access management: authentication, authorization, provisioning
  → Recurring incidents and fixes documented in ServiceNow

<span class="t-hi">[ Jan 2026 – Jun 2026 ]</span>  Software Engineer
  Global Health Impact Project · Indiana University
  → Full-stack analytics features (React, TypeScript, Python)
  → Backend services &amp; data pipelines for health forecasting
  → REST APIs connecting analytical services to forecasting dashboards

<span class="t-hi">[ Jan 2023 – Jul 2024 ]</span>  Software Engineer
  Mindfire Solutions · Remote
  → Healthcare workflow backend: Django REST Framework, PostgreSQL, RBAC, audit logging
  → Reporting sped up with query profiling, composite indexes, materialized views
  → Signed webhooks, idempotent handlers, Celery/Redis retries for payments &amp; notifications
  → Document Q&amp;A prototype with FastAPI, OpenAI embeddings, and FAISS

<span class="t-hi">[ Jan 2022 – Dec 2022 ]</span>  Software Engineering Intern
  Mindfire Solutions · Remote
  → Django REST Framework endpoints, serializers, and PostgreSQL migrations
  → Defect fixes from logs, covered by pytest regression tests`

const CURRENT_ROLES = SHOW_EXPERIENCE
  ? `

<span class="t-hi">Currently:</span>
  Senior Consultant @ Heartland Community Network
  Consultant – UITS @ Indiana University`
  : ''

/* Built from the same lists as the About section, so the two never drift. */
function certificationsText(): string {
  const featured = CERTIFICATIONS.map(
    (c) => `<span class="t-hi">${esc(c.name)}</span>\n  ${esc(c.issuer)} · ${esc(c.date)}${c.verify ? ` · ${link(c.verify, 'verify')}` : ''}`,
  )
  const more = ADDITIONAL_CERTIFICATIONS.map((c) => `  ${esc(c.name)}  <span class="t-sys">${esc(c.issuer)} · ${esc(c.date)}</span>`)
  return `${featured.join('\n\n')}\n\n<span class="t-sys">Additional courses (${ADDITIONAL_CERTIFICATIONS.length})</span>\n${more.join('\n')}`
}

const PROJECT_COMMANDS: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [projectKey(p), projectDetail(p)]))

/* ── Command registry ──
   One list drives `help`, `help <command>`, autocomplete, and "did you mean"
   suggestions, so they can't drift apart. `args` lists completable values. */
export interface CommandInfo {
  name: string
  desc: string
  group: 'Explore' | 'Projects' | 'Open & navigate' | 'Terminal'
  usage?: string
  aliases?: string[]
  args?: string[]
}

export const PROJECT_KEYS = PROJECTS.map(projectKey)
export const OPEN_TARGETS = ['github', 'linkedin', 'resume', 'email', ...PROJECT_KEYS]

export const COMMANDS: CommandInfo[] = [
  { name: 'about', desc: 'Who is Udit', group: 'Explore', aliases: ['whoami'] },
  { name: 'skills', desc: 'Full tech stack', group: 'Explore', aliases: ['stack'] },
  ...(SHOW_EXPERIENCE ? [{ name: 'experience', desc: 'Work history', group: 'Explore' as const, aliases: ['work'] }] : []),
  { name: 'education', desc: 'Academic background', group: 'Explore' },
  { name: 'research', desc: 'IEEE publication & AI/ML', group: 'Explore', aliases: ['ai', 'ml', 'pub'] },
  { name: 'certifications', desc: 'Oracle, McKinsey.org, DeepLearning.AI & AWS Academy', group: 'Explore', aliases: ['certs'] },
  { name: 'contact', desc: 'How to reach Udit', group: 'Explore' },
  { name: 'now', desc: 'What Udit is currently doing', group: 'Explore' },
  { name: 'chat', desc: 'Ask questions in plain English', group: 'Explore' },
  { name: 'projects', desc: 'Flagship projects', group: 'Projects', aliases: ['ls'] },
  { name: '<project>', desc: `Project details: ${PROJECT_KEYS.join(', ')}`, group: 'Projects' },
  { name: 'search', usage: 'search <term>', desc: 'Find projects and skills, e.g. search react', group: 'Projects' },
  { name: 'open', usage: 'open <target>', desc: 'Open a link: github, linkedin, resume, email, or a project', group: 'Open & navigate', args: OPEN_TARGETS },
  { name: 'goto', usage: 'goto <section>', desc: 'Scroll to a section of the page', group: 'Open & navigate', aliases: ['cd'], args: SECTION_IDS },
  { name: 'theme', usage: 'theme [light|dark]', desc: 'Switch the colour theme', group: 'Open & navigate', args: ['light', 'dark'] },
  { name: 'github', desc: 'Open GitHub', group: 'Open & navigate' },
  { name: 'linkedin', desc: 'Open LinkedIn', group: 'Open & navigate' },
  { name: 'resume', desc: 'Open résumé PDF', group: 'Open & navigate' },
  { name: 'help', usage: 'help [command]', desc: 'List commands, or explain one', group: 'Terminal' },
  { name: 'history', desc: 'Show command history (!! repeats the last)', group: 'Terminal' },
  { name: 'date', desc: 'Show current date and time', group: 'Terminal' },
  { name: 'clear', desc: 'Clear output (Ctrl+L)', group: 'Terminal' },
  { name: 'exit', desc: 'Close the terminal (or leave chat mode)', group: 'Terminal', aliases: ['quit'] },
]

const GROUP_ORDER: CommandInfo['group'][] = ['Explore', 'Projects', 'Open & navigate', 'Terminal']
const helpText = () => {
  const width = Math.max(...COMMANDS.map((c) => (c.usage ?? c.name).length)) + 2
  const rows = GROUP_ORDER.map((g) => {
    const cmds = COMMANDS.filter((c) => c.group === g)
    return `<span class="t-sys">${esc(g)}</span>\n` + cmds.map((c) => `  <span class="t-hi">${esc((c.usage ?? c.name).padEnd(width))}</span>${esc(c.desc)}`).join('\n')
  })
  return `<span class="t-sys">Portfolio Terminal  ·  Commands</span>\n\n${rows.join('\n\n')}\n\n<span class="t-sys">Tab completes · ↑↓ history · Esc closes suggestions · Ctrl+L clears · \` toggles</span>`
}

export const KB: Record<string, string> = {
  help: helpText(),


  about: `<span class="t-hi">Udit Agarwal</span>  ·  Software Engineer &amp; AI/ML Researcher

Master of Science (MS) in Computer Science @ Indiana University Bloomington
GPA: <span class="t-hi">3.84 / 4.0</span>  ·  May 2026

Building intelligent, scalable systems at the intersection of
full-stack engineering and applied AI/ML. IEEE-published researcher.${CURRENT_ROLES}

Email: agarwaludit13@gmail.com  ·  Phone: +1 (930) 904-4901
<span class="t-sys">Open to full-time SWE · AI/ML · Data roles</span>`,

  skills: `<span class="t-hi">Languages</span>     Python · TypeScript · JavaScript · Java · C/C++ · SQL
<span class="t-hi">Frontend</span>      React · Next.js · React Native · Expo · Tailwind · GSAP · WebGL
<span class="t-hi">Backend</span>       Node.js · Express · Fastify · FastAPI · REST · WebSockets · SSE
<span class="t-hi">Auth</span>          OAuth 2.0 · JWT · bcrypt · RBAC · Rate Limiting
<span class="t-hi">Databases</span>     PostgreSQL · pgvector · DynamoDB · MongoDB · Redis · Prisma · Drizzle
<span class="t-hi">AI / ML</span>       PyTorch · TensorFlow · Transformers · OpenCV · ONNX · Grad-CAM
<span class="t-hi">LLMs</span>          QLoRA · PEFT · Qwen2.5 · Gemini API · RAG · LangChain/LangGraph · MCP · Agents
<span class="t-hi">Data</span>          Pandas · NumPy · Airflow · Tableau · Forecasting · ETL
<span class="t-hi">Cloud / Sec</span>   AWS · Docker · GitHub Actions · Vercel · Render · SARIF
<span class="t-hi">Testing</span>       Vitest · pytest · ESLint · Calibration · OOD Testing`,


  projects: `<span class="t-hi">01</span>  NeuroClass (Agentic MRI Platform) [AI/ML] · <a class="t-link" href="https://neuroclass-lab.vercel.app" target="_blank" rel="noopener noreferrer">live</a> · <a class="t-link" href="https://doi.org/10.1109/ICC-ROBINS60238.2024.10533941" target="_blank" rel="noopener noreferrer">IEEE 2024</a>
    Audited + retrained (93.44%) · LangGraph · cited RAG · ONNX Grad-CAM · $0
<span class="t-hi">02</span>  Veritome (Biomedical RAG)       [AI/ML] · <a class="t-link" href="https://huggingface.co/spaces/Udit013/biomed-assistant" target="_blank" rel="noopener noreferrer">live</a>
    Qwen2.5-7B QLoRA · RAG · LangGraph agents · pgvector
<span class="t-hi">03</span>  PrepWise (AI Voice Interviews)  [AI/ML · Full-Stack] · <a class="t-link" href="https://prepwise-studio.vercel.app" target="_blank" rel="noopener noreferrer">live</a>
    Gemini 3.5 Flash-Lite · Web Speech · Monaco + Pyodide/WASM · $0 infra
<span class="t-hi">04</span>  CoreSightIQ (Decision Intel.)   [Analytics] · <a class="t-link" href="https://coresightiq.vercel.app" target="_blank" rel="noopener noreferrer">live</a>
    3 products, 1 core engine · walk-forward backtesting
<span class="t-hi">05</span>  RxFlow (Pharmacy ERP)           [Full-Stack] · <a class="t-link" href="https://rx-flow-web.vercel.app" target="_blank" rel="noopener noreferrer">live</a>
    Multi-tenant · 6 regional profiles · 4 tax engines · SSE sync
<span class="t-hi">06</span>  SnapCast Studio (Creative)      [Full-Stack] · <a class="t-link" href="https://snapcast-studio.vercel.app" target="_blank" rel="noopener noreferrer">live</a>
    Whisper · audio studio · 4-language captions · WebCodecs · $0
<span class="t-hi">07</span>  CipherWatch (Credential Ledger) [Systems] · <a class="t-link" href="https://cipherwatch-web.vercel.app" target="_blank" rel="noopener noreferrer">live</a>
    HMAC ledger · CI gate · SARIF · 26 credential types

<span class="t-sys">Type a project name (e.g. prepwise) for details.</span>`,

  education: `<span class="t-hi">Master of Science (MS) in Computer Science</span>
  Indiana University Bloomington
  Aug 2024 – May 2026  ·  GPA: <span class="t-hi">3.84 / 4.0</span>
  Applied ML · Advanced DB · Cloud Computing · LLMs · Algorithms

<span class="t-hi">Bachelor of Technology (BTech) in Computer Science &amp; Engineering</span>
  KIIT University, Bhubaneswar, India
  Aug 2020 – May 2024  ·  GPA: <span class="t-hi">8.85 / 10.0</span>`,

  research: `<span class="t-hi">IEEE Publication</span>
"Identifying Various Types of Brain Tumors using Deep Neural Network based Image Features"
ICC-ROBINS 2024  ·  DOI: 10.1109/ICC-ROBINS60238.2024.10533941

Model:    EfficientNetB3 + CNN/VGG16/InceptionV3 benchmarks
Dataset:  <span class="t-hi">7,023 MRI scans</span>
Result:   <span class="t-hi">99.84% classification accuracy</span> (published; 639 of 640 images, about half the test set)
Audit:    train/test leakage found; retrained model: <span class="t-hi">93.44%</span> (89.4% on novel scans)
Role:     Co-author

<span class="t-hi">Production ML &amp; LLM work:</span>
  NeuroClass · leakage audit · retrained model · LangGraph + verified RAG · ONNX Grad-CAM
  Veritome · Qwen2.5-7B QLoRA · cited RAG · LangGraph 4-agent workflow
  Transformers · BERT · Prompt Engineering · RAG`,

  certifications: certificationsText(),

  contact: `<span class="t-hi">Email</span>     agarwaludit13@gmail.com
<span class="t-hi">Phone</span>     +1 (930) 904-4901
<span class="t-hi">LinkedIn</span>  linkedin.com/in/udit013
<span class="t-hi">GitHub</span>    github.com/Udit013
<span class="t-hi">Portfolio</span> uditagarwal.vercel.app

<span class="t-sys">Open to full-time SWE · AI/ML · Data roles</span>`,

  now: `<span class="t-hi">Currently exploring:</span>

🧠  LLM agents &amp; multi-agent orchestration (LangGraph)
🔬  Retrieval-augmented generation over scientific literature
🎙  Browser-native voice AI (Web Speech API + Gemini)
🧩  WebAssembly &amp; in-browser code execution (Pyodide)
☁️  Cloud-native distributed systems design

<span class="t-sys">Side interests: Open source · Research writing · Systems programming</span>`,

  github: '__open__https://github.com/Udit013',
  resume: '__open__/resume.pdf',
  linkedin: '__open__https://linkedin.com/in/udit013',
  chat: '__chat__',

  /* Aliases */
  whoami: 'about',
  ls: 'projects',
  stack: 'skills',
  ai: 'research',
  ml: 'research',
  pub: 'research',
  certs: 'certifications',

  ...(SHOW_EXPERIENCE ? { experience: EXPERIENCE, work: 'experience' } : {}),
  ...PROJECT_COMMANDS,
}

export const CHAT_FAQ: { q: RegExp; a: string }[] = [
  // A named project gets its own answer before the generic "projects" one.
  ...PROJECTS.map((p) => ({
    q: new RegExp(`\\b${projectKey(p)}\\b`, 'i'),
    a: `${esc(p.title)}: ${esc(p.desc)} Type <span class="t-hi">${projectKey(p)}</span> for highlights and links.`,
  })),
  ...(SHOW_EXPERIENCE
    ? [{ q: /experience|worked|work history|employ|mindfire|heartland|hcn|uits|global health/i, a: 'Senior Consultant at Heartland Community Network (Jun 2026 – present), Consultant at Indiana University UITS (Aug 2025 – present), Software Engineer at the Global Health Impact Project (Jan – Jun 2026), and Software Engineer (Jan 2023 – Jul 2024) after a year as an intern (2022) at Mindfire Solutions. Type <span class="t-hi">experience</span> for details.' }]
    : []),
  { q: /hire|hiring|\bjobs?\b|full.?time|internship|open.?to|available|\brole|\bapply|applying/i, a: 'Udit is open to full-time SWE, AI/ML, and Data roles. Open to remote, hybrid, and relocation anywhere in the US. Email: agarwaludit13@gmail.com · Phone: +1 (930) 904-4901' },
  { q: /ieee|research|paper|publish|brain.?tumor/i, a: 'Udit co-authored an IEEE paper at ICC-ROBINS 2024 on brain tumor classification: 99.84% accuracy on 7,023 MRI scans with EfficientNetB3. A later audit found train/test leakage in that benchmark; the retrained, deployed model scores 93.44% (89.4% on novel scans). DOI: 10.1109/ICC-ROBINS60238.2024.10533941' },
  { q: /gpa|grade|school|degree|university|master|indiana/i, a: 'Master of Science (MS) in Computer Science at Indiana University Bloomington, GPA 3.84/4.0, May 2026. Bachelor of Technology (BTech) in Computer Science & Engineering at KIIT University, GPA 8.85/10.0.' },
  { q: /skill|tech|stack|language|python|react|framework|docker|aws|typescript/i, a: 'Python, TypeScript, React, Next.js, Node.js, Fastify, FastAPI, PostgreSQL, PyTorch, TensorFlow, Hugging Face, QLoRA, Gemini API, Ollama, Docker, AWS. Type "skills" for the full list.' },
  { q: /project|\bbuilt\b|\bapps?\b|demo|portfolio/i, a: '7 flagship projects: NeuroClass (agentic MRI research platform built on the IEEE paper), PrepWise (AI voice interviews), Veritome (biomedical RAG + QLoRA), SnapCast Studio (screen recorder and browser-based creative studio), CoreSightIQ (decision intelligence), RxFlow (multi-tenant pharmacy ERP), and CipherWatch (credential exposure ledger). Type "projects" for all, or a project name for details.' },
  { q: /contact|email|phone|reach|talk/i, a: 'agarwaludit13@gmail.com · +1 (930) 904-4901 · linkedin.com/in/udit013 · Responds within 24h.' },
  { q: /llm|voice|gemini|vapi|gpt|generative|qlora|fine.?tun|rag|agent/i, a: 'LLM work spans QLoRA/PEFT fine-tuning (Qwen2.5-7B), cited RAG over PubMed with pgvector, LangGraph multi-agent workflows with per-claim citation verification, Gemini API, Ollama, and LLM evaluation with lm-evaluation-harness. Built Veritome, a live biomedical research assistant, and voice interviews on browser-native speech + Gemini.' },
  { q: /data|etl|tableau|airflow|pipeline|analytics|forecast/i, a: 'Strong data engineering & analytics: ETL pipelines, PostgreSQL, forecasting, cohort retention, and A/B testing; see CoreSightIQ, which unifies three analytics products on one core engine with auditable, calibrated metrics (walk-forward backtesting, Brier/ECE).' },
  { q: /location|remote|reloc|where/i, a: 'Based in Bloomington, IN (EST). Open to remote, hybrid, and relocation.' },
  { q: /cert|course|aws|deeplearning|mckinsey|datacamp|hackerrank/i, a: 'Certifications: Oracle Certified Foundations Associate - Agentic AI (Oracle University, Sep 2026), McKinsey.org Forward Program (McKinsey.org, Dec 2026), Neural Networks and Deep Learning plus Improving Deep Neural Networks (DeepLearning.AI on Coursera, Sep 2023), and AWS Academy Graduate - Introduction to Cloud, Semester 1 (Jul 2023), plus 9 courses in SQL, Snowflake, NoSQL, Neo4j, Cassandra, React, and problem solving. Type <span class="t-hi">certifications</span> for the full list.' },
  { q: /\bnow\b|currently|exploring|working on/i, a: SHOW_EXPERIENCE
      ? 'Currently: Senior Consultant at Heartland Community Network and IT Services Consultant at IU UITS. Exploring LLM agents, real-time voice AI, and cloud-native systems.'
      : 'Currently exploring LLM agents, real-time voice AI, and cloud-native systems.' },
]
