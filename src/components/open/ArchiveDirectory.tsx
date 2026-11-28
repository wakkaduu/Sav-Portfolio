"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { siteCopy } from "@/content/copy";
import {
  archiveFilterCategories,
  archiveProjects,
  evidenceLegend,
  featuredProjects,
} from "@/content/projects";
import type { ArchiveFilterCategory, PortfolioProject } from "@/types/project";

function mapFeaturedFilter(
  p: PortfolioProject,
): Exclude<ArchiveFilterCategory, "All"> {
  if (p.domain === "Blockchain & Fintech") return "Fintech & Web3";
  if (p.domain === "Systems & Networking") return "Systems & IoT";
  if (p.domain === "Game Development") return "Games";
  return "AI & Web";
}

export function ArchiveDirectory() {
  const [category, setCategory] = useState<ArchiveFilterCategory>("All");
  const [scope, setScope] = useState<"all" | "archive">("all");
  const [query, setQuery] = useState("");

  const pool = useMemo(() => {
    const base =
      scope === "archive"
        ? archiveProjects
        : [...featuredProjects, ...archiveProjects];
    return base.map((p) => ({
      project: p,
      group: p.archiveFilter ?? mapFeaturedFilter(p),
    }));
  }, [scope]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter(({ project, group }) => {
      if (category !== "All" && group !== category) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.pitch.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q)) ||
        project.statusDetail.toLowerCase().includes(q)
      );
    });
  }, [pool, category, query]);

  return (
    <section
      className="archive"
      aria-labelledby="archive-directory-title"
      style={{ borderTop: 0 }}
    >
      <div className="wrap">
        <h2 id="archive-directory-title" className="sr-only">
          Filter and search builds
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px 24px",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className="filters" style={{ margin: 0 }} role="group" aria-label="Archive scope">
            <button
              type="button"
              aria-pressed={scope === "all"}
              onClick={() => setScope("all")}
            >
              {siteCopy.archivePage.scopeAll}
              <span className="c">
                {featuredProjects.length + archiveProjects.length}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={scope === "archive"}
              onClick={() => setScope("archive")}
            >
              {siteCopy.archivePage.scopeOther}
              <span className="c">{archiveProjects.length}</span>
            </button>
          </div>

          <label style={{ display: "block", width: "100%", maxWidth: 380 }}>
            <span className="sr-only">Search projects or stack</span>
            <input
              type="search"
              className="subpage__search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={siteCopy.archivePage.searchPlaceholder}
            />
          </label>
        </div>

        <div
          className="filters"
          style={{ marginTop: 18 }}
          role="group"
          aria-label="Filter by discipline"
        >
          {archiveFilterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
              <span className="c">
                {cat === "All"
                  ? pool.length
                  : pool.filter((item) => item.group === cat).length}
              </span>
            </button>
          ))}
        </div>

        <ul className="ledger">
          {filtered.map(({ project }) => {
            const href = project.featured
              ? `/work/${project.slug}`
              : project.demoUrl ?? project.repositoryUrl;
            const isExternal = !project.featured && Boolean(href);
            const content = (
              <>
                <span className="mono" aria-hidden="true">
                  {evidenceLegend[project.evidence].glyph}
                </span>
                <span className="t">
                  <span
                    className="mono"
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--color-mute)",
                      marginRight: 10,
                    }}
                  >
                    {project.indexNumber}
                  </span>
                  {project.title}
                  <span className="sr-only">
                    {" "}
                    — {evidenceLegend[project.evidence].label}
                  </span>
                </span>
                <span className="l">
                  {project.pitch}
                  <span
                    className="mono"
                    style={{
                      display: "block",
                      fontSize: "0.7rem",
                      color: "var(--color-mute)",
                      marginTop: 4,
                    }}
                  >
                    {project.technologies.join(" · ")}
                  </span>
                </span>
                <span className="s mono">{project.statusDetail}</span>
                <span className="y mono">{project.year}</span>
                <span className="go" aria-hidden="true">
                  {href ? (isExternal ? "↗" : "→") : "—"}
                </span>
              </>
            );

            return (
              <li key={project.id}>
                {project.featured ? (
                  <Link className="row" href={`/work/${project.slug}`}>
                    {content}
                  </Link>
                ) : href ? (
                  <a
                    className="row"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {content}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="row">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <p className="ledger__count mono" role="status">
          Showing {filtered.length} of {pool.length} · {category}
        </p>
      </div>
    </section>
  );
}
