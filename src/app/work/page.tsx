import { pageMetadata } from "@/content/metadata";
import Link from "next/link";
import { SubpageHeader } from "@/components/open/SubpageHeader";
import { Contact } from "@/components/open/Sections";
import { EvidenceMark, Shot } from "@/components/open/parts";
import { OpenProvider } from "@/components/open/OpenProvider";
import { siteCopy } from "@/content/copy";
import { featuredProjects } from "@/content/projects";

export const metadata = pageMetadata(
  "/work",
  siteCopy.workPage.title,
  "A closer look at the software, systems, and experiences Lawrence Savariz has built.",
);

export default function WorkPage() {
  return (
    <OpenProvider>
      <div className="subpage">
        <a className="skip" href="#main">
          Skip to selected work
        </a>
        <div className="wrap">
          <SubpageHeader currentPath="/work" />
        </div>

        <main id="main">
          <section className="subpage__header" aria-labelledby="work-title">
            <div className="wrap">
              <p className="subpage__eyebrow mono">
                {siteCopy.workPage.eyebrow}
              </p>
              <div className="subpage__lockup">
                <h1 id="work-title" className="subpage__title">
                  {siteCopy.workPage.title}
                </h1>
                <p className="subpage__lead">{siteCopy.workPage.lead}</p>
              </div>
            </div>
          </section>

          <section className="wrap" aria-label="Featured projects">
            <ol className="work-index">
              {featuredProjects.map((project) => (
                <li key={project.id} className="work-card">
                  <div className="work-card__info">
                    <p className="p-head__meta mono">
                      <span className="p-head__n">{project.indexNumber}</span>
                      <EvidenceMark e={project.evidence} />
                      <span>{project.roleCompact}</span>
                    </p>
                    <h2 className="work-card__title">{project.title}</h2>
                    <p className="work-card__hook">{project.hook}</p>
                    <p className="p-pitch" style={{ marginTop: 18 }}>
                      {project.pitch}
                    </p>
                    <p className="p-status mono" style={{ marginTop: 12 }}>
                      {project.statusDetail} · {project.year}
                    </p>
                    <ul
                      className="stack mono"
                      aria-label="Technologies"
                      style={{ marginTop: 18 }}
                    >
                      {project.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <div
                      className="p-links"
                      style={{ marginTop: 22 }}
                    >
                      <Link className="text-link" href={`/#${project.id}`}>
                        {siteCopy.workPage.exploreOnHome}{" "}
                        <span className="arrow" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                      <Link className="text-link" href={`/work/${project.slug}`}>
                        {siteCopy.workPage.detailsLink}{" "}
                        <span className="arrow" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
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
                  </div>

                  <div className="work-card__media">
                    {project.thumbnail ? (
                      <Shot
                        src={project.thumbnail.src}
                        alt={project.thumbnail.alt}
                        width={project.thumbnail.width}
                        height={project.thumbnail.height}
                        label={
                          project.evidence === "real"
                            ? siteCopy.workPage.localRecordLabel
                            : siteCopy.workPage.screenshotLabel
                        }
                        sizes="(min-width: 1024px) 44vw, 100vw"
                      />
                    ) : (
                      <div className="stub-box" style={{ marginBlock: 0 }}>
                        <p
                          className="mono"
                          style={{ margin: 0, color: "var(--color-mute)" }}
                        >
                          {siteCopy.workPage.diagramNote}
                        </p>
                        <p style={{ margin: "12px 0 0", color: "var(--color-ink-2)" }}>
                          {project.boundary}
                        </p>
                        <p style={{ margin: "18px 0 0" }}>
                          <Link className="text-link" href={`/#${project.id}`}>
                            {siteCopy.workPage.inspectHome}{" "}
                            <span className="arrow" aria-hidden="true">
                              ↗
                            </span>
                          </Link>
                        </p>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <Contact />
      </div>
    </OpenProvider>
  );
}
