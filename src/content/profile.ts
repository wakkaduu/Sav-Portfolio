export const developerProfile = {
  brand: "SAV",
  codename: "The Engineering Archive",
  name: "Lawrence Savariz",
  role: "Developer",
  study: "4th-year BS Information Technology, Quezon City University",
  place: "Quezon City, Philippines",
  year: "2026",
  statement: [
    "I build software to find out how things work.",
    "Everything here opens up.",
  ] as const,
  heroIntro:
    "I'm Sav, an independent developer. I make AI & security training, network tools, business software, games and websites.",
  email: "savarizzlawrence@gmail.com",
  github: {
    label: "github.com/wakkaduu",
    href: "https://github.com/wakkaduu",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lawrence-savariz-561326308",
  },
  resumeSlot: {
    label: "Resume",
    status: "2026 CV available on request",
    requestHref:
      "mailto:savarizzlawrence@gmail.com?subject=Resume%20Request%20%E2%80%94%20Lawrence%20Savariz",
  },
  availability:
    "Open to software engineering internships, entry-level engineering roles, technical collaborations and security-conscious product builds.",
  about: {
    hello: "Hi — I'm Lawrence.",
    /** DRAFT voice copy built from verified facts; pending final owner review. */
    body:
      "I'm a fourth-year IT student at Quezon City University and an independent developer. I enjoy building software to see how systems work under the hood — from security training and network monitors to games and business tools — then testing what breaks and documenting the limits.",
    facts: [
      {
        k: "Study",
        v: "BS Information Technology, Quezon City University · 4th year, 2023–present",
      },
      {
        k: "Research",
        v: "Research team leader — “Online Security Behaviors as Predictors of Susceptibility to Simulated Phishing Attacks” · IJLTEMAS, 2026",
      },
      {
        k: "Earlier",
        v: "Senior high work immersion, Hytec Power Inc. — VEX robotics hardware and logic",
      },
      {
        k: "Builds at",
        v: "SLAY HACKS 2026 · Reddit Game of the Day 2026 · PayPal AI Hackathon · Stellar / RiseIn",
      },
      {
        k: "Resume",
        v: "Updated 2026 CV available directly on email request",
      },
    ],
    method: [
      {
        k: "Understand",
        v: "Start with the problem, constraints, and what could go wrong.",
      },
      {
        k: "Design",
        v: "Map out the states, data flow, and security boundaries early.",
      },
      {
        k: "Build",
        v: "Ship working pieces cleanly without overcomplicating the setup.",
      },
      {
        k: "Test",
        v: "Write unit tests, run browser checks, and test on real devices.",
      },
      {
        k: "Ship",
        v: "Publish what works and stay honest about what's still unfinished.",
      },
    ],
  },
  navigation: [
    { label: "Work", href: "/work" },
    { label: "Archive", href: "/archive" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
