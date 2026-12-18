import Link from "next/link";
import { notFound } from "next/navigation";
import { projectCategories } from "../data";
import { caseStudies } from "../caseStudies";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, MSME_NUMBER, START_PROJECT_LINK } from "../../_marketing/contact.js";
import SiteSidebar from "../../components/Sidebar";
import { getSignedInContext } from "../../../lib/auth/guards.js";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return projectCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = projectCategories.find((item) => item.slug === slug);
  return {
    title: category ? `${category.label} Projects — 8bitbrains` : "Projects — 8bitbrains",
    description: "Case studies and selected app, website and brand projects by 8bitbrains.",
  };
}

export default async function ProjectCategoryPage({ params }) {
  const { category: slug } = await params;
  const context = await getSignedInContext();
  const account = context ? {
    role: context.profile.role,
    fullName: context.profile.full_name,
    email: context.user.email,
  } : null;
  const category = projectCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <div className="projects-page">
      <SiteSidebar activeSection="projects" categorySlug={category.slug} account={account} />
      <main className="projects-content">
        <div className="projects-content__inner">
          <nav className="projects-tabs" aria-label="Project categories">
            {projectCategories.map((item) => (
              <Link
                key={item.slug}
                className={`projects-tab${item.slug === category.slug ? " is-active" : ""}`}
                href={`/projects/${item.slug}`}
                aria-current={item.slug === category.slug ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {category.slug === "case-studies" ? (
            <section className="case-studies" aria-label="Case studies">
              <header className="case-studies__intro">
                <h1>Case studies</h1>
                <p>Websites, iOS and Android apps and management systems we designed, built and handed over.</p>
              </header>
              {caseStudies.map((study, index) => (
                <article className="case-study" key={study.id}>
                  <div className={`case-study__cover case-study__cover--${study.cover.tone}`}>
                    <img
                      src={study.cover.src}
                      alt={study.cover.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                  <div className="case-study__body">
                    <p className="case-study__meta">
                      {study.sector}
                      {study.year ? ` · ${study.year}` : ""}
                    </p>
                    <h2 className="case-study__title">{study.title}</h2>
                    <ul className="case-study__platforms" aria-label="Platforms">
                      {study.platforms.map((platform) => <li key={platform}>{platform}</li>)}
                    </ul>
                    <p className="case-study__summary">{study.summary}</p>
                    {study.award && (
                      <a className="case-study__award" href={study.award.photo} target="_blank" rel="noreferrer">
                        <img src={study.award.photo} alt={study.award.photoAlt} loading="lazy" />
                        <span>
                          <strong>{study.award.title}</strong>
                          <span>{study.award.detail}</span>
                        </span>
                      </a>
                    )}
                    {study.highlights.length > 0 && (
                      <ul className="case-study__highlights">
                        {study.highlights.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                    {study.note && <p className="case-study__note">{study.note}</p>}
                    <div className="case-study__links">
                      {study.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </section>
          ) : (
          <section className="projects-gallery" aria-label={`${category.label} portfolio`}>
            {category.projects.map((project, index) => {
              const image = (
                <img
                  className="project-card__image"
                  src={project.src}
                  alt={project.label}
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              );

              return project.href ? (
                <a
                  className={`project-card project-card--link${category.slug === "websites" && index === 0 ? " project-card--first" : ""}`}
                  href={project.href}
                  key={project.id}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.label} in a new tab`}
                >
                  {image}
                </a>
              ) : (
                <figure className="project-card" key={project.id}>
                  {image}
                </figure>
              );
            })}
          </section>
          )}

          <footer className="projects-footer">
            <div className="projects-footer__cta">
              <span>Let's create something</span>
              <strong>big together :)</strong>
            </div>
            <div className="projects-footer__actions">
              <a href={START_PROJECT_LINK} target="_blank" rel="noreferrer">Start Project on WhatsApp <span>↗</span></a>
              <a href={CONTACT_PHONE_TEL}>Call {CONTACT_PHONE_DISPLAY} <span>↗</span></a>
            </div>
            <div className="projects-footer__bottom">
              <span>© 2026 8bitbrains | All rights reserved{MSME_NUMBER ? ` | MSME (Udyam) registered: ${MSME_NUMBER}` : ""}</span>
              <a href="https://x.com/8bitbrains" target="_blank" rel="noreferrer">Follow on X ↗</a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
