export const SITE_URL = "https://osamasharaf.dev";

export const PROFILE = {
  name: "Osama Sharaf",
  first: "Osama",
  legalName: "Osama Abdulhalim Sharaf",
  arabicName: "أسامة شرف",
  role: "Full-Stack Engineer",
  titles: ["Full Stack Developer", "Web Developer", "Frontend Developer"],
  location: "Riyadh, Saudi Arabia",
  relocation: "Open to relocation worldwide",
  email: "osamaabdulhalimsharaf@gmail.com",
  phone: "+966 50 811 7086",
  phoneRaw: "+966508117086",
  linkedin: "https://linkedin.com/in/osama-sharaf-dev",
  github: "https://github.com/osamasharaf-dev",
  whatsapp: "https://wa.me/966508117086?text=" + encodeURIComponent("Hello, I'd like to inquire about a project."),
  cv: "/resume/OsamaSharaf.pdf",
  photo: { src: "/images/osama.webp", width: 1000, height: 1111 },
  intro: "I design and build fast, polished websites and web apps, from the first sketch to launch day.",
  statement: "I turn ideas into fast, beautiful products people love to use.",
  summary:
    "Full Stack Developer (Full-Stack Engineer) who builds and runs production web platforms end to end, from database design and backend APIs to frontend delivery, deployment, and ongoing support. Built the e-commerce store, company website, and Admin Dashboard of a Riyadh trading company from scratch, and delivered 10+ production projects including ordering platforms, internal business systems, and a booking and auction platform. Works with React, Next.js, TypeScript, Node.js, Laravel (PHP), MySQL, and PostgreSQL, with a focus on authentication, role-based access control, order and workflow management, web performance (95+ PageSpeed), and technical SEO.",
  stats: [{ value: "15+", label: "Happy clients" }],
  short: "Full-Stack Engineer in Riyadh building websites, systems and web apps with React, Next.js, Laravel, NestJS and Node.js.",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional working" },
  ],
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/how-i-work", label: "How I Work" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

export const EXPERIENCE = [
  {
    start: "Jun 2026",
    end: "Present",
    role: "Full-Stack Engineer",
    org: "Digital Codes For Trading",
    place: "Riyadh · On-site",
    points: [
      "Built the company’s digital channels from scratch to launch as the sole engineer: corporate website (digital-codes.co), Milestone brand portfolio (milestone.channel), and Milestone e-commerce platform (milestone.website), using Next.js, React, TypeScript, and Tailwind CSS.",
      "Developed the Milestone store with 250+ products across 9 categories, product detail pages, and a complete online ordering flow.",
      "Implemented customer authentication and account management: registration, sign-in, account verification, and order history.",
      "Built a centralized Admin Dashboard to manage products, categories, content, users, and orders, with order status tracking and sales statistics.",
      "Achieved 100/100 SEO and 95+ Performance scores in Google PageSpeed Insights across all platforms through technical SEO, GEO/AEO, and performance optimization.",
      "Own deployment, hosting, domains, monitoring, and ongoing production support.",
    ],
  },
  {
    start: "2024",
    end: "2026",
    role: "Full-Stack Engineer",
    org: "Web & Software Development",
    place: "Remote · Project-based",
    points: [
      "Delivered 10+ production web and software projects from requirements and planning through architecture, development, testing, and deployment.",
      "Developed restaurant ordering platforms and Admin Dashboards with authentication, order management, and REST APIs built with Node.js and Laravel (PHP) on MySQL and PostgreSQL.",
      "Built React, Next.js, and TypeScript frontends with 90+ Lighthouse scores, and cut page load times by 30% through asset optimization, caching, and code splitting.",
      "Reduced feature delivery time by 25% using AI-assisted development while maintaining code quality.",
    ],
  },
];

export const COMPETENCIES = [
  "Full Stack Development",
  "Full-Stack Web Development",
  "Backend & RESTful API Development",
  "Database Design (MySQL, PostgreSQL)",
  "E-Commerce Development",
  "Admin Dashboards & Internal Business Systems",
  "Authentication & Role-Based Access Control (RBAC)",
  "Order & Workflow Management",
  "Frontend Engineering",
  "Web Performance & Core Web Vitals",
  "Technical SEO",
  "Deployment & Production Support",
  "Clean Architecture",
  "AI-Assisted Development"
];

export const EDUCATION = {
  degree: "Bachelor of Information Technology",
  field: "Software Engineering",
  school: "University of Kalamoon",
  type: "Bachelor's degree",
  certificate: { src: "/images/certificate.webp", width: 854, height: 561 },
};

export const WORK_SKILLS = [
  { key: "time", title: "Time management", text: "Clear milestones, honest estimates and delivery on the agreed date." },
  { key: "team", title: "Teamwork", text: "At home in mixed teams of designers, developers and product owners." },
  { key: "talk", title: "Clear communication", text: "Regular updates in plain language, in Arabic or English." },
  { key: "solve", title: "Problem solving", text: "Break hard problems down, measure, and fix the root cause." },
  { key: "detail", title: "Attention to detail", text: "Polish, accessibility and performance on every single screen." },
  { key: "client", title: "Client focus", text: "I listen first, then build what moves the business forward." },
] as const;

export const BUDGETS = [
  { id: "unsure", name: "Not sure yet", color: "#7C8597" },
  { id: "under10k", name: "Under 10,000 SAR", color: "#C98A55" },
  { id: "10to15k", name: "10,000 – 15,000 SAR", color: "#A9B2BF" },
  { id: "over15k", name: "More than 15,000 SAR", color: "#E2B13C" },
];
