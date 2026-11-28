import type { CaseStudyData } from "./types";

export const dailyEchoCaseStudy: CaseStudyData = {
  slug: "tomorrows-you-daily-echo",
  theme: "de",
  opens: "light",
  timeline: "Nov 17 – Nov 27, 2026 (Reddit Devvit Web adaptation · Hackathon submission)",
  roleDetail: "Owner & maintainer — puzzle design, TypeScript/Phaser 4 architecture & Hono server verification",
  aiAttribution:
    "The repository README and adaptation disclosures credit Anthropic Claude and Google Antigravity/Gemini as AI coding tools used under my direction and review.",
  overview: [
    "Tomorrow's You: Daily Echo takes the time-loop Echo puzzle rule set and rebuilds it completely from scratch in TypeScript and Phaser 4 for Reddit's Devvit Web platform.",
    "Instead of installing a mobile APK, Reddit users see an inline daily challenge card directly in a post and launch into a compact puzzle chamber rotating every 24 hours at 00:00 UTC. Zero Godot code or Godot assets are reused.",
  ],
  whyBuilt: [
    "Mobile campaigns work well for multi-level progression, whereas Reddit posts thrive on quick shared daily rituals—everyone attempting the exact same chamber on the same day and sharing a spoiler-free score card.",
  ],
  whatBuilt: [
    {
      title: "Inline Devvit splash & adaptive Phaser 4 canvas",
      detail:
        "Loads a lightweight HTML/CSS feed card (splash.ts) first and only mounts the Phaser 4 canvas inside expanded mode, stepping down resolution DPR (2 -> 1.5 -> 1) if median frame time exceeds 25 ms.",
    },
    {
      title: "Shared deterministic core & server replay checks",
      detail:
        "Both client rendering and the Hono backend share src/shared/core/PuzzleSimulation.ts. When you finish a daily puzzle, the server re-simulates your submitted action list before recording stars or Redis leaderboard rank.",
    },
    {
      title: "00:00 UTC daily rotation across 10 Reddit chambers",
      detail:
        "Schedules chambers cleanly on an append-only UTC schedule starting Day 1 (2026-01-01) with v2 difficulty-balanced variants queued safely via future-dated rotation eras.",
    },
    {
      title: "AFTERIMAGE visual style & synthesized Web Audio",
      detail:
        "Color-codes past (cyan hollow rings), now (amber player core), tomorrow (violet exit), open switches (mint), and closing-door warnings (coral), paired with pure Web Audio oscillator sound effects.",
    },
  ],
  howItWorks: {
    summary: [
      "Client scores are never trusted directly. Submissions post only the list of moves (MOVE, WAIT, CREATE_ECHO, RESTART), rate-limited and capped at 500 actions, to be verified cleanly against today's session chamber.",
    ],
    steps: [
      {
        title: "Open today's chamber in Devvit Web",
        detail:
          "Server issues a bound ses_<date>_<uuid> session and checks whether the signed-in Reddit account qualifies for today's ranked leaderboard.",
      },
      {
        title: "Solve using Echoes & door-closing forecasts",
        detail:
          "The chamber highlights 1-turn door closing warnings (coral L badges) alongside synchronized Echo timeline bars.",
      },
      {
        title: "Server replays moves & updates Redis",
        detail:
          "verifyReplay() recomputes exact total actions, Echoes used, and star thresholds inside Redis WATCH/MULTI/EXEC transactions.",
      },
    ],
    diagram: {
      label: "Client-to-Server Replay Verification",
      nodes: [
        { label: "Phaser 4 Client", detail: "Serializes actions[] from PuzzleSimulation" },
        { label: "Hono /api/challenge/submit", detail: "Validates session, payload cap & rate limit" },
        { label: "ReplayVerifier (shared/core)", detail: "Replays every step on server before ranking" },
        { label: "Devvit Redis", detail: "Atomic sorted-set leaderboard & UTC streak update" },
      ],
    },
  },
  challenges: [
    {
      title: "Preventing client-side score tampering in browser games",
      problem:
        "Submitting raw turn counts or star ratings directly from a web canvas invites trivial leaderboard spoofing.",
      resolution:
        "Extracted PuzzleSimulation into shared/core so the Hono backend deterministically replays submitted move arrays against the session's authoritative chamber.",
    },
    {
      title: "Date sensitivity discovered in leaderboard unit tests",
      problem:
        "While auditing the repo on Nov 28, 2026, 12 tests in LeaderboardService.test.ts and LiveRedisQaRunner.test.ts passed on Nov 27 (Day 331) when UTC daily matched reddit_01, but failed on Nov 28 because they omitted an explicit dateString.",
      resolution:
        "Recorded both counts transparently (217 documented passing on Nov 27; 205/217 passing under Nov 28 UTC rollover) rather than editing the upstream repository or hiding the date coupling.",
    },
  ],
  testing: {
    dateLabel: "Unit Suites · Documented Nov 27 & Observed Nov 28, 2026",
    scopeCaveat:
      "Design review screenshots come from the offline preview harness with mock leaderboard data (sample usernames and streaks).",
    stats: [
      {
        metric: "217",
        label: "Total Unit Tests",
        note: "Documented passing in Nov 27 submission docs across 34 suites",
      },
      {
        metric: "205 / 217",
        label: "Observed Nov 28 Run",
        note: "12 LeaderboardService / QA tests expected Nov 27 UTC daily (reddit_01)",
      },
      {
        metric: "2",
        label: "Separate Engine Stack",
        note: "Phaser 4.2.1 + TypeScript 6.0 (distinct from Godot Tomorrow's You)",
      },
    ],
    notes: [
      "Verified live on a showcase subreddit test post on Nov 27, 2026.",
    ],
  },
  screenshots: [
    {
      src: "/projects/daily-echo-hub.jpg",
      alt: "Daily Echo hub screen showing The Forgotten Switch #331 and Practice card in AFTERIMAGE dark style.",
      width: 1280,
      height: 800,
      tag: "Offline preview · mock scores",
      caption: "Daily hub pairing today's scheduled puzzle chamber with the First Contact onboarding track.",
      aspect: "landscape",
    },
    {
      src: "/projects/daily-echo-midrun.jpg",
      alt: "Daily Echo mid-run board with active Echo path, open door, and timeline bar.",
      width: 1280,
      height: 800,
      tag: "Offline preview · mock scores",
      caption: "Mid-run gameplay showing switch-to-door dotted wiring and parallel Echo timeline.",
      aspect: "landscape",
    },
    {
      src: "/projects/daily-echo-forecast.jpg",
      alt: "Daily Echo door-closing forecast state showing coral warning badge as Echo expires.",
      width: 1280,
      height: 800,
      tag: "Offline preview · forecast HUD",
      caption: "One-turn closing forecast warns the player when their Echo is about to step off a switch.",
      aspect: "landscape",
    },
    {
      src: "/projects/daily-echo-verified.jpg",
      alt: "Daily Echo verified result modal showing 3 stars and spoiler-free share card with mock ranking.",
      width: 1280,
      height: 800,
      tag: "Offline preview · mock leaderboard",
      caption: "Server-verified debrief card with mock rank/streak data and spoiler-free score sharing.",
      aspect: "landscape",
    },
  ],
  limitations: [
    "Screenshots here were captured in the offline preview harness using mock leaderboard and streak data.",
    "The Devpost entry documents the successful hackathon submission. The live verification covered the showcase subreddit test post.",
    "Twelve leaderboard/QA unit tests hardcoded Nov 27 UTC level data when audited on Nov 28, 2026.",
  ],
};
