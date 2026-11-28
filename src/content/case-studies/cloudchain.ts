import type { CaseStudyData } from "./types";

export const cloudchainCaseStudy: CaseStudyData = {
  slug: "cloudchain-summit",
  theme: "cloud",
  opens: "dark",
  timeline: "Seminar Sept 23, 2026 · Built & deployed Nov 27, 2026 (Quezon City University · IAS102)",
  roleDetail: "Sole designer and developer — Lawrence T. Savariz (BSIT SBIT-4F)",
  overview: [
    "CloudChain Summit is a lightweight, zero-dependency website I built for IAS102 to document the 'Blockchain and Web3 in AWS' seminar at Quezon City University on September 23, 2026.",
    "Instead of turning a seminar summary into a slide dump, I built a clean reading page anchored by a custom Canvas animation and warm colors inspired by the seminar certificate.",
  ],
  whyBuilt: [
    "I wanted the page to reflect what I actually learned at the seminar—how blockchain ledgers, decentralized Web3 tooling, and cloud infrastructure support one another—without loading any heavy UI framework or leaving plain text static.",
  ],
  whatBuilt: [
    {
      title: "Certificate-derived color system",
      detail:
        "I based the website's colors (#f68b2b orange, #f3cc53 gold, #fff8eb ivory, and #392318 deep brown ink) directly on tones from the seminar certificate.",
    },
    {
      title: "18-second three-stage Canvas animation",
      detail:
        "I created an 18-second animation using JavaScript and Canvas (LOOP_MS = 18000) showing five isometric cubes and satellite nodes morphing from Stage 1 (Blockchain) to Stage 2 (Web3) and Stage 3 (Cloud & Web3).",
    },
    {
      title: "Visibility pause & reduced-motion SVG fallback",
      detail:
        "Pauses requestAnimationFrame automatically whenever document.hidden is true, and swaps the canvas cleanly for a static inline SVG illustration when prefers-reduced-motion: reduce is active.",
    },
    {
      title: "Accessible gallery & modal viewer",
      detail:
        "Vanilla JS lightbox dialog supporting keyboard Left/Right navigation, Escape dismissal, scroll locking, and focus restoration back to the triggering thumbnail.",
    },
  ],
  howItWorks: {
    summary: [
      "The entire site deploys as pure static HTML5, CSS3, and vanilla JavaScript to GitHub Pages with a .nojekyll marker and zero third-party runtime packages.",
    ],
    steps: [
      {
        title: "Check motion preference upfront",
        detail:
          "Only adds js-animation-active if prefers-reduced-motion is not set; otherwise CSS keeps the crisp static SVG visible.",
      },
      {
        title: "Loop across three weighted stages",
        detail:
          "Normalized progress t/18000 splits cleanly at 0.333 and 0.666 to animate connecting edges, labels, and signal particles.",
      },
      {
        title: "Keep signatures & private PDF offline from preview thumbnails",
        detail:
          "Shows the clean hero animation and seminar summary publicly while keeping organizer signatures off the portfolio gallery.",
      },
    ],
    diagram: {
      label: "18-Second Animation Sequence",
      nodes: [
        { label: "0–6s · Blockchain", detail: "Five isometric cubes link into a sequential chain" },
        { label: "6–12s · Web3", detail: "Adds peer satellite nodes & distributed connections" },
        { label: "12–18s · Cloud & Web3", detail: "Connects nodes up to a cloud architecture layer" },
        { label: "Reduced Motion", detail: "Static inline SVG diagram replaces animation loop" },
      ],
    },
  },
  testing: {
    dateLabel: "Static Hosting & Portfolio Capture Checks · Nov 27–28, 2026",
    scopeCaveat:
      "CloudChain Summit is a pure static coursework site without a backend or automated unit test suite; verified via live HTTP 200 checks on GitHub Pages and local reduced-motion renders.",
    stats: [
      {
        metric: "0",
        label: "Runtime Dependencies",
        note: "Pure HTML5, CSS3, Vanilla JS & Canvas 2D",
      },
      {
        metric: "18s",
        label: "Animation Loop",
        note: "Three equal narrative stages (LOOP_MS = 18000)",
      },
      {
        metric: "200 OK",
        label: "GitHub Pages Hosting",
        note: "Verified live at wakkaduu.github.io/cloudchain-summit/",
      },
    ],
    notes: [
      "An older Vercel link listed in local repo metadata returns HTTP 404, so only the live GitHub Pages URL is published here.",
    ],
  },
  screenshots: [
    {
      src: "/projects/cloudchain-summit-hero.png",
      alt: "CloudChain Summit live website showing the warm certificate-inspired hero and interactive Canvas network diagram.",
      width: 1280,
      height: 800,
      tag: "Screenshot · GitHub Pages live site",
      caption: "Live deployment hero with the animated 18-second network diagram in JavaScript Canvas.",
      aspect: "landscape",
    },
    {
      src: "/projects/cloudchain-reduced-svg.png",
      alt: "CloudChain Summit rendered with prefers-reduced-motion active, showing the static inline SVG fallback diagram.",
      width: 1280,
      height: 800,
      tag: "Reduced motion · SVG fallback",
      caption: "Automatic static inline SVG diagram rendered when prefers-reduced-motion: reduce is active.",
      aspect: "landscape",
    },
  ],
  limitations: [
    "The original Certificate of Appreciation image is omitted from this portfolio so organizer signatures and third-party names stay private.",
    "Pure static academic project without a standalone automated unit test suite; legacy Vercel URL metadata is omitted because only GitHub Pages is active.",
  ],
};
