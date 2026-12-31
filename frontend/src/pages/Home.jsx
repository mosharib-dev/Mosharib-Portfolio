import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import useSite from "../data/useSite";
import StatusBar from "../components/StatusBar";
import Reveal from "../components/Reveal";
import client from "../api/client";
import FeaturedProjectCard from "../components/FeaturedProjectCard";
import ActivityFeed from "../components/ActivityFeed";
import Loader from "../components/Loader";
import GithubStatsStrip from "../components/GithubStatsStrip";

const fallbackFeatured = [
  {
    slug: "avenor",
    title: "Avenor",
    tagline: "AI lease abstraction and property management platform",
    description:
      "Avenor turns long commercial lease PDFs into structured, auditable data. It extracts base rent, escalations, CAM terms, renewal options and notice deadlines, attaching the page number and verbatim quote to every value so a reviewer can verify it in seconds. Built as Head of Technology at Ricoz Innovation, leading a 5-member team. Live and in internal testing.",
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Node.js", "Express", "MongoDB", "Mongoose", "Anthropic API", "pdfjs", "Docker", "GitHub Actions", "Vercel"],
    highlights: [
      "AI extracts 26 lease fields with page citations, verified server-side before human approval",
      "Benchmark on 10 synthetic leases: 184 of 184 labelled fields correct, 100% of accepted citations found in source text",
      "29-module REST API with role-based access, organization-scoped data and audit logs",
    ],
    caseStudy: {
      problem:
        "Commercial leases are long, and the terms that cost money when missed are buried in clauses. Generic AI summaries are not trusted because they cannot show where a number came from.",
      approach:
        "The AI extracts and cites; code does the arithmetic. Every AI answer includes a page, a verbatim quote and a confidence score; the server verifies the quote and anything uncertain goes to human review before it feeds the rent-schedule and key-date calculators.",
      tradeoffs:
        "Human approval stays mandatory, trading full automation for trust. Scanned PDFs are rejected with a clear error rather than risking bad OCR.",
      result:
        "A deployed platform with the full upload, extraction, review, approval, calculation and reminder workflow, covered by 47 backend test files. The benchmark used synthetic leases; accuracy on real leases is still to be published.",
    },
    liveUrl: "https://avenor-gray.vercel.app/",
    githubUrl: "",
    repoNote: "Source repository is private (built under Ricoz Innovation)",
    status: "live",
    order: 1,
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
    ],
    caseStudy: {
      problem:
        "Generic interview prep treats every candidate the same. Someone prepping for a frontend role at a startup needs different questions than someone prepping for a backend role at an enterprise — most tools ignore that entirely.",
      approach:
        "Built a pipeline that takes a resume and a specific job description as input, sends both to the Gemini API with a structured prompt, and parses the response into a typed report: match score, skill gaps, and question sets split into technical and behavioral. Puppeteer then renders that report into a downloadable PDF server-side.",
      tradeoffs:
        "Chose Puppeteer over a lighter library like PDFKit because the report needed real CSS layout — that cost more memory per request, so PDF generation runs as a queued job rather than synchronously on upload.",
      result:
        "A working end-to-end flow from upload to downloadable, tailored report, with JWT-protected routes so reports are private to the account that generated them.",
    },
    githubUrl: "https://github.com/mosharib-dev/AI-Interview-Preparation",
    status: "live",
    order: 2,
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
      "4 role-based dashboards with a multi-level freeze-request approval chain",
      "Generates printable loan letters, statements, and audit logs",
    ],
    caseStudy: {
      problem:
        "A single admin role for a banking system is a liability — a cashier processing withdrawals shouldn't have the same permissions as a manager approving a loan freeze.",
      approach:
        "Modeled four distinct roles (Manager, Account Creator, Cashier, Updater), each with a scoped dashboard and permission set. Freeze requests route through a multi-level approval chain rather than a single approve/deny toggle. EMI deductions run on node-cron, with a startup-recovery check so a server restart doesn't silently skip a due payment.",
      tradeoffs:
        "Used EJS server-rendered views instead of a separate SPA frontend to keep the auth/session model simple for a role-based system where every page needs a permission check.",
      result:
        "Four working role-based dashboards with a functioning approval chain and self-healing scheduled job, seeded and testable with realistic demo data.",
    },
    githubUrl: "https://github.com/mosharib-dev/BankEase---Multi-Role-Bank-Management-System",
    status: "live",
    order: 3,
  },
];

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [projectCount, setProjectCount] = useState(null);

  const [site] = useSite();
  const { profile, skills, experience, roles } = site;
  const techStrip = [...new Set(Object.values(skills).flat())];
  const [role, setRole] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setRole((r) => r + 1), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    client
      .get("/projects")
      .then((res) => {
        setFeatured(res.data.filter((p) => p.featured).slice(0, 2));
        setProjectCount(res.data.length);
      })
      .catch(() => {
        setFeatured(fallbackFeatured);
        setProjectCount(null);
      });
  }, []);

  const h2 = "font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl";
  const wrap = "mx-auto max-w-6xl px-6 py-24";
  return (
    <div className="overflow-hidden">
      <section className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-sm text-muted"><span className="h-2 w-2 animate-pulse rounded-full bg-data" />{site.availability}</p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tighter text-ink sm:text-7xl xl:text-8xl">
            {site.headline.split(" ").map((w, i) => <span key={i} className="word mr-[0.22em]" style={{ animationDelay: `${i * 110}ms` }}>{w}</span>)}
          </h1>
          <p className="mt-6 text-2xl text-muted">{profile.name}, developing <span key={role} className="word text-signal">{roles[role % roles.length]}</span></p>
          <p className="mt-4 max-w-xl text-muted">{profile.summary}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="btn !rounded-full !px-8 !py-4">Hire me</Link>
            <Link to="/projects" className="btn-ghost !rounded-full !px-8 !py-4">Explore my work</Link>
          </div>
          <div className="mt-8 flex gap-6 text-sm text-muted">
            <a href={profile.github} className="hover:text-signal">GitHub</a>
            <a href={profile.linkedin} className="hover:text-signal">LinkedIn</a>
            <a href="/resume.pdf" download className="hover:text-signal">Download resume</a>
          </div>
        </div>
        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="orbit absolute inset-0 rounded-full border border-dashed border-signal/30"><span className="absolute left-1/2 top-0 h-3 w-3 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_30px_8px_rgba(255,180,84,0.4)]" /></div>
          <div className="absolute inset-10 grid place-items-center rounded-full border border-line bg-gradient-to-br from-surface2 to-base font-display text-8xl font-semibold text-signal">MM</div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <StatusBar
          stats={[
            { label: "CGPA", value: "8.94", unit: "/10" },
            { label: "DSA SOLVED", value: "100+" },
            { label: "PROJECTS SHIPPED", value: projectCount ? `${projectCount}` : "10" },
            { label: "FULL-STACK APPS LIVE", value: "4" },
          ]}
        />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <ActivityFeed />
      </section>

      <div className="mt-6">
        <GithubStatsStrip />
      </div>

      <section className="border-y border-line bg-surface/60 py-4">
        <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8 group-hover:[animation-play-state:paused]">
            {[...techStrip, ...techStrip].map((t, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <Reveal><h2 className={h2}>Selected work</h2></Reveal>
        {!featured ? <Loader label="Fetching projects" /> : (
          <div className="mt-12 space-y-16">
            {featured.map((p, i) => <Reveal key={p.slug} className={`lg:w-4/5 ${i % 2 ? "lg:ml-auto" : ""}`}><FeaturedProjectCard project={p} rank={i + 1} /></Reveal>)}
          </div>
        )}
        <Link to="/projects" className="btn-ghost mt-12 !rounded-full">See all projects</Link>
      </section>

      <section className={wrap}>
        <Reveal><h2 className={h2}>Where I have worked</h2></Reveal>
        <div className="mt-12 border-l border-line">
          {experience.map((e) => (
            <Reveal key={e.org + e.period} className="relative pb-12 pl-8">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-signal" />
              <p className="text-sm text-muted">{e.period}</p>
              <h3 className="mt-1 font-display text-2xl text-ink">{e.role}</h3>
              <p className="text-signal">{e.org}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={wrap}>
        <Reveal><h2 className={h2}>What I work with</h2></Reveal>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {Object.entries(skills).map(([group, list]) => (
            <Reveal key={group} className="grid gap-4 py-7 md:grid-cols-[1fr_2fr]">
              <h3 className="font-display text-xl text-ink">{group}</h3>
              <div className="flex flex-wrap gap-2">{list.map((x) => <span key={x} className="rounded-full border border-line px-4 py-1.5 text-sm text-muted transition hover:-translate-y-1 hover:border-signal hover:text-signal">{x}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className={wrap + " text-center"}>
        <h2 className="font-display text-5xl font-semibold tracking-tighter text-ink sm:text-7xl">Have a project in mind?</h2>
        <Link to="/contact" className="btn mt-10 !rounded-full !px-10 !py-4">Start a conversation</Link>
      </Reveal>
    </div>
  );
}
