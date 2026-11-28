import { cloudchainCaseStudy } from "./cloudchain";
import { dailyEchoCaseStudy } from "./daily-echo";
import { digimaCaseStudy } from "./digima";
import { honebillCaseStudy } from "./honebill";
import { scamstageCaseStudy } from "./scamstage";
import type { CaseStudyData } from "./types";
import { tomorrowsYouCaseStudy } from "./tomorrows-you";
import { wifiSentinelCaseStudy } from "./wifi-sentinel";

export type { CaseStudyData, CaseStudyScreenshot, CaseStudyVideo, ProjectThemeKey } from "./types";

export const caseStudiesBySlug: Record<string, CaseStudyData> = {
  scamstage: scamstageCaseStudy,
  "wifi-sentinel": wifiSentinelCaseStudy,
  honebill: honebillCaseStudy,
  "digima-messenger-inquiries": digimaCaseStudy,
  "tomorrows-you": tomorrowsYouCaseStudy,
  "tomorrows-you-daily-echo": dailyEchoCaseStudy,
  "cloudchain-summit": cloudchainCaseStudy,
};

export function getCaseStudyBySlug(slug: string): CaseStudyData | undefined {
  return caseStudiesBySlug[slug];
}
