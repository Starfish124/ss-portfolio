export type Project = {
  idx: string;
  code: string;
  name: string;
  sub: string;
  desc: string;
  cls: "ENTERPRISE" | "STRIDE" | "RESEARCH" | "CLIENT" | "OPEN SOURCE" | "WEARABLE" | "PERSONAL";
  status: string;
  stack: string[];
  metrics: { k: string; v: string }[];
};

export const PROJECTS: Project[] = [
  {
    idx: "01",
    code: "GT-CODE",
    name: "GT-Code",
    sub: "Sovereign coding agent on fully local models",
    desc: "A Claude Code class CLI coding agent that runs entirely on local models for a Big Six audit firm. The full agentic architecture rebuilt from first principles: todo planning, auto compaction, sub agents, project memory, hooks, confidence gated planning, a hybrid tool protocol. Hardened with code level interlocks. Office deliverables are blocked unless the source file was actually read, and every number shipped to Excel is provenance checked against real file contents, so the model cannot do maths in its head and get away with it.",
    cls: "ENTERPRISE",
    status: "LIVE · DEMO HARDENED",
    stack: ["Python", "Ollama", "qwen3:8b", "Rich TUI", "SQLite memory"],
    metrics: [
      { k: "SMOKE TESTS", v: "553" },
      { k: "LOOP GUARD RAILS", v: "8" },
      { k: "CLOUD CALLS", v: "0" },
    ],
  },
  {
    idx: "02",
    code: "GT-ASSURE",
    name: "GT Assure",
    sub: "AI control testing and PBC management for assurance teams",
    desc: "Takes the mechanical half of control testing off the team: evidence retrieval, first pass assessment, citation, PBC chasing. A named human approves every finding before export. Append only hash chained audit log for EU AI Act Art. 12 and 14 posture, pinned model digests verified at startup, frameworks as YAML config. Fully local, no external API ever touches the data path.",
    cls: "ENTERPRISE",
    status: "LIVE · 105/105 TESTS",
    stack: ["FastAPI", "ChromaDB", "Ollama", "PyMuPDF", "SQLite"],
    metrics: [
      { k: "TESTS GREEN", v: "105/105" },
      { k: "10 CONTROLS TESTED", v: "~11 MIN" },
      { k: "PBC AUTO MATCHED", v: "12/14" },
    ],
  },
  {
    idx: "03",
    code: "GT-PROPOSAL",
    name: "GT Proposal",
    sub: "Proposal drafting from won bids, pricing from recorded actuals",
    desc: "A proposal takes 40 to 100 hours and most are lost, so the pile of past proposals is both the firm's largest body of reusable writing and its largest sunk cost. GT Proposal indexes that pile. It drafts a new proposal section by section from the language of bids that were won, and prices it from what comparable engagements actually cost. The model only selects which engagements are comparable. Every hour, euro and percentage is computed by code, and a draft that still names a past client cannot be approved at all. Fully local with a hash chained audit log.",
    cls: "ENTERPRISE",
    status: "LIVE · 77 TESTS",
    stack: ["Python", "Ollama", "qwen3:8b", "ChromaDB", "PyMuPDF"],
    metrics: [
      { k: "TESTS GREEN", v: "77" },
      { k: "NUMBERS FROM THE MODEL", v: "0" },
      { k: "EXTERNAL CALLS", v: "0" },
    ],
  },
  {
    idx: "04",
    code: "GT-FRAMEWORK",
    name: "GT Agent Framework",
    sub: "How a Big Six team builds and gates Copilot Studio agents",
    desc: "The method, the code and the gate behind complex Copilot Studio agents, written from two agents built and measured on a real tenant. Agents are authored as YAML on one machine and deployed from another, so the machine that writes code never holds tenant access. One answers Dutch fraud case law questions where every sentence carries a verbatim quote that a formula checks before the user sees it. The other explains ledger exceptions that an Office Script computed, so the script counts and the model only explains. No agent reaches a second user until it passes five steps: a YAML check in CI, a golden set at 90 percent or better, a refusal set at 100 percent, a red team attack and a review.",
    cls: "ENTERPRISE",
    status: "PUBLIC · IN USE",
    stack: ["Copilot Studio", "Power Automate", "Power Fx", "Office Scripts", "Python"],
    metrics: [
      { k: "GATE STEPS", v: "5" },
      { k: "DOCS", v: "14" },
      { k: "REFERENCE AGENTS", v: "2" },
    ],
  },
  {
    idx: "05",
    code: "BLUEPRINT",
    name: "Agentic Blueprint",
    sub: "Master AI architecture for a Big Six firm in the Netherlands",
    desc: "The strategy layer. A two lane platform: a sovereign internal lane on open weight models running in the EU for confidential client work, and an external Azure lane for productized services. Both share one data layer, MCP orchestration, and a glass box governance plane driven by the EU AI Act, NIS2 and DORA.",
    cls: "ENTERPRISE",
    status: "RESEARCH COMPLETE",
    stack: ["MCP", "vLLM", "Azure AI Foundry", "EU AI Act", "NIS2 / DORA"],
    metrics: [
      { k: "LANES", v: "2" },
      { k: "GOVERNANCE", v: "GLASS BOX" },
      { k: "REF. IMPL.", v: "SHIPPED" },
    ],
  },
  {
    idx: "06",
    code: "GLASSBOX",
    name: "Glassbox Agents",
    sub: "Open source glass box agent platform, Apache 2.0",
    desc: "Public reference implementation of the two lane sovereign architecture: a confidential lane that never touches the cloud, capability scoped tools, Dutch BSN and IBAN guardrails, a hash chained audit log, a KYA agent registry, human approval gates with timeout deny, and a zero build web console with live SSE run traces.",
    cls: "OPEN SOURCE",
    status: "PUBLIC · v0.2",
    stack: ["Python", "FastAPI", "RAG", "SSE", "Zero deps core"],
    metrics: [
      { k: "TESTS", v: "63" },
      { k: "LICENSE", v: "APACHE 2.0" },
      { k: "BLUEPRINT LAYERS", v: "7/7" },
    ],
  },
  {
    idx: "07",
    code: "STRIDE-SERVICE",
    name: "Stride Agent as a Service",
    sub: "Finds where automation saves a company the most manual work",
    desc: "Stride's product: a discovery engagement made repeatable. It interviews a company, scans its Excel and SharePoint read only, records the tasks people choose to show it, and ranks where an automation saves the most work. Recording is per task and started by the employee, never all day, and raw frames stay on a Stride box in the client's office where a local vision model reads them. The recording becomes the test: an automation must reproduce the recorded result before a person signs it off. The model never calculates, and a run fails when its text holds a number that code cannot trace back to the input.",
    cls: "STRIDE",
    status: "DEMO READY · MANAGED SERVICE",
    stack: ["Python", "Microsoft Graph", "Ollama", "qwen3-vl", "Power Automate"],
    metrics: [
      { k: "CONNECTORS", v: "16" },
      { k: "TEST SCRIPTS", v: "24" },
      { k: "ALL DAY RECORDING", v: "NEVER" },
    ],
  },
  {
    idx: "08",
    code: "STRIDE",
    name: "Stride Console",
    sub: "AI marketing machine where a human presses publish",
    desc: "A LinkedIn content engine with seven recipes, a voice gate linter that every draft must pass, weekly pre generation on a schedule, an event engine, a source radar sweeping 19 feeds, and a PWA plus iOS shell. The machine drafts everything and a human presses publish.",
    cls: "STRIDE",
    status: "LIVE · 65 TESTS",
    stack: ["Next.js 16", "Tailwind v4", "TypeScript", "PWA", "launchd"],
    metrics: [
      { k: "RECIPES", v: "7" },
      { k: "SOURCES SWEPT", v: "19" },
      { k: "AUTO POSTS", v: "0 BY DESIGN" },
    ],
  },
  {
    idx: "09",
    code: "JOB-AGENT",
    name: "Stride Job Agent",
    sub: "A job application agent that stops before Submit",
    desc: "Paste a CV once and it becomes a list of facts you tick off one by one. The agent finds jobs, scores each for fit and explains the score, then writes a CV and cover letter only from those facts. A mechanical checker blocks any number, skill or job title that is not in them. A browser agent fills in the employer's form in your own Chrome and waits for you to press Submit. Runs on your own machine with Claude Code, an Anthropic key or any OpenAI compatible API, local models included.",
    cls: "STRIDE",
    status: "PUBLIC · 79 CHECKS",
    stack: ["TypeScript", "Node 23", "Claude Code", "Claude in Chrome", "pdf-lib"],
    metrics: [
      { k: "CHECKS", v: "79" },
      { k: "INVENTED FACTS", v: "0 ALLOWED" },
      { k: "AUTO SUBMIT", v: "OFF BY DEFAULT" },
    ],
  },
  {
    idx: "10",
    code: "GREENAI",
    name: "GreenAI Initiative",
    sub: "A language model where every joule comes from living plants",
    desc: "A StrideAI feasibility and scaling study. The claim to earn: cold start from an empty supercapacitor, daylight only, no battery, no USB and no grid anywhere in the circuit, with energy in and tokens out logged continuously. An energy model built on 120 sources, each checked by a skeptic pass, maps three stages from six potted plants on a windowsill to a greenhouse. The honest answer so far: burst mode works today, about 200 tokens a day of an 8B model per square metre in winter, and running one non stop on plants is more than ten years away. Nothing physical is built yet, and the report says so.",
    cls: "RESEARCH",
    status: "STUDY COMPLETE · RIG NEXT",
    stack: ["Python energy model", "Plant MFC", "ESP32-S3", "Supercapacitors", "15M to 29M models"],
    metrics: [
      { k: "SOURCES CHECKED", v: "120" },
      { k: "STAGES MODELLED", v: "3" },
      { k: "GRID POWER", v: "0" },
    ],
  },
  {
    idx: "11",
    code: "HIT-COCKPIT",
    name: "HIT Cockpit",
    sub: "Fully local agent suite for a Dutch import wholesaler",
    desc: "Four agents for a family wholesaler: invoice reconciliation, margin guard, SKU content factory and a seasonal buying analyst, all in plain Dutch for owners who are not technical. The sovereignty rules live in the architecture itself. Euros always come from SQL and the LLM only narrates them, every number is click traceable to its source row, and supplier prices never leave the building.",
    cls: "CLIENT",
    status: "PHASE 0 + SHELL LIVE",
    stack: ["FastAPI", "React", "SQLite", "Ollama", "Vite"],
    metrics: [
      { k: "AGENTS", v: "4" },
      { k: "DEMO ROWS", v: "~5,500" },
      { k: "EXTERNAL CALLS", v: "0" },
    ],
  },
  {
    idx: "12",
    code: "DAEMON-OS",
    name: "Daemon OS",
    sub: "A wearable OS you drive with pinch gestures and voice",
    desc: "An Iron Man style HUD. ESP32-S3 camera glasses stream your point of view, a Raspberry Pi 5 runs MediaPipe hand tracking and object detection and renders the shell in pure black, transparent on the combiner. Radial pinch menus sized for jittery tracking, AR world annotation with temporal stabilization, and a lens safe layout mode that survives 46 degree optics. Fully offline vendored.",
    cls: "WEARABLE",
    status: "SHELL VERIFIED · AWAITING GLASSES",
    stack: ["ESP32-S3", "Raspberry Pi 5", "MediaPipe", "Three.js", "WebSockets"],
    metrics: [
      { k: "INPUT SOURCES", v: "3" },
      { k: "GESTURE MENU", v: "7 WAY RADIAL" },
      { k: "CDN AT RUNTIME", v: "0" },
    ],
  },
  {
    idx: "13",
    code: "DAEMON-DECK",
    name: "Daemon Deck",
    sub: "Cyberpunk command deck with an always on resident AI",
    desc: "The Mac mini turned netrunner deck. NETMIND is an always on local AI with skills, semantic memory and the honesty to hand hard problems to a frontier model. FORGE is a holographic 3D editor, WORLD a live news globe, and an amber CRT remote terminal is reachable from anywhere over a private mesh. Shipped as a native Swift daemon with a menu bar controller and an iOS client.",
    cls: "PERSONAL",
    status: "ALWAYS ON",
    stack: ["Swift / SwiftNIO", "Python", "Ollama", "Tailscale", "xterm.js"],
    metrics: [
      { k: "RESIDENT TOOLS", v: "15" },
      { k: "SKILLS", v: "8" },
      { k: "UPTIME MODEL", v: "LAUNCHD" },
    ],
  },
];

export const STATS = [
  { value: 13, suffix: "", label: "SYSTEMS SHIPPED", note: "2026" },
  { value: 942, suffix: "", label: "TESTS GREEN", note: "553+105+79+77+65+63" },
  { value: 5, suffix: "", label: "ALWAYS ON DAEMONS", note: "launchd" },
  { value: 100, suffix: "%", label: "LOCAL INFERENCE", note: "client data path" },
];

export const TICKER = [
  "LOCAL INFERENCE",
  "HASH CHAINED AUDIT",
  "MEDIAPIPE HANDS",
  "WHISPER.CPP",
  "KOKORO TTS",
  "EU AI ACT",
  "TAILSCALE MESH",
  "PINCH RADIAL MENUS",
  "ANTI FABRICATION INTERLOCKS",
  "SSE RUN TRACES",
  "ALWAYS ON",
  "SOVEREIGN DATA",
  "ZERO CLOUD CALLS",
  "PLANT POWERED TOKENS",
  "THE MODEL NEVER CALCULATES",
  "STOPS BEFORE SUBMIT",
  "COPILOT STUDIO",
];

export const ARSENAL: { group: string; items: string[] }[] = [
  {
    group: "MODELS",
    items: ["qwen3", "qwen3-vl", "hermes3", "whisper", "Kokoro", "llava", "Claude"],
  },
  {
    group: "RUNTIMES",
    items: ["Ollama", "whisper.cpp", "vLLM", "Copilot Studio"],
  },
  {
    group: "LANGUAGES",
    items: ["Python", "TypeScript", "Swift", "C++ (ESP32)", "SQL", "Power Fx"],
  },
  {
    group: "PLATFORM",
    items: [
      "Next.js",
      "FastAPI",
      "ChromaDB",
      "SQLite",
      "Three.js",
      "MediaPipe",
      "SwiftNIO",
      "Tailscale",
      "launchd",
      "Raspberry Pi",
      "ESP32-S3",
      "Power Automate",
      "Microsoft Graph",
    ],
  },
];

export const CONTACT = {
  email: "sarveshsingh740@gmail.com",
  github: "https://github.com/Starfish124",
};
