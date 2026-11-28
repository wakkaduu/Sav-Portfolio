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

const p = featuredProjects[6];

/* Measured on public/projects/cloudchain-summit-hero.png (1280 x 800). */
const crop = { x: 0, y: 0, w: 1280, h: 662 };
const pins: Region[] = [
  {
    x: 630,
    y: 146,
    w: 554,
    h: 396,
    label: "18-second Canvas animation",
    note: "I created an 18-second animation using JavaScript and Canvas that pauses automatically when the tab is hidden.",
  },
  {
    x: 762,
    y: 552,
    w: 290,
    h: 32,
    label: "Three visual stages",
    note: "I divided the animation into three stages to explain the relationship between blockchain, Web3, and cloud technology.",
  },
  {
    x: 96,
    y: 180,
    w: 400,
    h: 200,
    label: "Color inspiration",
    note: "I based the website's colors on the seminar certificate.",
  },
];

export function CloudChain() {
  return (
    <Tear id="cloudchain" theme="cloud" opens="dark" className="p">
      <div className="wrap">
        <div className="cloud-grid">
          <ProjectHead p={p} />
          <div className="cloud-shot">
            <Shot
              src="/projects/cloudchain-summit-hero.png"
              alt="CloudChain Summit website: “CloudChain Summit — Blockchain and Web3 in AWS”, September 23, 2026, Quezon City University, beside a network of linked blocks."
              width={1280}
              height={800}
              crop={crop}
              pins={pins}
              sizes="(min-width: 1024px) 90vw, 100vw"
            />
          </div>
          <ProjectSide p={p} />
        </div>
        <Inside p={p} pins={pins} />
      </div>
    </Tear>
  );
}
