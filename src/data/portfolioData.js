/* ============================================================================
   PORTFOLIO DATA — Edit all text, links, projects, skills & contact info here!
   ============================================================================ */

export const PROFILE = {
  hudName: "ISHIKA",
  name: "ISHIKA SOGRA",
  levelBadge: "LV.20",
  title: "Frontend Developer & IT Engineer",
  tagline: "Turning pixels, React & Python into playful web worlds",
  github: "https://github.com/Ishika-bit16",
  linkedin: "https://www.linkedin.com/in/ishika-sogra-35531",
  // Kept out of GitHub via .gitignore; swap for a Google Drive URL if deploying on GitHub Pages.
  resumeUrl: "/INFO/Resume.pdf",
  resumeFilename: "Ishika_Sogra_Resume.pdf"
};

export const ABOUT = {
  bio:
    "Detail-oriented Computer Science (IoT & Cybersecurity) student equipped with hands-on experience in IT engineering, frontend web development, and UI/UX design. Skilled in JavaScript, React, Python, and modern UI workflows, with a strong track record of building data-driven dashboards and responsive web applications.",
  location: "Gurugram, Haryana, India",
  educationPrimary:
    "B.Tech CS (IoT & Cybersecurity) — Dronacharya College of Engineering (2024–2028 Expected | CGPA: 7.4/10)",
  educationSecondary:
    "Gyan Deep Sr. Sec. School — Class XII (84%) & Class X (81%)",
  lookingFor: "Frontend Developer / IT Engineering Internships"
};

export const INTERNSHIP = {
  questType: "MAIN QUEST // INDUSTRY EXPERIENCE",
  role: "IT Engineer Intern @ Honda Motorcycle & Scooter India (HMSI)",
  meta: "July 2026 (1 Month)  •   Gurugram, India",
  link: "https://www.honda2wheelersindia.com/",
  bullets: [
    "Developed a Call Analysis Tool dashboard in Python to monitor key performance indicators (KPIs) and track IT service management (ITSM) requests.",
    "Supported the IT infrastructure team by analyzing system ticket logs, troubleshooting hardware/software incidents, and ensuring minimal downtime.",
    "Standardized operational IT workflows and assisted in maintaining data security compliance protocols across internal databases."
  ],
  tech: ["Python", "Dash", "Data Analytics", "ITSM Workflows"]
};

export const PROJECTS = [
  {
    id: "sprout",
    cartridge: "CART #01",
    genre: "FINANCE APP",
    cartColor: "cart-green",
    btnColor: "pixel-btn-green",
    icon: "/project-sprout.png",
    title: "Sprout",
    description:
      "Built a responsive monthly budget and expense-tracking app using vanilla JavaScript for dynamic DOM manipulation, custom layouts, and spending habit visualizations.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/Ishika-bit16/Sprout"
  },
  {
    id: "quadshot",
    cartridge: "CART #02",
    genre: "CANVAS APP",
    cartColor: "cart-red",
    btnColor: "pixel-btn-red",
    icon: "/project-quadshot.png",
    title: "Quadshot Photobooth",
    description:
      "Developed a lightweight browser-based photobooth featuring real-time photo capture with HTML5 Canvas, custom CSS keyframe animations, and responsive controls.",
    tech: ["JavaScript", "HTML5 Canvas", "CSS3"],
    github: "https://github.com/Ishika-bit16/Quadshot_photobooth"
  },
  {
    id: "flappy",
    cartridge: "CART #03",
    genre: "ARCADE GAME",
    cartColor: "cart-yellow",
    btnColor: "pixel-btn-yellow",
    icon: "/project-flappy.png",
    title: "Flappy Bird",
    description:
      "Created a classic 2D arcade Flappy Bird recreation featuring gravity physics, obstacle collision detection, and real-time score tracking.",
    tech: ["2D Arcade", "Game Loop"],
    github: "https://github.com/Ishika-bit16/Flappy_bird"
  }
];

export const SKILL_CATEGORIES = [
  { id: "all", label: "ALL ITEMS" },
  { id: "frontend", label: "FRONTEND" },
  { id: "backend", label: "CODE & DATA" },
  { id: "design", label: "DESIGN & TOOLS" }
];

export const SKILLS = [
  { name: "JavaScript (ES6+)", level: 9, category: "frontend" },
  { name: "HTML5 & CSS3", level: 9, category: "frontend" },
  { name: "React.js & JSX", level: 8, category: "frontend" },
  { name: "HTML5 Canvas", level: 8, category: "frontend" },

  { name: "Python", level: 8, category: "backend" },
  { name: "Dash & Data Analytics", level: 8, category: "backend" },
  { name: "REST APIs", level: 8, category: "backend" },
  { name: "C++ & DSA", level: 7, category: "backend" },

  { name: "Figma", level: 9, category: "design" },
  { name: "Wireframing & Prototyping", level: 9, category: "design" },
  { name: "Git & GitHub", level: 8, category: "design" }
];

export const CONTACT = {
  headline: "WANT TO CONTACT ME?",
  description:
    "I'm a B.Tech Computer Science student (2024–2028) open to internships, frontend/IT projects, hackathons, and tech collaborations. Reach out anytime using any option below!",
  statusTags: ["B.Tech CS Student", "Open for Internships", "Remote / Gurugram"],
  email: "ishikasogra@gmail.com",
  phoneDisplay: "+91 70146 50891",
  phoneHref: "tel:+917014650891"
};
