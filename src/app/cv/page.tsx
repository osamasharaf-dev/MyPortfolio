import Link from "next/link";
import PageHero from "@/components/PageHero";
import NextPage from "@/components/NextPage";
import JsonLd from "@/components/JsonLd";
import { Arrow, Down } from "@/components/Icons";
import { COMPETENCIES, EDUCATION, EXPERIENCE, PROFILE, SITE_URL } from "@/data/profile";
import { crumbsLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/cv",
  "CV",
  "The CV of Osama Sharaf (أسامة شرف), Full Stack Developer and Full-Stack Engineer in Riyadh: summary, core competencies, experience, key projects, education and technical skills, with a PDF to download.",
);

const KEY_PROJECTS = [
  { slug: "milestone", name: "Milestone · E-Commerce Platform", note: "Live · milestone.website", text: "The brand's complete e-commerce platform built from scratch: 250+ products, product categories, online ordering, customer accounts and an Admin Dashboard, with 95+ Performance and 100/100 SEO in PageSpeed Insights." },
  { slug: "madar", name: "Employee Requests Management System", note: "Internal system", text: "Laravel (PHP), React and MySQL. An internal system for submitting, reviewing and tracking employee requests, with role-based access control, approval workflows, status tracking and a management dashboard." },
  { slug: "risale", name: "Risale · Real Estate Booking & Auction Platform", note: "In development", text: "PostgreSQL (Supabase). A bilingual Arabic/English platform for sale, rental, daily stays, investment and auctions, with double-booking prevention, server-side auction countdowns and bidding, separate account permissions, OTP verification, email notifications and a private Admin Panel." },
];

const SKILL_GROUPS = [
  { name: "Frontend", items: "React, Next.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Framer Motion, GSAP, Three.js, Responsive Design" },
  { name: "Backend", items: "Node.js, NestJS, Laravel, PHP, RESTful APIs, Authentication, Role-Based Access Control (RBAC), CRUD Operations" },
  { name: "Databases", items: "MySQL, PostgreSQL, SQL, Database Design, Supabase, Firebase" },
  { name: "Performance & SEO", items: "Core Web Vitals (LCP, FCP, CLS), Lighthouse Optimization, Technical SEO, Accessibility" },
  { name: "UI/UX", items: "Figma, Wireframing, Prototyping, Design Systems" },
  { name: "AI-Assisted Development", items: "Prompt Engineering, GitHub Copilot, ChatGPT, Claude, Cursor AI, AI-Powered Debugging" },
  { name: "Tools & Platforms", items: "Git, GitHub, VS Code, Vercel, Netlify, npm, Postman, Agile/Scrum" },
];

const cvLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/cv#page`,
  url: `${SITE_URL}/cv`,
  name: "Osama Sharaf · CV",
  mainEntity: { "@id": `${SITE_URL}/#person` },
  hasPart: { "@type": "DigitalDocument", name: "Osama Sharaf CV (PDF)", encodingFormat: "application/pdf", url: `${SITE_URL}${PROFILE.cv}` },
});

export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd([{ name: "CV", path: "/cv" }])} />
      <JsonLd data={cvLd()} />
      <PageHero crumb="CV" title="Curriculum vitae" lead="Full Stack Developer | Software Engineer. Riyadh, Saudi Arabia, open to relocation.">
        <div className="cv-actions">
          <a className="btn btn-lime" href={PROFILE.cv} download>
            Download PDF <Down />
          </a>
          <Link className="btn btn-line" href="/contact">
            Contact me <Arrow />
          </Link>
        </div>
      </PageHero>

      <section className="sec sec-light cv" aria-label="CV">
        <div className="wrap cv-grid">
          <div className="cv-block">
            <h2 className="cv-h m">Professional summary</h2>
            <p className="cv-p">{PROFILE.summary}</p>
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Core competencies</h2>
            <ul className="core-list">
              {COMPETENCIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Experience</h2>
            {EXPERIENCE.map((e) => (
              <article className="cv-item" key={e.role + e.start}>
                <div className="cv-item-top">
                  <h3 className="d">
                    {e.role} <span data-nosnippet>· {e.org}</span>
                  </h3>
                  <span className="m">
                    {e.start} – {e.end}
                  </span>
                </div>
                <p className="cv-meta m">{e.place}</p>
                <ul className="cv-list">
                  {e.points.map((p) => (
                    <li key={p} data-nosnippet={p.includes("digital-codes.co") ? true : undefined}>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Key projects</h2>
            {KEY_PROJECTS.map((k) => (
              <article className="cv-item" key={k.slug}>
                <div className="cv-item-top">
                  <h3 className="d">
                    <Link href={`/project/${k.slug}`}>{k.name}</Link>
                  </h3>
                  <span className="m">{k.note}</span>
                </div>
                <p className="cv-p">{k.text}</p>
              </article>
            ))}
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Education</h2>
            <p className="cv-p">
              <b>
                {EDUCATION.degree} ({EDUCATION.field})
              </b>{" "}
              · {EDUCATION.school} · 2025
            </p>
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Technical skills</h2>
            <dl className="cv-skills">
              {SKILL_GROUPS.map((g) => (
                <div key={g.name}>
                  <dt className="m">{g.name}</dt>
                  <dd>{g.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cv-block">
            <h2 className="cv-h m">Languages</h2>
            <p className="cv-p">{PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</p>
          </div>
        </div>
      </section>
      <NextPage href="/projects" label="My projects" />
    </>
  );
}
