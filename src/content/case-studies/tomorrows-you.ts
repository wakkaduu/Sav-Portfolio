import type { CaseStudyData } from "./types";

export const tomorrowsYouCaseStudy: CaseStudyData = {
  slug: "tomorrows-you",
  theme: "ty",
  opens: "light",
  timeline: "Nov 9 – Nov 13, 2026 (Godot build through Android alpha v0.1.0-alpha.2)",
  roleDetail: "Sole creator — game design, GDScript simulation, GLSL shaders, Android export & QA",
  overview: [
    "Tomorrow's You is a 2D top-down time-loop puzzle game I built in Godot 4.7.2 for Android and desktop. Whenever you finish an attempt and record an Echo, your past self replays every step and wait you made—turning yesterday's trial run into a partner holding switches across the room.",
    "It is currently released as a signed Android public alpha (v0.1.0-alpha.2) alongside a static website and promotional trailer.",
  ],
  whyBuilt: [
    "I wanted to build a turn-based puzzle rule set where cooperation happens purely with recordings of your own decisions, forcing careful planning around turn limits and shared WAIT timing rather than twitch reflexes.",
  ],
  whatBuilt: [
    {
      title: "Echo recording & expiration rules",
      detail:
        "Every MOVE and WAIT commits to an EchoRecording track. Once created, Echoes replay turn-by-turn and automatically expire after their recorded duration ends (turn > steps.size()), stepping off pressure plates at exact turns.",
    },
    {
      title: "AND, OR & SEQUENCE door switches",
      detail:
        "Doors enforce multi-plate rules including ordered SEQUENCE locks that reset if triggered out of order, plus a safety rule preventing doors from crushing the player mid-occupancy.",
    },
    {
      title: "10 campaign levels across 3 sectors & 5 difficulty tiers",
      detail:
        "Levels span Awakening, Synchronization, and Paradox (from Easy to Nightmare, gated by 100% completion of prior tiers), paired with shared WAIT turn pools across attempts.",
    },
    {
      title: "31 narrative logs & offline 3-stage daily hints",
      detail:
        "Includes 12 transmissions, 9 researcher logs, 4 facility records, and 6 timeline entries stored across save schema v3, plus 3 daily hint credits (Observation, Strategy, Solution) with system-clock rollback protection.",
    },
  ],
  howItWorks: {
    summary: [
      "The simulation evaluates door states cleanly before allowing moves into gated tiles at turn + 1. Wall collisions emit feedback without consuming turns or corrupting recorded Echo step timings.",
    ],
    steps: [
      {
        title: "Record path & press Create Echo",
        detail:
          "Your current movement sequence saves up to level echo_limit and restarts you cleanly at spawn while your Echo appears.",
      },
      {
        title: "Coordinate turns & WAIT allowances",
        detail:
          "Use your shared max_wait_actions sparingly so an Echo pauses on switch A long enough for you to cross Door A before the Echo expires.",
      },
      {
        title: "Reach the exit on your live attempt",
        detail:
          "Only the live player can finish a chamber; Echoes act purely as synchronous helpers.",
      },
    ],
    diagram: {
      label: "Turn & Echo Playback Loop",
      nodes: [
        { label: "Attempt 1", detail: "Walk onto Switch 1 & wait → Save EchoRecording" },
        { label: "Turn Sync", detail: "Echo replays steps[t] while player makes new moves" },
        { label: "Door Logic", detail: "Checks AND / OR / SEQUENCE switch occupancy at t + 1" },
        { label: "Expiry Rule", detail: "Echo turns EXPIRED when t > steps.size()" },
      ],
    },
  },
  challenges: [
    {
      title: "Counting actions fairly across restarts & replays",
      problem:
        "Discarded restarts and slower replays initially risked inflating turn counts or overwriting previously earned 3-star records.",
      resolution:
        "Split action accounting in alpha.2 (committed_echo_actions + current_attempt_actions) so failed attempts refund cleanly and best_actions preserves top scores.",
    },
    {
      title: "Android Vulkan rendering glitches & hardware back navigation",
      problem:
        "Emulator OpenGL/Vulkan compatibility issues and default quit-on-back behavior disrupted mobile sessions.",
      resolution:
        "Switched Android rendering to gl_compatibility, handled safe-area resize coordinate remapping, and built a centralized back-navigation router.",
    },
  ],
  testing: {
    dateLabel: "Alpha.2 Gate & Android QA · Nov 11–13, 2026",
    scopeCaveat:
      "Verified via headless Godot runners and Android 15 x86_64 emulator QA (gl_compatibility); physical Android devices and hardware Vulkan remain untested.",
    stats: [
      {
        metric: "129",
        label: "Baseline Godot Specs",
        note: "129/129 headless unit, hint, campaign & mobile checks passing",
      },
      {
        metric: "19 / 19",
        label: "Alpha.2 Gate Suites",
        note: "All 19 automated suites passing in Nov 11 release runner",
      },
      {
        metric: "86",
        label: "Alpha.2 Fix Regression Checks",
        note: "test_alpha2_fixes.tscn (86/86 passing) + 30/30 emulator campaign stars",
      },
    ],
    notes: [
      "WAIT optimization tests (282 checks) and turn-regression checks (3,187 assertions) also documented passing on the release gate.",
    ],
  },
  screenshots: [
    {
      src: "/projects/tomorrows-you-gameplay.webp",
      alt: "Tomorrow's You First Contact level at Turn 00 before creating an Echo.",
      width: 720,
      height: 1280,
      tag: "Screenshot · Godot Android alpha",
      caption: "First Contact at Turn 00 — planning your initial path across the puzzle grid.",
      aspect: "portrait",
    },
    {
      src: "/projects/tomorrows-you-echo-mechanic.webp",
      alt: "Tomorrow's You showing both the live player and the cyan holographic Echo cooperating on the grid.",
      width: 720,
      height: 1280,
      tag: "Screenshot · Echo active",
      caption: "Your saved attempt now runs beside you as an Echo with limited turns remaining.",
      aspect: "portrait",
    },
    {
      src: "/projects/tomorrows-you-wait.webp",
      alt: "Tomorrow's You HUD showing shared WAIT turn counter and Create Echo readiness.",
      width: 720,
      height: 1280,
      tag: "Screenshot · Shared WAIT turns",
      caption: "Shared WAIT turns remaining and Echo creation cue before restarting.",
      aspect: "portrait",
    },
    {
      src: "/projects/tomorrows-you-hint.webp",
      alt: "Tomorrow's You offline 3-stage hint assistance overlay.",
      width: 720,
      height: 1280,
      tag: "Screenshot · Offline hints",
      caption: "Three daily hint credits (Observation, Strategy, Solution) stored locally with clock-rollback checks.",
      aspect: "portrait",
    },
  ],
  video: {
    src: "/projects/tomorrows-you-trailer-web.mp4",
    captions: "/projects/tomorrows-you-trailer.en.vtt",
    poster: "/projects/tomorrows-you-trailer-poster.jpg",
    title: "Tomorrow's You — Trailer (click to play)",
    caption: "Promotional portrait trailer (24.5s, optimized web MP4 with sound disabled until you press play).",
    durationLabel: "0:24",
  },
  limitations: [
    "Public Android build is an alpha prerelease (v0.1.0-alpha.2), not a finished commercial launch.",
    "Emulator QA ran on Android 15 x86_64; physical handset audio, haptics, and non-canonical puzzle routes have not yet completed broad device testing.",
    "Daily Echo is a completely separate TypeScript/Phaser codebase sharing only the core puzzle rule concept.",
  ],
};
