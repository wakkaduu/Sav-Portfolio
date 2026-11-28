import type { CaseStudyData } from "./types";

export const scamstageCaseStudy: CaseStudyData = {
  slug: "scamstage",
  theme: "scam",
  opens: "dark",
  timeline: "Nov 10 – Nov 15, 2026 (v1/v2 releases · SLAY HACKS 2026)",
  roleDetail: "Solo developer — scenario architecture, scoring engine, Supabase RLS & QA",
  aiAttribution:
    "AI coding assistance (ChatGPT and Claude Code) was used during development and documented in the repository README.",
  overview: [
    "I built SCAMSTAGE as a hands-on cybersecurity training simulator for SLAY HACKS 2026. Instead of asking learners to read static phishing checklists, it drops them into a chat thread with a suspicious sender and lets them decide what to verify before taking action.",
    "Every sender, URL, and company inside the app uses fictional .test domains, so nothing sends real messages or links to external websites.",
  ],
  whyBuilt: [
    "Reading rules like 'always check the link' feels obvious on paper, yet people still rush when an urgent message lands in an inbox. I wanted a controlled environment where practicing slow verification feels just like handling a real chat thread.",
    "To keep testing fair and repeatable, I separated the habit-scoring rules from any AI text generation and added a second unguided round to check if a user notices similar warning signs on their own.",
  ],
  whatBuilt: [
    {
      title: "Four chat investigation scenarios",
      detail:
        "Built Zod-validated practice cases covering delivery notices, scholarship deadlines, recruiter offers, and one legitimate message so users do not simply label every notice as a scam.",
    },
    {
      title: "Independent verification checks",
      detail:
        "Learners can inspect the sender header, examine links as non-clickable plain text, and query a fictional official lookup screen before choosing a final disposition.",
    },
    {
      title: "Deterministic 100-point habit scoring",
      detail:
        "An event-sourced transition engine evaluates every step across independent verification (35 pts), data protection (25 pts), response choice (20 pts), and evidence-based final judgment (20 pts).",
    },
    {
      title: "Blind adaptive Transfer Challenge",
      detail:
        "After the first debrief, a held-out scenario targets the learner's lowest-scoring habit—or reinforces verification if they scored 100/100—with hints removed and AI replies disabled.",
    },
    {
      title: "Supabase RLS, Turnstile & session ownership",
      detail:
        "Backed by PostgreSQL with Row Level Security across six tables, SECURITY DEFINER RPC mutations, Cloudflare Turnstile gating on anonymous sign-in, and HttpOnly strict session cookies.",
    },
  ],
  howItWorks: {
    summary: [
      "The public demo runs deterministically on pre-written replies (AI_ENABLED=false). Live Gemini dialogue via @google/genai (gemini-3.5-flash-lite with strict Zod JSON schema validation and a 30-request daily preview cap) was explicitly gated behind VERCEL_ENV !== 'production' and validated separately in protected preview builds.",
    ],
    steps: [
      {
        title: "Open a practice thread",
        detail:
          "Each action creates an idempotent UUID event recorded through validated server routes.",
      },
      {
        title: "Collect evidence before deciding",
        detail:
          "Actions like proceed require prior verification checks, while choosing a disposition (ignore, report, stop, or proceed) closes investigation before final judgment.",
      },
      {
        title: "Compare against a blind follow-up",
        detail:
          "selectTransfer() picks between two held-out scenarios using neutral pre-written replies so the comparison stays strictly apples-to-apples.",
      },
    ],
    diagram: {
      label: "State & Scoring Pipeline",
      nodes: [
        { label: "Learner Action", detail: "Inspect sender, check URL, reply, or decide" },
        { label: "Event Engine", detail: "Pure state transitions + UUID idempotency check" },
        { label: "100-pt Scorecard", detail: "Verification 35 · Protection 25 · Response 20 · Judgment 20" },
        { label: "Blind Transfer", detail: "Targets weakest habit with hints turned off" },
      ],
    },
  },
  challenges: [
    {
      title: "Preventing AI responses from altering game rules",
      problem:
        "Letting an LLM control scenario state or hints can drift across runs and break deterministic scoring.",
      resolution:
        "All scoring and state transitions live in a pure server engine. When live Gemini replies ran in protected preview builds, strict JSON schemas bounded output and the blind Transfer Challenge excluded LLM calls completely.",
    },
    {
      title: "Keeping anonymous sessions isolated in PostgreSQL",
      problem:
        "Public hackathon web apps need frictionless guest access without letting one session read or overwrite another user's events.",
      resolution:
        "Every table enables RLS scoped by owner_id = auth.uid(), table grants are locked down, and mutations execute inside search_path-isolated SECURITY DEFINER functions.",
    },
  ],
  testing: {
    dateLabel: "Release Readiness Audit · Nov 15–16, 2026 (Gemini disabled)",
    scopeCaveat:
      "Counts come from local release readiness and hosted staging reports documented on Nov 15–16, 2026 under scripted production settings; no empirical human learning-gain study has been conducted.",
    stats: [
      {
        metric: "533",
        label: "Unit & Component Tests",
        note: "Passing across 27 Vitest files on Nov 15, 2026",
      },
      {
        metric: "39",
        label: "SQL & RLS Checks",
        note: "Local PGlite policy & RPC checks across 5 test files",
      },
      {
        metric: "67",
        label: "Playwright E2E Tests",
        note: "Hermetic end-to-end flows passing across desktop & mobile",
      },
      {
        metric: "47 + 8",
        label: "Hosted Staging Checks",
        note: "47 hosted regression specs + 8 UI audit checks (Nov 15–16)",
      },
    ],
    notes: [
      "Earlier Phase 2 live validation on Nov 14, 2026 exercised 10 controlled live Gemini requests in preview.",
    ],
  },
  screenshots: [
    {
      src: "/projects/scamstage-conversation.png",
      alt: "SCAMSTAGE chat thread showing Morrow Dispatch, fictional .test domains, and uncovered clue cards.",
      width: 1366,
      height: 800,
      tag: "Screenshot · Production scripted demo",
      caption: "Main investigation chat view using fictional .test domains and earnable verification clues.",
      aspect: "landscape",
    },
    {
      src: "/projects/scamstage-challenge.png",
      alt: "SCAMSTAGE blind Transfer Challenge thread showing Cirrus Account Security with hints disabled.",
      width: 1366,
      height: 800,
      tag: "Screenshot · Transfer Challenge",
      caption: "Unguided Transfer Challenge testing whether the learner inspects independent portals without hints.",
      aspect: "landscape",
    },
    {
      src: "/projects/scamstage-comparison.png",
      alt: "SCAMSTAGE side-by-side comparison showing 100/100 training score versus 60/100 Transfer Challenge breakdown.",
      width: 1366,
      height: 3079,
      tag: "Screenshot · Side-by-side debrief",
      caption: "Comparison screen contrasting the guided practice round with the blind Transfer Challenge.",
      aspect: "portrait",
    },
  ],
  limitations: [
    "The public production demo runs exclusively on pre-written scripted replies; live Gemini generation is turned off in production builds.",
    "No real-world user study has measured whether practicing in SCAMSTAGE improves long-term phishing resistance outside this simulation.",
  ],
};
