"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { featuredProjects } from "@/content/projects";
import {
  Inside,
  Pins,
  ProjectHead,
  ProjectSide,
  Shot,
  Tear,
  type Region,
} from "../parts";

const ty = featuredProjects[4];
const de = featuredProjects[5];

/* Measured on tomorrows-you-echo-mechanic.webp (720 x 1280). */
const tyCrop = { x: 0, y: 0, w: 720, h: 1280 };
const tyPins: Region[] = [
  {
    x: 150,
    y: 790,
    w: 86,
    h: 90,
    label: "Your past self (Echo)",
    note: "Replays the exact moves from your previous attempt.",
  },
  {
    x: 18,
    y: 166,
    w: 684,
    h: 26,
    below: true,
    label: "How long an Echo lasts",
    note: "Each Echo lasts for a limited number of turns — here, 3 remain.",
  },
  {
    x: 368,
    y: 1020,
    w: 336,
    h: 54,
    label: "Shared WAIT turns",
    note: "Waiting consumes from a shared turn allowance across your attempts.",
  },
];

const deFrames = [
  {
    key: "hub",
    label: "Hub",
    src: "/projects/daily-echo-hub.jpg",
    alt: "Daily Echo hub: today's experiment #331 “The Forgotten Switch”, a streak row and a practice mode card.",
    pins: [
      {
        x: 80,
        y: 272,
        w: 542,
        h: 300,
        label: "Daily puzzle rotation",
        note: "A fresh chamber unlocks every day at 00:00 UTC.",
      },
      {
        x: 652,
        y: 128,
        w: 548,
        h: 416,
        label: "Three-step tutorial",
        note: "Record, rewind, and pass — the hub teaches the rules before your first run.",
      },
    ] as Region[],
  },
  {
    key: "run",
    label: "Run",
    src: "/projects/daily-echo-midrun.jpg",
    alt: "Daily Echo mid-run: the player, an Echo following a recorded path, a door, an exit rift and a timeline at the bottom.",
    pins: [
      {
        x: 298,
        y: 506,
        w: 86,
        h: 82,
        label: "Recorded Echo path",
        note: "The dashed line shows your previous path replaying alongside your live moves.",
      },
      {
        x: 16,
        y: 732,
        w: 1248,
        h: 52,
        label: "Synchronized timeline",
        note: "Your current run and your recorded Echo move step-for-step on one timeline.",
      },
    ] as Region[],
  },
  {
    key: "verified",
    label: "Verified",
    src: "/projects/daily-echo-verified.jpg",
    alt: "Daily Echo result card “Paradox resolved” with three stars, 17 actions and a spoiler-free share card. Leaderboard values are mock data.",
    pins: [
      {
        x: 430,
        y: 388,
        w: 420,
        h: 40,
        label: "Server-verified score",
        note: "The server checks each completed run before accepting its score. (Rank and streak shown here are mock data.)",
      },
      {
        x: 430,
        y: 438,
        w: 420,
        h: 84,
        label: "Spoiler-free result card",
        note: "Players can share their score and attempt count without spoiling the solution.",
      },
    ] as Region[],
  },
];

function TomorrowsYou() {
  const [t, setT] = useState(100);
  const v = t / 100;
  return (
    <Tear id="tomorrows-you" theme="ty" opens="light">
      <div className="pair__inner">
        <ProjectHead p={ty} />
        <div className="ty-stage">
          <div className="ty-frame">
            <Image
              src="/projects/tomorrows-you-gameplay.webp"
              alt="Tomorrow's You, First Contact, turn 00: the player alone on the grid with no Echo yet."
              fill
              sizes="(min-width: 1024px) 18vw, 45vw"
              style={{ objectFit: "cover" }}
            />
            <Image
              className="later"
              src="/projects/tomorrows-you-echo-mechanic.webp"
              alt={
                v > 0.5
                  ? "Turn 03: a holographic Echo of the previous attempt now moves on the grid."
                  : ""
              }
              fill
              sizes="(min-width: 1024px) 18vw, 45vw"
              style={{ objectFit: "cover", opacity: v }}
            />
            <Pins pins={tyPins} crop={tyCrop} />
          </div>
          <div className="ty-ghost">
            <span className="mono" style={{ color: "var(--a)" }}>
              Actual Android captures · First Contact
            </span>
            <span className="big">
              {v < 0.5
                ? "Turn 00 — just you on the grid."
                : "Turn 03 — your previous attempt is now helping you."}
            </span>
            <span>Drag the slider to compare turns and watch an Echo appear.</span>
          </div>
          <label className="scrub">
            <span className="scrub__row mono">
              <span>Turn 00</span>
              <span>Timeline</span>
              <span>Turn 03</span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              aria-valuetext={
                v < 0.5 ? "Turn 00, no Echo" : "Turn 03, Echo active"
              }
            />
            <span className="sr-only">
              Blend between two real captures of the same level
            </span>
          </label>
        </div>
        <div style={{ marginTop: 28 }}>
          <ProjectSide p={ty} />
        </div>
        <Inside p={ty} pins={tyPins} />
      </div>
    </Tear>
  );
}

function DailyEcho() {
  const [i, setI] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const f = deFrames[i];

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      (i + (e.key === "ArrowRight" ? 1 : deFrames.length - 1)) %
      deFrames.length;
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <Tear id="daily-echo" theme="de" opens="light">
      <div className="pair__inner">
        <ProjectHead p={de} />
        <div className="de-stage">
          <div
            role="tabpanel"
            id="de-panel"
            aria-labelledby={`de-tab-${f.key}`}
          >
            <Shot
              key={f.key}
              src={f.src}
              alt={f.alt}
              width={1280}
              height={800}
              pins={f.pins}
              label="Offline preview · mock scores"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
          <div
            className="de-tabs"
            role="tablist"
            aria-label="Daily Echo screens"
            onKeyDown={onKey}
          >
            {deFrames.map((fr, k) => (
              <button
                key={fr.key}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                id={`de-tab-${fr.key}`}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-controls="de-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => setI(k)}
              >
                {fr.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <ProjectSide p={de} />
        </div>
        <Inside p={de} pins={f.pins} pinsTitle={`Marked on “${f.label}”`} />
      </div>
    </Tear>
  );
}

export function EchoPair() {
  return (
    <div className="pair" style={{ position: "relative" }}>
      <p className="seam mono" aria-hidden="true">
        Two games · two codebases · one idea
      </p>
      <TomorrowsYou />
      <DailyEcho />
    </div>
  );
}
