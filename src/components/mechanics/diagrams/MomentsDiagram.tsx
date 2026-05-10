import { ArrowDefs, Label, Layer, PALETTE } from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames for the principle of moments disk apparatus:
 * 0 — Disk + 5 hangers labelled A–E (no loads)
 * 1 — Loads applied (1 N each, but A–C tend clockwise, D–E counter-clockwise)
 * 2 — Lines of action drawn for every string (extending past the pivot)
 * 3 — Perpendicular distances dropped from pivot to each line of action
 * 4 — Sum check: ΣM_cw vs ΣM_acw with the report's numbers
 */
export function MomentsDiagram({ frameIndex }: DiagramProps) {
  const pivot = { x: 400, y: 220 };
  // Hangers around the disk — angles (deg from +x, mathematically counter-clockwise)
  const hangers = [
    { id: "A", angle: 320, color: PALETTE.amber, sense: "cw", d: 0.098 },
    { id: "B", angle: 295, color: PALETTE.amber, sense: "cw", d: 0.033 },
    { id: "C", angle: 25, color: PALETTE.amber, sense: "cw", d: 0.025 },
    { id: "D", angle: 150, color: PALETTE.teal, sense: "acw", d: 0.057 },
    { id: "E", angle: 215, color: PALETTE.teal, sense: "acw", d: 0.109 },
  ];
  const R = 130; // disk radius

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of principle of moments"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Disk + pivot + hanger nodes */}
      <Layer show={frameIndex >= 0}>
        <circle
          cx={pivot.x}
          cy={pivot.y}
          r={R}
          fill="white"
          stroke={PALETTE.faint}
          strokeWidth={2}
        />
        <circle cx={pivot.x} cy={pivot.y} r={5} fill={PALETTE.ink} />
        <Label x={pivot.x} y={pivot.y - 14} color="mute" size={11}>
          pivot
        </Label>
        {hangers.map((h) => {
          const px = pivot.x + R * Math.cos((h.angle * Math.PI) / 180);
          const py = pivot.y + R * Math.sin((h.angle * Math.PI) / 180);
          return (
            <g key={h.id}>
              <circle cx={px} cy={py} r={5} fill={h.color} />
              <Label
                x={px + 18 * Math.cos((h.angle * Math.PI) / 180)}
                y={py + 18 * Math.sin((h.angle * Math.PI) / 180)}
                color="ink"
                weight="bold"
                size={13}
              >
                {h.id}
              </Label>
            </g>
          );
        })}
      </Layer>

      {/* Loads (force vectors hanging straight down off each hanger) */}
      <Layer show={frameIndex >= 1}>
        {hangers.map((h) => {
          const px = pivot.x + R * Math.cos((h.angle * Math.PI) / 180);
          const py = pivot.y + R * Math.sin((h.angle * Math.PI) / 180);
          return (
            <g key={`load-${h.id}`}>
              <line
                x1={px}
                y1={py}
                x2={px}
                y2={py + 40}
                stroke={PALETTE.mute}
                strokeWidth={1}
              />
              <rect
                x={px - 8}
                y={py + 40}
                width={16}
                height={10}
                fill={h.color}
              />
            </g>
          );
        })}
        <Label x={pivot.x} y={400} color="mute" size={11}>
          1 N each — A,B,C produce CW moments; D,E produce ACW
        </Label>
      </Layer>

      {/* Lines of action through hanger pulleys (the strings actually pass over
          pulleys at the hanger positions; the line of action is from pivot
          past the pulley toward the hanging weight) */}
      <Layer show={frameIndex >= 2}>
        {hangers.map((h) => {
          const px = pivot.x + R * Math.cos((h.angle * Math.PI) / 180);
          const py = pivot.y + R * Math.sin((h.angle * Math.PI) / 180);
          // The line of action is the (vertical) hanging string through (px, py).
          return (
            <line
              key={`loa-${h.id}`}
              x1={px}
              y1={py - 60}
              x2={px}
              y2={py + 70}
              stroke={h.color}
              strokeWidth={1.25}
              strokeDasharray="3 4"
              opacity={0.55}
            />
          );
        })}
      </Layer>

      {/* Perpendicular distances from pivot to each (vertical) line of action.
          Since the lines are vertical, the perpendicular is horizontal. */}
      <Layer show={frameIndex >= 3}>
        {hangers.map((h) => {
          const px = pivot.x + R * Math.cos((h.angle * Math.PI) / 180);
          return (
            <line
              key={`perp-${h.id}`}
              x1={pivot.x}
              y1={pivot.y}
              x2={px}
              y2={pivot.y}
              stroke={h.color}
              strokeWidth={2}
            />
          );
        })}
      </Layer>

      {/* Equation strip */}
      <Layer show={frameIndex >= 4}>
        <rect
          x={40}
          y={420}
          width={720}
          height={50}
          fill="white"
          stroke={PALETTE.faint}
          rx={8}
        />
        <Label x={70} y={446} anchor="start" color="amber" size={12}>
          ΣM_cw  = 0.098 + 0.033 + 0.025 = 0.156 N·m
        </Label>
        <Label x={400} y={446} anchor="start" color="teal" size={12}>
          ΣM_acw = 0.057 + 0.109 = 0.166 N·m
        </Label>
        <Label x={70} y={462} anchor="start" color="mute" size={11}>
          Difference 0.010 N·m → small experimental error (perpendicular-distance estimation).
        </Label>
      </Layer>
    </svg>
  );
}
