import { ArrowDefs, Label, Layer, PALETTE } from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames for the "house with a circular hole" composite (mirrors Shape 3 in the report):
 * 0 — Composite shape outline only
 * 1 — Decompose into rectangle (1) + triangle halves (3, 4) − circular hole (2)
 * 2 — Mark each part's individual centroid
 * 3 — Show ΣAᵢxᵢ / ΣAᵢ formula and weighted sum
 * 4 — Final centroid plotted on the shape
 */
export function CentroidDiagram({ frameIndex }: DiagramProps) {
  // Composite house: rectangle + triangular roof + circular hole on left
  const rectX = 220, rectY = 200, rectW = 360, rectH = 180;
  const apex = { x: rectX + rectW / 2, y: rectY - 110 };
  const holeC = { x: 290, y: 290 };

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of finding centroid of composite shape"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Reference axes */}
      <Layer show={frameIndex >= 0}>
        <line
          x1={120}
          y1={400}
          x2={720}
          y2={400}
          stroke={PALETTE.mute}
          strokeWidth={1}
          markerEnd="url(#arrow-ink)"
        />
        <line
          x1={120}
          y1={400}
          x2={120}
          y2={70}
          stroke={PALETTE.mute}
          strokeWidth={1}
          markerEnd="url(#arrow-ink)"
        />
        <Label x={130} y={395} color="mute" size={11} anchor="start">
          x
        </Label>
        <Label x={108} y={80} color="mute" size={11} anchor="end">
          y
        </Label>
        <Label x={108} y={395} color="mute" size={11} anchor="end">
          O
        </Label>
      </Layer>

      {/* Composite outline (always shown) */}
      <Layer show={frameIndex >= 0}>
        {/* outline path */}
        <path
          d={`M ${rectX} ${rectY + rectH} L ${rectX} ${rectY} L ${apex.x} ${apex.y} L ${rectX + rectW} ${rectY} L ${rectX + rectW} ${rectY + rectH} Z`}
          fill={frameIndex === 0 ? PALETTE.amberSoft : "transparent"}
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
        {frameIndex === 0 && (
          <circle
            cx={holeC.x}
            cy={holeC.y}
            r={26}
            fill={PALETTE.bg}
            stroke={PALETTE.ink}
            strokeWidth={2}
          />
        )}
      </Layer>

      {/* Decomposition with colored fills */}
      <Layer show={frameIndex >= 1}>
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          fill={PALETTE.amberSoft}
          stroke={PALETTE.amber}
          strokeWidth={1.5}
        />
        {/* triangle split */}
        <polygon
          points={`${rectX},${rectY} ${apex.x},${apex.y} ${apex.x},${rectY}`}
          fill={PALETTE.tealSoft}
          stroke={PALETTE.teal}
          strokeWidth={1.5}
        />
        <polygon
          points={`${apex.x},${rectY} ${apex.x},${apex.y} ${rectX + rectW},${rectY}`}
          fill="#a5f3fc"
          stroke={PALETTE.teal}
          strokeWidth={1.5}
        />
        {/* hole */}
        <circle
          cx={holeC.x}
          cy={holeC.y}
          r={26}
          fill={PALETTE.roseSoft}
          stroke={PALETTE.rose}
          strokeWidth={1.5}
        />
        <Label x={rectX + rectW / 2} y={rectY + rectH / 2 + 30} weight="bold" color="amber">
          ① rectangle
        </Label>
        <Label x={rectX + rectW / 4 - 4} y={rectY - 32} color="teal" weight="bold">
          ③ ½ roof
        </Label>
        <Label x={rectX + (3 * rectW) / 4 + 8} y={rectY - 32} color="teal" weight="bold">
          ④ ½ roof
        </Label>
        <Label x={holeC.x} y={holeC.y - 38} color="rose" weight="bold">
          ② hole (−)
        </Label>
      </Layer>

      {/* Sub-centroids */}
      <Layer show={frameIndex >= 2}>
        <CentroidMark cx={rectX + rectW / 2} cy={rectY + rectH / 2} color="amber" />
        <CentroidMark cx={rectX + rectW / 2 - 60} cy={rectY - 36} color="teal" />
        <CentroidMark cx={rectX + rectW / 2 + 60} cy={rectY - 36} color="teal" />
        <CentroidMark cx={holeC.x} cy={holeC.y} color="rose" />
      </Layer>

      {/* Equations panel */}
      <Layer show={frameIndex >= 3}>
        <rect
          x={40}
          y={420}
          width={720}
          height={50}
          fill="white"
          stroke={PALETTE.faint}
          rx={8}
        />
        <Label x={70} y={446} anchor="start" color="mute" size={12}>
          X̄ = ( ΣAᵢxᵢ ) ⁄ ( ΣAᵢ ) &nbsp;&nbsp;|&nbsp;&nbsp; Ȳ = ( ΣAᵢyᵢ ) ⁄ ( ΣAᵢ )
        </Label>
        <Label x={70} y={462} anchor="start" color="rose" size={11}>
          Holes contribute negative area → subtract A₂ x₂ and A₂ y₂.
        </Label>
      </Layer>

      {/* Final centroid */}
      <Layer show={frameIndex >= 4}>
        <CentroidMark
          cx={rectX + rectW / 2 + 12}
          cy={rectY + rectH / 2 - 10}
          color="ink"
          big
        />
        <Label
          x={rectX + rectW / 2 + 30}
          y={rectY + rectH / 2 - 26}
          anchor="start"
          weight="bold"
        >
          C ≈ (16, 21) cm
        </Label>
      </Layer>
    </svg>
  );
}

function CentroidMark({
  cx,
  cy,
  color,
  big = false,
}: {
  cx: number;
  cy: number;
  color: "amber" | "teal" | "rose" | "ink";
  big?: boolean;
}) {
  const stroke =
    color === "amber"
      ? PALETTE.amber
      : color === "teal"
        ? PALETTE.teal
        : color === "rose"
          ? PALETTE.rose
          : PALETTE.ink;
  const r = big ? 8 : 5;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="white" stroke={stroke} strokeWidth={2} />
      <line
        x1={cx - r}
        y1={cy}
        x2={cx + r}
        y2={cy}
        stroke={stroke}
        strokeWidth={1.25}
      />
      <line
        x1={cx}
        y1={cy - r}
        x2={cx}
        y2={cy + r}
        stroke={stroke}
        strokeWidth={1.25}
      />
    </g>
  );
}
