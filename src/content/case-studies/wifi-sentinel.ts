import type { CaseStudyData } from "./types";

export const wifiSentinelCaseStudy: CaseStudyData = {
  slug: "wifi-sentinel",
  theme: "sentinel",
  opens: "light",
  timeline: "Nov 15 – Nov 17, 2026 (Local system & alert reliability releases)",
  roleDetail: "Solo developer — Python/FastAPI daemon, router XML parser, SQLite persistence & React dashboard",
  overview: [
    "I built WiFi Sentinel to keep an eye on which devices connect to a local home router and alert me when unfamiliar hardware shows up. Instead of exposing external servers or trying to run packets through a proxy, everything runs strictly on localhost with read-only permissions.",
    "Because the live router adapter connects to private home infrastructure, there is no public deployment. All screenshots shown here were captured in its isolated mock adapter mode with router hardware and firmware details masked.",
  ],
  whyBuilt: [
    "Home devices constantly pick up new local IP addresses when DHCP leases renew, and phones now use randomized private MAC addresses by default. Looking at raw router tables only shows a list of changing IPs, making it tedious to tell whether a returning laptop changed its lease or a stranger joined the network.",
  ],
  whatBuilt: [
    {
      title: "Hardware-anchored device tracking",
      detail:
        "Anchors devices in SQLite by normalized MAC address and records DHCP_IP_CHANGED events whenever a known device receives a new lease, while also flagging locally administered (randomized) MAC addresses.",
    },
    {
      title: "Dual adapter architecture (mock & read-only live)",
      detail:
        "Clean adapter interface separating MockRouterAdapter (9 simulated devices on isolated fixtures) from the read-only gateway polling adapter with 2-second HostInfo request coalescing.",
    },
    {
      title: "Monotonic counter-delta throughput",
      detail:
        "Computes download/upload rates from cumulative router byte counters without packet capture or TLS inspection, resetting cleanly to 0 kbps on router reboot or counter rollover.",
    },
    {
      title: "Intentional HTTP 403 write locks",
      detail:
        "Dual disabled flags keep router mutation endpoints locked with HTTP 403 Forbidden by design, logging any write attempt as DISALLOWED_WRITE_ATTEMPT while letting dry-run validators preview safety rules.",
    },
    {
      title: "Cooldown alerts, polling recovery & SQLite backups",
      detail:
        "Generates deduplicated alerts (new device, randomized MAC, host reconnect, offline timeout) with a 2-missed-poll disconnect grace window and atomic SQLite VACUUM INTO backups verified via PRAGMA integrity_check.",
    },
  ],
  howItWorks: {
    summary: [
      "The daemon binds strictly to 127.0.0.1 with TrustedHostMiddleware, local CORS allowlists, and same-origin CSRF checks on mutating endpoints. If router authentication expires in live mode, polling pauses cleanly instead of forging false offline alerts.",
    ],
    steps: [
      {
        title: "Poll router status safely",
        detail:
          "Reads host inventory and WAN byte counters on a locked background loop, coalescing bursts to avoid overloading consumer gateway XML endpoints.",
      },
      {
        title: "Normalize identity & calculate deltas",
        detail:
          "Matches MAC keys in SQLite WAL storage, updates recognition flags, records IP shifts, and calculates kilobit/s deltas with gap markers when polling resumes.",
      },
      {
        title: "Raise deduplicated alerts locally",
        detail:
          "Pushes threshold and unrecognized-device events with a 60-minute per-(device, alert_type) cooldown directly to the localhost React dashboard.",
      },
    ],
    diagram: {
      label: "Read-Only Monitoring Flow",
      nodes: [
        { label: "Adapter Layer", detail: "Mock fixture OR read-only gateway status polling" },
        { label: "Identity Anchor", detail: "Tracks MAC across DHCP lease shifts + LAA check" },
        { label: "SQLite WAL + Vacuum", detail: "Stores events, audit logs & verified snapshots" },
        { label: "403 Write Gate", detail: "Device blocking endpoints disabled by design" },
      ],
    },
  },
  challenges: [
    {
      title: "Stopping false disconnect storms on consumer routers",
      problem:
        "Brief Wi-Fi sleep states or session timeouts made devices look offline and triggered noisy reconnect alerts every few minutes.",
      resolution:
        "Added a 2-consecutive-missed-poll grace period before marking a device inactive, paused polling whenever gateway authentication is missing, and added per-alert cooldown deduplication.",
    },
    {
      title: "Measuring traffic when per-host counters stay zero",
      problem:
        "Consumer gateway firmware reported 0 bytes on individual host records, making per-device live speeds unavailable without packet sniffing.",
      resolution:
        "Kept TLS/packet interception permanently out of scope and drove throughput charts from router-level WAN counters with safe delta guards for rollovers and restarts.",
    },
  ],
  testing: {
    dateLabel: "Latest Documented Test Suites · Nov 16–17, 2026",
    scopeCaveat:
      "Test totals reflect automated suites run in development (Phase 4D documented full counts; subsequent Phase 4E/4F reliability suites were added on Nov 17).",
    stats: [
      {
        metric: "533",
        label: "Backend Pytest Specs",
        note: "Verified passing in Nov 16, 2026 release prep (+18 alert/reliability tests added Nov 17)",
      },
      {
        metric: "70",
        label: "Frontend Vitest Specs",
        note: "Passing UI state & safety sandbox checks in Nov 16 prep (+5 specs added Nov 17)",
      },
      {
        metric: "403",
        label: "Write-Lock Guarantee",
        note: "Mutation routes tested to reject writes even under valid local requests",
      },
    ],
    notes: [
      "Zero source repository modifications or live router connections were made for portfolio verification.",
    ],
  },
  screenshots: [
    {
      src: "/projects/wifi-sentinel-mock-overview.png",
      alt: "WiFi Sentinel network command overview running in isolated mock mode with MAC masking enabled and router identifiers masked.",
      width: 1280,
      height: 860,
      tag: "Mock mode · simulated data (router IDs masked)",
      caption: "Main localhost dashboard captured in isolated ROUTER_MODE=mock showing simulated throughput and RF breakdown.",
      aspect: "landscape",
    },
    {
      src: "/projects/wifi-sentinel-mock-devices.png",
      alt: "WiFi Sentinel device inventory table in mock mode with sample 192.0.2.x addresses and MACs masked.",
      width: 1280,
      height: 860,
      tag: "Mock mode · MACs masked",
      caption: "Device inventory table showing recognition status flags, private MAC indicators, and masked hardware addresses.",
      aspect: "landscape",
    },
  ],
  limitations: [
    "Built strictly for localhost monitoring; there is no public hosted demo or multi-tenant deployment.",
    "Device blocking and router mutation endpoints return HTTP 403 Forbidden by design—Sentinel watches traffic metadata but cannot block devices or capture encrypted packets.",
    "Screenshots shown here run on simulated MockRouterAdapter fixtures with gateway hardware/firmware identifiers masked.",
  ],
};
