import { pageMetadata } from "@/content/metadata";
import Link from "next/link";
import { About, Contact } from "@/components/open/Sections";
import { SubpageHeader } from "@/components/open/SubpageHeader";
import { siteCopy } from "@/content/copy";
import { developerProfile } from "@/content/profile";

export const metadata = pageMetadata(
  "/about",
  "About",
  developerProfile.about.body,
);

export default function AboutPage() {
  return (
    <div className="subpage">
      <a className="skip" href="#main">
        Skip to about section
      </a>
      <div className="wrap">
        <SubpageHeader currentPath="/about" />
      </div>

      <main id="main">
        <section className="subpage__header" aria-labelledby="about-route-title">
          <div className="wrap">
            <p className="mono" style={{ margin: "24px 0 0", color: "var(--color-mute)" }}>
              {siteCopy.aboutPage.eyebrow}
            </p>
            <h1 id="about-route-title" className="subpage__title">
              {developerProfile.name}.
            </h1>
            <p className="subpage__lead">
              {developerProfile.role} · {developerProfile.study} ·{" "}
              {developerProfile.place}.
            </p>
            <div className="p-links" style={{ marginTop: 24 }}>
              <a
                className="text-link"
                href={developerProfile.github.href}
                target="_blank"
                rel="noreferrer"
              >
                GitHub{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="text-link"
                href={developerProfile.linkedin.href}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="text-link"
                href={developerProfile.resumeSlot.requestHref}
                title={developerProfile.resumeSlot.status}
              >
                {developerProfile.resumeSlot.label} (request){" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <Link className="text-link" href="/work">
                {siteCopy.aboutPage.viewFeatured}{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>

        <About />

        <div className="wrap">
          <div className="stub-box">
            <p className="mono" style={{ margin: 0, color: "var(--color-cobalt)" }}>
              {siteCopy.aboutPage.notesTitle}
            </p>
            <p style={{ margin: "12px 0 0", color: "var(--color-ink-2)" }}>
              {siteCopy.aboutPage.notesBody}
            </p>
          </div>
        </div>
      </main>

      <Contact />
    </div>
  );
}
