import {
  ArrowDefs,
  Dim,
  Label,
  Layer,
  PALETTE,
} from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames:
 * 0 — Cube measured (length, width, height)
 * 1 — Beam measured (long thin block)
 * 2 — Cylinder measured (radius + height)
 * 3 — Plot decomposed into 3 rectangles
 */
export function UnitsDiagram({ frameIndex }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of measurement and unit conversion"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Frame 0: Cube */}
      <Layer show={frameIndex === 0}>
        <g transform="translate(280, 110)">
          {/* front face */}
          <rect
            x={0}
            y={0}
            width={180}
            height={180}
            fill={PALETTE.amberSoft}
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          {/* top face */}
          <polygon
            points="0,0 40,-40 220,-40 180,0"
            fill="#fde68a"
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          {/* right face */}
          <polygon
            points="180,0 220,-40 220,140 180,180"
            fill="#fcd34d"
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          <Dim x1={0} y1={195} x2={180} y2={195} text="L = 4 in / 10.2 cm" />
          <Dim
            x1={195}
            y1={0}
            x2={195}
            y2={180}
            text="H ≈ 4 in"
            side="right"
            offset={0}
          />
          <Label x={245} y={-25} color="mute" size={11}>
            W ≈ 4 in
          </Label>
        </g>
        <Label x={400} y={350} size={14} weight="bold">
          Cube — V = L × W × H
        </Label>
        <Label x={400} y={372} color="mute" size={12}>
          Each dimension measured 3 times, then averaged
        </Label>
      </Layer>

      {/* Frame 1: Beam */}
      <Layer show={frameIndex === 1}>
        <g transform="translate(120, 180)">
          <rect
            x={0}
            y={0}
            width={560}
            height={50}
            fill={PALETTE.amberSoft}
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          <polygon
            points="0,0 16,-16 576,-16 560,0"
            fill="#fde68a"
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          <polygon
            points="560,0 576,-16 576,34 560,50"
            fill="#fcd34d"
            stroke={PALETTE.amber}
            strokeWidth={2}
          />
          <Dim
            x1={0}
            y1={70}
            x2={560}
            y2={70}
            text="L = 30.52 in / 77.56 cm"
          />
          <Dim
            x1={580}
            y1={0}
            x2={580}
            y2={50}
            text="H = 1.5 in"
            side="right"
            offset={0}
          />
        </g>
        <Label x={400} y={350} size={14} weight="bold">
          Beam — long, thin rectangular prism
        </Label>
        <Label x={400} y={372} color="mute" size={12}>
          A = L × W &nbsp;|&nbsp; V = L × W × H
        </Label>
      </Layer>

      {/* Frame 2: Cylinder */}
      <Layer show={frameIndex === 2}>
        <g transform="translate(360, 110)">
          {/* body */}
          <rect
            x={-50}
            y={20}
            width={100}
            height={220}
            fill={PALETTE.tealSoft}
            stroke={PALETTE.teal}
            strokeWidth={2}
          />
          {/* top ellipse */}
          <ellipse
            cx={0}
            cy={20}
            rx={50}
            ry={14}
            fill="#a5f3fc"
            stroke={PALETTE.teal}
            strokeWidth={2}
          />
          {/* bottom curve */}
          <path
            d="M -50 240 A 50 14 0 0 0 50 240"
            fill="none"
            stroke={PALETTE.teal}
            strokeWidth={2}
          />
          {/* radius arrow */}
          <line
            x1={0}
            y1={20}
            x2={50}
            y2={20}
            stroke={PALETTE.ink}
            strokeWidth={1.25}
            markerEnd="url(#arrow-ink)"
          />
          <Label x={25} y={10} color="mute" size={11} italic>
            r = 1.97 in
          </Label>
          {/* height */}
          <Dim
            x1={70}
            y1={20}
            x2={70}
            y2={240}
            text="h = 8 in"
            side="right"
            offset={0}
          />
        </g>
        <Label x={400} y={360} size={14} weight="bold">
          Cylinder — TSA = 2πr² + 2πrh, V = πr²h
        </Label>
        <Label x={400} y={382} color="mute" size={12}>
          Cross-section is a circle: A = πr²
        </Label>
      </Layer>

      {/* Frame 3: Plot decomposed */}
      <Layer show={frameIndex === 3}>
        {/* big bottom rectangle */}
        <rect
          x={140}
          y={170}
          width={520}
          height={210}
          fill={PALETTE.tealSoft}
          stroke={PALETTE.teal}
          strokeWidth={2}
        />
        {/* top-left rectangle */}
        <rect
          x={140}
          y={70}
          width={170}
          height={100}
          fill={PALETTE.amberSoft}
          stroke={PALETTE.amber}
          strokeWidth={2}
        />
        {/* top-right rectangle */}
        <rect
          x={520}
          y={70}
          width={140}
          height={100}
          fill={PALETTE.amberSoft}
          stroke={PALETTE.amber}
          strokeWidth={2}
        />
        <Label x={225} y={120} color="amber">
          ① 167 × 81 in
        </Label>
        <Label x={590} y={120} color="amber">
          ② 150 × 68 in
        </Label>
        <Label x={400} y={275} color="teal">
          ③ 702 × 648 in
        </Label>
        <Label x={400} y={420} size={13} weight="bold">
          Total area = ① + ② + ③ ≈ 478 844 in² ≈ 309 m²
        </Label>
        <Label x={400} y={440} color="mute" size={12}>
          Compared to Google Maps reading: 303.42 m² (1.81 % error)
        </Label>
      </Layer>
    </svg>
  );
}
