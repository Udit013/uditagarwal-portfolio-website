# Udit Agarwal — Knowledge Document

---

## PERSONAL PROFILE

- **Name:** Udit Agarwal
- **Email:** uditagarwal.dev@gmail.com or agarwaludit13@gmail.com(personal) or agarwalu@iu.edu(university)
- **Phone:** +1 (930) 904-4901
- **Date of Birth:** May 13, 2002
- **LinkedIn:** linkedin.com/in/udit013
- **GitHub:** github.com/Udit013
- **Portfolio:** uditagarwal.vercel.app
<!-- Use "United States" as the location on the resume. Current location is Bloomington, Indiana, United States and I am open to relocation anywhere in the United States. -->
- **Location:** United States

---

## WORK AUTHORIZATION

- **Current status:** F-1 OPT. EAD valid through **7 June 2027**.
- **Extension:** eligible for the 24-month STEM OPT extension, that adds two years on top of the current EAD.
- **Net effect:** authorized to work in the US now, and for approximately three years
  total across OPT plus STEM OPT, without requiring H-1B or any other employer
  sponsorship during that period.
- **After that window:** continued employment would require sponsorship.
- **Outside the US:** no independent right to work in any other country except India. Any non-US role would require sponsorship.

---

## EDUCATION

**Indiana University Bloomington** — Bloomington, IN, US
Master of Science in Computer Science — GPA: 3.84 / 4.0
Aug 2024 – May 2026

**Kalinga Institute of Industrial Technology (KIIT University)** — Bhubaneswar, India
Bachelor of Technology in Computer Science & Engineering — GPA: 8.85 / 10.0
Aug 2020 – May 2024

---

## EXPERIENCE

### Heartland Community Network (HCN)

**Role:** Senior Consultant
**Period:** Jun 2026 - Present
**Location:** Remote (Indiana, US)
**Type:** Full-Time · Remote
**Stack:** React Native, Expo, TypeScript, Node.js, Express, AWS DynamoDB, JWT, Swagger/OpenAPI, Python
**Bullets:**
- Architect and ship full-stack applications, REST APIs, dashboards, and workflow automations for Indiana business clients, owning delivery from design through testing, deployment, debugging, and maintenance
- Build AI-powered features and LLM-driven automations that cut manual work and speed up information retrieval for client teams
- Turn ambiguous business requirements into scalable technical designs, working directly with engineering, data, and operations stakeholders
- Deliver cross-platform mobile work (React Native, Expo, Node.js, AWS DynamoDB) on a confidential client app: closed a privilege-escalation flaw across 3 unprotected admin endpoints and unblocked a team-wide build failure
- Write solution architectures, technical roadmaps, and implementation docs that speed up handoff and long-term maintainability
**Engagement detail (confidential client mobile app; the product is Chomp, which is not to be named on resumes; full write-up is under Projects):**
- App: cross-platform iOS/Android social recipe app with a creator program (application, admin review, creator dashboard) on a Node.js/Express backend over AWS DynamoDB. Udit's scope was the creator-program backend, admin authorization, the creator UI, and keeping the team's build working
- Security: any signed-in user could approve their own creator application and assign themselves any tier, because admin endpoints had no role check and the JWT carried only id and email. Fixed by resolving roles from the user record and enforcing them in shared role middleware; 3 admin endpoints now return 403 to non-admins
- Backend: the creator-program controller required MongoDB models that were deleted in the DynamoDB migration, so it could never have run. Rebuilt its data layer on DynamoDB and shipped the first working version: 6 REST endpoints (apply, list, detail, admin list, review, stats) with Swagger docs, verified across 21 scripted API scenarios before merge
- Admin workflow: teammates could not test it because the app had no way to grant admin. Wrote an operator script to grant, revoke, and list admins, keeping privilege changes off the public API. Closed a reviewer-reported bug where approved applications could be flipped to rejected by returning 409 for already-decided applications
- Frontend: picked up about 1,300 lines of abandoned creator UI across 12 files, left unmerged and 19 commits behind main after its author left. Brought it up to date with main instead of rebuilding from Figma, then fixed 3 dashboard links to non-existent screens, an Apply button with no handler, and a dashboard entry that opened the wrong screen
- Application flow: replaced a submit button that only showed a fake success alert with a working flow covering all 4 states (pending, under review, approved, rejected), using a typed API service and the design's fields mapped onto the API contract. Caught two regressions before merge and verified with Android and iOS production builds
- Build health: diagnosed a failure that stopped the app compiling for the whole team (a merged PR imported a module that existed only in an unmerged one) by stubbing the module locally to isolate it. Also fixed the Explore feed 404 caused by a stripped /api URL prefix (one-line fix, merged)

---

### University Information Technology Services (UITS), Indiana University

**Role:** Consultant - IT Services
**Period:** Aug 2025 - Present
**Location:** Bloomington, IN, US
**Type:** Part-Time · On-site
**Stack / tools:** ServiceNow, enterprise identity and access management systems, desktop, mobile, and network troubleshooting
**Bullets:**
- Resolve **100+ technical issues weekly** across desktop, mobile, and enterprise applications through structured troubleshooting and root-cause analysis
- Diagnose and remediate hardware, software, and network failures to minimize service disruption and keep technology services reliable for a large user base
- Support enterprise identity and access management across authentication, authorization, account provisioning, and lifecycle workflows
- Analyze recurring incidents and document technical resolutions and troubleshooting workflows in **ServiceNow**, improving knowledge reuse and consistency across support operations
- Collaborate with cross-functional IT teams to triage and resolve complex incidents, coordinate escalations, and restore service availability efficiently
**Detail:**
- Relevant for roles that value customer-facing troubleshooting, incident handling, and identity/access fundamentals (authentication vs authorization, provisioning, account lifecycle), which overlap with the RBAC and auth work in the projects

---

### Global Health Impact Project, Indiana University

**Role:** Software Engineer
**Period:** Jan 2026 - Jun 2026
**Location:** Bloomington, IN, US
**Type:** Part-Time · Hybrid
**Stack:** React, TypeScript, Python, REST APIs, SQL databases
**Bullets:**
- Engineered full-stack analytics features using **React, TypeScript, and Python** to enable researchers to evaluate pharmaceutical intervention coverage, efficacy, and population-level outcomes
- Developed backend services and data pipelines for treatment-coverage modeling, efficacy analysis, and large-scale population health forecasting
- Designed and maintained **REST APIs** connecting analytical services and data pipelines with interactive forecasting dashboards and visualization workflows
- Optimized database queries and backend processing to improve application responsiveness and support increasingly complex analytical workloads
- Identified and resolved application bottlenecks and production issues across the technology stack, translating research requirements into reliable, production-ready features in collaboration with domain experts
**Detail:**
- Users were researchers and domain experts, so requirements came as research questions that had to be turned into features and API contracts
- Work spanned three layers: the React/TypeScript front end (dashboards, visualization), the Python services and pipelines (modeling, forecasting), and the REST layer between them


---

### Mindfire Solutions

**Role:** Software Engineer
**Period:** Jan 2023 - Jul 2024
**Type:** Remote
**Stack:** Python, Django REST Framework, PostgreSQL, Celery, Redis, FastAPI, OpenAI embeddings, FAISS
**Bullets:**
- Built the backend for a healthcare client workflow platform in Django REST Framework and PostgreSQL, with role-based permissions, audit logging, and versioned REST APIs for web and mobile clients
- Sped up slow reports with EXPLAIN ANALYZE profiling, composite indexes, and nightly materialized views for heavy aggregations
- Eliminated duplicate charges from replayed payment events by integrating payment and SMS gateways through signed webhooks, idempotent handlers, and Celery and Redis retry queues
- Prototyped question-answering over client PDFs with OpenAI embeddings, FAISS, and FastAPI; presented accuracy and cost trade-offs
**Detail:**
- Healthcare platform: role-based permissions controlled which user types could see or change which records; audit logging recorded who did what; API versioning let existing web and mobile clients keep working while endpoints changed
- Reporting: slow reports were profiled with EXPLAIN ANALYZE, then fixed with composite indexes and nightly materialized views so heavy aggregations did not run on every request
- Payments and notifications: webhooks were signature-verified and handled idempotently, so a replayed payment event could not charge twice; failed deliveries went through Celery and Redis retry queues
- RAG prototype: PDFs were embedded with OpenAI embeddings and searched with FAISS behind a FastAPI service; the client was shown retrieval accuracy against cost. It was a prototype, not a production feature
**Gaps to fill:** No numbers recorded (report speedup, request volume, number of clients or users). Client names and the exact platform are not recorded and should stay generic.

**Role:** Software Engineering Intern
**Period:** Jan 2022 - Dec 2022
**Type:** Internship · Remote
**Stack:** Python, Django REST Framework, PostgreSQL, pytest
**Bullets:**
- Shipped Django REST Framework endpoints and serializers into existing client applications through senior engineer code review
- Fixed QA-reported defects reproduced from application logs, covering each fix with pytest tests, and wrote PostgreSQL migrations
**Detail:**
- Worked inside existing client codebases under senior engineer review rather than building new systems from scratch
- Defect work followed one pattern: reproduce from logs, fix, add a pytest regression test so it stays fixed

---

## PROJECTS (full inventory)

### Chomp — Social Recipe & Creator App
**Live:** Private — client project via Heartland Community Network (pre-launch)
**Attribution:** Client confidentiality — the product is not to be named on resumes at present. The underlying skills and the experience itself remain claimable.
**Code:** Private repositories
**Stack:** React Native 0.81 · Expo SDK 54 (EAS) · Expo Router · TypeScript · Node.js · Express · AWS DynamoDB · JWT · Swagger/OpenAPI
**Description:** Cross-platform (iOS/Android) social recipe app where users share recipes, posts, and stories, follow chefs, explore trending content, and organize recipe books and grocery lists — plus a creator program (application, admin review, creator dashboard) and Stripe-backed premium subscriptions and creator payouts, on a Node.js/Express backend over AWS DynamoDB, S3, and CloudFront.
**Bullets:**
- Closed a privilege-escalation flaw that let any signed-in user approve their own creator application and assign themselves any tier, as measured by **3** previously unprotected admin endpoints now returning **403** to non-admins, by resolving roles from the user record — the JWT carried only id and email — and enforcing them through shared role middleware
- Restored a creator-program backend that could never have run — its controller required MongoDB models deleted in the DynamoDB migration — by rebuilding its data layer on DynamoDB and shipping the first working version: **6 REST endpoints** (apply, list, detail, admin list, review, stats) with Swagger docs, verified across **21** scripted API scenarios before merge
- Unblocked peer review of the admin workflow, which teammates couldn't test because the app had no way to grant admin, by writing an operator script to grant, revoke, and list admins — keeping privilege changes off the public API; closed a reviewer-reported bug where approved applications could be flipped to rejected by returning **409** for reviews of already-decided applications
- Shipped **~1,300 lines** of abandoned creator UI across **12 files** — left unmerged and **19 commits** behind `main` after its author left — by bringing it up to date with `main` instead of rebuilding it from Figma, resolving conflicts and fixing dead navigation: **3** dashboard links to non-existent screens, an "Apply" button with no handler, and a dashboard entry that opened the wrong screen
- Shipped a working creator-application flow in place of a submit button that only showed a fake success alert, as measured by all **4** application states (pending, under review, approved, rejected) rendering the correct screen, by building a typed API service and mapping the design's fields onto the API contract; caught two regressions before merge (under-review applicants shown a form that could only fail, and a merge that silently dropped the router) and verified with Android and iOS production builds
- Diagnosed a build failure that stopped the app compiling for the whole team — a merged PR imported a module that existed only in an unmerged one — by stubbing the module locally to isolate the fault and confirm the rest of the app still built; also restored the Explore feed from a 404 caused by a stripped `/api` URL prefix (one-line fix, merged)

---

### PrepWise - AI Voice Interview Platform
**Live:** https://prepwise-studio.vercel.app (old mock-ai-prep.vercel.app redirects)
**Code:** https://github.com/Udit013/ai_mock_interview_prep
**Stack:** Next.js 15 · TypeScript · Firebase Auth & Firestore · Gemini 3.5 Flash-Lite (Vercel AI SDK v5) · Web Speech API · Monaco Editor · Pyodide/WASM · Zod · unpdf · Vitest · GitHub Actions
**Description:** AI interview platform that runs adaptive voice interviews with a conversational interviewer that follows up on what the candidate actually said and reacts to hesitation and confidence, plus live coding rounds with in-browser code execution, company-specific interview styles, questions targeted at a pasted job description and/or the candidate's résumé, an interview company name, collections and archiving, replay, shareable reports, and progress tracking — entirely on browser-native and free-tier infrastructure.
**Bullets:**
- Cut per-interview speech costs to **$0** across **5 interview formats** by replacing paid STT/TTS services with browser-native speech recognition and synthesis, trading some accuracy and Chrome/Edge-only support for zero marginal cost per session
- Made the interviewer react to *how* candidates answer — in live Gemini runs a hesitant, filler-heavy answer dropped its confidence estimate from **50 → 20** and triggered a fundamentals probe, while a composed answer raised it to **80** and escalated difficulty — by measuring hesitation, pace, and filler density in the browser and folding grading, state updates, and next-question selection into **1 schema-validated LLM call per turn**
- Raised free AI capacity from **20 to 1,000 requests/day** and cut latency — question generation from **~8–10 s to ~2.5 s**, interview turns from **~4–7 s to ~2–2.5 s** — by moving to Gemini Flash-Lite behind a model chain with its own quota per model, with every model swappable through environment variables
- Fixed a production failure where Gemini overloads surfaced to users as raw provider errors ("Failed after 2 attempts… high demand") by classifying every AI failure and adding exponential backoff with full jitter (**2** retries per model, **500 ms → 4 s**), automatic failover to a second model, and a **40 s** total budget under the **60 s** function limit; users get a one-line message with a **Try again** button, and a failed feedback step keeps the interview instead of discarding it — verified by simulating overloads, quota exhaustion and total outage with the SDK's real error types
- Redesigned the product around a restrained "paper & ink" design system with **light and dark themes** (system default, saved choice, no flash on load) built on semantic CSS tokens, with every text/surface pair measured at **≥ 4.5:1** (WCAG AA) in both themes; replaced stock imagery with a code-drawn logo and an adaptive SVG favicon, and removed **14** unused image assets
- Made interviews feel like a live conversation instead of a questionnaire by pairing prompt design with deterministic guards the model can't override: a **3-turn** cap per topic, a forward-only question index, a one-question-per-turn limit, automatic stripping of scripted openers ("That's a solid plan…"), and one regeneration when a question repeats an earlier one
- Built job-description–targeted interviews that mirror a real interview loop: pasted alongside a résumé, a code-decided question split (**2 / 2 / 1** for five questions) links the candidate's real experience to the job's requirements, fairly probes requirements the résumé doesn't show, and tests fit; the posting stays attached so live follow-ups and feedback are judged against the role's must-haves, with pasted text delimited as untrusted input and capped at **6,000** characters
- Eliminated reworded duplicate questions — not just identical ones — with content-word similarity scoring, and rebuilt question generation to give every question a distinct focus and format (scenario, trade-off, debugging, past experience, design) ordered from warm-up to stretch
- Guaranteed every interview ends by enforcing a hard cap of **min(questions + 4, 12) turns** in code, overriding the model's own stopping decision rather than trusting an unbounded agent loop
- Replaced a multi-second model round trip with **~1.6 µs** of local computation when a candidate can't answer, using a deterministic "I don't know" detector validated by **58 tests** — including **14** hedged answers that must never be skipped, such as "I don't know the exact number, but I'd estimate ~50ms"
- Fixed a production failure where a model stuck in a repetition loop had its reply read aloud as "comma, comma, comma…" by adding an output-token cap, a garbage-reply detector validated against the real failing reply, one retry then a natural scripted fallback, sentence-by-sentence speech with a stall guard, and a **"Skip, answer now"** control that returns the answer box within **0.5 s**
- Stopped long spoken answers from being cut off at the first pause by rebuilding capture as continuous recognition that accumulates segments across pauses and recovers from Chrome's periodic recognizer shutdowns; made failed submissions retryable (answer restored, **50 s** client timeout) and capped every model call at **45 s** so a stalled request fails cleanly
- Shipped live coding rounds with real in-browser execution for JavaScript and Python, killing infinite loops at a **5 s** (JS) / **15 s** (Python) timeout without freezing the tab, by running code in a terminable Web Worker with a lazily loaded Pyodide (WASM) runtime — trading server-grade isolation for a zero-infrastructure sandbox
- Streamlined interview management: an optional company field that shapes questions and the interviewer's framing, **start-now vs. save-for-later** creation, and owner-only **collections, archive and delete** — delete verifies ownership server-side and preserves other users' reports on shared interviews — while replacing **12** stock brand logos with company/role monograms
- Supported **9 company interview styles** (Google, Amazon, Meta, McKinsey, BCG, and more) from a single config registry with no duplicated prompt logic; grounded questions in candidates' real projects by extracting résumé PDFs with `unpdf` and structuring them with Gemini
- Scored each interview on **5 competencies** plus STAR completeness through Zod-validated structured output, with full interview replay and revocable **128-bit** share links
- Added one-click **Google sign-in** alongside email/password, deriving the user's identity and profile solely from the server-verified ID token and creating the profile atomically on first use so a returning user's data is never overwritten
- Hardened the browser with a **nonce-based Content-Security-Policy** (per-request nonces via edge middleware, `strict-dynamic`, no `unsafe-inline`/`unsafe-eval` on any page) and moved the code sandbox to same-origin workers with their own policies, so candidate JavaScript has no network access — verified with zero CSP violations across every page, Monaco, Pyodide, Firebase and Google sign-in
- Upgraded the AI SDK a major version (v4 → v5), cutting high-severity advisories **12 → 6** with one line of app code changed, and proved behaviour was preserved by running the same live Gemini checks (structured output, adaptive turns, feedback, real 404 failover) before and after; caught and rolled back a Firebase Admin upgrade that passed every local check but crashed on Vercel's Node 22 runtime (ESM-only transitive dependency), then added a CI guard that reproduces the production runtime's module rules
- Verified the full production journey end to end on the live site — interview creation, adaptive turns (~**2 s** each), in-browser code execution with a **5 s** infinite-loop kill, feedback generation (~**4 s**), share/revoke and delete — using labelled temporary data that was removed and confirmed gone in Firestore
- Closed a class of IDOR vulnerabilities by cutting the public Server Action surface from **19 to 9** endpoints — removing **7** that accepted caller-supplied user IDs — and patched every critical Next.js advisory (15.2 → 15.5.28, including a remote-code-execution flaw); added sign-up ID-token verification, security headers and a baseline CSP, bounded payloads, and per-user daily rate limits on every model-backed endpoint; later triaged **12** high-severity dependency advisories by real exploitability, closing the one reachable path (Zod array memory exhaustion) with a body-size and array-length guard instead of a breaking major upgrade; rotated every credential once exposed in public git history (Firebase Admin key, Gemini key, Vapi token) with zero downtime — new key verified locally and in production before the old one was deleted, then confirmed rejected by Google
- Kept the progress dashboard to **173 B** of route-level JavaScript and halved its Firestore reads (**2 → 1** per load) with server-rendered SVG charts, and cut sign-in pages from **244 to 191 kB** (−22%) by dropping an unused Firestore client
- Fixed form validation that had never displayed or announced an error on any form, a hydration error on every dashboard load, and secondary-text contrast (**3.6:1 → 5.7:1**, WCAG AA); added current-page navigation, loading skeletons, and branded error pages — all covered by a **243-test** Vitest suite in GitHub Actions CI

---

### SnapCast Studio - Screen Recorder & Browser-Based Creative Studio
**Live:** [snapcast-studio.vercel.app](https://snapcast-studio.vercel.app)
**Code:** [Udit013/screen_recording_sharing_app](https://github.com/Udit013/screen_recording_sharing_app)
**Stack:** Next.js · React · TypeScript · Neon PostgreSQL · Drizzle ORM · better-auth (Google OAuth) · Cloudinary · Gemini Flash-Lite · Whisper (transformers.js / WASM) · Spleeter (onnxruntime-web) · WebCodecs · mediabunny · LAME (WASM) · Web Audio API / AudioWorklet · MediaRecorder / Canvas / Web Speech APIs · IndexedDB · Web Workers · Vitest · GitHub Actions · Vercel
**Description:** Screen recorder with a browser-based creative studio for creators and developers: record without rehearsing, tighten pauses and delete flubbed sentences from the transcript, then caption, mix, process and reframe the result. The studio covers:
- Animated captions in English, Hindi, Sanskrit and Hinglish.
- An audio studio with automatic pitch correction.
- Multitrack music and voiceover.
- Reframing for Reels and YouTube.
- Media conversion and on-device vocal separation.

Transcription, DSP, ML and rendering run in the browser, with AI summaries, privacy-controlled sharing and analytics, all on free-tier infrastructure.
**Bullets:**
- Built a transcript-based video editor at **$0 per minute processed** by running Whisper, pause detection and MP4 rendering in the browser (Web Workers + WASM), with the server only storing a validated cut list; the editor opens in **~1.6 s** on a 10-minute recording
- Detected pauses with an adaptive loudness threshold that matched `ffmpeg silencedetect` on **8 of 8** pauses within **~60 ms**, set from each recording's own noise floor and speech level (**10th / 90th percentiles** of 20 ms frames) and refusing to cut below **10 dB** of separation
- Fixed Whisper word timestamps running **0.2–0.5 s late** and absorbing pauses ("flow." reported as **3.16–5.96 s** while the audio went silent at **3.01 s**), which left deleted sentences partly audible, by snapping word edges to measured pauses, locked in by a regression test on real model output
- Rendered edits to MP4 on the user's hardware with WebCodecs after measuring Cloudinary splicing as unusable (**26.4 s instead of 15 s**), keeping audio and video within **31 ms** at **5–7× real time**
- Kept edits non-destructive and live on share links by skipping cuts during playback, added shareable clip links and clip exports, and fixed edits being silently lost on in-app navigation by saving on unmount
- Built extension-free **1080p / 30 fps** recording with a webcam overlay, a Web Worker timer so recordings don't freeze in background tabs, and IndexedDB crash recovery that loses at most **~1 s** of footage
- Uploaded videos up to **500 MB** directly to Cloudinary via signed uploads, and generated summaries, tags and up to **8** chapters with **2** concurrent Gemini calls, and fixed AI silently failing for every video after Google retired the model in use by adding a benchmarked fallback chain, error logging and retry-on-failure
- Audited the live app for accessibility and responsiveness at **320–1280 px** and fixed what a visual pass missed: menus unreachable by keyboard, a phone toolbar where the copy-link button measured **0 px** wide, and buttons nested inside links; also patched a **critical** Next.js advisory (npm audit **13 → 6** findings, none reachable in production), with CI and Vercel deploys green
- Closed **10** cross-user access flaws from a security audit, including deletion of other users' videos and leaked email addresses, by centralizing access rules in one unit-tested module
- Shipped a custom player (keyboard seeking, chapters, picture-in-picture, deep links), timestamp comments, revocable share links (**1–30 days**) and SQL-aggregated analytics over a **10-table** schema, gated by **236** tests and CI
- Built an audio studio whose single TypeScript DSP engine runs in an AudioWorklet for preview and in the export worker, so the preview matches the export. It covers EQ, compressor, gate, limiter, Freeverb reverb, echo and a WSOLA pitch shifter within **0.5%** of target. It also fixed AAC priming that had every MP4 export's audio running **44 ms** late.
- Added real-time automatic pitch correction (YIN detection, key/scale snapping, strength and retune speed). Aligning the shifter's delay with the detector's window cut residual vibrato from **23 to 3 cents** at **0.37 ms** per 128-sample block.
- Added transcription in English, Hindi, Sanskrit and Hinglish on multilingual Whisper. Custom language detection fixed the library silently *translating* Hindi into English. A per-phrase Hindi/English splice cut Hinglish character error from **0.40 to 0.03**, with Devanagari captions burned into exports.
- Shipped multitrack audio (music, voiceover and effects clips on the edited timeline, sample-accurate mixing) and a Convert tool:
  - MP3/M4A/Opus/WAV output.
  - Audio-to-video with a visualizer.
  - On-device Spleeter vocal separation: vocals SDR improved from **3.9 to 11.2 dB** at **8×** real time.
  - Fixed 23–49 ms input delays from MP3 and AAC padding.
- Cut Gemini usage to one request per video, with Flash-Lite first, quota-aware cooldowns and failure back-off, and verified the model list against the live API.
- Rebranded to SnapCast Studio:
  - a new logo, favicon, and generated OG and touch icons;
  - a token-based brutalist design system (paper, ink and signal orange; square corners, 2 px borders, hard offset shadows, monospace labels), with opaque phone navigation that no longer overlaps content;
  - a new app shell: sidebar, editor icon rail and mobile bottom tab bar;
  - Light/Dark/System themes, flash-free and remembered, built by moving ~300 hard-coded colours onto theme tokens.

---

### CipherWatch - Credential Exposure Ledger
**Live:** [cipherwatch-web.vercel.app/](https://cipherwatch-web.vercel.app/)
**Code:** [Udit013/automated-secrets-scanner](https://github.com/Udit013/automated-secrets-scanner)
**Stack:** Python 3.11+ · FastAPI · SQLAlchemy 2.0 (async: aiosqlite / asyncpg) · Pydantic v2 · SQLite / PostgreSQL · GitPython · APScheduler · aiosmtplib · WebSockets · React 18 · TypeScript · React Router 7 · TanStack Query · Tailwind CSS · Vite 6 · pytest · ESLint · Docker / Docker Compose · GitHub Actions (composite action + SARIF)
**Description:** Credential exposure ledger for GitHub repositories. It detects leaked credentials in current code and git history (26 patterns + Shannon-entropy gating), collapses every copy of a credential into one record via a keyed HMAC fingerprint that never contains the secret, and tracks each one to a decision: rotated, false positive, or accepted risk with a mandatory expiry. A CLI and composite GitHub Action fail CI only on credentials not in a committed baseline and emit SARIF; the console adds per-project ledgers with triage, history-only exposure, trends, rotation links, and alerts limited to new, untriaged critical credentials. Optional private mode (access token), per-IP rate limits, and $0 hosting (Render/Vercel free tiers, SQLite or Neon Postgres).
**Status (Oct 31 2026):** v3.0 shipped to `main` (deployed commit `0cbdfe7`; CI green on all 4 jobs) and live and verified (Render API `3.0.0`, Vercel console); GitHub Actions CI green on all 4 jobs, including the composite action gating the repo and uploading SARIF to code scanning. Per-IP rate limiting verified live on Render (keyed on Cloudflare's `CF-Connecting-IP`). Still unverified: SMTP delivery, private-repo scanning, and private mode / Neon on a hosted deployment.
**Bullets:**
- Detected **26 credential types** (**8 CRITICAL, 17 HIGH, 1 MEDIUM**) across **40 file extensions plus 11 extensionless credential files** (`id_rsa`, `.npmrc`, `.pypirc`, `.netrc`, …), pairing **23** format-specific regexes with Shannon-entropy gating (default **3.5 bits**) for the **3** generic patterns and **14** placeholder rules; measured **~96K lines/sec** single-threaded on v2.1 of the engine
- Turned line-level findings into a **credential ledger** by fingerprinting each value with a keyed **HMAC-SHA256** (value-scoped for format-specific keys, location-scoped for generic values and key-header markers), so one key copied across files and commits is one record whose triage decision (**4** states) persists across rescans and file moves; accepted risks require a review date within **366 days** and reopen automatically when it passes
- Built a CI gate that fails only on **new** credentials: a CLI (exit codes **0 / 1 / 2**, text / JSON / SARIF 2.1.0) and a composite GitHub Action that scans once per run, keeps its Python isolated from the caller's job, and passes inputs only through env vars (no script injection); baselines store fingerprints, never secrets, and are bound to the fingerprint key; the repo gates itself against a **45-entry** fixture baseline (local run: clean tree exit 0, injected token exit 1 with 1 SARIF result)
- Added optional private mode covering all **22** HTTP endpoints plus the WebSocket, with the token carried in `Sec-WebSocket-Protocol` so it never reaches URLs or access logs; bounded the public demo with a per-IP sliding window (**10 scans / 10 min**, `429` + `Retry-After`), **3** concurrent scans, **25** schedules, **512 KB** pastes, **100 MB / 500 MB / 50,000-member** archive limits, and a **5 MB** per-file cap, a shared **60-scan** ceiling, and a scheduled-run concurrency cap whose skips are counted in `/health`; probed the live Render service to find which client-IP header Cloudflare overwrites (`X-Forwarded-For` and the socket peer are spoofable there), keyed limits on it, and confirmed in production that rotating spoofed headers no longer evades the **10 / 10 min** limit
- Found and fixed real defects by testing against PostgreSQL and real repositories: timezone-aware scheduler timestamps that Postgres rejected (schedule creation would have failed on Neon); a btree index that crashed startup on legacy rows over **~2.7 KB** (reproduced `ProgramLimitExceededError`, now skipped safely); fingerprints that changed every scan because of temp-dir and zipball paths; key files (`.pem`, `id_rsa`, `.npmrc`) never scanned while `.venv` was (**2,392 → 89** files on this repo); a demo seeder that would mix sample data into workspaces with **1–7** scans
- Kept every change verified with **139 backend tests + 19 legacy tests**, passing on SQLite, **PostgreSQL 18**, and Python **3.11** (CI's version, run in Docker), plus zero-warning ESLint, `tsc`, and production builds in a **4-job** GitHub Actions pipeline; `pip-audit` and full `npm audit` (ESLint 10 flat config, `minimatch` overridden) report **0** known vulnerabilities
- Shipped a redesigned console: landing page, overview of deduplicated open exposure, projects sorted by urgency, a per-project ledger with triage, filters, trend, and **19** provider rotation links across **12** providers; loading / empty / error states throughout, keyboard access, colour-independent severity, and layouts checked at **375 px**; production JS is **~385 KB (~121 KB gzipped)** across **3** chunks, after an earlier rewrite replaced chart and icon libraries with hand-built SVG (v2: **733 → 321 KB**)
- Delivered at **$0** ongoing cost: SQLite or a free Neon Postgres, Render and Vercel free tiers, GitHub Actions, and an optional SMTP account; a non-root Docker image and a Compose stack (Postgres 16 + API + nginx with WebSocket proxying) verified end to end
**Remaining limitations:** single-tenant (one shared token, no user accounts); in-process rate limits, scheduler, and WebSocket registry (one instance); additive startup migrations rather than Alembic; case-sensitive project names; history clones depth-limited (default 100 commits) and don't use `GITHUB_TOKEN`, so private-repo history is unsupported; per-IP limits are in-memory and per address (visitors behind one NAT share a bucket; many-address attackers can still use the shared ceiling), and the public demo is writable by anyone, which is acceptable for fake data.
---

### NeuroClass - Agentic MRI Research & Explainability Platform (IEEE 2024 foundation)
**Live web app:** https://neuroclass-lab.vercel.app
**API:** https://udit013-brain-tumor-mri-classifier.hf.space/api/docs (Hugging Face Space = API-only backend; no Gradio UI)
**Model:** https://huggingface.co/Udit013/brain-tumor-efficientnetb3
**Code:** https://github.com/Udit013/Brain_Tumor_Classificatioin
**Publication:** [Identifying Various Types of Brain Tumors using Deep Neural Network based Image Features](https://doi.org/10.1109/ICC-ROBINS60238.2024.10533941), ICC-ROBINS 2024, IEEE (co-author)
**Stack:** Python · TensorFlow/Keras (research) · EfficientNetB3 · ONNX Runtime · NumPy (analytic Grad-CAM) · LangGraph · Gemini API (free tier) · fastembed (bge-small, local ONNX) · BM25 + dense hybrid retrieval (RRF) · PostgreSQL + pgvector (Neon) · FastAPI · Pydantic · SQLAlchemy 2 / Alembic · psycopg 3 · JWT/scrypt · Next.js 16 · React 19 · TypeScript · Tailwind v4 · Docker Compose · Hugging Face Spaces · Vercel · pytest · Vitest · Playwright · GitHub Actions · MCP
**Description:** Research and education platform built on my IEEE 2024 brain-tumour MRI paper. Three separated layers: (1) the published four-CNN benchmark, preserved byte-for-byte; (2) a post-publication audit and retrained model measured honestly; (3) a $0 agentic research platform that shows, for each MRI slice, the model-predicted class with calibrated confidence, Grad-CAM, a rule-based reliability level, literature-grounded explanations whose citations are verified, human review, reports and persistent history. Not a medical device; never presented as diagnostic.
**Architecture:** Next.js app (Vercel Hobby, deploys on push to `main`) → FastAPI platform at `/api` on an existing free Hugging Face Space (CPU Basic, Gradio SDK used only as a free Python host) → LangGraph workflow: validate → infer (ONNX, 6-view TTA) → assess reliability (deterministic rules) → retrieve (routed hybrid search over pgvector, in-memory fallback) → explain (Gemini free tier behind a quota guard, or extractive quotes) → verify citations/numbers → human review (`interrupt()` + Postgres checkpoints) → report. Neon Postgres stores users, analyses, reviews, trace events, LangGraph checkpoints and the 7,355-chunk vector index.
**Status :** Live at — Vercel Hobby, HF Space (account not PRO, no payment method), Neon Free (fixed 0.25 CU, scale-to-zero, $0/month, no card), Gemini free tier (`gemini-3.5-flash-lite`; project tier must be confirmed in AI Studio by me). CI green on 4 jobs; 12/12 Playwright journeys pass against production; history and paused reviews survive Space restarts on Neon. Test accounts and their data were deleted from Neon; the one leaked test token returns 401.

**IEEE 2024 research (the paper's own claims):** 4 CNNs (custom CNN 21.4M params, VGG16 18.9M, InceptionV3 40.7M, EfficientNetB3 11.7M) on 7,023 images; EfficientNetB3 reported 99.844% — which is 639/640 images, about half of the 1,311-image test set.

**Post-publication ML work (measured on CPU with the served preprocessing):**
- Leakage audit over 8.96M train/test pairs (perceptual + content hashes): 44.6% of test images (714/1,600) have a near-duplicate in training, plus 114 exact duplicates; paper-recipe model 95.9% on leaked vs 85.7% on novel images (lower bound — no patient IDs).
- Correctness bugs found and fixed: tensorflow-metal graph-mode defect (93.81% Metal vs 90.25% CPU, same weights; fixed by disabling grappler's meta-optimizer), train/serve resize skew, and a Keras EfficientNet quirk dropping an input-rescaling layer at serving (95.0% → 86.7% until folded into normalization exactly).
- Retrained model (leakage-safe split, two-stage fine-tune, 21.5 min on a laptop CPU): accuracy 90.25% → 93.44%, novel-image 85.7% → 89.4%, glioma recall 64.3% → 79.5%, mean accuracy over 30 corruptions 67.3% → 90.7%, raw ECE 0.188 → 0.022, external dataset (n=253) 69.6% → 72.7% (tumour recall 56.1%); paired McNemar p = 1.4e-6.
- Promotion gate (tolerances + paired McNemar) written afterwards and labelled as retroactive; Hub tag `parity-2024` keeps the previous model.

**Platform engineering (not part of the paper):**
- TF-free serving: one ONNX graph returns probabilities + the 8×8×1536 last conv map; Grad-CAM computed in closed form through the dense head. Export refuses to ship unless it matches TensorFlow (probabilities within 5e-6 on all 1,600 test images, 0 changed predictions; heatmaps within 9e-6). Per image incl. Grad-CAM (M3 Pro CPU): 89 → 41 ms, 803 → 262 MB peak RSS, load 7.0 → 0.24 s; API image 3.29 → 1.49 GB.
- Reliability rules: on test, "standard" = 94.8% of images at 96.0% accuracy; "caution" = 4.9% at 47.4% → routed to review. Input-shift heuristic (Mahalanobis): AUROC 0.95 vs non-MRI, 0.52 vs another MRI dataset — labelled a heuristic, not OOD detection.
- RAG: 241 PubMed Central OA articles with a declared CC licence (ND excluded; 51 rejected) + 3 project docs → 7,355 section-aware chunks. On 50 labelled questions, routed hybrid bge-small: recall@10 1.00, MRR 0.953, nDCG 0.966, 27 ms p50. Routing lifted project-question recall@10 from 0.786 (dense) to 1.00; bge-base (MRR 0.967) rejected for 2.8× latency; cross-encoder rerank rejected (+1 s/query, no recall gain).
- Verified explanations: statements must cite retrieved passages, numbers must appear in their sources, weakly supported claims are removed and shown with reasons. Extractive pipeline fact recall 0.54 (naive) → 0.66 (full).
- Gemini evaluation through the live production API (34 questions, 68 calls, $0, key never copied): fact recall 0.75 vs 0.66 extractive, citation precision 0.93 vs 0.59, but relevant-source citation 0.77 vs 0.97. 10 of 11 verifier removals traced to a Q&A rule bug (non-literature labels checked against an empty inference) — fixed with a regression test; numbers reported as measured. Remaining weakness: Flash-Lite sometimes omits citations (verifier removes them). Closed-book / naive-RAG Gemini variants not run.
- Zero-billing LLM layer: provider abstraction; `auto` selects Gemini only when keyed and never a paid provider (Claude adapter requires `NEUROCLASS_ALLOW_PAID_LLM=true`); per-minute (4) and per-day (100) budgets taken before each call; SDK retries off; 429 → pause until reset; ≤ 2 calls per request; every fallback is extractive with the reason shown.
- Neon integration: pooled-endpoint detection (prepared statements off behind PgBouncer), pre-ping/recycle across scale-to-zero, idempotent pgvector index sync with in-memory fallback, 503 "temporarily unavailable" instead of 500s when Neon is suspended; Neon's CLI template / Neon Auth deliberately not used.
- Security: reviewer role = listed email + operator code (unverified emails grant nothing); reviewers see only analyses in the review workflow; owner deletion of an analysis (row, reviews, traces, checkpoints, upload); upload overlays cleared after 30 days, uploads after 24 h; equal scrypt work for unknown-email logins; per-client + global rate caps; 220 production log lines scanned with no secrets; pip-audit and production npm audit clean.
- Testing/CI: platform 91 (Postgres) / 88 + 3 skipped (SQLite), 79 + 7 skipped on the Space's exact dependency set, 65 research, 8 web, 12/12 Playwright (desktop + mobile) against production; 4-job GitHub Actions (research, platform on pgvector, HF dependency set, web build + audit).

**Bullets:**
- Co-authored an IEEE ICC-ROBINS 2024 paper benchmarking **4** CNNs for 4-class brain-tumour MRI classification on **7,023** images, then audited it across **8.96M** train/test image pairs, finding **44.6%** of test images near-duplicated in training (**95.9%** vs **85.7%** accuracy on leaked vs novel scans) and three silent correctness bugs, including a TensorFlow-Metal graph-mode defect worth **3.6** points
- Retrained the deployed classifier on a leakage-safe split, raising accuracy **90.25% → 93.44%**, novel-image accuracy **85.7% → 89.4%**, glioma recall **64.3% → 79.5%** and accuracy under 30 corruptions **67.3% → 90.7%** (McNemar p = 1.4e-6), with calibration error cut **0.188 → 0.022**
- Removed TensorFlow from serving by exporting an ONNX graph with the last conv map and computing Grad-CAM in closed form, cutting latency **89 → 41 ms** and memory **803 → 262 MB** per image, verified within **5e-6** of TensorFlow on all **1,600** test images
- Built a LangGraph analysis workflow (validate → infer → assess → retrieve → explain → verify → human review → report) with Postgres checkpoints whose paused reviews survive production restarts, and deterministic reliability rules that separate **96.0%**-accurate "standard" results from **47.4%** "caution" ones
- Built scientific RAG over **241** CC-licensed PubMed Central papers (**7,355** chunks, pgvector on Neon) reaching recall@10 **1.00** / MRR **0.953** at **27 ms**, with a citation verifier; a live Gemini evaluation (**68** free-tier calls, **$0**) raised fact recall **0.66 → 0.75** and citation precision **0.59 → 0.93** — and exposed a verifier bug I fixed and documented
- Shipped the platform at **$0** (Vercel, Hugging Face Space, Neon Free, Gemini free tier) with a zero-billing LLM guard, reviewer-code authorization, data deletion and retention, **91** backend tests, **12/12** production browser journeys and a 4-job CI that installs Hugging Face's exact dependency set

**Resume (2 bullets, balanced):**
NeuroClass - Agentic MRI Research and Explainability Platform (IEEE 2024) | Python, ONNX Runtime, FastAPI, LangGraph, PostgreSQL/pgvector
•	Co-authored an IEEE ICC-ROBINS 2024 paper benchmarking 4 CNN architectures for brain tumor MRI classification; identified 44.6% train/test near-duplicates through dataset auditing and retrained EfficientNetB3 using a leakage-safe validation split, achieving 93.4% test accuracy, 89.4% novel-image accuracy, and improving glioma recall from 64% to 80%
•	Built and deployed a full-stack agentic AI platform integrating LangGraph workflows, Gemini-powered RAG over 241 PubMed Central papers, citation verification, and human-in-the-loop review with PostgreSQL checkpoints and pgvector retrieval; reduced inference and Grad-CAM latency by 54% (89 to 41 ms) through TensorFlow-free ONNX serving


**Interview prep — NeuroClass**
*60-second pitch.* "I co-authored an IEEE paper on brain-tumour MRI classification that reported 99.8%. When I audited it, that number was scored on half the test set, and 45% of test images had near-copies in training. I retrained the model honestly — 93.4%, 89.4% on genuinely new scans, glioma recall from 64 to 80 — and then built a platform around one question: what can a researcher trust about a single prediction? Each analysis is a LangGraph workflow: calibrated confidence, Grad-CAM, reliability rules I validated, literature retrieved from 241 openly licensed papers, a verifier that deletes any claim its sources don't support, and human review that survives restarts. I removed TensorFlow from serving by computing Grad-CAM analytically, which made it twice as fast and small enough to run entirely on free infrastructure — it costs zero dollars."

*Architecture walkthrough.* Browser → Next.js on Vercel (static/partial prerender, data fetched client-side) → FastAPI on a free HF Space (`/api`) → LangGraph graph with typed state: validate (size, pixels, format) → infer (ONNX, 6 TTA views, temperature, Mahalanobis shift) → assess (rules from measured per-class stats) → retrieve (BM25 + bge-small RRF, project-question routing, ≤2 chunks/doc, pgvector with in-memory fallback) → explain (Gemini behind QuotaGuard: one tool round + one schema-constrained call; else extractive) → verify (citations retrieved, numbers in sources, lexical support ≥ 0.5) → human review via `interrupt()` with PostgresSaver → report. Neon holds everything durable; one process with a thread pool; SSE streams trace events.

*Research-to-production story.* Published benchmark → re-run byte-for-byte → leakage + device + preprocessing defects → leakage-safe split and retrain with paired significance → calibration/robustness/external evaluation → TF-free serving verified against TF → reliability rules validated on test → grounded explanations with verification → $0 deployment with honest degradation.

*Decisions & trade-offs.* bge-small over bge-base (+0.014 MRR for 2.8× latency); no reranker (+1 s, no gain); routing over bigger models; extractive default vs fluency; lexical verifier (deterministic, explainable, not semantic); existing Space over Docker SDK (free accounts can't create Docker Spaces); Neon as plain Postgres, not Neon Auth; single process + DB job state instead of Redis/Celery; reviewer code instead of email verification (no paid mail provider).

*Failures & fixes.* Next 16 prod build failed where dev worked → Suspense leaf + CI production build; HF `gradio[mcp]` pins and SSR port clash → Space dependency CI job, `ssr_mode=False`; CSS layer bug made the primary button invisible → base styles in `@layer base`; Neon pooler + prepared statements → detection; mobile overflow from grid `min-width:auto` → `minmax(0,1fr)`; test-worker race on slow CI → drain pools; live Gemini eval exposed a verifier rule bug → fixed with regression test, numbers kept as measured; a test token leaked into a log → account deleted, token verified 401.

*Three-minute demo.* (0:00) Landing: paper's 99.844% vs measured 93.4 / 89.4 / 72.7. (0:30) Workbench: glioma example → 35% calibrated, "Unreliable", Grad-CAM, cited explanation, removed statements, report download. (1:30) Research assistant: "What share of test images have a near-duplicate in training?" → 44.6%, cited to the project docs. (2:15) System page: PostgreSQL (Neon), pgvector, Gemini free tier with today's budget, `paid_allowed: false`; mention restart-persistent reviews. (2:45) Close on $0 + measured limitations.

**Known limitations:** single seed; glioma recall 79.5% and external tumour recall 56.1%; no clinical validation; lexical verifier; Gemini evaluation covers 34 of 50 questions, measured before the verifier fix, and Flash-Lite sometimes omits citations; input-shift heuristic doesn't catch other MRI sources; free hosting sleeps after 48 h idle; no email verification; in-process rate limits; dev-only picomatch advisory without a patched release.

---

### RxFlow - Multi-Tenant Pharmacy ERP
**Live:** https://rx-flow-web.vercel.app
**Code:** https://github.com/Udit013/RxFlow
**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · Fastify 5 · Prisma 7 · PostgreSQL (Neon) · pnpm + Turborepo · Server-Sent Events · React Query · Zustand · Zod · React Hook Form · Recharts · JWT + httpOnly cookie sessions · bcrypt · Web Crypto · Intl API · jsPDF · SheetJS · NLM RxNorm · Vitest · GitHub Actions · Dependabot
**Description:** India-first, globally configurable multi-tenant pharmacy ERP — inventory, tax-compliant billing, procurement, accounting, and payroll in one platform, with real-time sync, role-based access, and transactionally consistent operations, deployed entirely on free-tier infrastructure. Built to replace legacy tools like Marg and Tally; country-specific tax, formats, and regulation come from configurable regional profiles rather than code.
**Bullets:**
- Delivered a full-stack multi-tenant pharmacy ERP covering inventory, billing, procurement, accounting, HR, and payroll, spanning 135 API routes across 22 modules and 38 Prisma models, by architecting a pnpm/Turborepo monorepo (Fastify API, Next.js 16 web app, shared Prisma, types, and regional packages) where every signup provisions an isolated tenant and every query is tenant-scoped from the JWT
- Made the platform adaptable to any country without code changes — 6 regional profiles (India, US, Canada, UK, UAE, international) and 4 pluggable tax engines (India GST, VAT, US sales tax, none) — by moving currency, locale, timezone, fiscal year, tax-ID/postal validation, drug-classification labels, controlled-drug registers, and payment methods into a shared dependency-free package, while keeping India's behaviour and GSTR filing data unchanged
- Automated Indian GST compliance end to end, generating GSTR-1 (B2B/B2C, credit/debit notes, HSN summary) and GSTR-3B plus sales/purchase and Schedule H1 registers with Excel/CSV export, by building a line-item tax engine that routes CGST+SGST vs IGST by state, carries bill-level special discounts and transport charges into the invoice, makes invoicing idempotent per order, and rejects overpayments
- Closed a critical cross-tenant data-exposure path and enforced least-privilege access across 126 authenticated routes, by signing refresh tokens with a separate key and rejecting any replayed as access tokens (an undefined tenant ID silently dropped Prisma's tenant filter), validating every client-supplied store/customer/supplier/batch ID against the caller's tenant, and enforcing one shared role matrix (8 roles) in the API and the navigation
- Moved sessions out of `localStorage` by issuing rotating refresh tokens as httpOnly, SameSite=Strict cookies through a same-origin auth proxy, with per-device sessions and SHA-256 token hashes — after finding that bcrypt's 72-byte input limit made every refresh token of a user interchangeable, so rotation and logout had never revoked old tokens; later closed the remaining revocation gaps found in a security audit — immediate access-token and live-stream revocation on deactivation or demotion, race-safe refresh-token rotation with reuse detection (concurrent tabs tolerated, stale replays revoke the session), no secrets in logs, and an opt-in demo seed so a deploy can never create a public login — then verified it live (deployed commit exposed via /health; all 127 protected operations reject unauthenticated calls) and cleared the final dependency advisories
- Kept stock and ledgers consistent under concurrent billing by wrapping inventory, ledger, and financial writes in single Prisma transactions, re-asserting the stock floor inside the decrement to stop overselling, and replacing count-based document numbering (which failed permanently after a deleted parked sale) with max-sequence numbering plus unique-constraint retry
- Kept every open counter in sync without polling via tenant-scoped Server-Sent Events pub/sub (25s heartbeat) wired into the audit layer, so each mutation writes an audit log and invalidates the exact React Query caches on every connected client — after fixing a raw-header bug that had silently blocked the cross-origin stream in production
- Built a multi-country medicine database of 4,041 products from official sources — India's Jan Aushadhi Product & MRP List (1,784 medicines with official MRPs), the U.S. FDA NDC Directory (openFDA) and Health Canada's Drug Product Database — with ingredients verified against NLM RxNorm (3,770 products fully verified) and ATC therapeutic classes, replacing the original hand-written demo medicines without touching any order, invoice or stock history, by writing a reproducible import pipeline that normalises regional drug names to WHO INNs, separates salts, canonicalises strengths, and fails the build on any route/form contradiction (catching a nebuliser solution labelled as a syrup) — powering search by brand, ingredient, strength, form, or therapeutic use, an alternatives view that groups same-composition products, variants, combinations, and similar-use drugs with every difference spelled out and none presented as interchangeable, and a market picker to browse one, several or all countries' catalogs
- Replaced line-by-line manual entry of distributor invoices with a file upload, verified on real invoices from 5 distributors, by designing a plugin CSV-import pipeline — per-distributor column-map configs scored by a shared auto-detector (≥0.6 confidence, HSN-plausibility tiebreak), then fuzzy-matched to a per-market catalog via a barcode → exact → alias → fuzzy-name → generic cascade
- Cut API cold-start boot time 3.3× (1.75s → 0.52s measured locally) and per-query latency from ~0.6–1.0s to ~0.2s by launching tsx directly instead of through pnpm, precomputing a boot-time bcrypt hash, loading the medicine matcher in the background, and moving the API into the same AWS region as the database; and cut export-heavy pages' first-load JS by ~29% (318 → 226 kB) by lazy-loading SheetJS and jsPDF
- Protected tenant data exports with client-side encrypted backup/restore using AES-256-GCM and PBKDF2-SHA256 key derivation (200K iterations) via the Web Crypto API, so backup files are unreadable without the user's passphrase
- Built operations and HR modules — accounts payable/receivable, expense and income tracking, P&L, cash-flow, attendance, and payroll — where loss-of-pay is prorated from attendance status and paid payslips post automatically as expenses into the P&L; dashboards and reports compute "today" and months in each pharmacy's own timezone
- Shipped a responsive, accessible UI — mobile drawer navigation, horizontally scrollable tables, skip link and ARIA labelling, a server-rendered splash screen, and an app shell in English, Hindi, and Spanish — and deployed on $0 free-tier infrastructure (Vercel, Render, Neon) with a scripted, fatal-on-error idempotent migration step, a runtime database-connection gate that keeps the previous release live on failure, and a keep-warm schedule — after discovering the deploy's schema sync had been planning to drop all 36 tables on every release and making it refuse destructive changes
- Grew automated coverage from 32 to 151 Vitest tests (tax engines, timezone and daylight-saving boundaries, role matrix, copy-on-write catalog, drug-composition matching, session signing and hashing, CSV parsers) gated by GitHub Actions CI with a dependency-audit step, and validated releases with an 118-check end-to-end API suite (including cross-tenant isolation, role denial and session revocation) against a throwaway Postgres plus browser walkthroughs — which caught an API crash on boot and a hooks-order crash on the invoice page that type-checking and unit tests had missed

---

### Veritome - Biomedical RAG & QLoRA Assistant
**Live:** [huggingface.co/spaces/Udit013/biomed-assistant](https://huggingface.co/spaces/Udit013/biomed-assistant)
**Model:** [Udit013/qwen2.5-7b-medmcqa-qlora-5k](https://huggingface.co/Udit013/qwen2.5-7b-medmcqa-qlora-5k)
**Code:** [Udit013/biomed-llm-peft](https://github.com/Udit013/biomed-llm-peft)
**Stack:** Python · PyTorch · Transformers · PEFT/QLoRA (bitsandbytes 4-bit) · lm-evaluation-harness · LangGraph · sentence-transformers · fastembed (ONNX) · PostgreSQL + pgvector (Neon) · FastAPI · Gradio · Hugging Face Hub/Inference · Docker · GitHub Actions
**Description:** Biomedical research assistant that answers clinical questions with cited, claim-verified evidence — RAG over PubMed abstracts (ingestion also supports curated NIH/WHO/CDC guidelines), a LangGraph 4-agent workflow with per-claim citation verification, and a 4-way evaluation harness (Base / Fine-tuned / Base + RAG / Fine-tuned + RAG) — built on a QLoRA-fine-tuned Qwen2.5-7B and deployed end to end on free-tier infrastructure.
**Status (Oct 2026):** Deployed on Render + Neon + HF Space and serving live **Base + RAG** answers (the free tier cannot host the fine-tuned adapter); warm answers take about **5–11 s** (measured), the first query after a restart about 25–45 s. Known gaps: the 4-way benchmark is still `PENDING RUN`, the reranker is off on the free tier, and verification can mark a correct list answer unsupported when one terse item scores just under the 0.6 cutoff.
**Bullets:**
- Measured what domain fine-tuning actually buys a strong instruction-tuned 7B — **+16.5 pp** out-of-domain on PubMedQA (**48.0% → 64.5%**) but a within-noise **+2.5 pp** in-domain on MedMCQA (**47.5% → 50.0%**, noise ±3.5 pp) on matched **n=200** EleutherAI lm-evaluation-harness runs — by QLoRA-fine-tuning Qwen2.5-7B-Instruct (4-bit NF4, r=16, **0.92%** of parameters trainable) on a **5K-question** MedMCQA subset on a single free 16 GB Colab T4; published the adapter to the Hugging Face Hub with a model card
- Rejected an appealing but unsupported hypothesis ("PEFT helps fact-recall subjects most") by building a per-subject error analysis across **17** MedMCQA subjects (**5** improved, **10** neutral, **2** worsened) — reasoning-heavy Medicine and Surgery improved while fact-recall Biochemistry worsened — and reporting that subject counts of **1–57** are too small for subject-level claims
- Fixed a demo that refused basic clinical questions — its PubMed queries were quoted phrases, which PubMed matches exactly (hypertension: **1** hit, diabetes: **3**), leaving only **733** abstracts — by rewriting them as field-scoped queries over **18** topics and rebuilding the index to **5,029 abstracts / 18,528 chunks** (**103 MB** in Neon, 384-dim HNSW cosine) with relevance-ranked fetching, abstract-level de-duplication, sentence-aware chunking (512 chars, 64 overlap), and `bge-small-en-v1.5` embeddings; questions on metformin's mechanism, first-line hypertension therapy, sepsis signs, and DOACs vs warfarin went from refusals to cited, verified answers
- Rebuilt the live index with no downtime by loading a staging table in batches, building the HNSW index once, and swapping table names in a single transaction while queries kept reading the old table — keeping the previous index for one-transaction rollback
- Eliminated false "unsupported" flags on correctly cited answers — a live sepsis answer rejected by word-overlap matching verified at **0.74–0.86** cosine similarity against a **0.6** threshold — by replacing Jaccard matching with embedding-based per-claim verification as the final agent of a LangGraph **Planner → Retrieval → Answer → Verify** workflow, keeping the lexical check as a fallback
- Fit the production serving path onto a **512 MB** free Render instance by making it torch-free — local ONNX query embeddings (fastembed), a vector-store abstraction (NumPy for dev/CI, pgvector in prod), and the LLM called through Hugging Face Inference — deployed as Gradio Space → FastAPI → Neon → HF Inference; the API reports the exact configuration it served (Base + RAG), so switching to Fine-tuned + RAG is a configuration change with no UI or API edits
- Built a 4-way evaluation harness (Base / Fine-tuned / Base + RAG / Fine-tuned + RAG) that scores retrieval (Recall@k, MRR), generation (citation coverage, groundedness, ROUGE-L, BERTScore), and systems cost (p50/p95 latency, tokens, estimated cost), validated end to end offline on a sample corpus ahead of a full GPU run
- Diagnosed a silent outage — every live query failing while the health check stayed green — to Hugging Face's `auto` routing sending the model to a provider that had dropped it, and hardened the API with an ordered inference-provider list with automatic failover, the last real query outcome on `/health`, and a per-client rate limit (**429** + `Retry-After`) to cap token spend; errors now return a request ID instead of leaking upstream or database details, and the service is built once under **8** concurrent cold starts
- Improved answer quality from live testing — removing duplicate abstracts (4 of the top 5 passages were one republished text), normalizing `[1-5]`-style citations to single markers, excluding refusals from claim verification, and reusing stored passage vectors so verification embeds only the answer — and kept every push verified without a GPU by gating GitHub Actions on an **8-stage** smoke test plus **29** deterministic CPU tests

---

### CoreSightIQ - Decision Intelligence Engine
**Live:** [coresightiq.vercel.app](https://coresightiq.vercel.app) (rate limiting, 90-day workspace expiry cron and nonce CSP deployed and verified live 2026-10-31; commit e8ab0fb, docs rename 4433182; migration 0002 applied, CRON_SECRET set, 180/180 tests, CI green; first scheduled cron run due 2026-11-01 03:23 UTC, not yet confirmed)
**Code:** [github.com/Udit013/decision-intelligence-platform](https://github.com/Udit013/decision-intelligence-platform)
**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Apache ECharts · Drizzle ORM · Neon PostgreSQL (serverless) · PapaParse · SheetJS (xlsx) · jsPDF · Ollama · Vitest · GitHub Actions (Postgres service)
**Description:** Unified decision intelligence platform that merges three separate full-stack products — product analytics, retail operations, and market expansion — onto one reusable analytics engine, proving a single pipeline (ingest → score → recommend → report → advise) generalizes across three very different domains, behind a bespoke, handcrafted design system.
**Bullets:**
- Eliminated triplicated business logic across three previously separate full-stack apps, as measured by collapsing two divergent statistical implementations of the same normal-CDF function, three near-identical AI client integrations, and three hand-rolled rank-and-classify systems down to one canonical version of each, by extracting the shared ingest→score→recommend→report→advise pipeline into a single reusable **`/core` engine** consumed by three thin, pluggable domain modules
- Proved the core engine's abstractions genuinely generalize, as measured by **180 passing automated tests** and one weighted multi-criteria scoring primitive (`scoreAndClassify`) reused verbatim to power two unrelated systems — Market's *Expand/Investigate/Monitor/Avoid* classifier and Product's *RICE/ICE/WSJF → Now/Next/Later/Backlog* ranking — by building a domain-agnostic core spanning time-series forecasting, a recommendation synthesizer, RFM segmentation, cohort retention, a two-proportion A/B testing engine, PDF reporting, and a local-AI advisor
- Made every forecast-accuracy claim auditable instead of assumed, as measured by a reproducible failure-mode script that verifies the harness correctly reports a **negative out-of-sample R² (−0.235)** on adversarial white-noise input and a **0.77 Expected Calibration Error** on a deliberately overconfident classifier, by engineering a from-scratch walk-forward backtesting and confidence-calibration harness (absent from all three source apps) on top of a forecasting engine that selects its own model type via a leakage-free nested-holdout split
- Retired an unverified "0.90 R² / 86% accuracy" claim inherited from a legacy predecessor app, as measured by reproducing the real number instead — a walk-forward, out-of-sample **R² of 0.072 (MAPE 30.3% across 44 folds)** — by grounding the Operations module in a real, ETL'd dataset of **~1.07M UK e-commerce transactions** (UCI Online Retail II) and surfacing the honest, less-flattering result directly in the product UI
- Replaced generic dashboard and UI-kit visual patterns with a fully custom, hand-built design system, as measured by every interactive surface — masthead module navigation, a divided KPI ledger, a ranked-decision docket with animated confidence meters, and a transcript-style AI console — shipping without a pre-built component library, by iterating through multiple complete visual-language passes to deliberately avoid a recognizable AI-generated look
- Made all three modules run on visitors' own CSV/Excel/JSON uploads at **$0** hosting cost, as measured by **6 import types** (order lines, market indicators, competitor shares, product events, experiment results, backlog) with row-by-row validation, a dry-run preview of rejected values and duplicates, de-duplication of overlapping files (re-importing a 4,973-row overlap skipped 3,617 duplicates and added 1,356 new rows), and exact per-import undo, by building a shared import engine on a private-workspace model — anonymous capability cookies hashed server-side — instead of accounts, with transactional commits and a ledger-level unique index that turned three simultaneous commits of one file into a single import
- Proved uploaded data runs through the same engines as the samples, as measured by 120/120 market scores and the product retention curve (D1 65.8% / D7 57.9% / D30 35.6%) reproduced exactly from re-uploaded sample data, by making the scoring layer missing-data aware (renormalized weights, never imputed values) and aggregating event retention, funnels and engagement tiers in SQL
- Cut the data-heavy Operations Decision Center's response time from a **~5.4 s cold database query to ~15 ms on warm requests (a ~99.7% reduction)**, as measured by direct before/after timing, by parallelizing independent SQL queries with `Promise.all` and layering Next.js request-scoped caching (`unstable_cache`) with tag-based invalidation triggered on new data ingestion
- Hardened a login-free public deployment, as measured by **0 production dependency vulnerabilities** (after upgrading a Next.js release with critical advisories and replacing an unpatched Excel parser), a **nonce-based CSP** with no `unsafe-inline`/`unsafe-eval` verified in a real browser (charts, PDF export and uploads unaffected; injected inline handlers blocked), **Postgres-backed rate limiting** per workspace and per hashed address, and a **90-day workspace-expiry cron** that re-checks staleness inside each delete transaction, by treating isolation as a tested guarantee — **180 tests** including DB-backed cross-workspace, rate-limit and expiry suites (mutation-checked: deliberately removing a guard fails them) run in a **4-stage CI pipeline** against a throwaway Postgres service
- Shipped a production schema change safely at $0, as measured by a versioned migration rehearsed on a full restore of the **1,067,371-row** production database (up in 2.3 s; rollback verified identical across **288 schema objects**) and applied to production in **5.4 s** after a verified backup, by writing expand-first SQL with a guarded baseline so fresh databases and CI build from migrations alone
- Verified the hardening on the live deployment rather than assuming it, as measured by a fresh nonce on every response, the 6th erase request in an hour returning **429** (limit 5), a cross-origin write returning **403**, the expiry endpoint returning **401** without the correct bearer, and a production dry run listing **0** expiry candidates (the demo workspace has no activity row so it cannot expire), by applying the additive migration to the **1,067,371-row** database only after a verified 22-table backup and leaving all existing data untouched

---
<!-- Do not use the portfolio webiste project in resumes. -->
### Personal Portfolio Website - Interactive Web Experience
**Live:** https://uditagarwal.vercel.app
**Code:** github.com/Udit013/uditagarwal-portfolio-website
**Stack:** React 18 · TypeScript (strict) · Vite · GSAP (ScrollTrigger) · Lenis · SplitType · WebGL (hand-written, no Three.js) · ESLint · Vercel
**Description:** Interactive, animated portfolio with a liquid-glass UI in light and dark themes and a cursor-reactive WebGL particle backdrop. Features an intro curtain painted from static HTML, a cursor-driven real ⇆ anime portrait split, a tabbed skills toolkit, an infinite project belt with case-study drawers and screenshots, GSAP + Lenis scroll motion, and a built-in interactive terminal. Fully responsive, honors reduced motion, and deploys on push via Vercel.
**Bullets:**
- Replaced a Three.js / React Three Fiber scene with a hand-written, dependency-free WebGL particle field (~230 lines), removing **~218 KB** of gzipped JavaScript while keeping the same visual
- Cut idle repaints by **62%** (**199 → 76** per second) and idle per-frame rendering cost by **42%** (**1.51 → 0.88 ms**), as measured with Chrome performance traces, by removing a full-screen animation that moved zero pixels yet repainted every frame and moving the rotating badge, status pulses, and film grain onto compositor-only transforms
- Fixed a scroll trap that froze the page at the projects section (stuck at **6,131 of 7,741 px**) by engaging the project belt's wheel capture only on real pointer movement, and removed a **1,371 px** mid-scroll layout jump caused by an inaccurate `content-visibility` estimate and a width-changing counter
- Painted the intro curtain from static HTML on the first frame and lifted it on font readiness with a failsafe timer, holding LCP to **688 ms** on throttled Fast 4G with a 4× CPU slowdown
- Reached **0** axe-core violations across dark, light, mobile, and open-terminal states by moving accent buttons to a theme-aware text token (**2.64:1 → 7.34:1** contrast), making off-screen menus inert with focus restoration, and implementing the WAI-ARIA tabs and carousel patterns
- Kept design tokens single-sourced — CSS custom properties read by the WebGL layer at runtime, plus a lint-time check that fails if the pre-paint loader palette drifts — alongside ESLint, strict TypeScript, a top-level error boundary, and CSP/HSTS security headers on Vercel

---

## TECHNICAL SKILLS (full master list)

**Programming Languages:** Python, TypeScript, JavaScript, Java, C/C++, SQL
**Frontend:** React, Next.js, React Native, Expo, Vite, HTML5, CSS3, Tailwind CSS, React Query, Zustand, React Hook Form, GSAP, WebGL, Monaco Editor, Recharts, Apache ECharts, Web Accessibility (WCAG AA), Web Performance Optimization
**Browser APIs:** MediaRecorder, Canvas, Web Speech API, Web Crypto API, Web Workers, WebAssembly (Pyodide), IndexedDB
**Backend & APIs:** Node.js, Express.js, Fastify, FastAPI, REST APIs, Next.js Server Actions, WebSockets, Server-Sent Events, Swagger/OpenAPI, Zod, Pydantic, APScheduler
**Auth & Security:** OAuth 2.0, JWT, bcrypt, better-auth, Role-Based Access Control, Rate Limiting
**Databases & Storage:** PostgreSQL, Neon, pgvector, Oracle AI Vector Search, DynamoDB, MySQL, MongoDB, Redis, Firebase (Auth, Firestore), Neo4j, SQLite, Drizzle ORM, Prisma, SQLAlchemy
**Cloud & DevOps:** AWS (EC2, S3, Lambda, RDS, CloudFront), Oracle Cloud Infrastructure (OCI Enterprise AI Platform, OCI Enterprise AI Agents), Vercel, Render, Cloudinary, Expo EAS, Docker, CI/CD (GitHub Actions), Git, pnpm Workspaces, Turborepo, ServiceNow
**AI/ML:** PyTorch, TensorFlow/Keras, Scikit-learn, Transformers, CNNs (VGG16, InceptionV3, EfficientNetB3), Transfer Learning, Computer Vision (OpenCV), BERT, ONNX Runtime, Grad-CAM, Prompt Engineering
**LLMs & Fine-Tuning:** Qwen2.5, LLM Fine-Tuning, QLoRA, PEFT/LoRA, 4-bit Quantization (bitsandbytes), lm-evaluation-harness, Gemini API, Ollama, RAG, LangChain, LangGraph, Multi-Agent Workflows, Model Context Protocol (MCP), OpenAI Agents SDK, OpenAI Responses API, Tool Use & Function Calling, Agent Handoffs, Agent Guardrails & Safety, Embeddings & Vector Search (sentence-transformers, pgvector/HNSW), Citation Grounding & Hallucination Checks, LLM Evaluation (Recall@k, MRR, ROUGE-L, BERTScore), Structured Generation
**Data Engineering & Analytics:** Pandas, NumPy, Matplotlib, Tableau, Apache Airflow, ETL Pipelines, Data Modeling, Forecasting, Statistical Modeling, Backtesting, A/B Testing
**Security & DevSecOps:** Secrets Detection (SAST), Shannon Entropy Analysis, Git History Auditing, SARIF / GitHub Code Scanning, Application Security Auditing (IDOR, Broken Access Control, Path Traversal)
**Testing & Quality:** Vitest, pytest, Unit & Integration Testing, TypeScript strict mode, ESLint
**Systems & Architecture:** System Design, API Design, Multi-Tenant Architecture, Real-Time Systems, Caching, Fault Tolerance, Serverless Architecture, Monorepo Architecture
**MLOps & Experimentation:** Model Evaluation & Benchmarking, Inference Optimization, Experiment Tracking, Hyperparameter Tuning, Cross-Validation, Error Analysis, Data Leakage Auditing, Confidence Calibration, Uncertainty Estimation (Test-Time Augmentation), Robustness Testing, OOD Testing, Data Drift Detection, Model Cards, Hugging Face (Hub, Spaces, Inference), Gradio

---

## CERTIFICATIONS

### Featured Certifications

| Credential | Issuer | Date | Verification |
|---|---|---|---|
| **Oracle Certified Foundations Associate - Agentic AI** | Oracle University | Sep 20, 2026 | [Verify](https://catalog-education.oracle.com/pls/certview/sharebadge?id=2DF428C813E7A33DA925DB9E030385DA4FB6699D7109218C35E27AA01AEBF489) |
| **McKinsey.org Forward Program** | McKinsey.org | Dec 7, 2026 | [Verify](https://www.credly.com/badges/1e4c3606-5739-4654-9e7a-0c7d2d756b65/linked_in_profile) |
| **Neural Networks and Deep Learning** | DeepLearning.AI / Coursera | Sep 10, 2023 | [Verify](https://coursera.org/verify/ZKQGVGVJGDX7) |
| **Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization** | DeepLearning.AI / Coursera | Sep 13, 2023 | [Verify](https://coursera.org/verify/ZLN2LZ2YZNLE) |
| **AWS Academy Graduate - AWS Academy Introduction to Cloud, Semester 1** | AWS Academy | Jul 8, 2023 | [Verify](https://credly.com/go/y7D2u8ge) |

### Additional Certifications & Courses

| Credential | Issuer | Date |
|---|---|---|
| Introduction to SQL | DataCamp | Aug 31, 2025 |
| Joining Data in SQL | DataCamp | Sep 8, 2025 |
| Introduction to Snowflake | DataCamp | Sep 25, 2025 |
| NoSQL Concepts | DataCamp | Oct 6, 2025 |
| Introduction to Neo4j | LinkedIn Learning | Oct 27, 2025 |
| Introduction to Cassandra | LinkedIn Learning | Nov 10, 2025 |
| React (Basic) | HackerRank | Jun 11, 2023 |
| Problem Solving (Intermediate) | HackerRank | Sep 10, 2022 |
| Problem Solving (Basic) | HackerRank | Sep 10, 2022 |

---


