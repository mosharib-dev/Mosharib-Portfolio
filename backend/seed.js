// Seeds the database with Mohammad's real projects so the site works
// out of the box. Run with: npm run seed
import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "./models/Project.js";
import BlogPost from "./models/BlogPost.js";

dotenv.config();

const projects = [
  {
    slug: "avenor",
    title: "Avenor",
    tagline: "AI lease abstraction and property management platform",
    description:
      "Avenor turns long commercial lease PDFs into structured, auditable data. It extracts base rent, escalations, CAM terms, renewal options and notice deadlines, attaching the page number and verbatim quote to every value so a reviewer can verify it in seconds. Approved data drives deterministic rent schedules, deadline reminders, exports and a wider property-management workspace. Built as Head of Technology at Ricoz Innovation, leading a 5-member team. Live and in internal testing; no real customers yet.",
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Node.js", "Express", "MongoDB", "Mongoose", "Anthropic API", "pdfjs", "Docker", "GitHub Actions", "Vercel"],
    highlights: [
      "AI extracts 26 lease fields with page citations, verified server-side before human approval",
      "Benchmark on 10 synthetic leases: 184 of 184 labelled fields correct, 100% of accepted citations found in source text",
      "29-module REST API with role-based access, organization-scoped data and audit logs",
      "Rent schedules, key-date reminders, CSV exports, 4-tier plan billing and admin/support consoles",
      "47 backend test files with CI and Docker",
    ],
    caseStudy: {
      problem:
        "Commercial leases are long, and the terms that cost money when missed (escalations, CAM caps, renewal notice windows) are buried in clauses. Manual abstraction is slow, spreadsheets do not warn anyone before a notice date passes, and generic AI summaries are not trusted because they cannot show where a number came from.",
      approach:
        "The AI extracts and cites; code does the arithmetic. Every AI answer must include a page, a verbatim quote and a confidence score. The server checks that the quote exists in the lease and contains the value, and anything that fails goes to human review. Only approved fields feed the tested rent-schedule, key-date and CAM calculators.",
      tradeoffs:
        "Human approval stays mandatory, trading full automation for trust. Scanned PDFs are rejected with a clear error rather than risking bad OCR, and rate limiting is in-memory today, so a shared store is needed before running more than one instance.",
      result:
        "A deployed platform with the full upload, extraction, review, approval, calculation and reminder workflow, covered by 47 backend test files. The benchmark used synthetic leases; accuracy on real leases is still to be published.",
    },
    liveUrl: "https://avenor-gray.vercel.app/",
    githubUrl: "",
    repoNote: "Source repository is private (built under Ricoz Innovation)",
    repoName: "",
    image: "",
    featured: true,
    order: 1,
    status: "live",
  },
  {
    slug: "interviewai",
    title: "InterviewAI",
    tagline: "AI-powered interview preparation platform",
    description:
      "A full-stack MERN platform that generates a tailored interview prep plan — technical and behavioral questions with model answers, a resume-to-job match score, and skill-gap analysis — from an uploaded job description and resume.",
    stack: ["React 19", "React Router 7", "Vite", "Node.js", "Express 5", "MongoDB", "Mongoose", "JWT", "Multer", "Puppeteer", "Google Gemini API"],
    highlights: [
      "Integrated Google Gemini API for AI-driven report generation",
      "Puppeteer-based automated PDF generation for tailored resumes and reports",
      "Secure JWT authentication with protected routes",
      "RESTful API with dedicated auth and interview-report modules"
    ],
    caseStudy: {
      problem:
        "Generic interview prep treats every candidate the same. Someone prepping for a frontend role at a startup needs different questions than someone prepping for a backend role at an enterprise — most tools ignore that entirely.",
      approach:
        "Built a pipeline that takes a resume and a specific job description as input, sends both to the Gemini API with a structured prompt, and parses the response into a typed report: match score, skill gaps, and question sets split into technical and behavioral. Puppeteer then renders that report into a downloadable PDF server-side, so the output isn't locked to the browser session.",
      tradeoffs:
        "Chose Puppeteer for PDF generation over a lighter library like PDFKit because the report needed real CSS layout (tables, score bars, sectioned pages) — that cost more memory per request, so PDF generation runs as a queued, rate-limited job rather than synchronously on upload.",
      result:
        "A working end-to-end flow from upload to downloadable, tailored report, with JWT-protected routes so reports are private to the account that generated them.",
    },
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/AI-Interview-Preparation",
    repoName: "AI-Interview-Preparation",
    image: "",
    featured: true,
    order: 2,
    status: "live",
  },
  {
    slug: "bankease",
    title: "BankEase",
    tagline: "Multi-role bank management system",
    description:
      "A full-stack banking system with 4 role-based dashboards (Manager, Account Creator, Cashier, Updater), KYC workflow, transaction limits, and a multi-level freeze-request approval chain.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "REST API", "node-cron"],
    highlights: [
      "Auto EMI deduction via node-cron with startup recovery for missed EMIs",
      "Managed 17+ active loan accounts across role-based dashboards",
      "Seeded with 48 customers, 17 loans, 620 transactions",
      "Generates printable loan letters, statements, and audit logs"
    ],
    caseStudy: {
      problem:
        "A single admin role for a banking system is a liability — a cashier processing withdrawals shouldn't have the same permissions as a manager approving a loan freeze. Most student banking projects skip this and give one role full access.",
      approach:
        "Modeled four distinct roles (Manager, Account Creator, Cashier, Updater) each with a scoped dashboard and permission set. Freeze requests route through a multi-level approval chain rather than a single approve/deny toggle, mirroring how a real bank separates the person who flags an account from the person authorized to freeze it. EMI deductions run on node-cron, with a startup-recovery check so a server restart doesn't silently skip a due payment.",
      tradeoffs:
        "Used EJS server-rendered views instead of a separate SPA frontend to keep the auth/session model simple for a role-based system where every page needs a permission check — trading a modern SPA feel for fewer places auth logic could be bypassed.",
      result:
        "Four working role-based dashboards with a functioning approval chain and self-healing scheduled job, seeded and testable end-to-end with realistic demo data (customers, loans, transactions).",
    },
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/BankEase---Multi-Role-Bank-Management-System",
    repoName: "BankEase---Multi-Role-Bank-Management-System",
    image: "",
    featured: true,
    order: 3,
    status: "live",
  },
];

const posts = [
  {
    slug: "building-interviewai",
    title: "Building InterviewAI: wiring Gemini into a real prep workflow",
    excerpt: "Notes on turning a resume and a job description into a structured, gradeable interview plan.",
    content: "Full write-up coming soon.",
    tags: ["AI", "MERN", "Gemini API"],
    published: true,
  },
];

// Verified directly against github.com/mosharib-dev — every description,
// feature list, tech stack, and live link below is pulled from the real
// repo (README + "About" panel), not GitHub API metadata.
const verifiedRepos = [
  {
    slug: "complaint-analysis",
    title: "Automatic Customer Complaint Analysis System",
    tagline: "ML-based complaint classification for SBPDCL (Government of Bihar undertaking)",
    description:
      "A full-stack web application built during my internship at SBPDCL that classifies electricity complaints from CSV/Excel files into 14 categories in English, Hindi and Hinglish. Low-confidence predictions are flagged for human review, recurring uncertain complaints are grouped into candidate themes, and results are exported as Excel and PDF reports. Contributed as a collaborator on the team repository.",
    stack: ["React 19", "TypeScript", "Vite", "Express", "SQLite", "TF-IDF", "Logistic Regression", "KMeans", "ExcelJS", "PDFKit", "JWT"],
    highlights: [
      "ML pipeline using TF-IDF, logistic regression and weighted domain rules for English, Hindi and Hinglish text",
      "Confidence threshold routes uncertain complaints to human review; KMeans groups them into candidate themes",
      "CSV/XLSX upload, column mapping, progress tracking, filters and category statistics",
      "Automated Excel and PDF report generation",
      "JWT authentication with per-user data scoping",
    ],
    caseStudy: {
      problem:
        "Complaint spreadsheets contain hundreds or thousands of rows with inconsistent wording, abbreviations and mixed-language text. Sorting them by hand is slow and produces inconsistent categories.",
      approach:
        "A local TF-IDF and multinomial logistic regression model, with domain-specific rules and cosine-similarity calibration, predicts one of 14 categories and a confidence score. Complaints below the threshold (default 0.40) are marked Review, then grouped with spherical KMeans so analysts can spot recurring themes that may need a new category.",
      tradeoffs:
        "The model runs locally for data control, and the design assists staff rather than replacing them: candidate groups are suggestions and uncertain predictions need verification. Storage is local SQLite and disk, which suits a single server rather than horizontal scaling.",
      result:
        "An end-to-end workflow from complaint spreadsheet to classified results, review queue and downloadable reports. A held-out evaluation with accuracy and F1 scores has not been run yet, so no accuracy figure is claimed.",
    },
    liveUrl: "",
    githubUrl: "https://github.com/kumarikhushimishra7979-blip/Automatic-customer-complaint-analysis",
    repoNote: "Collaborator on a public team repository",
    repoName: "Automatic-customer-complaint-analysis",
    image: "",
    featured: false,
    order: 9,
    status: "live",
  },
  {
    slug: "wanderlust-project",
    title: "WanderLust",
    tagline: "Full-stack Airbnb-inspired travel booking platform",
    description:
      "A full-stack travel listing platform where users can explore, create, review, and book destinations — with secure authentication, cloud image storage, interactive maps, and a complete booking flow with PDF ticket generation.",
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "Passport.js", "Cloudinary", "Mapbox GL JS", "EJS", "Bootstrap 5", "Nodemailer", "PDFKit"],
    highlights: [
      "Full booking system: date picker, live price breakdown, conflict detection on overlapping dates",
      "Auto-generated booking ID with confirmation email + PDF ticket attached",
      "Interactive Mapbox location view for every listing, with Cloudinary-hosted images",
      "Owner-only authorization for editing/deleting listings, plus category filtering",
    ],
    liveUrl: "https://wanderlust-project-dr7b.onrender.com",
    githubUrl: "https://github.com/mosharib-dev/wanderlust-project",
    featured: false,
    order: 10,
    status: "live",
  },
  {
    slug: "weather-dashboard",
    title: "WeatherOS",
    tagline: "Real-time weather dashboard with 7-day forecasts",
    description:
      "A real-time weather dashboard showing current conditions, hourly predictions, and a 7-day forecast for any city worldwide, with auto location detection and an animated wind compass.",
    stack: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API", "Nominatim API"],
    highlights: [
      "Search any city worldwide or auto-detect current location",
      "Current temperature, humidity, and wind, plus 24-hour and 7-day forecasts",
      "Animated wind compass and fully responsive layout",
    ],
    liveUrl: "https://mosharib-dev.github.io/weather-dashboard/",
    githubUrl: "https://github.com/mosharib-dev/weather-dashboard",
    featured: false,
    order: 11,
    status: "live",
  },
  {
    slug: "connect-four-ai",
    title: "Connect Four with AI",
    tagline: "Playable Connect Four with a Minimax-powered AI opponent",
    description:
      "A fully playable Connect Four game with Player vs Player and Player vs AI modes, where the AI uses the Minimax algorithm with alpha-beta pruning to play strategically.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    highlights: [
      "Minimax algorithm with alpha-beta pruning for AI move selection",
      "Win detection in all directions with highlighted winning cells",
      "Modular design: board logic, AI logic, and game controller split into separate files",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/Connect-Four-Game-with-AI",
    featured: false,
    order: 12,
    status: "live",
  },
  {
    slug: "ecommerce-layout",
    title: "E-Commerce Website Layout",
    tagline: "Static front-end e-commerce UI with a working cart",
    description:
      "A static front-end e-commerce website with a full product-browsing and cart experience, built without any framework or backend.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Product grid with category filters and a sliding cart sidebar",
      "Add/remove from cart with live item count and total",
      "Responsive layout built with CSS Grid",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/Ecommerce",
    featured: false,
    order: 13,
    status: "live",
  },
  {
    slug: "calculator",
    title: "Calculator",
    tagline: "Simple calculator with keyboard support",
    description: "A clean calculator built with vanilla HTML, CSS, and JavaScript, with full keyboard support and a dark theme.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Basic arithmetic plus percentage calculation",
      "Backspace, clear, and full keyboard input support",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/Calculator",
    featured: false,
    order: 14,
    status: "live",
  },
  {
    slug: "authentication-system",
    title: "Authentication System",
    tagline: "Standalone JWT-based authentication service",
    description:
      "A standalone authentication system built with the MERN stack, covering secure signup, login, and session handling — the kind of auth module reused across InterviewAI and other projects.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT"],
    highlights: [],
    liveUrl: "",
    githubUrl: "https://github.com/mosharib-dev/Authentication-System",
    featured: false,
    order: 15,
    status: "live",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected. Seeding...");

  const allProjects = [...projects, ...verifiedRepos];
  for (const p of allProjects) {
    await Project.findOneAndUpdate({ slug: p.slug }, p, { upsert: true, new: true });
  }
  for (const b of posts) {
    await BlogPost.findOneAndUpdate({ slug: b.slug }, b, { upsert: true, new: true });
  }

  console.log(`Seeded ${allProjects.length} projects and ${posts.length} blog posts.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});