export type ProjectThemeKey =
  | "scam"
  | "sentinel"
  | "honey"
  | "digima"
  | "ty"
  | "de"
  | "cloud";

export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  tag: string;
  caption: string;
  aspect?: "landscape" | "portrait";
}

export interface CaseStudyVideo {
  src: string;
  captions: string;
  poster: string;
  title: string;
  caption: string;
  durationLabel: string;
}

export interface CaseStudyData {
  slug: string;
  theme: ProjectThemeKey;
  opens: "dark" | "light";
  timeline: string;
  roleDetail: string;
  collaborators?: string;
  aiAttribution?: string;
  confidentialityNotice?: string;
  pendingNotice?: string;
  overview: string[];
  whyBuilt: string[];
  whatBuilt: { title: string; detail: string }[];
  howItWorks: {
    summary: string[];
    steps: { title: string; detail: string }[];
    diagram?: {
      label: string;
      nodes: { label: string; detail: string }[];
    };
  };
  challenges?: { title: string; problem: string; resolution: string }[];
  testing?: {
    dateLabel: string;
    scopeCaveat: string;
    stats: { metric: string; label: string; note: string }[];
    notes: string[];
  };
  screenshots?: CaseStudyScreenshot[];
  video?: CaseStudyVideo;
  limitations: string[];
}
