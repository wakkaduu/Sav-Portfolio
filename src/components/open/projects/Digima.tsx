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

const p = featuredProjects[3];

/* Measured on public/projects/digima-synthetic-dashboard.png (1280 x 900). */
const pins: Region[] = [
  {
    x: 10,
    y: 110,
    w: 230,
    h: 72,
    label: "One shared inquiry board",
    note: "Staff can manage incoming messages in one place instead of switching between Facebook Pages, moving them from New to Ongoing to Done.",
  },
  {
    x: 10,
    y: 440,
    w: 230,
    h: 152,
    label: "Scoped per Facebook Page",
    note: "Multiple Pages feed the same board, and each team member only accesses their assigned Pages.",
  },
  {
    x: 1018,
    y: 304,
    w: 104,
    h: 222,
    label: "Status and overdue alerts",
    note: "Unclaimed messages stand out immediately, and overdue claims escalate automatically.",
  },
  {
    x: 994,
    y: 10,
    w: 136,
    h: 34,
    below: true,
    label: "Verified Meta webhooks",
    note: "Every incoming message must pass its X-Hub-Signature-256 check before entering the queue.",
  },
  {
    x: 10,
    y: 848,
    w: 230,
    h: 46,
    label: "Role-based permissions",
    note: "Superadmin and sales roles keep access separated across teams and Pages.",
  },
];

export function Digima() {
  return (
    <Tear id="digima" theme="digima" opens="light" className="p">
      <div className="wrap">
        <div className="dig-grid">
          <ProjectHead p={p} />
          <div className="dig-shot">
            <Shot
              src="/projects/digima-synthetic-dashboard.png"
              alt="Synthetic demo of the inquiry monitor: a sidebar with Board, Needs reply and DEMO Pages, and a table of three FICTIONAL contacts with statuses Needs reply, New and Done."
              width={1280}
              height={900}
              pins={pins}
              label="Demo using sample data"
              labelAt="br"
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          </div>
          <div className="p-sidewrap">
            <ProjectSide p={p}>
              <p className="mono" style={{ margin: "14px 0 0", color: "var(--m)" }}>
                Company Pages:{" "}
                <span className="redact" aria-hidden="true">
                  xxxxxxxx
                </span>{" "}
                <span className="redact" aria-hidden="true">
                  xxxxxx
                </span>{" "}
                <span className="redact" aria-hidden="true">
                  xxxxxxxxx
                </span>
                <span className="sr-only">hidden</span>
              </p>
            </ProjectSide>
          </div>
        </div>
        <Inside p={p} pins={pins} pinsTitle="Marked on the sample demo" />
      </div>
    </Tear>
  );
}
