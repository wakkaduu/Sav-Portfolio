"use client";

import { useState } from "react";
import { featuredProjects } from "@/content/projects";
import { Inside, ProjectHead, ProjectSide, Tear } from "../parts";

const p = featuredProjects[1];

/* Synthetic RFC 5737 illustration data; MAC identifiers masked. */
const devices = [
  { k: "A", name: "Laptop", note: "saved · recognized" },
  { k: "B", name: "Phone", note: "saved · recognized" },
  { k: "C", name: "Smart TV", note: "saved · recognized" },
  { k: "D", name: "Printer", note: "saved · recognized" },
  { k: "E", name: "Unrecognized device", note: "new → alert raised" },
];
const addresses = [
  "192.0.2.14",
  "192.0.2.27",
  "192.0.2.33",
  "192.0.2.48",
  "192.0.2.61",
];

/* Fixed derangement cycle so every lease renewal reassigns all addresses. */
const cycle = [
  [0, 1, 2, 3, 4],
  [3, 4, 0, 1, 2],
  [2, 0, 4, 1, 3],
  [4, 3, 1, 2, 0],
  [1, 2, 3, 4, 0],
];

const ROW = 52;

export function Sentinel() {
  const [step, setStep] = useState(0);
  const [out, setOut] = useState<{ kind: "renew" | "deny"; n: number } | null>(
    null,
  );
  const map = cycle[step % cycle.length];

  const renew = () => {
    setStep((s) => s + 1);
    setOut({ kind: "renew", n: Date.now() });
  };
  const block = () => setOut({ kind: "deny", n: Date.now() });

  return (
    <Tear id="wifi-sentinel" theme="sentinel" opens="light" className="p">
      <div className="wrap">
        <div className="sent-grid">
          <ProjectHead p={p} />
          <figure
            className="lease"
            style={{ margin: 0 }}
            aria-labelledby="lease-cap"
          >
            <div className="lease__label mono">
              <span id="lease-cap">Interactive example · simulated network data</span>
              <span>Illustration, not a screenshot</span>
            </div>
            <div className="lease__cols" aria-hidden="true">
              <span className="lease__colhead mono">IP address (changes)</span>
              <span />
              <span className="lease__colhead mono">Saved device (recognized)</span>
              <ol className="lease__addr" style={{ height: ROW * devices.length }}>
                {addresses.map((a, ai) => {
                  const row = map.indexOf(ai);
                  return (
                    <li
                      key={a}
                      className={step > 0 ? "moved" : ""}
                      style={{ transform: `translateY(${row * ROW}px)` }}
                    >
                      <span className="chip">{a}</span>
                    </li>
                  );
                })}
              </ol>
              <div className="lease__wires">
                {devices.map((d, i) => (
                  <span key={d.k} style={{ top: i * ROW + ROW / 2 }} />
                ))}
              </div>
              <ol className="lease__ids">
                {devices.map((d) => (
                  <li key={d.k}>
                    <span className="glyph">{d.k}</span>
                    <span>
                      <b>{d.name}</b>
                      <small>AA:BB:CC:••:••:•• · {d.note}</small>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="sr-only">
              Five sample devices keep their identity while their addresses
              change on each lease renewal. Current mapping:{" "}
              {devices.map((d, i) => `${d.name} at ${addresses[map[i]]}`).join(", ")}
              .
            </p>

            <div className="lease__ctrl">
              <button type="button" className="lease__btn" onClick={renew}>
                Renew DHCP leases
              </button>
              <button
                type="button"
                className="lease__btn lease__btn--deny"
                onClick={block}
              >
                Try to block the Smart TV
              </button>
              <p
                key={out?.n}
                className={`lease__out ${out?.kind === "deny" ? "shake" : ""}`}
                role="status"
                aria-live="polite"
              >
                {out?.kind === "renew" ? (
                  <>
                    Leases renewed. All 5 addresses moved, but WiFi Sentinel still
                    recognizes the 4 saved devices and flags the new one.
                  </>
                ) : out?.kind === "deny" ? (
                  <>
                    <span className="code">403</span>Forbidden. Write access is
                    disabled by design — Sentinel can only observe the network,
                    never change it.
                  </>
                ) : (
                  <>
                    Click a button to test how IP changes and write locks behave.
                    Nothing here touches a real network.
                  </>
                )}
              </p>
            </div>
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
