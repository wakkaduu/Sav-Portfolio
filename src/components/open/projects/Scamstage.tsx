"use client";

import { featuredProjects } from "@/content/projects";
import {
  Inside,
  ProjectHead,
  ProjectSide,
  Shot,
  Tear,
  type Region,
} from "../parts";

const p = featuredProjects[0];

/* Measured on public/projects/scamstage-conversation.png (1366 x 800). */
const chatCrop = { x: 392, y: 16, w: 582, h: 770 };
const pins: Region[] = [
  {
    x: 460,
    y: 34,
    w: 214,
    h: 50,
    below: true,
    label: "Display name vs. real sender",
    note: "The name says Morrow Dispatch, but the email address comes from a different domain.",
  },
  {
    x: 404,
    y: 90,
    w: 558,
    h: 52,
    label: "Clear simulation warning",
    note: "Every sender, link, and company is fictional, and a banner at the top reminds you not to enter real details.",
  },
  {
    x: 418,
    y: 243,
    w: 530,
    h: 182,
    label: "Links inspectable as plain text",
    note: "Checking the link reveals its actual URL as plain text so you can read it without opening anything.",
  },
  {
    x: 416,
    y: 622,
    w: 262,
    h: 52,
    label: "Verify before acting",
    note: "Looking up details independently earns the largest share of the score.",
  },
  {
    x: 410,
    y: 742,
    w: 546,
    h: 26,
    label: "Scripted conversation replies",
    note: "The public demo tracks your pace across pre-written replies (“1 of 8 replies used”).",
  },
];

export function Scamstage() {
  return (
    <Tear id="scamstage" theme="scam" opens="dark" className="p">
      <div className="wrap">
        <div className="scam-grid">
          <ProjectHead p={p} />
          <div className="scam-stage">
            <Shot
              className="sheet-l"
              src="/projects/scamstage-landing.png"
              alt="SCAMSTAGE landing page: “Got a strange message? Practice what to do next.” with a made-up example message and clue."
              width={1366}
              height={1308}
              crop={{ x: 180, y: 120, w: 1000, h: 600 }}
              sizes="(min-width: 1024px) 40vw, 50vw"
            />
            <Shot
              className="sheet-c"
              src="/projects/scamstage-conversation.png"
              alt="SCAMSTAGE conversation with the fictional sender Morrow Dispatch. Two clue cards explain the mismatched sender and link destination; Check it and Decide buttons sit below."
              width={1366}
              height={800}
              crop={chatCrop}
              pins={pins}
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <Shot
              className="sheet-r"
              src="/projects/scamstage-results.png"
              alt="SCAMSTAGE debrief: “Build a safer verification habit.” with a score of 65 out of 100 and what the learner did."
              width={1366}
              height={2523}
              crop={{ x: 214, y: 226, w: 940, h: 470 }}
              sizes="(min-width: 1024px) 40vw, 50vw"
            />
            <p className="cap-l mono">Home screen</p>
            <p className="cap-c mono">
              Chat view using fictional .test domains
            </p>
            <p className="cap-r mono">Results screen showing score breakdown</p>
          </div>
          <ProjectSide p={p}>
            <div className="modes" role="group" aria-label="How replies work">
              <div>
                <span className="k" aria-hidden="true">
                  ■
                </span>
                <b>Public demo — scripted replies</b>
                <span className="d">
                  Pre-written responses so every run is repeatable and scores
                  stay deterministic.
                </span>
              </div>
              <div>
                <span className="k" aria-hidden="true">
                  □
                </span>
                <b>Preview only — live Gemini replies</b>
                <span className="d">
                  Tested in protected preview builds and turned off in the live
                  demo.
                </span>
              </div>
            </div>
          </ProjectSide>
        </div>

        <Inside p={p} pins={pins}>
          <div className="score" role="group" aria-label="Score weights out of 100">
            <p className="mono" style={{ margin: "0 0 8px", color: "var(--x)" }}>
              Score weights · out of 100
            </p>
            <div className="score__bar">
              <span style={{ width: "35%" }}>35 Verification</span>
              <span style={{ width: "25%" }}>25 Protection</span>
              <span style={{ width: "20%" }}>20 Response</span>
              <span style={{ width: "20%" }}>20 Judgment</span>
            </div>
          </div>
        </Inside>
      </div>
    </Tear>
  );
}
