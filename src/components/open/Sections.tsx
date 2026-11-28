"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteCopy } from "@/content/copy";
import { developerProfile } from "@/content/profile";
import {
  archiveFilterCategories,
  archiveProjects,
  evidenceLegend,
} from "@/content/projects";
import type { ArchiveFilterCategory, Evidence } from "@/types/project";
import { EvidenceMark } from "./parts";

export function Archive({ showAllLink = true }: { showAllLink?: boolean }) {
  const [g, setG] = useState<ArchiveFilterCategory>("All");
  const list =
    g === "All"
      ? archiveProjects
      : archiveProjects.filter((a) => a.archiveFilter === g);

  return (
    <section id="archive" className="archive" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="archive__head">
          <h2 id="archive-title">{siteCopy.archiveSection.heading}</h2>
          <p>{siteCopy.archiveSection.intro}</p>
        </div>
        <div className="filters" role="group" aria-label="Filter the archive">
          {archiveFilterCategories.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={g === x}
              onClick={() => setG(x)}
            >
              {x}
              <span className="c">
                {x === "All"
                  ? archiveProjects.length
                  : archiveProjects.filter((a) => a.archiveFilter === x).length}
              </span>
            </button>
          ))}
        </div>
        <ul className="ledger">
          {list.map((a) => {
            const href = a.demoUrl ?? a.repositoryUrl;
            const inner = (
              <>
                <span className="mono" aria-hidden="true">
                  {evidenceLegend[a.evidence].glyph}
                </span>
                <span className="t">
                  {a.title}
                  <span className="sr-only">
                    {" "}
                    — {evidenceLegend[a.evidence].label}
                  </span>
                </span>
                <span className="l">{a.pitch}</span>
                <span className="s mono">{a.statusDetail}</span>
                <span className="y mono">{a.year}</span>
                <span className="go" aria-hidden="true">
                  {href ? "↗" : "—"}
                </span>
              </>
            );
            return (
              <li key={a.id}>
                {href ? (
                  <a
                    className="row"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {inner}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="row">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="ledger__foot mono">
          <p className="ledger__count" role="status" style={{ margin: 0 }}>
            Showing {list.length} of {archiveProjects.length} · {g}
          </p>
          {showAllLink ? (
            <Link className="text-link" href="/archive">
              {siteCopy.archiveSection.viewArchiveLink}{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { about } = developerProfile;
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about__grid">
          <div className="about__intro">
            <p className="mono" style={{ margin: "0 0 18px", color: "var(--color-mute)" }}>
              About
            </p>
            <h2 id="about-title" className="about__hello">
              {about.hello}
            </h2>
            <p className="about__body">{about.body}</p>
          </div>
          <dl className="about__facts">
            {about.facts.map((f) => (
              <div key={f.k}>
                <dt className="mono">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="method">
          <p className="mono" style={{ margin: 0, color: "var(--color-mute)" }}>
            {siteCopy.aboutSection.methodologyLabel}
          </p>
          <ol className="method__track">
            {about.method.map((m) => (
              <li key={m.k}>
                <b>{m.k}</b>
                <span>{m.v}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (copyStatus !== "copied") return;
    const timer = setTimeout(() => setCopyStatus("idle"), 2400);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const copy = async () => {
    setCopyStatus("idle");
    try {
      await navigator.clipboard.writeText(developerProfile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p
          className="mono"
          style={{ margin: "0 0 22px", color: "var(--color-chalk-mute)" }}
        >
          Contact
        </p>
        <h2 id="contact-title">
          Have something <em>worth building?</em>
        </h2>
        <div className="contact__grid">
          <div className="contact__mail">
            <a className="mail" href={`mailto:${developerProfile.email}`}>
              {developerProfile.email}
            </a>
            <div className="contact__row">
              <button type="button" className="copy-btn" onClick={copy}>
                {copyStatus === "copied" ? "Copied ✓" : "Copy email"}
              </button>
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
              <span className="sr-only" role="status">
                {copyStatus === "copied" ? "Email address copied" : ""}
              </span>
            </div>
            <div role="status">
              {copyStatus === "failed" && (
                <p>Copy failed. You can select and copy the email address above.</p>
              )}
            </div>
          </div>
          <p className="contact__note">{developerProfile.availability}</p>
        </div>

        <div className="foot">
          <a className="brand" href="#main">
            {developerProfile.brand}
            <span className="brand__dot" aria-hidden="true" />
            <span className="sr-only">. Back to top</span>
          </a>
          <ul className="foot__legend mono" aria-label="Evidence marks">
            {(Object.keys(evidenceLegend) as Evidence[]).map((k) => (
              <li key={k}>
                <EvidenceMark e={k} />
              </li>
            ))}
            <li>
              <span aria-hidden="true">{siteCopy.contactSection.footerDotLegend}</span>
            </li>
          </ul>
          <p className="foot__end mono" style={{ margin: 0 }}>
            © {developerProfile.year} {developerProfile.name}
            <br />
            {developerProfile.codename}
          </p>
        </div>
      </div>
    </footer>
  );
}
