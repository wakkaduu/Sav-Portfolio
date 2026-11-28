"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { siteCopy } from "@/content/copy";
import { developerProfile } from "@/content/profile";
import { evidenceLegend } from "@/content/projects";
import type { Evidence } from "@/types/project";
import { originFrom, useOpen } from "./OpenProvider";
import { Tear } from "./parts";

const tray = [
  {
    href: "#scamstage",
    n: "01 SCAMSTAGE",
    src: "/projects/scamstage-conversation.png",
    alt: "SCAMSTAGE conversation screen with a fictional sender and two discovered clues.",
    pos: "50% 18%",
    ar: 0.8,
  },
  {
    href: "#tomorrows-you",
    n: "05 Tomorrow's You",
    src: "/projects/tomorrows-you-echo-mechanic.webp",
    alt: "Tomorrow's You gameplay on Android: the player and a holographic Echo on a puzzle grid.",
    pos: "50% 54%",
    ar: 0.5625,
  },
  {
    href: "#daily-echo",
    n: "06 Daily Echo",
    src: "/projects/daily-echo-midrun.jpg",
    alt: "Daily Echo puzzle mid-run with an Echo path and a timeline.",
    pos: "50% 42%",
    ar: 1.6,
  },
  {
    href: "#cloudchain",
    n: "07 CloudChain",
    src: "/projects/cloudchain-summit-hero.png",
    alt: "CloudChain Summit website hero with an animated block network illustration.",
    pos: "45% 0%",
    ar: 1.85,
  },
];

export function Hero() {
  const { setAll, allOpen, isOpen } = useOpen();
  const open = isOpen("hero");

  return (
    <Tear id="hero" theme="hero" opens="dark" className="hero">
      <div className="wrap">
        <header className="top">
          <div className="top__bar">
            <a className="brand" href="#main">
              {developerProfile.brand}
              <span className="brand__dot" aria-hidden="true" />
              <span className="sr-only">. — skip to content</span>
            </a>
            <nav aria-label="Primary" className="top__nav">
              {developerProfile.navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="top__meta">
              <span>{siteCopy.hero.portfolioTag} · {developerProfile.year}</span>
              <br />
              <span className="top__links">
                <a
                  href={developerProfile.github.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href={developerProfile.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={developerProfile.resumeSlot.requestHref}
                  title={developerProfile.resumeSlot.status}
                >
                  {developerProfile.resumeSlot.label}
                </a>
              </span>
            </p>
          </div>
        </header>

        {/* Head: one lockup. SAV. holds the left of the grid; the identity
            column hangs from its cap height and lands on its baseline. */}
        <div className="hero__head">
          <p className="hero__kicker mono">
            <strong>{developerProfile.name}</strong> — {developerProfile.role}
          </p>

          <div className="wordmark">
            <span className="wordmark__lockup">
              <h1
                id="hero-title"
                className="wordmark__text"
                style={{ display: "inline", font: "inherit", margin: 0 }}
              >
                {developerProfile.brand}
                <span className="sr-only">
                  . {developerProfile.name}, {developerProfile.role.toLowerCase()}.
                </span>
              </h1>
              <button
                type="button"
                className="stop"
                aria-expanded={allOpen}
                aria-label={
                  allOpen
                    ? "Close every project"
                    : "Open every project up — show how each one works"
                }
                onClick={(e) => setAll(!allOpen, originFrom(e.currentTarget))}
              >
                <span className="stop__pulse" aria-hidden="true" />
              </button>

              <span className="hint" aria-hidden="true">
                <span>
                  {allOpen ? siteCopy.hero.hintOpen : siteCopy.hero.hintClosed}
                </span>
                <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
                  <path
                    d="M7 21V2M1 8l6-6 6 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
            </span>

            {/* Structure state: the two lines the whole head is set on. They run
                through the identity column, showing it shares SAV.'s cap height
                and baseline. */}
            <span className="anat" aria-hidden="true">
              <span className="anat__line anat__line--cap">
                <span className="anat__lab">cap height</span>
              </span>
              <span className="anat__line anat__line--base">
                <span className="anat__lab">
                  baseline · Bricolage Grotesque 800
                </span>
              </span>
            </span>
          </div>

          <div className="hero__copy">
            <p className="statement">
              {developerProfile.statement[0]}{" "}
              <em>{developerProfile.statement[1]}</em>
            </p>
            <p className="hero__disc">{developerProfile.heroIntro}</p>
            <div className="hero__cta">
              <a className="text-link" href="#work">
                {siteCopy.hero.ctaBuilds} <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href={`mailto:${developerProfile.email}`}>
                {siteCopy.hero.ctaEmail}{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact sheet: real screens at their natural proportions. */}
        <div className="hero__tray">
          <ul className="tray" aria-label="Real screens from the work">
            {tray.map((t, index) => (
              <li
                key={t.href}
                style={{ "--ar": t.ar } as CSSProperties}
              >
                <a href={t.href}>
                  <div className="shot">
                    <Image
                      src={t.src}
                      alt={t.alt}
                      fill
                      loading={index < 3 ? "eager" : "lazy"}
                      sizes="(min-width: 768px) 30vw, 33vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: t.pos,
                        position: "absolute",
                      }}
                    />
                  </div>
                  <span className="tray__n">
                    {t.n.slice(0, 2)}
                    <span className="nm">{t.n.slice(2)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="hero__foot">
            <p className="tray__cap mono">
              {open
                ? siteCopy.hero.trayCaptionOpen
                : siteCopy.hero.trayCaptionClosed}
            </p>
            <p className="hero__datum mono">
              <span>{developerProfile.study}</span>
              <span>{developerProfile.place}</span>
            </p>
          </div>
          <ul className="legend" aria-label="How to read this page">
            {(Object.keys(evidenceLegend) as Evidence[]).map((k) => (
              <li key={k}>
                <span aria-hidden="true">{evidenceLegend[k].glyph}</span>
                <span>
                  <b>{evidenceLegend[k].label}.</b> {evidenceLegend[k].long}
                </span>
              </li>
            ))}
            <li>
              <span aria-hidden="true">●</span>
              <span>
                <b>{siteCopy.hero.dotLegendTitle}</b>{" "}
                {siteCopy.hero.dotLegendDetail}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </Tear>
  );
}
