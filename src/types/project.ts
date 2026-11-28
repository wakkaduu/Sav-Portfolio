export type ProjectClassification =
  | "Released"
  | "Public demo"
  | "Hackathon submission"
  | "Functional local system"
  | "Private/company project"
  | "Academic project"
  | "In development"
  | "Prototype"
  | "Archived"
  | "Unverified";

export type ProjectVisibility = "public" | "private-sanitized" | "unverified";

export type EvidenceStatus =
  | "verified-repo-and-demo"
  | "verified-local"
  | "verified-public-history"
  | "verified-public-submission"
  | "sanitized-private"
  | "pending-verification"
  | "completed-app-unverified-source";

/** Square evidence glyph system in OPEN IT UP: public (■), real-not-public (□), pending (⬚). */
export type Evidence = "public" | "real" | "pending";

export type DomainDiscipline =
  | "AI & Cybersecurity"
  | "Systems & Networking"
  | "Blockchain & Fintech"
  | "Business & API"
  | "Game Development"
  | "Creative Web";

export type ArchiveFilterCategory =
  | "All"
  | "AI & Web"
  | "Fintech & Web3"
  | "Systems & IoT"
  | "Games";

export interface ExternalLink {
  label: string;
  url: string;
  kind: "demo" | "repo" | "devpost" | "release" | "site";
}

export interface ProjectVisualAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: "landscape" | "portrait";
  caption: string;
  syntheticDisclosure?: string;
}

export interface CaseStudyPreview {
  context: string;
  architectureNote: string;
  verifiedHighlight: string;
  limitationsNote?: string;
}

export interface PortfolioProject {
  /** Openable section ID used by OpenProvider & homepage anchors. */
  id: string;
  /** Semantic case-study route slug under /work/[slug]. */
  slug: string;
  indexNumber: string;
  short: string;
  title: string;
  subtitle: string;
  hook: string;
  pitch: string;
  description: string;
  category: string;
  domain: DomainDiscipline;
  archiveFilter?: Exclude<ArchiveFilterCategory, "All">;
  technologies: string[];
  status: ProjectClassification;
  secondaryStatuses?: ProjectClassification[];
  statusDetail: string;
  evidence: Evidence;
  featured: boolean;
  year: string;
  role: string;
  roleCompact: string;
  collaborators?: string;
  inside: string[];
  boundary: string;
  thumbnail?: ProjectVisualAsset;
  screenshots?: ProjectVisualAsset[];
  repositoryUrl?: string;
  demoUrl?: string;
  externalLinks: ExternalLink[];
  caseStudy?: CaseStudyPreview;
  visibility: ProjectVisibility;
  evidenceStatus: EvidenceStatus;
}
