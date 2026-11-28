import type { CaseStudyData } from "./types";

export const honebillCaseStudy: CaseStudyData = {
  slug: "honebill",
  theme: "honey",
  opens: "dark",
  timeline: "2026 (API Artists capstone)",
  roleDetail: "IPO · API Artists capstone team",
  collaborators:
    "Developed collaboratively with my capstone team, API Artists.",
  overview: [
    "HoneBill is an offline-first digital wallet that my capstone team developed to make financial transactions more accessible in areas with limited internet connectivity.",
    "Our application uses SMS, QR codes, and Stellar blockchain technology to allow users to authorize payments even without mobile data.",
    "I'm the IPO of our capstone team, API Artists. While the application is already complete, our academic capstone is still ongoing. We've completed Capstone 101 and will continue with Capstone 102 next semester.",
    "Our capstone documentation currently covers Chapters 1–3.",
  ],
  whyBuilt: [
    "Mobile data drops out quickly in rural areas, during transit, or in congested spots, but standard cellular connectivity often remains available. We wanted everyday transfers to stay accessible in those situations.",
    "Our team built HoneBill to bridge the financial inclusion gap by allowing users to prepare offline transfers, generate QR vouchers, and authorize transactions via zero-data SMS without mobile internet.",
  ],
  whatBuilt: [
    {
      title: "Offline-first peer-to-peer payments & QR vouchers",
      detail:
        "Enables users to prepare a payment offline and generate a dynamic QR voucher that a recipient can scan or relay once a connection is reached.",
    },
    {
      title: "Zero-data SMS transaction authorization",
      detail:
        "Transports compressed and signed payment authorization payloads over standard cellular SMS, without using mobile data.",
    },
    {
      title: "Stellar blockchain & Soroban smart contracts",
      detail:
        "After relay, Stellar and Soroban smart contracts verify signatures and guard against double-spending.",
    },
    {
      title: "Dual online / offline balances & local history",
      detail:
        "Provides clear visibility into synchronized online funds alongside pending offline allocations, complete with local activity logs and digital receipts.",
    },
    {
      title: "Human-readable ShortIDs",
      detail:
        "Simplifies user identity by linking phone numbers to compact, human-readable ShortIDs for straightforward sending and receiving.",
    },
  ],
  howItWorks: {
    summary: [
      "Offline transfers stay pending until a connected relay can synchronize them. A single GSM-7 SMS segment holds 160 characters, which illustrates the space constraint when sending signed payment instructions.",
    ],
    steps: [
      {
        title: "Prepare offline transfer",
        detail:
          "The sender prepares and authorizes a transfer without mobile data.",
      },
      {
        title: "Share QR voucher or send SMS",
        detail:
          "The sender can share a QR voucher carrying the signed transaction or send the signed payment authorization by SMS.",
      },
      {
        title: "Relay & synchronize when connected",
        detail:
          "When a connection is available, the transfer can be relayed to Stellar and synchronized.",
      },
    ],
    diagram: {
      label: "Offline Transfer Lifecycle (Pending → Relayed → Settled)",
      nodes: [
        { label: "Offline Client", detail: "Prepares a signed payment authorization" },
        { label: "SMS / QR Transport", detail: "QR voucher or compressed SMS authorization" },
        { label: "Connected Relay", detail: "Transfers await a connection to be relayed and synced" },
        { label: "Stellar / Soroban", detail: "On-chain verification, double-spend check & settlement" },
      ],
    },
  },
  challenges: [
    {
      title: "Fitting cryptographic authorizations into SMS limits",
      problem:
        "A code or signature can use much of a 160-character GSM-7 segment. The homepage illustrates the tradeoff using a base64-encoded Ed25519 signature as an example.",
      resolution:
        "The official product overview describes compressed SMS authorizations and QR vouchers that carry a pre-signed transaction.",
    },
    {
      title: "Clear user expectations for offline settlement",
      problem:
        "Users might mistake an offline transfer for immediate on-chain settlement before network sync occurs.",
      resolution:
        "HoneBill displays separate online and offline balances. The official product overview explains that offline transfers stay pending until relay and synchronization.",
    },
  ],
  limitations: [
    "Offline transfers remain pending until a connected component relays them for settlement on Stellar.",
    "Product details come from the official HoneBill site. The capstone role and project status come from my account of the team’s work.",
    "Source code, implementation details of the transport, and internal test results are outside the scope of this case study.",
  ],
};
