"use client";

import Image from "next/image";
import { useState } from "react";

// A before and after slider for virtual staging (Pierre, Dec 21 2026).
// The empty room sits underneath; the staged room is revealed from the left
// up to the handle. A native range input covers the photo, so dragging,
// touch, and the arrow keys all work, and screen readers announce it.
export function BeforeAfter({
  before,
  after,
  w,
  h,
  room,
  beforeLabel = "Empty",
  afterLabel = "Staged",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  before: string;
  after: string;
  w: number;
  h: number;
  room: string;
  beforeLabel?: string;
  afterLabel?: string;
  sizes?: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <figure>
      <div className="relative select-none overflow-hidden bg-shell" style={{ aspectRatio: `${w} / ${h}` }}>
        <Image src={before} alt={`${room}, ${beforeLabel.toLowerCase()}`} fill sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={after} alt={`${room}, ${afterLabel.toLowerCase()}`} fill sizes={sizes} className="object-cover" />
        </div>

        <span className="label pointer-events-none absolute left-3 top-3 bg-white/90 px-2.5 py-1.5 text-[10px] text-ink">{afterLabel}</span>
        <span className="label pointer-events-none absolute right-3 top-3 bg-white/90 px-2.5 py-1.5 text-[10px] text-ink">{beforeLabel}</span>

        <div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md">
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
              <path d="M6 1 1 6l5 5M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${room}: drag to compare ${afterLabel.toLowerCase()} and ${beforeLabel.toLowerCase()}`}
          style={{ touchAction: "pan-y" }}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
        <div className="pointer-events-none absolute inset-0 ring-accent ring-offset-0 peer-focus-visible:ring-2" />
      </div>
      <figcaption className="mt-3 text-sm text-mute">{room}</figcaption>
    </figure>
  );
}
