/**
 * Centralized visitor-facing editorial UI copy for SAV.
 * Technical project facts live in src/content/projects.ts;
 * personal identity and factual background live in src/content/profile.ts.
 */
export const siteCopy = {
  hero: {
    portfolioTag: "Portfolio",
    ctaBuilds: "Builds",
    ctaEmail: "Email me",
    hintClosed: "Press the full stop to open everything up",
    hintOpen: "The full stop is the switch — press again to close",
    trayCaptionClosed: "Screenshots from the projects. Click any to jump down.",
    trayCaptionOpen:
      "Every image here is an actual screenshot, unless marked as an illustration or demo.",
    dotLegendTitle: "Round dots open and close.",
    dotLegendDetail: "Closed = filled. Open = ring.",
  },
  nav: {
    overviewLabel: "Overview",
    openAll: "Open all",
    closeAll: "Close all",
    indexButton: "Index",
    closeSheet: "Close",
    archiveLabel: "Archive",
    aboutLabel: "About",
    contactLabel: "Contact",
  },
  projectShell: {
    openButton: "Open it up",
    closeButton: "Close it",
    insideDefaultSubtitle: "How it works",
    insideScreenSubtitle: "Marked on the screenshot",
    limitationsLabel: "Limitations",
    builtWithLabel: "Built with",
  },
  archiveSection: {
    heading: "Other Builds",
    intro:
      "Smaller builds, early prototypes, and hackathon experiments. Every entry shows its availability and links to public repos or live demos where available.",
    viewArchiveLink: "View Archive",
  },
  aboutSection: {
    eyebrow: "About",
    methodologyLabel: "How I work · every project follows these steps",
  },
  contactSection: {
    eyebrow: "Contact",
    headingPrefix: "Have something",
    headingEmphasis: "worth building?",
    copyEmail: "Copy email",
    copiedEmail: "Copied ✓",
    copiedAnnouncement: "Email address copied",
    footerDotLegend: "● / ○ closed / opened",
  },
  workPage: {
    title: "Featured",
    eyebrow: "01–07 Featured",
    lead: "A closer look at the software, systems, and experiences I've built.",
    exploreOnHome: "Explore",
    detailsLink: "Details",
    screenshotLabel: "Screenshot",
    localRecordLabel: "Local / synthetic record",
    diagramNote: "Interactive diagram on the homepage",
    inspectHome: "Explore on Home",
  },
  archivePage: {
    title: "Archive",
    lead: "A collection of my projects, experiments, prototypes, and ideas over the years.",
    scopeAll: "All Projects",
    scopeOther: "Other Builds",
    searchPlaceholder: "Search by name, stack, or status…",
  },
  caseStudyPage: {
    overviewHeading: "Overview",
    whyBuiltHeading: "Why I built it",
    whatBuiltHeading: "What I built",
    howItWorksHeading: "How it works",
    challengesHeading: "Technical challenges",
    testingHeading: "Testing and verification",
    mediaHeading: "Screenshots and demonstrations",
    limitationsHeading: "Limitations",
    exploreOnHome: "Explore on Home",
    allFeatured: "Back to Featured",
    previousCase: "Previous",
    nextCase: "Next",
  },
  aboutPage: {
    eyebrow: "About · Lawrence Savariz",
    notesTitle: "Extended Notes",
    notesBody:
      "I'm currently organizing fuller write-ups on my university research and technical projects. Everything listed here reflects verified work and published links.",
    viewFeatured: "View Featured Projects",
  },
  contactPage: {
    eyebrow: "Direct Contact",
    title: "Get in touch.",
    requestResume: "Request Resume via Email",
    exploreFeatured: "Explore Featured Projects",
    backHome: "Back to Home",
  },
} as const;
