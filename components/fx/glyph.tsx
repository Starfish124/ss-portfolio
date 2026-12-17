/**
 * Per-project micro-animations: tiny ink pictograms, one per system.
 * Pure SVG + CSS keyframes (g-* classes in globals.css) — no JS timers.
 */

const S = {
  stroke: "#141414",
  strokeWidth: 1.5,
  fill: "none",
  strokeLinecap: "square" as const,
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" className="glyph h-8 w-8 shrink-0 sm:h-9 sm:w-9" aria-hidden>
      {children}
    </svg>
  );
}

export default function Glyph({ code }: { code: string }) {
  switch (code) {
    case "GT-CODE":
      // terminal prompt: chevron, growing command line, blinking caret
      return (
        <Frame>
          <path d="M6 11l5 5-5 5" {...S} />
          <rect x="14" y="20" width="11" height="1.6" fill={S.stroke} className="g-type" />
          <rect x="14" y="12" width="3.4" height="4.5" fill={S.stroke} className="blink" />
        </Frame>
      );
    case "GT-ASSURE":
      // finding drafted, then the human check draws in
      return (
        <Frame>
          <rect x="7" y="5" width="18" height="22" {...S} />
          <line x1="11" y1="11" x2="21" y2="11" {...S} opacity={0.45} />
          <line x1="11" y1="15" x2="21" y2="15" {...S} opacity={0.45} />
          <path d="M11 21l3.5 3.5L22 17" {...S} className="g-draw" />
        </Frame>
      );
    case "GLASSBOX":
      // wireframe box with a scanline passing through — you can see inside
      return (
        <Frame>
          <path d="M16 4l10 5.5v13L16 28 6 22.5v-13L16 4z" {...S} />
          <path d="M6 9.5L16 15l10-5.5M16 15v13" {...S} opacity={0.45} />
          <line x1="4" y1="16" x2="28" y2="16" {...S} className="g-sweep" />
        </Frame>
      );
    case "BLUEPRINT":
      // two lanes separating from one data layer
      return (
        <Frame>
          <path d="M4 16l12-6 12 6-12 6-12-6z" {...S} />
          <path d="M4 10l12-6 12 6-12 6-12-6z" {...S} className="g-lift" opacity={0.8} />
          <path d="M4 22l12-6 12 6-12 6-12-6z" {...S} className="g-sink" opacity={0.5} />
        </Frame>
      );
    case "DAEMON-OS":
      // HUD reticle: corner brackets + pinch dot
      return (
        <Frame>
          <path d="M5 10V5h5M22 5h5v5M27 22v5h-5M10 27H5v-5" {...S} />
          <circle cx="16" cy="16" r="2.2" fill={S.stroke} className="g-pulse" />
        </Frame>
      );
    case "DAEMON-DECK":
      // CRT terminal: screen, refresh beam, prompt cursor
      return (
        <Frame>
          <rect x="4" y="6" width="24" height="20" {...S} />
          <line x1="6" y1="12" x2="26" y2="12" {...S} opacity={0.6} className="g-sweep-sm" />
          <rect x="8" y="20" width="4" height="2" fill={S.stroke} className="blink" />
        </Frame>
      );
    case "HIT-COCKPIT":
      // reconciliation: two ledger bars slide into alignment
      return (
        <Frame>
          <line x1="6" y1="10" x2="26" y2="10" {...S} opacity={0.45} />
          <rect x="6" y="14" width="12" height="3" fill={S.stroke} className="g-align-a" />
          <rect x="14" y="20" width="12" height="3" fill={S.stroke} opacity={0.55} className="g-align-b" />
          <line x1="6" y1="27" x2="26" y2="27" {...S} opacity={0.45} />
        </Frame>
      );
    case "STRIDE":
      // content cards cascading toward publish
      return (
        <Frame>
          <rect x="5" y="9" width="16" height="12" {...S} opacity={0.35} />
          <rect x="8" y="12" width="16" height="12" {...S} opacity={0.6} />
          <rect x="11" y="15" width="16" height="12" {...S} className="g-slide" />
        </Frame>
      );
    case "GT-FRAMEWORK":
      // the gate: two posts, a bar, and the check that lets an agent through
      return (
        <Frame>
          <path d="M6 27V7M26 27V7M6 11h20" {...S} />
          <path d="M11 19l3.5 3.5L21 15" {...S} className="g-draw" />
        </Frame>
      );
    case "JOB-AGENT":
      // a form filling in, with the submit button left for the human
      return (
        <Frame>
          <rect x="6" y="4" width="20" height="24" {...S} />
          <rect x="10" y="9" width="12" height="1.6" fill={S.stroke} className="g-type" />
          <line x1="10" y1="15" x2="22" y2="15" {...S} opacity={0.45} />
          <rect x="15" y="20" width="7" height="4" {...S} className="blink" />
        </Frame>
      );
    case "GT-PROPOSAL":
      // a proposal page whose price is counted by code: text lines, then a sum bar
      return (
        <Frame>
          <rect x="7" y="4" width="18" height="24" {...S} />
          <line x1="11" y1="10" x2="21" y2="10" {...S} opacity={0.45} />
          <line x1="11" y1="14" x2="21" y2="14" {...S} opacity={0.45} />
          <rect x="11" y="20" width="10" height="3" fill={S.stroke} className="g-type" />
        </Frame>
      );
    case "STRIDE-SERVICE":
      // record a task: screen with a border and the red dot of a recording
      return (
        <Frame>
          <rect x="4" y="7" width="24" height="16" {...S} />
          <path d="M12 27h8M16 23v4" {...S} opacity={0.6} />
          <circle cx="16" cy="15" r="3" fill={S.stroke} className="g-pulse" />
        </Frame>
      );
    case "GREENAI":
      // a sprout: stem, two leaves, and the charge it trickles out
      return (
        <Frame>
          <path d="M16 28V14" {...S} />
          <path d="M16 16c-6 0-9-3-9-8 6 0 9 3 9 8zM16 20c5 0 8-2.5 8-7-5 0-8 2.5-8 7z" {...S} />
          <rect x="11" y="27" width="10" height="1.6" fill={S.stroke} className="g-type" />
        </Frame>
      );
    default:
      return (
        <Frame>
          <rect x="8" y="8" width="16" height="16" {...S} />
        </Frame>
      );
  }
}
