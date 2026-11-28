"use client";

import { featuredProjects } from "@/content/projects";
import { Inside, ProjectHead, ProjectSide, Tear } from "../parts";

const p = featuredProjects[2];

/* Standard GSM-7 SMS segment capacity vs 64-byte Ed25519 signature in base64 */
const TOTAL = 160;
const SIG = 88;

export function HoneBill() {
  return (
    <Tear id="honebill" theme="honey" opens="dark" className="p">
      <div className="wrap">
        <div className="honey-grid">
          <ProjectHead p={p} />
          <figure className="budget" style={{ margin: 0 }}>
            <div className="budget__label mono">
              <span>Design constraint example</span>
              <span>Diagram, not an app screenshot</span>
            </div>
            <div className="budget__big">
              <span className="budget__num" aria-hidden="true">
                160
              </span>
              <span className="budget__unit">
                characters fit in a single standard SMS (GSM-7).
              </span>
            </div>
            <div
              className="cells"
              role="img"
              aria-label={`${TOTAL} circles; the first ${SIG} are filled to show the space one Ed25519 signature takes in base64, leaving ${TOTAL - SIG}.`}
            >
              {Array.from({ length: TOTAL }, (_, i) => (
                <i key={i} className={i < SIG ? "f" : undefined} />
              ))}
            </div>
            <figcaption className="budget__key">
              <span>
                <i className="f" aria-hidden="true" /> {SIG} — characters used by
                a base64 Ed25519 signature
              </span>
              <span>
                <i aria-hidden="true" /> {TOTAL - SIG} — characters left for the
                amount, recipient, and message metadata
              </span>
            </figcaption>
          </figure>
          <div className="p-sidewrap">
            <ProjectSide p={p} />
          </div>
        </div>

        <Inside p={p} />
      </div>
    </Tear>
  );
}
