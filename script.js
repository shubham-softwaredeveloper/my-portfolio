/* ==========================================================================
   Shubham Kumar — Portfolio Interactive Logic
   ========================================================================== */

const PROFILE = {
  name: "Shubham Kumar",
  role: "Software Developer",
  email: "shubham.patna20@gmail.com",
  phone: "+91 7070332658",
  timezone: "Asia/Kolkata",
};

/**
 * Crisp inline vector preview illustrations tailored to Shubham's work.
 */
const VISUALS = {
  erp: `
    <svg viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="School ERP and LMS platform dashboard illustration">
      <rect x="10" y="10" width="400" height="200" rx="12" fill="#0d0f14" stroke="rgba(255,255,255,0.09)"/>
      <rect x="10" y="10" width="400" height="32" rx="12" fill="rgba(255,255,255,0.025)"/>
      <line x1="10" y1="42" x2="410" y2="42" stroke="rgba(255,255,255,0.07)"/>
      <circle cx="28" cy="26" r="3.5" fill="rgba(255,255,255,0.2)"/>
      <circle cx="40" cy="26" r="3.5" fill="rgba(255,255,255,0.2)"/>
      <circle cx="52" cy="26" r="3.5" fill="rgba(255,255,255,0.2)"/>
      <text x="72" y="30" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="10">erp-lms / admin-console</text>
      <circle cx="358" cy="26" r="3" fill="#34d399"/>
      <text x="366" y="30" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9">SYNC</text>

      <!-- Module Pills -->
      <rect x="26" y="56" width="84" height="44" rx="8" fill="#13161e" stroke="rgba(56,189,248,0.28)"/>
      <text x="38" y="73" fill="#71717a" font-family="JetBrains Mono, monospace" font-size="8.5">MODULE</text>
      <text x="38" y="90" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Students</text>

      <rect x="120" y="56" width="88" height="44" rx="8" fill="#13161e" stroke="rgba(255,255,255,0.07)"/>
      <text x="132" y="73" fill="#71717a" font-family="JetBrains Mono, monospace" font-size="8.5">MODULE</text>
      <text x="132" y="90" fill="#38bdf8" font-family="Inter, sans-serif" font-size="12" font-weight="600">Admissions</text>

      <rect x="218" y="56" width="84" height="44" rx="8" fill="#13161e" stroke="rgba(255,255,255,0.07)"/>
      <text x="230" y="73" fill="#71717a" font-family="JetBrains Mono, monospace" font-size="8.5">MODULE</text>
      <text x="230" y="90" fill="#6ee7b7" font-family="Inter, sans-serif" font-size="12" font-weight="600">Inventory</text>

      <rect x="312" y="56" width="82" height="44" rx="8" fill="#13161e" stroke="rgba(255,255,255,0.07)"/>
      <text x="324" y="73" fill="#71717a" font-family="JetBrains Mono, monospace" font-size="8.5">MODULE</text>
      <text x="324" y="90" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Library</text>

      <!-- LMS Analytics Area -->
      <rect x="26" y="114" width="234" height="80" rx="8" fill="#12141c" stroke="rgba(255,255,255,0.06)"/>
      <text x="38" y="132" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="8.5">LMS ASSESSMENTS &amp; MARKS</text>
      <rect x="42" y="164" width="20" height="18" rx="3" fill="rgba(56,189,248,0.28)"/>
      <rect x="72" y="150" width="20" height="32" rx="3" fill="rgba(56,189,248,0.45)"/>
      <rect x="102" y="158" width="20" height="24" rx="3" fill="rgba(56,189,248,0.35)"/>
      <rect x="132" y="142" width="20" height="40" rx="3" fill="#38bdf8"/>
      <rect x="162" y="148" width="20" height="34" rx="3" fill="rgba(52,211,153,0.65)"/>
      <rect x="192" y="140" width="20" height="42" rx="3" fill="#34d399"/>
      <rect x="222" y="154" width="20" height="28" rx="3" fill="rgba(56,189,248,0.4)"/>

      <!-- API Panel -->
      <rect x="272" y="114" width="122" height="80" rx="8" fill="#12141c" stroke="rgba(255,255,255,0.06)"/>
      <text x="284" y="132" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="8.5">REST APIs</text>
      <text x="284" y="150" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">/students</text>
      <text x="284" y="164" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="8.5">/marks/report</text>
      <text x="284" y="178" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="8.5">/stock/audit</text>
    </svg>
  `,
  media: `
    <svg viewBox="0 0 400 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Media planning platform FastAPI workflow diagram">
      <rect x="14" y="14" width="372" height="182" rx="12" fill="#0d0f14" stroke="rgba(255,255,255,0.08)"/>
      <text x="32" y="38" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="9.5">FastAPI · PostgreSQL · Approval Pipeline</text>

      <rect x="28" y="76" width="90" height="58" rx="9" fill="#141720" stroke="rgba(255,255,255,0.12)"/>
      <text x="73" y="99" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="8.5">CLIENT</text>
      <text x="73" y="114" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="11" font-weight="600">Asset Submit</text>

      <rect x="155" y="48" width="92" height="46" rx="9" fill="#131923" stroke="rgba(56,189,248,0.4)"/>
      <text x="201" y="67" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="8.5">FASTAPI</text>
      <text x="201" y="82" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="11" font-weight="600">Admin Review</text>

      <rect x="155" y="118" width="92" height="46" rx="9" fill="#141720" stroke="rgba(255,255,255,0.12)"/>
      <text x="201" y="137" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="8.5">THREAD</text>
      <text x="201" y="152" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="11" font-weight="600">Feedback</text>

      <rect x="284" y="76" width="88" height="58" rx="9" fill="#111a18" stroke="rgba(52,211,153,0.38)"/>
      <text x="328" y="99" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">APPROVED</text>
      <text x="328" y="114" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="11" font-weight="600">PostgreSQL</text>

      <path d="M118 96 C136 96 136 71 155 71" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M118 116 C136 116 136 141 155 141" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <path d="M247 71 C265 71 265 96 284 96" stroke="#34d399" stroke-width="1.6"/>
      <path d="M247 141 C265 141 265 116 284 116" stroke="rgba(255,255,255,0.22)" stroke-width="1.6"/>
      <circle cx="155" cy="71" r="3" fill="#38bdf8"/>
      <circle cx="284" cy="96" r="3" fill="#34d399"/>
    </svg>
  `,
  bus: `
    <svg viewBox="0 0 400 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Android school bus live tracking map illustration">
      <rect x="14" y="14" width="372" height="182" rx="12" fill="#0d0f14" stroke="rgba(255,255,255,0.08)"/>
      <!-- Subtle map grid -->
      <line x1="80" y1="14" x2="80" y2="196" stroke="rgba(255,255,255,0.035)"/>
      <line x1="160" y1="14" x2="160" y2="196" stroke="rgba(255,255,255,0.035)"/>
      <line x1="240" y1="14" x2="240" y2="196" stroke="rgba(255,255,255,0.035)"/>
      <line x1="320" y1="14" x2="320" y2="196" stroke="rgba(255,255,255,0.035)"/>
      <line x1="14" y1="68" x2="386" y2="68" stroke="rgba(255,255,255,0.035)"/>
      <line x1="14" y1="136" x2="386" y2="136" stroke="rgba(255,255,255,0.035)"/>

      <!-- Route path -->
      <path d="M52 150 C96 140 112 72 174 78 C236 84 244 136 330 66" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>

      <!-- Stops -->
      <circle cx="52" cy="150" r="6" fill="#181b24" stroke="#a1a1aa" stroke-width="2"/>
      <text x="52" y="172" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="8.5">Stop 01</text>

      <circle cx="174" cy="78" r="11" fill="rgba(56,189,248,0.2)"/>
      <circle cx="174" cy="78" r="6" fill="#38bdf8"/>
      <rect x="142" y="42" width="64" height="20" rx="5" fill="#131923" stroke="rgba(56,189,248,0.4)"/>
      <text x="174" y="55" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="8.5">BUS · LIVE</text>

      <circle cx="330" cy="66" r="6" fill="#111a18" stroke="#34d399" stroke-width="2"/>
      <text x="330" y="90" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">Campus</text>

      <!-- Status Card -->
      <rect x="206" y="138" width="162" height="44" rx="8" fill="#13161e" stroke="rgba(255,255,255,0.09)"/>
      <circle cx="222" cy="160" r="3.5" fill="#34d399"/>
      <text x="234" y="156" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">Route Active</text>
      <text x="234" y="170" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="8.5">Android · GPS API</text>
    </svg>
  `,
  ecommerce: `
    <svg viewBox="0 0 400 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-commerce web application React and Laravel integration mockup">
      <rect x="14" y="14" width="372" height="182" rx="12" fill="#0d0f14" stroke="rgba(255,255,255,0.08)"/>
      <rect x="28" y="30" width="150" height="150" rx="8" fill="#12141b" stroke="rgba(255,255,255,0.07)"/>
      <text x="42" y="50" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="8.5">REACT.JS UI</text>
      <rect x="42" y="64" width="122" height="44" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
      <rect x="52" y="76" width="60" height="6" rx="3" fill="rgba(255,255,255,0.65)"/>
      <rect x="52" y="90" width="90" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>
      <rect x="42" y="118" width="122" height="18" rx="4" fill="#38bdf8"/>
      <text x="103" y="130" text-anchor="middle" fill="#09090b" font-family="Inter, sans-serif" font-size="8.5" font-weight="700">Checkout Workflow</text>
      <rect x="42" y="146" width="56" height="20" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="108" y="146" width="56" height="20" rx="4" fill="rgba(255,255,255,0.06)"/>

      <!-- Connector -->
      <line x1="178" y1="105" x2="222" y2="105" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="200" cy="105" r="9" fill="#131923" stroke="rgba(56,189,248,0.4)"/>
      <text x="200" y="108" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="7">API</text>

      <!-- Backend panel -->
      <rect x="222" y="30" width="150" height="150" rx="8" fill="#12141b" stroke="rgba(255,255,255,0.07)"/>
      <text x="236" y="50" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">LARAVEL REST</text>
      <rect x="236" y="64" width="122" height="26" rx="5" fill="#161922" stroke="rgba(255,255,255,0.07)"/>
      <text x="246" y="81" fill="#d4d4d8" font-family="JetBrains Mono, monospace" font-size="8.5">POST /api/orders</text>
      <rect x="236" y="98" width="122" height="26" rx="5" fill="#161922" stroke="rgba(255,255,255,0.07)"/>
      <text x="246" y="115" fill="#d4d4d8" font-family="JetBrains Mono, monospace" font-size="8.5">GET /api/catalog</text>
      <rect x="236" y="132" width="122" height="32" rx="5" fill="rgba(52,211,153,0.1)" stroke="rgba(52,211,153,0.25)"/>
      <text x="246" y="152" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5">200 · Synced Flow</text>
    </svg>
  `,
  library: `
    <svg viewBox="0 0 400 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transactional library API terminal mockup">
      <rect x="14" y="14" width="372" height="182" rx="12" fill="#0b0d11" stroke="rgba(255,255,255,0.09)"/>
      <line x1="14" y1="44" x2="386" y2="44" stroke="rgba(255,255,255,0.07)"/>
      <text x="30" y="33" fill="#85858f" font-family="JetBrains Mono, monospace" font-size="10">POST /api/library/return-book</text>
      <text x="30" y="72" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="10.2">BEGIN TRANSACTION;</text>
      <text x="30" y="94" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.8">  issue_status  → RETURNED</text>
      <text x="30" y="114" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="9.8">  due_date_diff → checked</text>
      <text x="30" y="134" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.8">  fine_amount   → calculated</text>
      <rect x="30" y="152" width="340" height="28" rx="6" fill="rgba(52,211,153,0.09)" stroke="rgba(52,211,153,0.22)"/>
      <text x="42" y="170" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">COMMIT;  // Atomic stock &amp; fine update</text>
    </svg>
  `,
  corporate: `
    <svg viewBox="0 0 400 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Responsive reusable React.js components illustration">
      <rect x="14" y="14" width="372" height="182" rx="12" fill="#0d0f14" stroke="rgba(255,255,255,0.08)"/>
      <!-- Desktop preview -->
      <rect x="28" y="32" width="234" height="146" rx="8" fill="#12141b" stroke="rgba(255,255,255,0.08)"/>
      <rect x="42" y="46" width="84" height="10" rx="4" fill="rgba(255,255,255,0.82)"/>
      <rect x="42" y="64" width="166" height="7" rx="3.5" fill="rgba(255,255,255,0.22)"/>
      <rect x="42" y="78" width="132" height="7" rx="3.5" fill="rgba(255,255,255,0.14)"/>
      <rect x="42" y="96" width="60" height="15" rx="4" fill="#38bdf8"/>
      <rect x="42" y="122" width="98" height="42" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
      <rect x="150" y="122" width="98" height="42" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
      <rect x="52" y="135" width="44" height="5" rx="2.5" fill="#6ee7b7"/>
      <rect x="160" y="135" width="48" height="5" rx="2.5" fill="#38bdf8"/>

      <!-- Mobile preview -->
      <rect x="282" y="32" width="90" height="146" rx="12" fill="#12141b" stroke="rgba(56,189,248,0.32)"/>
      <rect x="310" y="40" width="34" height="4" rx="2" fill="rgba(255,255,255,0.18)"/>
      <rect x="294" y="56" width="66" height="8" rx="3" fill="rgba(255,255,255,0.8)"/>
      <rect x="294" y="72" width="56" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>
      <rect x="294" y="88" width="66" height="32" rx="5" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.28)"/>
      <rect x="294" y="128" width="66" height="32" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
    </svg>
  `,
};

const PROJECTS = [
  {
    id: "erp-lms-platform",
    index: "01",
    title: "School ERP & LMS Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2022 – 2026",
    featured: true,
    summary:
      "Comprehensive ERP and LMS modules covering student management, admissions, marks management, inventory, library workflows, assessments, and analytical reporting dashboards.",
    impact: "Core ERP & LMS Modules",
    stack: ["PHP", "Laravel", "MySQL", "REST APIs", "Dashboards"],
    visual: VISUALS.erp,
    metrics: [
      { value: "6+", label: "ERP modules shipped" },
      { value: "LMS", label: "Assessments & reports" },
      { value: "MySQL", label: "Optimized data layer" },
    ],
    problem:
      "Schools needed a unified digital platform to manage daily administrative operations — from student admissions and inventory audits to examinations and reporting — without disconnected spreadsheets.",
    architecture:
      "Designed and maintained modular ERP components and database-backed REST APIs for student registration, marks management, stock audits, fleet routing, and LMS question creation, marks allocation, and analytics dashboards.",
    outcome:
      "Supported reliable day-to-day school operations while improving application and database performance and resolving issues across API-driven software workflows.",
  },
  {
    id: "media-planning-platform",
    index: "02",
    title: "Media Planning Platform",
    category: "backend",
    categoryLabel: "Backend & APIs",
    year: "2026",
    featured: false,
    summary:
      "Backend platform built with Python (FastAPI) and PostgreSQL handling client asset submissions, administrative review and approval workflows, and communication features.",
    impact: "FastAPI · PostgreSQL",
    stack: ["Python", "FastAPI", "PostgreSQL", "REST APIs"],
    visual: VISUALS.media,
    metrics: [
      { value: "FastAPI", label: "API backend" },
      { value: "Postgres", label: "Relational database" },
      { value: "Approval", label: "Review workflow" },
    ],
    problem:
      "Managing client media asset submissions and coordinating administrative approvals required a structured backend workflow with clear state tracking and communication.",
    architecture:
      "Built API services in Python using FastAPI backed by PostgreSQL to handle client asset submissions, multi-step administrative review and approval actions, and integrated communication features.",
    outcome:
      "Provided a structured, maintainable workflow streamlining how assets move from client submission through administrative approval.",
  },
  {
    id: "school-bus-tracking",
    index: "03",
    title: "School Bus Tracking System",
    category: "mobile",
    categoryLabel: "Mobile",
    year: "School Digitalised",
    featured: false,
    summary:
      "Android-based school bus tracking application connected to backend fleet routing and transport management APIs for live location monitoring.",
    impact: "Live GPS Tracking",
    stack: ["Android", "REST APIs", "Fleet Routing", "Transport"],
    visual: VISUALS.bus,
    metrics: [
      { value: "Android", label: "Mobile application" },
      { value: "Live", label: "Bus location tracking" },
      { value: "Routes", label: "Fleet management" },
    ],
    problem:
      "Transport teams needed practical visibility into active school bus locations and route assignments during daily pickups and drop-offs.",
    architecture:
      "Developed an Android tracking application integrated with database-backed APIs for fleet routing, live transport tracking, and transport management.",
    outcome:
      "Enabled reliable monitoring of school bus locations and streamlined coordination across school transport operations.",
  },
  {
    id: "ecommerce-web-apps",
    index: "04",
    title: "E-Commerce Web Applications",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2026",
    featured: false,
    summary:
      "Client-specific e-commerce web applications combining React.js frontends with Laravel REST APIs to power seamless business workflows and data flows.",
    impact: "React.js + Laravel",
    stack: ["React.js", "Laravel", "REST APIs", "MySQL"],
    visual: VISUALS.ecommerce,
    metrics: [
      { value: "React.js", label: "Frontend layer" },
      { value: "Laravel", label: "REST API layer" },
      { value: "Custom", label: "Business workflows" },
    ],
    problem:
      "Business clients required custom e-commerce applications where frontend experiences and backend operational workflows stayed cleanly synchronized.",
    architecture:
      "Integrated React.js frontend features with Laravel REST APIs, structuring reliable data flows and streamlining client-specific business workflows across the application.",
    outcome:
      "Delivered maintainable full-stack e-commerce features tailored closely to client requirements at Digi Ritual Private Limited.",
  },
  {
    id: "transactional-library-apis",
    index: "05",
    title: "Transactional Library APIs",
    category: "backend",
    categoryLabel: "Backend & APIs",
    year: "School Digitalised",
    featured: false,
    summary:
      "Database-transactional REST APIs powering book issue and return workflows, due-date tracking, and automated fine calculation for daily library operations.",
    impact: "ACID Transactions",
    stack: ["PHP", "Laravel", "MySQL", "Transactions"],
    visual: VISUALS.library,
    metrics: [
      { value: "Atomic", label: "Issue & return" },
      { value: "Due Dates", label: "Automated tracking" },
      { value: "Fines", label: "Calculation logic" },
    ],
    problem:
      "Book issue/return operations and fine calculations are error-prone when partial database writes leave inventory counts out of sync with active loans.",
    architecture:
      "Implemented transactional library APIs wrapping issue/return state changes, due-date tracking, and fine calculation inside safe database transactions.",
    outcome:
      "Prevented inconsistent records and supported reliable, predictable day-to-day library operations.",
  },
  {
    id: "corporate-ui-components",
    index: "06",
    title: "Corporate Websites & UI Components",
    category: "frontend",
    categoryLabel: "Frontend",
    year: "2026",
    featured: false,
    summary:
      "Responsive, reusable React.js components developed for corporate websites with a focus on performance, maintainability, and cross-browser compatibility.",
    impact: "Reusable React.js UI",
    stack: ["React.js", "JavaScript", "HTML5", "Tailwind", "Bootstrap"],
    visual: VISUALS.corporate,
    metrics: [
      { value: "Responsive", label: "Multi-device UI" },
      { value: "Reusable", label: "Component design" },
      { value: "Cross-Browser", label: "Tested layouts" },
    ],
    problem:
      "Corporate websites needed consistent, mobile-friendly interfaces that could be updated efficiently without duplicating UI code.",
    architecture:
      "Crafted modular, responsive React.js components following maintainable frontend structure and cross-browser layout standards.",
    outcome:
      "Improved UI consistency, responsiveness, and long-term maintainability across Digi Ritual corporate web deliverables.",
  },
];

/* DOM Elements */
const header = document.getElementById("header");
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const projectGrid = document.getElementById("projectGrid");
const filterBar = document.getElementById("filterBar");
const liveTimeEl = document.getElementById("liveTime");
const currentYearEl = document.getElementById("currentYear");
const toastEl = document.getElementById("toast");
const scrollTopBtn = document.getElementById("scrollTopBtn");

const projectModal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalMetaLabel = document.getElementById("modalMetaLabel");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

const commandTrigger = document.getElementById("commandTrigger");
const commandModal = document.getElementById("commandModal");
const commandInput = document.getElementById("commandInput");
const commandList = document.getElementById("commandList");
const cmdKbd = document.getElementById("cmdKbd");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

let activeFilter = "all";
let currentProjectIndex = 0;
let lastFocusedElement = null;
let toastTimer = null;
let commandActiveIndex = 0;
let currentCommands = [];

/* Detect macOS shortcut label */
if (cmdKbd && /Mac|iPhone|iPad/i.test(navigator.platform)) {
  cmdKbd.textContent = "⌘ K";
}

/* Dynamic Year */
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

/* Live Local Clock in Hero Terminal Card (IST) */
function updateClock() {
  if (!liveTimeEl) return;
  try {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
    liveTimeEl.textContent = formatted;
  } catch {
    liveTimeEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
  }
}
updateClock();
setInterval(updateClock, 1000);

/* Toast Helper */
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

/* Clipboard Helper */
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}`);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    document.body.removeChild(helper);
    showToast(`Copied ${label}`);
  }
}

document.querySelectorAll(".js-copy-email").forEach((btn) => {
  btn.addEventListener("click", () => copyText(PROFILE.email, PROFILE.email));
});

document.querySelectorAll(".js-copy-phone").forEach((btn) => {
  btn.addEventListener("click", () => copyText(PROFILE.phone, PROFILE.phone));
});

/* Header Scroll State */
function handleScrollHeader() {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 18);
}
window.addEventListener("scroll", handleScrollHeader, { passive: true });
handleScrollHeader();

/* Mobile Menu Toggle */
if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    });
  });
}

/* Back to Top */
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Spotlight Cursor Tracking */
function attachSpotlight(root = document) {
  root.querySelectorAll(".spotlight-card").forEach((card) => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = "true";
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}
attachSpotlight();

/* Render Projects */
function getFilteredProjects() {
  return activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);
}

function renderProjects() {
  if (!projectGrid) return;
  const list = getFilteredProjects();

  const allCountEl = document.querySelector('[data-count="all"]');
  if (allCountEl) allCountEl.textContent = String(PROJECTS.length);

  projectGrid.innerHTML = list
    .map((project) => {
      const isFeatured = activeFilter === "all" && project.featured;
      return `
        <button
          type="button"
          class="project-card spotlight-card ${isFeatured ? "featured" : ""}"
          data-project-id="${project.id}"
          aria-label="Open details for ${project.title}"
        >
          <div class="project-visual">
            ${project.visual}
          </div>
          <div class="project-body">
            <div class="project-top">
              <span class="project-meta">
                <span class="project-index">${project.index}</span>
                <span>/</span>
                <span>${project.categoryLabel}</span>
              </span>
              <span class="project-year">${project.year}</span>
            </div>

            <h3 class="project-title">
              <span>${project.title}</span>
              <span class="project-arrow" aria-hidden="true">↗</span>
            </h3>

            <p class="project-summary">${project.summary}</p>

            <span class="project-impact">${project.impact}</span>

            <div class="project-footer">
              <div class="tag-row">
                ${project.stack.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
            </div>
          </div>
        </button>
      `;
    })
    .join("");

  attachSpotlight(projectGrid);

  projectGrid.querySelectorAll("[data-project-id]").forEach((card) => {
    card.addEventListener("click", () => {
      openProjectModal(card.dataset.projectId);
    });
  });
}

if (filterBar) {
  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderProjects();
    });
  });
}

renderProjects();

/* Project Details Modal */
function renderModalContent(project) {
  if (!modalBody || !modalMetaLabel) return;
  modalMetaLabel.textContent = `${project.index} / ${project.categoryLabel} · ${project.year}`;

  modalBody.innerHTML = `
    <div class="modal-preview">${project.visual}</div>

    <div>
      <h3 class="modal-title" id="modalTitle">${project.title}</h3>
      <p class="modal-lead" style="margin-top: 10px;">${project.summary}</p>
    </div>

    <div class="modal-stats-row">
      ${project.metrics
        .map(
          (m) => `
          <div class="modal-stat-box">
            <div class="modal-stat-val">${m.value}</div>
            <div class="modal-stat-lbl">${m.label}</div>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="modal-section">
      <h4>Context &amp; Need</h4>
      <p>${project.problem}</p>
    </div>

    <div class="modal-section">
      <h4>Implementation &amp; Approach</h4>
      <p>${project.architecture}</p>
    </div>

    <div class="modal-section">
      <h4>Outcome</h4>
      <p>${project.outcome}</p>
    </div>

    <div class="modal-section">
      <h4>Technologies</h4>
      <div class="tag-row">
        ${project.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>

    <div class="modal-actions">
      <a href="#contact" class="btn btn-primary" id="modalContactBtn">
        Discuss this project →
      </a>
      <a href="mailto:${PROFILE.email}?subject=${encodeURIComponent(`Inquiry: ${project.title}`)}" class="btn btn-secondary">
        Email Shubham
      </a>
    </div>
  `;

  const modalContactBtn = document.getElementById("modalContactBtn");
  modalContactBtn?.addEventListener("click", () => {
    closeProjectModal();
  });
}

function openProjectModal(projectId) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1 || !projectModal) return;

  currentProjectIndex = index;
  lastFocusedElement = document.activeElement;
  renderModalContent(PROJECTS[index]);
  projectModal.hidden = false;
  document.body.classList.add("modal-open");
  modalClose?.focus();
}

function closeProjectModal() {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function stepProject(delta) {
  currentProjectIndex = (currentProjectIndex + delta + PROJECTS.length) % PROJECTS.length;
  renderModalContent(PROJECTS[currentProjectIndex]);
}

modalClose?.addEventListener("click", closeProjectModal);
modalPrev?.addEventListener("click", () => stepProject(-1));
modalNext?.addEventListener("click", () => stepProject(1));

projectModal?.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProjectModal();
});

/* Command Palette (Ctrl+K / Cmd+K) */
const BASE_COMMANDS = [
  { label: "Jump to Selected Work", meta: "Section", action: () => navigateTo("#work") },
  { label: "Jump to Summary & Skills", meta: "Section", action: () => navigateTo("#about") },
  { label: "Jump to Experience", meta: "Section", action: () => navigateTo("#experience") },
  { label: "Jump to Education", meta: "MCA · 9.2", action: () => navigateTo("#education") },
  { label: "Jump to Contact", meta: "Section", action: () => navigateTo("#contact") },
  { label: "Copy email address", meta: PROFILE.email, action: () => copyText(PROFILE.email, PROFILE.email) },
  { label: "Copy phone number", meta: PROFILE.phone, action: () => copyText(PROFILE.phone, PROFILE.phone) },
  {
    label: "Toggle background grid",
    meta: "Appearance",
    action: () => {
      document.body.classList.toggle("grid-hidden");
      showToast(
        document.body.classList.contains("grid-hidden")
          ? "Background grid hidden"
          : "Background grid visible"
      );
    },
  },
  ...PROJECTS.map((p) => ({
    label: `Project: ${p.title}`,
    meta: p.categoryLabel,
    action: () => openProjectModal(p.id),
  })),
];

function navigateTo(hash) {
  const target = document.querySelector(hash);
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

function renderCommands(query = "") {
  if (!commandList) return;
  const q = query.trim().toLowerCase();
  currentCommands = q
    ? BASE_COMMANDS.filter(
        (c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q)
      )
    : BASE_COMMANDS;

  commandActiveIndex = 0;

  if (currentCommands.length === 0) {
    commandList.innerHTML = `<li class="command-empty">No matching commands found.</li>`;
    return;
  }

  commandList.innerHTML = currentCommands
    .map(
      (cmd, idx) => `
      <li role="option" aria-selected="${idx === 0}">
        <button type="button" class="command-item ${idx === 0 ? "active" : ""}" data-cmd-idx="${idx}">
          <span>${cmd.label}</span>
          <span class="command-item-meta">${cmd.meta}</span>
        </button>
      </li>
    `
    )
    .join("");

  commandList.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.cmdIdx);
      const selected = currentCommands[idx];
      closeCommandModal();
      selected?.action();
    });
  });
}

function openCommandModal() {
  if (!commandModal) return;
  lastFocusedElement = document.activeElement;
  commandModal.hidden = false;
  document.body.classList.add("modal-open");
  if (commandInput) {
    commandInput.value = "";
    renderCommands("");
    setTimeout(() => commandInput.focus(), 10);
  }
}

function closeCommandModal() {
  if (!commandModal || commandModal.hidden) return;
  commandModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

commandTrigger?.addEventListener("click", openCommandModal);
commandModal?.addEventListener("click", (e) => {
  if (e.target === commandModal) closeCommandModal();
});

commandInput?.addEventListener("input", (e) => {
  renderCommands(e.target.value);
});

commandInput?.addEventListener("keydown", (e) => {
  if (!currentCommands.length) return;
  const items = commandList?.querySelectorAll(".command-item");
  if (!items || !items.length) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    items[commandActiveIndex]?.classList.remove("active");
    items[commandActiveIndex]?.parentElement?.setAttribute("aria-selected", "false");
    commandActiveIndex = (commandActiveIndex + 1) % items.length;
    items[commandActiveIndex]?.classList.add("active");
    items[commandActiveIndex]?.parentElement?.setAttribute("aria-selected", "true");
    items[commandActiveIndex]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    items[commandActiveIndex]?.classList.remove("active");
    items[commandActiveIndex]?.parentElement?.setAttribute("aria-selected", "false");
    commandActiveIndex = (commandActiveIndex - 1 + items.length) % items.length;
    items[commandActiveIndex]?.classList.add("active");
    items[commandActiveIndex]?.parentElement?.setAttribute("aria-selected", "true");
    items[commandActiveIndex]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    const selected = currentCommands[commandActiveIndex];
    closeCommandModal();
    selected?.action();
  }
});

/* Global Keyboard Shortcuts */
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (commandModal && !commandModal.hidden) {
      closeCommandModal();
    } else {
      closeProjectModal();
      openCommandModal();
    }
    return;
  }

  if (e.key === "Escape") {
    if (commandModal && !commandModal.hidden) closeCommandModal();
    else if (projectModal && !projectModal.hidden) closeProjectModal();
  } else if (projectModal && !projectModal.hidden) {
    if (e.key === "ArrowRight") stepProject(1);
    else if (e.key === "ArrowLeft") stepProject(-1);
  }
});

/* Scroll Reveal Animations */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* Active Nav Scroll-Spy */
const navLinks = document.querySelectorAll(".nav-link[data-nav]");
const trackedSections = ["work", "about", "experience", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.nav === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
}

/* Contact Form Validation & Mailto Handoff */
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const messageInput = document.getElementById("messageInput");

  const fields = [nameInput, emailInput, messageInput];
  fields.forEach((f) => f?.classList.remove("error"));

  const name = nameInput?.value.trim() || "";
  const email = emailInput?.value.trim() || "";
  const message = messageInput?.value.trim() || "";
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name) {
    nameInput?.classList.add("error");
    setFormStatus("Please enter your name.", "error");
    nameInput?.focus();
    return;
  }

  if (!email || !emailValid) {
    emailInput?.classList.add("error");
    setFormStatus("Please enter a valid email address.", "error");
    emailInput?.focus();
    return;
  }

  if (message.length < 10) {
    messageInput?.classList.add("error");
    setFormStatus("Please include a short message (at least 10 characters).", "error");
    messageInput?.focus();
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

  setFormStatus("Opening your email client with your message ready to send.", "success");
  showToast("Email draft opened");
  contactForm.reset();
});

function setFormStatus(text, type) {
  if (!formStatus) return;
  formStatus.textContent = text;
  formStatus.className = `form-status ${type || ""}`;
}
