"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { developerProfile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { originFrom, useOpen, type OpenableId } from "./OpenProvider";

const sections = [
  ...featuredProjects.map((p) => ({
    id: p.id,
    n: p.indexNumber,
    label: p.title,
    openable: true as const,
  })),
  { id: "archive", n: "A", label: "Archive", openable: false as const },
  { id: "about", n: "B", label: "About", openable: false as const },
  { id: "contact", n: "@", label: "Contact", openable: false as const },
];

const ALL_IDS = ["hero", ...sections.map((s) => s.id)];

/** Tracks which homepage section currently crosses the 45% viewport line. */
function useHere() {
  const [here, setHere] = useState("hero");
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      const anchor = window.location.hash.slice(1);
      let best = "hero";
      let bestTop = -Infinity;
      for (const id of ALL_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = Math.round(el.getBoundingClientRect().top);
        // The two Echo projects share a top edge on desktop.
        if (top <= line && (top > bestTop || (top === bestTop && id === anchor))) {
          best = id;
          bestTop = top;
        }
      }
      setHere(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);
  return here;
}

export function Nav() {
  const here = useHere();
  const { allOpen, setAll, isOpen, openCount } = useOpen();
  const dialog = useRef<HTMLDialogElement>(null);
  const railIndex = sections.findIndex((s) => s.id === here);
  const current = sections.find((s) => s.id === here) ?? {
    id: "hero",
    n: "00",
    label: "Overview",
    openable: true as const,
  };

  return (
    <>
      {/* Desktop (>=1024px): right index rail */}
      <nav className="rail" aria-label="Project index">
        <button
          type="button"
          className="rail__switch"
          data-on={allOpen}
          aria-label={allOpen ? "Close every project" : "Open every project up"}
          title={allOpen ? "Close every project" : "Open every project up"}
          onClick={(e) => setAll(!allOpen, originFrom(e.currentTarget))}
        >
          <span className="d" aria-hidden="true" />
        </button>
        <span className="rail__count" aria-live="polite">
          {openCount}/8
          <span className="sr-only"> sections opened</span>
        </span>
        <div className="rail__wrap">
          <ol className="rail__list">
            {sections.map((s) => (
              <li
                key={s.id}
                className="rail__item"
                data-opened={s.openable ? isOpen(s.id as OpenableId) : false}
              >
                <a
                  href={`#${s.id}`}
                  aria-current={here === s.id ? "true" : undefined}
                >
                  <span className="ring" aria-hidden="true" />
                  <span aria-hidden="true">{s.n}</span>
                  <span className="tip" aria-hidden="true">
                    {s.label}
                  </span>
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <span
            className="rail__here"
            aria-hidden="true"
            style={{
              transform: `translateY(${railIndex < 0 ? -40 : railIndex * 36 + 15}px)`,
              opacity: railIndex < 0 ? 0 : 1,
            }}
          />
        </div>
      </nav>

      {/* Mobile / tablet (<1024px): ergonomic dock + full Index sheet */}
      <nav className="dock" aria-label="Project index">
        <button
          type="button"
          className="dock__switch"
          data-on={allOpen}
          onClick={(e) => setAll(!allOpen, originFrom(e.currentTarget))}
        >
          <span className="d" aria-hidden="true" />
          <span className="lbl">{allOpen ? "Close all" : "Open all"}</span>
          <span className="sr-only">
            {allOpen ? " — close every project" : " — open every project up"}
          </span>
        </button>

        <button
          type="button"
          className="dock__current"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <span className="n">{current.n}</span>
          <span className="t">{current.label}</span>
          <span className="c">{openCount}/8</span>
          <span className="sr-only">Open index sheet</span>
        </button>

        <button
          type="button"
          className="dock__menu"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          Index
        </button>
      </nav>

      <dialog
        ref={dialog}
        className="sheet"
        aria-labelledby="sheet-title"
        onClick={(e) => {
          if (e.target === dialog.current) {
            dialog.current?.close();
          }
        }}
      >
        <div className="sheet__inner">
          <div className="sheet__head">
            <p id="sheet-title" className="mono" style={{ margin: 0 }}>
              {developerProfile.brand}. — index ({openCount}/8 open)
            </p>
            <button
              type="button"
              className="sheet__close"
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
          </div>
          <ol>
            {sections.map((s) => (
              <li
                key={s.id}
                data-opened={s.openable ? isOpen(s.id as OpenableId) : undefined}
              >
                <a
                  href={`#${s.id}`}
                  aria-current={here === s.id ? "true" : undefined}
                  onClick={() => dialog.current?.close()}
                >
                  <span className="rowl">
                    <span className="mono">{s.n}</span>
                    <span>{s.label}</span>
                  </span>
                  {s.openable ? (
                    <span className="state" aria-hidden="true" />
                  ) : null}
                </a>
              </li>
            ))}
          </ol>
          <div className="sheet__routes">
            {developerProfile.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => dialog.current?.close()}
              >
                {item.label} page →
              </Link>
            ))}
          </div>
          <div className="sheet__links">
            <a
              href={developerProfile.github.href}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href={developerProfile.linkedin.href}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href={developerProfile.resumeSlot.requestHref}
              title={developerProfile.resumeSlot.status}
            >
              {developerProfile.resumeSlot.label} (request) ↗
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
