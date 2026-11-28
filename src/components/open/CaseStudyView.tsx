import Link from "next/link";
import type { CaseStudyData } from "@/content/case-studies";
import { siteCopy } from "@/content/copy";
import type { PortfolioProject } from "@/types/project";
import { EvidenceMark, Shot } from "./parts";
import { Contact } from "./Sections";
import { SubpageHeader } from "./SubpageHeader";

export function CaseStudyView({
  project,
  study,
  prevProject,
  nextProject,
}: {
  project: PortfolioProject;
  study: CaseStudyData;
  prevProject?: PortfolioProject;
  nextProject?: PortfolioProject;
}) {
  const c = siteCopy.caseStudyPage;
  const allPortrait =
    Boolean(study.screenshots?.length) &&
    study.screenshots!.every((s) => s.aspect === "portrait");

  return (
    <div className="subpage">
      <a className="skip" href="#main">
        Skip to case study
      </a>

      <section
        className={`cs-hero theme-${study.theme}`}
        aria-labelledby="case-title"
      >
        <div className="wrap">
          <SubpageHeader currentPath="/work" />

          <div className="cs-crumb mono">
            <Link className="text-link" href="/work">
              ← {c.allFeatured}
            </Link>
            <Link className="text-link" href={`/#${project.id}`}>
              {c.exploreOnHome}{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <p className="cs-meta mono">
            <span>{project.indexNumber}</span>
            <EvidenceMark e={project.evidence} />
            <span>{project.category}</span>
            <span>· {study.timeline}</span>
          </p>

          <h1 id="case-title" className="cs-title">
            {project.title}
          </h1>
          <p className="cs-hook">{project.hook}</p>

          <div className="cs-hero__grid">
            <div className="cs-hero__main">
              <p style={{ margin: 0, maxWidth: "56ch", fontSize: "1.0625rem", color: "var(--i2)" }}>
                {project.description}
              </p>

              {project.externalLinks.length ? (
                <div className="p-links" style={{ marginTop: 22 }}>
                  {project.externalLinks.map((link) => (
                    <a
                      key={link.url}
                      className="text-link"
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}{" "}
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              ) : null}

              {study.confidentialityNotice ? (
                <p className="cs-notice" role="note">
                  <strong>Confidentiality notice:</strong>{" "}
                  {study.confidentialityNotice}
                </p>
              ) : null}

              {study.pendingNotice ? (
                <p className="cs-notice" role="note">
                  <strong>Record status:</strong> {study.pendingNotice}
                </p>
              ) : null}
            </div>

            <aside className="cs-hero__aside">
              <dl className="cs-dl">
                <div>
                  <dt className="mono">Status</dt>
                  <dd>{project.statusDetail}</dd>
                </div>
                <div>
                  <dt className="mono">Role</dt>
                  <dd>{study.roleDetail}</dd>
                </div>
                {study.collaborators ? (
                  <div>
                    <dt className="mono">Collaboration</dt>
                    <dd>{study.collaborators}</dd>
                  </div>
                ) : null}
                {study.aiAttribution ? (
                  <div>
                    <dt className="mono">AI assistance disclosure</dt>
                    <dd>{study.aiAttribution}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="mono">Technologies</dt>
                  <dd>
                    <ul
                      className="stack mono"
                      aria-label="Technologies used"
                      style={{ marginTop: 6 }}
                    >
                      {project.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <main id="main">
        {/* 1 & 2. Overview + Why I Built It */}
        <section className="cs-section">
          <div className="wrap cs-grid2">
            <div className="cs-col-left cs-prose">
              <h2 className="cs-h2">{c.overviewHeading}</h2>
              {study.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="cs-col-right cs-prose">
              <h2 className="cs-h2">{c.whyBuiltHeading}</h2>
              {study.whyBuilt.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. What I Built */}
        <section className="cs-section">
          <div className="wrap">
            <h2 className="cs-h2">{c.whatBuiltHeading}</h2>
            <div className="cs-cards">
              {study.whatBuilt.map((item) => (
                <article key={item.title} className="cs-card">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How It Works + Technical Diagram */}
        <section className="cs-section">
          <div className="wrap">
            <h2 className="cs-h2">{c.howItWorksHeading}</h2>
            <div className="cs-prose">
              {study.howItWorks.summary.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {study.howItWorks.diagram ? (
              <div className="cs-diagram">
                <p className="mono" style={{ margin: 0, color: "var(--color-mute)" }}>
                  {study.howItWorks.diagram.label}
                </p>
                <div className="cs-diagram__nodes">
                  {study.howItWorks.diagram.nodes.map((node, idx) => (
                    <div key={node.label} className="cs-node">
                      <span
                        className="mono"
                        style={{
                          fontSize: "0.7rem",
                          color: "var(--color-cobalt)",
                          display: "block",
                          marginBottom: 4,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <strong>{node.label}</strong>
                      <span>{node.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <ol className="cs-steps">
              {study.howItWorks.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="mono" style={{ color: "var(--color-mute)" }}>
                    0{i + 1}
                  </span>
                  <b>{step.title}</b>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Technical Challenges (optional) */}
        {study.challenges?.length ? (
          <section className="cs-section">
            <div className="wrap">
              <h2 className="cs-h2">{c.challengesHeading}</h2>
              <div className="cs-cards">
                {study.challenges.map((ch) => (
                  <article key={ch.title} className="cs-card">
                    <h3>{ch.title}</h3>
                    <p style={{ marginBottom: 10 }}>
                      <strong>Challenge:</strong> {ch.problem}
                    </p>
                    <p>
                      <strong>How I handled it:</strong> {ch.resolution}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 6. Testing & Validation (optional) */}
        {study.testing ? (
          <section className="cs-section">
            <div className="wrap">
              <h2 className="cs-h2">{c.testingHeading}</h2>
              <p className="mono" style={{ margin: "0 0 8px", color: "var(--color-mute)" }}>
                {study.testing.dateLabel}
              </p>
              <p style={{ margin: 0, maxWidth: "65ch", color: "var(--color-ink-2)" }}>
                {study.testing.scopeCaveat}
              </p>

              <div className="cs-stats">
                {study.testing.stats.map((st) => (
                  <div key={st.label} className="cs-stat">
                    <span className="cs-stat__num">{st.metric}</span>
                    <span className="cs-stat__label">{st.label}</span>
                    <span className="cs-stat__note">{st.note}</span>
                  </div>
                ))}
              </div>

              {study.testing.notes.length ? (
                <ul className="facts-list" style={{ marginTop: 18 }}>
                  {study.testing.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* 7. Screenshots & Media (optional) */}
        {study.screenshots?.length || study.video ? (
          <section className="cs-section">
            <div className="wrap">
              <h2 className="cs-h2">{c.mediaHeading}</h2>

              {study.screenshots?.length ? (
                <div
                  className={`cs-gallery${allPortrait ? " cs-gallery--portrait" : ""}`}
                >
                  {study.screenshots.map((s) => (
                    <figure key={s.src} className="cs-figure">
                      <Shot
                        src={s.src}
                        alt={s.alt}
                        width={s.width}
                        height={s.height}
                        label={s.tag}
                        crop={
                          s.src.includes("comparison")
                            ? { x: 0, y: 0, w: s.width, h: 1650 }
                            : undefined
                        }
                        sizes={
                          allPortrait
                            ? "(min-width: 1024px) 22vw, 46vw"
                            : "(min-width: 1024px) 44vw, 100vw"
                        }
                      />
                      <figcaption>{s.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}

              {study.video ? (
                <div className="cs-video-box">
                  <video
                    controls
                    preload="none"
                    playsInline
                    poster={study.video.poster}
                    aria-label={study.video.title}
                  >
                    <source src={study.video.src} type="video/mp4" />
                    <track kind="captions" src={study.video.captions} srcLang="en" label="English" />
                  </video>
                  <div>
                    <p className="mono" style={{ margin: 0, color: "var(--color-mute)" }}>
                      Trailer · {study.video.durationLabel} · User-initiated playback
                    </p>
                    <h3 style={{ margin: "8px 0 10px", fontSize: "1.25rem" }}>
                      {study.video.title}
                    </h3>
                    <p style={{ margin: 0, color: "var(--color-ink-2)" }}>
                      {study.video.caption}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* 8. Limitations */}
        <section className="cs-section">
          <div className="wrap">
            <div className="boundary" style={{ marginTop: 0 }}>
              <strong>{c.limitationsHeading}</strong>
              <ul className="facts-list" style={{ marginTop: 8 }}>
                {study.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. Prev / Next Navigation */}
        <nav className="wrap cs-pager mono" aria-label="Case study navigation">
          {prevProject ? (
            <Link className="text-link" href={`/work/${prevProject.slug}`}>
              ← {c.previousCase}: {prevProject.indexNumber} {prevProject.title}
            </Link>
          ) : (
            <Link className="text-link" href="/work">
              ← {c.allFeatured}
            </Link>
          )}
          {nextProject ? (
            <Link className="text-link" href={`/work/${nextProject.slug}`}>
              {c.nextCase}: {nextProject.indexNumber} {nextProject.title}{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ) : (
            <Link className="text-link" href="/work">
              {c.allFeatured}{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}
        </nav>
      </main>

      <Contact />
    </div>
  );
}
