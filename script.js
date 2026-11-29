// Theme Persistence
const THEME_KEY = "kumar_portfolio_theme_v1";
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

// Mobile Drawer Toggle
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileDrawer.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
});

document.querySelectorAll(".drawer-link").forEach(link => {
  link.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  });
});

// Role Typing Animation
const roles = [
  "production AI & GraphRAG systems",
  "autonomous LangGraph agent workflows",
  "high-concurrency FastAPI & AWS backends",
  "Whisper ASR & predictive ML pipelines"
];
const typingEl = document.getElementById("typingText");
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickTyping() {
  const current = roles[roleIdx];
  if (deleting) {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickTyping, 320);
      return;
    }
    setTimeout(tickTyping, 28);
  } else {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickTyping, 2100);
      return;
    }
    setTimeout(tickTyping, 52);
  }
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(tickTyping, 1800);
}

// Project Category Filtering
const filterPills = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project-card");

filterPills.forEach(pill => {
  pill.addEventListener("click", () => {
    filterPills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    const filter = pill.getAttribute("data-filter");
    projectCards.forEach(card => {
      const cats = (card.getAttribute("data-category") || "").split(" ");
      if (filter === "all" || cats.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Project Details Modal
const PROJECT_DETAILS = {
  graphrag: {
    org: "FedEx · Centralogic Pvt Ltd",
    impact: "-35% Query Latency",
    img: "img/project-graphrag.jpg",
    title: "Enterprise GraphRAG Assistant",
    summary: "Designed a conversational AI assistant enabling intuitive natural language querying across deeply interconnected enterprise databases.",
    bullets: [
      "Architected a GraphRAG pipeline combining LangChain, LangGraph, FastAPI, and Neo4j knowledge graphs.",
      "Built and integrated scalable Node.js microservices for high availability in production.",
      "Decreased average query response time by 35% across multi-hop database queries."
    ],
    tags: ["LangChain", "LangGraph", "FastAPI", "Neo4j", "Node.js", "GraphRAG"]
  },
  intent: {
    org: "FedEx · Centralogic Pvt Ltd",
    impact: "+30% Processing Efficiency",
    img: "img/project-intent.jpg",
    title: "Omnichannel Intent Classification System",
    summary: "High-volume NLP classification engine categorizing customer interactions across calls, emails, and social media.",
    bullets: [
      "Built a custom L1/L2 domain ontology for accurate omnichannel intent routing.",
      "Constructed automated data pipelines boosting processing efficiency by 30%, backed by a mandatory 20-second cooldown rate limiter per 3,000 LLM requests.",
      "Standardized L1, L2, and L3 confidence score schema headers and executed a zero-downtime PostgreSQL migration."
    ],
    tags: ["Python", "PostgreSQL", "LLMs", "NLP Ontology", "Rate-Limit Engineering"]
  },
  compliance: {
    org: "eXp Realty · Centralogic Pvt Ltd",
    impact: "-95% Compute Cost · -40% QA Effort",
    img: "img/project-compliance.jpg",
    title: "Compliance AI Auditor (Whisper ASR)",
    summary: "Automated regulatory compliance and red-flag detection pipeline auditing real estate support calls and media.",
    bullets: [
      "Combined OpenAI Whisper (ASR) transcription with LLM-based compliance verification and red-flag detection.",
      "Identified high-risk interaction patterns systematically, cutting manual QA effort by 40%.",
      "Slashed compute costs by 95% through aggressive pipeline and code optimization."
    ],
    tags: ["OpenAI Whisper", "LLMs", "Python Async", "Compliance Automation"]
  },
  churn: {
    org: "eXp Realty · Centralogic Pvt Ltd",
    impact: "97% Prediction Accuracy",
    img: "img/project-churn.jpg",
    title: "Agent at Risk & Churn Analysis",
    summary: "Predictive modeling and time-series forecasting module enabling proactive agent retention strategies.",
    bullets: [
      "Trained and deployed a CatBoost churn classification model achieving 97% accuracy.",
      "Integrated ARIMA time-series models for long-term trend forecasting and performance monitoring.",
      "Delivered actionable retention alerts for stakeholders to identify at-risk agents early."
    ],
    tags: ["CatBoost", "ARIMA", "Scikit-Learn", "Pandas", "Time Series"]
  },
  interviewer: {
    org: "CentraJob · Centralogic Pvt Ltd",
    impact: "-40% Manual Interview Overhead",
    img: "img/project-interviewer.jpg",
    title: "Autonomous AI Interviewer",
    summary: "Stateful conversational AI agent conducting dynamic, real-time candidate evaluations and structured scoring.",
    bullets: [
      "Built stateful multi-turn interview orchestration using LangGraph and Azure AI Foundry.",
      "Engineered a secure C# (.NET) backend managing candidate profiles, assessment rubrics, and interview telemetry.",
      "Standardized technical screening flows and reduced manual interview overhead by 40%."
    ],
    tags: ["LangGraph", "Azure AI Foundry", "C# (.NET)", "Stateful Agents"]
  },
  agentic: {
    org: "Centralogic Pvt Ltd · Workflow Automation",
    impact: "-50% Manual API Interventions",
    img: "img/project-agentic.jpg",
    title: "Agentic API Chatbot & n8n Orchestration",
    summary: "Autonomous agentic assistant mapping natural language intents to live external APIs and multi-step automated workflows.",
    bullets: [
      "Programmed tool-calling agent pipelines using LangChain, LangGraph, OpenAI, and Gemini.",
      "Integrated n8n multi-step workflow automation triggered dynamically from recognized user intents.",
      "Delivered an action-oriented UX that cut manual API interventions by 50%."
    ],
    tags: ["LangChain", "LangGraph", "OpenAI", "Gemini", "n8n", "Function Calling"]
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

function openProjectModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data) return;
  document.getElementById("modalImg").src = data.img;
  document.getElementById("modalImg").alt = data.title;
  document.getElementById("modalOrg").textContent = data.org;
  document.getElementById("modalImpact").textContent = data.impact;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalSummary").textContent = data.summary;
  document.getElementById("modalBullets").innerHTML = data.bullets.map(b => `<li>${b}</li>`).join("");
  document.getElementById("modalTags").innerHTML = data.tags.map(t => `<span>${t}</span>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProjectModal();
  }
});

// Footer Year
document.getElementById("yearSpan").textContent = String(new Date().getFullYear());
