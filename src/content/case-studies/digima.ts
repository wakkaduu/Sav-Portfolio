import type { CaseStudyData } from "./types";

export const digimaCaseStudy: CaseStudyData = {
  slug: "digima-messenger-inquiries",
  theme: "digima",
  opens: "light",
  timeline: "Oct 26 – Nov 13, 2026 (Company development & security hardening checkpoints)",
  roleDetail: "Lead developer — inquiry workflow, claim-locking engine & security hardening for Digima Web Solutions Inc.",
  confidentialityNotice:
    "Showcased with permission from Digima Web Solutions Inc. Proprietary source code, real company Page names, customer conversations, credentials, and internal deployment endpoints remain confidential. Presented using sanitized sample data and architecture overviews.",
  overview: [
    "I developed a centralized inquiry management system for Digima Web Solutions Inc. that allows staff to manage customer conversations from multiple Facebook Pages in one place.",
    "The system helps staff organize inquiries, assign conversations, track their progress, and respond to customers without constantly switching between Pages.",
    "Incoming webhook events are centralized into MySQL queues with atomic thread claims, encrypted tokens, and strict Page-level permissions.",
  ],
  whyBuilt: [
    "Managing sales inquiries across multiple branded Facebook Pages creates blind spots: unverified handoffs, duplicate replies, missed follow-ups, and shared access tokens that are risky to spread across staff logins.",
  ],
  whatBuilt: [
    {
      title: "Signed webhook ingestion & durable inbox",
      detail:
        "Verifies Meta’s webhook signature against the raw request, stores deduplicated events in MySQL before acknowledging receipt, and uses row locks to coordinate worker processing.",
    },
    {
      title: "Atomic claim locking across New / Ongoing / Done",
      detail:
        "Uses atomic conditional updates so one agent claims each inquiry, and enforces a cap on active claims.",
    },
    {
      title: "Encrypted tokens & role/Page scoping",
      detail:
        "Encrypts stored Page Access Tokens with per-record AES-256-GCM random IVs before persistence and restricts sales staff queries strictly to their assigned Pages and unclaimed/owned conversations.",
    },
    {
      title: "Working-hours overdue tracking & erasure controls",
      detail:
        "Tracks inquiry age across configurable business hours, flags ignored threads into a Forgot to reply queue, and supports retention cleanup and hashed customer erasure logging.",
    },
  ],
  howItWorks: {
    summary: [
      "The system sits between Meta's Messenger Graph webhooks and internal sales teams using Express 5 and MySQL 8 without leaking Page tokens to the browser.",
    ],
    steps: [
      {
        title: "Verify & queue raw webhook",
        detail:
          "Rejects invalid signatures with 403, deduplicates message IDs in MySQL, and processes attachments safely.",
      },
      {
        title: "Claim & scope per role",
        detail:
          "Staff see New inquiries on assigned Pages and lock threads atomically when claiming, while superadmins oversee all Pages and reassignments.",
      },
      {
        title: "Monitor follow-ups & purge expired records",
        detail:
          "Distributed MySQL locks coordinate overdue escalation alerts and retention deletions without duplicate notifications.",
      },
    ],
    diagram: {
      label: "Sanitized System Workflow",
      nodes: [
        { label: "Meta Webhook", detail: "Constant-time X-Hub-Signature-256 verification" },
        { label: "Inquiry Inbox", detail: "Durable deduplicated MySQL queue" },
        { label: "Atomic Claim Lock", detail: "Single-owner transition New → Ongoing → Done" },
        { label: "Role & Page Guard", detail: "AES-256-GCM tokens + scoped superadmin/sales visibility" },
      ],
    },
  },
  challenges: [
    {
      title: "Preventing race conditions under double-clicks or shared queues",
      problem:
        "Two agents opening the same New message milliseconds apart could otherwise both start replying or hold duplicate active claims above their team cap.",
      resolution:
        "Moved claiming and active-count checks inside atomic MySQL transactions with row locks, returning HTTP 409 ALREADY_CLAIMED to the second caller.",
    },
    {
      title: "Protecting customer privacy during automated retries & erasure",
      problem:
        "Erasing a customer record could fail if queued webhook retries or attachments still lingered on disk.",
      resolution:
        "Combined pending inbox cancellation, anonymized SHA-256 erasure audit rows, and disk attachment cleanup inside coordinated atomic routines.",
    },
  ],
  testing: {
    dateLabel: "Internal Pilot Checkpoint · Nov 12–13, 2026 (Local synthetic verification)",
    scopeCaveat:
      "Automated checks ran against local disposable MySQL and synthetic Chromium suites. At the Nov 13 checkpoint, pilot status was recorded as conditional for synthetic demonstration only—NOT a full company production rollout.",
    stats: [
      {
        metric: "784",
        label: "Database-Backed Tests",
        note: "Passing on local MySQL suite (0 failed, 0 skipped on Nov 12, 2026)",
      },
      {
        metric: "560",
        label: "Core Unit Tests",
        note: "Passing standalone suite (DB-dependent cases skipped outside test:db)",
      },
      {
        metric: "Pilot",
        label: "Deployment Status",
        note: "Scoped to internal staging checkpoint; live flags turned off by policy",
      },
    ],
    notes: [
      "Showcased with company permission. Live operational metrics, proprietary source code, and client customer records remain strictly private.",
    ],
  },
  screenshots: [
    {
      src: "/projects/digima-synthetic-dashboard.png",
      alt: "Sanitized sample-data view of the Digima inquiry board showing fictional accounts and demo Page names.",
      width: 1280,
      height: 900,
      tag: "Demo using sample data · no customer PII",
      caption: "Sanitized demonstration screen populated strictly with FICTIONAL / DEMO records across sample Pages.",
      aspect: "landscape",
    },
  ],
  limitations: [
    "Proprietary company software developed for Digima Web Solutions Inc.: source code, Page lists, customer data, and internal deployment endpoints stay strictly confidential.",
    "The Nov 13, 2026 internal pilot and staging checkpoint kept normal outbound messaging and live customer intake disabled.",
  ],
};
