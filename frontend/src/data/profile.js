export const GITHUB_USERNAME = "mosharib-dev";

export const profile = {
  name: "Mohammad Mosharib",
  role: "Full-Stack Developer · CS (AI) Student",
  location: "Bihar, India",
  email: "mohammadmosharib03@gmail.com",
  phone: "+91 7781095139",
  linkedin: "https://linkedin.com/in/mohammad-mosharib",
  github: `https://github.com/${GITHUB_USERNAME}`,
  summary:
    "Full-stack web developer and Computer Science (AI) student building responsive, production-ready applications with JavaScript, Node.js, React.js, and MongoDB. 100+ DSA solutions solved, top academic rankings, and hands-on exposure to secure development through government-affiliated cybersecurity training.",
};

export const education = {
  school: "Supaul College of Engineering, Supaul",
  degree: "B.Tech, Computer Science Engineering (AI)",
  period: "Jun 2023 – Present",
  cgpa: "8.94 / 10",
};

export const experience = [
  {
    role: "Head of Technology & Project Captain",
    org: "Ricoz Innovation",
    orgNote: "Startup-building program",
    period: "Oct 2026 – Present",
    points: [
      "Led a 5-member cross-functional team to deliver Avenor, an AI lease-abstraction and property-management platform, deployed at avenor-gray.vercel.app and in internal testing",
      "Engineered a Next.js and React frontend with a 29-module REST API and MongoDB; AI extracts 26 lease fields per document with page citations, verified server-side before human approval",
      "Ran a benchmark on 10 synthetic leases: 184 of 184 labelled fields correct and 100% of accepted citations found in the source text; uncertain fields go to human review",
      "Implemented rent schedules, reminders, CSV exports, 4-tier plan billing, admin consoles, role-based access and audit logs; wrote 47 backend test files with CI and Docker",
    ],
  },
  {
    role: "Software Development Intern, IT Department",
    org: "South Bihar Power Distribution Co. Ltd. (SBPDCL), Patna",
    orgNote: "Government of Bihar Undertaking",
    period: "Oct 2026 – Nov 2026",
    points: [
      "Designed the Automatic Customer Complaint Analysis System, which classifies electricity complaints from CSV/Excel files into 14 categories",
      "Developed an ML pipeline using TF-IDF, logistic regression and KMeans clustering for English, Hindi and Hinglish text, flagging low-confidence cases for human review",
      "Built a React, TypeScript and SQLite application with automated Excel and PDF reports",
    ],
  },
  {
    role: "AI Web Development Intern",
    org: "InAmigos Foundation",
    orgNote: "ISO 9001:2015 Certified · CSR-1 Registered",
    period: "Jun 2026 – Jul 2026",
    points: [
      "Built a fully responsive personal portfolio website to showcase projects, skills, and technical profile",
      "Conducted a website improvement and UX analysis of the foundation's official site, identifying usability, performance, and design gaps",
      "Developed a full-stack e-commerce web application covering product listings, cart, and checkout flow",
      "Contributed to UI/UX design in Figma, creating wireframes and mockups to guide frontend implementation",
    ],
  },
  {
    role: "Virtual Intern — Ethical Hacking & Penetration Testing",
    org: "Cyber Gyan Project, C-DAC Noida",
    orgNote: "Ministry of Electronics & IT, Government of India",
    period: "Jan 2025 – Mar 2025",
    points: [
      "Structured exposure to cybersecurity fundamentals: network vulnerabilities, threat modeling, attack surface analysis",
      "Learned secure system design principles for web development: input validation, session management, safe data handling",
    ],
  },
];

export const skills = {
  Languages: ["Java", "JavaScript", "TypeScript", "C", "C++", "HTML5", "CSS3"],
  "Frameworks & Libraries": ["Node.js", "Express.js", "React.js", "Next.js", "Bootstrap 5", "Tailwind CSS", "EJS"],
  Databases: ["MongoDB", "MongoDB Atlas", "Mongoose ODM", "SQLite"],
  "Tools & Platforms": ["Git", "GitHub", "GitHub Actions", "Docker", "VS Code", "Render", "Hoppscotch", "Vercel"],
  "Core CS": ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks"],
};

export const achievements = [
  "Branch Rank 1 from Semester 1 — University Rank 1 in branch during Semester 4",
  "1st Rank, College Coding Contest — organized by the College Coding Club",
  "150+ DSA problems solved across LeetCode, GFG, CodeChef, and HackerRank",
  "Scholarship for Academic Excellence, 12th grade",
];

export const certifications = [
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
  },
  {
    title: "C++ Essentials",
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Advanced C++ Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
  },
  {
    title: "Introduction to Computers",
    issuer: "Spoken Tutorial Project, IIT Bombay",
  },
];

// "Right now" — a live-feeling status block, kept short and honest.
// Update this by hand whenever what you're doing actually changes.
export const currentStatus = {
  building: "Avenor, an AI lease-abstraction platform, as Head of Technology at Ricoz Innovation",
  learning: "Angular and PostgreSQL",
  availability: "Open to internships and full-time roles",
};

export const quickFacts = [
  { label: "Location", value: "Bihar, India" },
  { label: "Response time", value: "Usually within 24h" },
  { label: "Availability", value: "Internships · Full-time" },
  { label: "Languages", value: "English, Hindi" },
];
