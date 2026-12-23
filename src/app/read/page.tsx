import type { Metadata } from "next";
import Link from "next/link";
import ProjectLinks from "@/components/ProjectLinks";
import ThemeToggle from "@/components/ThemeToggle";
import { achievements, certifications, education, experience, personalInfo, projects, skills } from "@/lib/data";
import "./read.css";

const title = "Ruchit Das — AI Engineer, in plain text";
const description = "Projects, skills and recognition of AI engineer Ruchit Das on one plain, printable page.";
// a page's openGraph replaces the layout's, image included, so the image is named again
const images = [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/read" },
  openGraph: { title, description, url: "/read", type: "website", siteName: "Ruchit Das", images },
  twitter: { card: "summary_large_image", title, description, images },
};

/** Everything on the scroll as one ordinary page: for screen readers, printing, search, no-JS and people in a hurry. */
export default function Read() {
  return (
    <main className="read">
      <nav className="read-bar mono" aria-label="Page">
        <Link href="/">← The painted scroll</Link>
        <ThemeToggle />
      </nav>

      <header>
        <h1>{personalInfo.name}</h1>
        <p className="lead">{personalInfo.role}. {personalInfo.tagline}</p>
        <p>{personalInfo.proof} {personalInfo.openTo}</p>
        <ul className="read-links">
          <li><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></li>
          <li><a href={personalInfo.resume}>Résumé (PDF)</a></li>
          <li><a href={personalInfo.github}>GitHub</a></li>
          <li><a href={personalInfo.linkedin}>LinkedIn</a></li>
          <li><a href={personalInfo.devto}>Dev.to</a></li>
          <li>{personalInfo.location}</li>
        </ul>
      </header>

      <section aria-labelledby="about">
        <h2 id="about">About</h2>
        {personalInfo.about.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        {experience.map((e) => (
          <article key={e.org}>
            <h3>{e.title}, {e.org}</h3>
            <p className="meta">{e.period}</p>
            <ul className="points">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="education">
        <h2 id="education">Education</h2>
        <h3>{education.degree}</h3>
        <p className="meta">{education.school}, {education.place} · {education.period} · {education.grade}</p>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">Projects</h2>
        {projects.map((p) => (
          <article key={p.slug} id={p.slug}>
            <h3>{p.title}</h3>
            <p className="meta">{p.subtitle} · {p.category} · {p.period}</p>
            <p>{p.description}</p>
            {p.metrics && <ul className="points">{p.metrics.map((m) => <li key={m}>{m}</li>)}</ul>}
            <p className="meta">{p.stack.join(", ")}</p>
            <ProjectLinks project={p} />
          </article>
        ))}
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">Skills</h2>
        <dl>
          {Object.entries(skills).map(([name, items]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="recognition">
        <h2 id="recognition">Recognition</h2>
        {achievements.map((a) => (
          <article key={a.title}>
            <h3>{a.title}</h3>
            <p className="meta">{a.org} · {a.year}</p>
            <p>{a.description}</p>
          </article>
        ))}
        <h3>Certifications</h3>
        <ul className="points">
          {certifications.map((c) => <li key={c.name}>{c.name}: {c.detail}</li>)}
        </ul>
      </section>
    </main>
  );
}
