"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { siteCopy } from "@/content/copy";
import { evidenceLegend } from "@/content/projects";
import type { Evidence, PortfolioProject } from "@/types/project";
import { originFrom, useOpen, type OpenableId } from "./OpenProvider";

export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  note: string;
  /** Place pin number below the region box when near top edges. */
  below?: boolean;
}

export interface CropBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function pinStyle(p: CropBox, c: CropBox, k: number): CSSProperties {
  return {
    left: `${((p.x - c.x) / c.w) * 100}%`,
    top: `${((p.y - c.y) / c.h) * 100}%`,
    width: `${(p.w / c.w) * 100}%`,
    height: `${(p.h / c.h) * 100}%`,
    ["--k" as string]: k,
  };
}

export function Pins({ pins, crop }: { pins?: Region[]; crop: CropBox }) {
  if (!pins?.length) return null;
  return (
    <>
      {pins.map((p, i) => (
        <span
          key={p.label}
          className="pin"
          aria-hidden="true"
          data-below={p.below || undefined}
          style={pinStyle(p, crop, i)}
        >
          <span className="pin__n">{i + 1}</span>
        </span>
      ))}
    </>
  );
}

/**
 * Verified project screenshot with optional natural-pixel crop rectangle
 * and blueprint pin overlays revealed in Structure state.
 */
export function Shot({
  src,
  alt,
  width,
  height,
  crop,
  pins,
  label,
  labelAt = "tr",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  crop?: CropBox;
  pins?: Region[];
  label?: string;
  labelAt?: "tr" | "br";
  sizes?: string;
  className?: string;
}) {
  const c = crop ?? { x: 0, y: 0, w: width, h: height };
  return (
    <div className={`shot ${className}`} style={{ aspectRatio: `${c.w} / ${c.h}` }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        draggable={false}
        style={{
          width: `${(width / c.w) * 100}%`,
          height: "auto",
          left: `${(-c.x / c.w) * 100}%`,
          top: `${(-c.y / c.h) * 100}%`,
        }}
      />
      {label ? (
        <span
          className={`shot__label${labelAt === "br" ? " shot__label--br" : ""}`}
        >
          {label}
        </span>
      ) : null}
      <Pins pins={pins} crop={c} />
    </div>
  );
}

/** Square evidence glyph (public / real / pending) — never round. */
export function EvidenceMark({
  e,
  withLabel = true,
}: {
  e: Evidence;
  withLabel?: boolean;
}) {
  const ev = evidenceLegend[e];
  return (
    <span className="ev" title={ev.long}>
      <span className="ev__mark" aria-hidden="true">
        {ev.glyph}
      </span>
      {withLabel ? (
        <span>{ev.label}</span>
      ) : (
        <span className="sr-only">{ev.label}</span>
      )}
    </span>
  );
}

/** Polarity-inverting section shell bound to OpenProvider. */
export function Tear({
  id,
  theme,
  opens,
  className = "",
  children,
}: {
  id: OpenableId;
  theme: string;
  opens: "dark" | "light";
  className?: string;
  children: ReactNode;
}) {
  const { isOpen } = useOpen();
  return (
    <section
      id={id}
      className={`tear theme-${theme} opens-${opens} ${className}`}
      data-open={isOpen(id) ? "true" : "false"}
      aria-labelledby={`${id}-title`}
    >
      {children}
    </section>
  );
}

export function OpenButton({ id, name }: { id: OpenableId; name: string }) {
  const { isOpen, toggle } = useOpen();
  const open = isOpen(id);
  return (
    <button
      type="button"
      className="open-btn"
      aria-expanded={open}
      aria-controls={`${id}-inside`}
      onClick={(e) => toggle(id, originFrom(e.currentTarget))}
    >
      <span className="open-btn__dot" aria-hidden="true" />
      <span>
        {open ? siteCopy.projectShell.closeButton : siteCopy.projectShell.openButton}
        <span className="sr-only"> — {name}</span>
      </span>
    </button>
  );
}

export function ProjectHead({ p }: { p: PortfolioProject }) {
  return (
    <div className="p-head">
      <p className="p-head__meta mono">
        <span className="p-head__n">{p.indexNumber}</span>
        <EvidenceMark e={p.evidence} />
        <span>{p.roleCompact}</span>
      </p>
      <h2
        id={`${p.id}-title`}
        className={`p-title${p.title.length > 18 ? " p-title--long" : ""}`}
      >
        {p.title}
      </h2>
      <p className="p-hook">{p.hook}</p>
    </div>
  );
}

export function ProjectSide({
  p,
  children,
}: {
  p: PortfolioProject;
  children?: ReactNode;
}) {
  return (
    <div className="p-side">
      <p className="p-pitch">{p.pitch}</p>
      <p className="p-status mono">{p.statusDetail}</p>
      {children}
      <div className="p-actions">
        <OpenButton id={p.id as OpenableId} name={p.title} />
        {p.externalLinks.length ? (
          <div className="p-links">
            {p.externalLinks.map((l) => (
              <a
                key={l.url}
                className="text-link"
                href={l.url}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Inside({
  p,
  pins = [],
  pinsTitle = siteCopy.projectShell.insideScreenSubtitle,
  children,
}: {
  p: PortfolioProject;
  pins?: Region[];
  pinsTitle?: string;
  children?: ReactNode;
}) {
  const { isOpen } = useOpen();
  const open = isOpen(p.id as OpenableId);
  return (
    <div id={`${p.id}-inside`} className="inside" hidden={!open}>
      <div className="inside__head mono">
        <span>Inside {p.title}</span>
        <span>
          {pins.length ? pinsTitle : siteCopy.projectShell.insideDefaultSubtitle}
        </span>
      </div>
      <div className="inside__cols">
        {pins.length ? (
          <ol className="pins-list">
            {pins.map((pin, i) => (
              <li key={pin.label}>
                <span className="n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <b>{pin.label}</b>
                  <span>{pin.note}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
        <div>
          <ul className="facts-list">
            {p.inside.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {children}
          <p className="boundary">
            <strong>{siteCopy.projectShell.limitationsLabel}</strong>
            {p.boundary}
          </p>
          <ul
            className="stack mono"
            aria-label={siteCopy.projectShell.builtWithLabel}
          >
            {p.technologies.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
