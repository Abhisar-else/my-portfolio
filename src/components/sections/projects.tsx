export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel: string;
  /** Optional live/deployed URL. Rendered as a second link when present. */
  demo?: string;
  /** Optional attribution for team projects — who built what. Rendered as a small note. */
  credit?: string;
};

/**
 * Add a new project by adding an object to this array — nothing else in the
 * codebase needs to change. The Projects section in `app/page.tsx` renders
 * `projects` in array order, so list your strongest work first.
 *
 * Fields:
 *   id          unique slug, used as the React key
 *   title       project name
 *   tagline     short one-line descriptor shown under the title
 *   description 1-3 sentences on what it does / how it's built
 *   tech        array of stack tags rendered as badges
 *   link        repo URL, or "" if there isn't a public one (hardware, etc.)
 *   linkLabel   text shown next to the link ("View on GitHub", "Hardware project — no repo"...)
 *   demo        optional — a live/deployed URL, rendered as a second link
 *   credit      optional — for team projects, who built what (shown as a small note)
 *
 * Sourcing: every entry was written from the repo's own README and code, not
 * guessed from its name. Smart Dustbin is hardware with no repo; FinAcc and
 * LesionVision are team repos under github.com/Aaryan-Malodiya.
 *
 * Order: AI / ML / DL / RAG work first, then full-stack, mobile, and hardware.
 */
export const projects: Project[] = [
  {
    id: "ai-interview-simulator",
    title: "AI Interview Simulator",
    tagline: "Full-stack adaptive mock-interview platform",
    description:
      "Parses an uploaded resume, then runs adaptive multi-turn interviews (technical, coding, HR) tailored to it — with tab-switch focus tracking, a voice mode, and radar-chart performance analytics. Built during the Positiveway Solutions internship.",
    tech: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Gemini AI", "JWT"],
    link: "https://github.com/Abhisar-else/ai-interview-assistant-postiveway-",
    linkLabel: "View on GitHub",
    demo: "https://ai-interview-assistant-postiveway.vercel.app",
  },
  {
    id: "ai-whatsapp-assistant",
    title: "AI WhatsApp Executive Assistant",
    tagline: "RAG-grounded support assistant on the WhatsApp Business API",
    description:
      "Retrieves the top-3 matching knowledge-base sections (a lightweight keyword-overlap retriever, no vector DB) and grounds each LLM reply in them. Also books meetings through a slot-filling flow and gives admins a full dashboard, with an LLM fallback chain across Gemini, Groq, and OpenRouter. Built during the Positiveway Solutions internship.",
    tech: ["Python", "FastAPI", "RAG", "SQLite", "Gemini", "Meta Cloud API"],
    link: "https://github.com/Abhisar-else/ai-assistent-whatsapp",
    linkLabel: "View on GitHub",
  },
  {
    id: "lesionvision",
    title: "LesionVision",
    tagline: "Deep-learning skin-lesion classifier with fuzzy-logic review",
    description:
      "Fine-tunes EfficientNet-B0 on the HAM10000 dermatoscopic dataset (7 lesion classes), reaching 91.0% accuracy and 85.2% balanced accuracy on a lesion-grouped validation split of 2,004 images. A Flask API on Railway serves predictions, and a fuzzy-logic layer flags uncertain cases for review. Research prototype, not a diagnostic tool.",
    tech: ["PyTorch", "EfficientNet", "Hugging Face", "Flask", "scikit-fuzzy", "Kivy"],
    link: "https://github.com/Aaryan-Malodiya/LesionVision",
    linkLabel: "View on GitHub (team repo)",
    credit: "Team project with Aaryan Malodiya.",
  },
  {
    id: "finacc",
    title: "FinAcc",
    tagline: "Accounting workbench with ML fraud detection",
    description:
      "Pairs a financial-accounting ledger with a fraud-detection pipeline: transaction batches are preprocessed and scored 0–100 by tree-ensemble models (XGBoost, CatBoost, Random Forest, Extra Trees) trained on the IEEE-CIS dataset, then surfaced in a risk report that classifies each transaction as Clean, Watch, or High Risk.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Python", "XGBoost", "CatBoost"],
    link: "https://github.com/Aaryan-Malodiya/FinAcc",
    linkLabel: "View on GitHub (team repo)",
    credit:
      "Team project with Aaryan Malodiya. I built the React + TypeScript frontend: app shell and routing, shared UI components, the risk-report page (sortable table, expandable rows, distribution charts), risk-trend charts, and the time-range filter.",
  },
  {
    id: "job-market-analyzer",
    title: "Job Market Analyzer",
    tagline: "Salary prediction and job clustering dashboard",
    description:
      "A Streamlit data-science pipeline covering cleaning, skill extraction, EDA, salary prediction (Random Forest vs. Linear Regression), and KMeans clustering of job postings. Runs on a generated sample dataset or an uploaded CSV.",
    tech: ["Python", "scikit-learn", "Pandas", "Streamlit", "KMeans"],
    link: "https://github.com/Abhisar-else/Job_Market_Analyizer-",
    linkLabel: "View on GitHub",
  },
  {
    id: "riverinsight",
    title: "RiverInsight",
    tagline: "Geospatial ML for river water quality — in progress",
    description:
      "Predicts three water-quality indicators (total alkalinity, electrical conductance, dissolved reactive phosphorus) from Landsat and climate features, inspired by the 2026 EY AI & Data Challenge. The data pipeline, audit tests, and EDA reports are built; model training is next.",
    tech: ["Python", "scikit-learn", "Pandas", "Rasterio", "Planetary Computer"],
    link: "https://github.com/Abhisar-else/RiverInsight",
    linkLabel: "View on GitHub",
  },
  {
    id: "ai-lead-discovery",
    title: "AI Business Lead Discovery",
    tagline: "Digital-presence gap analysis pipeline",
    description:
      "An automated pipeline that scrapes business listings, audits their web presence, and scores lead potential with Gemini — surfaced through a Streamlit dashboard and synced automatically to Google Sheets. Built during the Positiveway Solutions internship.",
    tech: ["Python", "Streamlit", "Gemini AI", "SerpAPI", "Google Sheets API"],
    link: "https://github.com/Abhisar-else/AI-Based-Business-Lead-Discovery-",
    linkLabel: "View on GitHub",
  },
  {
    id: "dsa-visualizer",
    title: "DSA Visualizer",
    tagline: "Algorithm visualizer with a C++/WASM engine",
    description:
      "A browser-based sorting/search visualizer where the computation itself runs in compiled C++, recorded step-by-step into an animated timeline, with run metrics persisted to an embedded SQLite database.",
    tech: ["C++", "WebAssembly", "JavaScript", "SQLite"],
    link: "https://github.com/Abhisar-else/data-structure-algorithm-tracker-",
    linkLabel: "View on GitHub",
    demo: "https://data-structure-algorithm-tracker.vercel.app",
  },
  {
    id: "field-survey-app",
    title: "Field Survey App",
    tagline: "Production-ready distributed data-collection framework",
    description:
      'A mobile-first survey platform built with Flutter, solving field data\'s "ghost data" problem with offline-first local storage plus real-time cloud sync. Surveys share by QR code and converge into a live analytics dashboard.',
    tech: ["Flutter", "Firebase", "Node.js", "MySQL", "SQLite", "JWT"],
    link: "https://github.com/Abhisar-else/feild_survey_app",
    linkLabel: "View on GitHub",
  },
  {
    id: "idlequest",
    title: "IdleQuest",
    tagline: "Browser-based idle RPG, .NET 8 backend",
    description:
      "An idle RPG on a clean-architecture .NET 8 backend (Domain → Application → Infrastructure → API) with EF Core persistence, JWT auth, and a Redis-backed distributed cache that falls back to in-memory automatically.",
    tech: ["ASP.NET Core 8", "C#", "EF Core", "JWT", "Redis"],
    link: "https://github.com/Abhisar-else/Idlequest",
    linkLabel: "View on GitHub",
  },
  {
    id: "water-body-data-art",
    title: "Water Body — Earth Systems Data Art",
    tagline: "Interactive Earth-science data visualization",
    description:
      "An 8-slide Streamlit dashboard visualizing open Earth-science datasets — NASA EPIC imagery, global river networks, ocean currents, sea-ice cycles, and live satellite tracking — inspired by the Water Body art installation.",
    tech: ["Python", "Streamlit", "GDAL", "NASA & Copernicus APIs"],
    link: "https://github.com/Abhisar-else/space-project",
    linkLabel: "View on GitHub",
  },
  {
    id: "uptoskills-project",
    title: "UptoSkills Project",
    tagline: "Internship web application",
    description:
      "A full-stack web app built during the MERN Stack Developer internship at UptoSkills.",
    tech: ["JavaScript", "React", "REST API"],
    link: "https://github.com/Abhisar-else/uptoskills-project-",
    linkLabel: "View on GitHub",
  },
  {
    id: "smart-dustbin",
    title: "Smart Dustbin",
    tagline: "IoT-based waste management system",
    description:
      "An automated hardware build using ultrasonic distance sensing to trigger a servo-controlled lid, cutting manual contact and easing collection routes.",
    tech: ["Arduino Uno R3", "Ultrasonic Sensor", "Servo Motor", "C++"],
    link: "",
    linkLabel: "Hardware project — no repo",
  },
];