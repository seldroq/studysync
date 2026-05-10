import { ArrowDefs, Dim, Label, Layer, PALETTE, Vector } from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames for a simply supported beam:
 * 0 — Beam on pin (A) and roller (B), no loads
 * 1 — Three point loads w1, w2, w3 hung at C, D, E
 * 2 — Take moments about A — show w·d arms in teal
 * 3 — Reaction RB drawn at B
 * 4 — Reaction RA drawn at A — system solved
 */
export function BeamDiagram({ frameIndex }: DiagramProps) {
  const beamY = 220;
  const A = { x: 120, y: beamY };
  const B = { x: 700, y: beamY };

  // Reproduce report's geometry (scaled): AC=0.218, AD=0.445, AE=0.668, AB=0.888
  const total = 580; // pixel span A→B
  const xC = A.x + (0.218 / 0.888) * total;
  const xD = A.x + (0.445 / 0.888) * total;
  const xE = A.x + (0.668 / 0.888) * total;

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of reactions on a simply supported beam"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Beam + supports */}
      <Layer show={frameIndex >= 0}>
        <rect
          x={A.x}
          y={beamY - 10}
          width={total}
          height={20}
          fill={PALETTE.tealSoft}
          stroke={PALETTE.teal}
          strokeWidth={2}
        />
        {/* pin support (triangle) at A */}
        <polygon
          points={`${A.x - 16},${beamY + 60} ${A.x + 16},${beamY + 60} ${A.x},${beamY + 10}`}
          fill={PALETTE.ink}
        />
        <line
          x1={A.x - 24}
          y1={beamY + 60}
          x2={A.x + 24}
          y2={beamY + 60}
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
        <Label x={A.x} y={beamY + 80} weight="bold" color="ink">
          A (pin)
        </Label>
        {/* roller support at B */}
        <circle
          cx={B.x}
          cy={beamY + 30}
          r={14}
          fill="white"
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
        <line
          x1={B.x - 24}
          y1={beamY + 50}
          x2={B.x + 24}
          y2={beamY + 50}
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
        <Label x={B.x} y={beamY + 70} weight="bold" color="ink">
          B (roller)
        </Label>
        {/* dimension AB */}
        <Dim x1={A.x} y1={beamY + 100} x2={B.x} y2={beamY + 100} text="AB = 0.888 m" />
      </Layer>

      {/* Loads */}
      <Layer show={frameIndex >= 1}>
        <PointLoad x={xC} y={beamY} label="w₁ = 10 N" />
        <PointLoad x={xD} y={beamY} label="w₂ = 20 N" />
        <PointLoad x={xE} y={beamY} label="w₃ = 15 N" />
      </Layer>

      {/* Moment arms about A */}
      <Layer show={frameIndex >= 2}>
        <Dim x1={A.x} y1={beamY - 80} x2={xC} y2={beamY - 80} text="0.218" side="above" offset={0} />
        <Dim x1={A.x} y1={beamY - 110} x2={xD} y2={beamY - 110} text="0.445" side="above" offset={0} />
        <Dim x1={A.x} y1={beamY - 140} x2={xE} y2={beamY - 140} text="0.668" side="above" offset={0} />
        <Label x={400} y={70} color="teal" weight="bold">
          ΣMₐ = 0  →  RB · 0.888 = 10·0.218 + 20·0.445 + 15·0.668
        </Label>
      </Layer>

      {/* RB */}
      <Layer show={frameIndex >= 3}>
        <Vector x1={B.x} y1={beamY + 70} x2={B.x} y2={beamY - 5} color="teal" strokeWidth={3} />
        <Label x={B.x + 22} y={beamY + 30} color="teal" weight="bold">
          RB ≈ 23.22 N
        </Label>
      </Layer>

      {/* RA */}
      <Layer show={frameIndex >= 4}>
        <Vector x1={A.x} y1={beamY + 70} x2={A.x} y2={beamY - 5} color="teal" strokeWidth={3} />
        <Label x={A.x - 22} y={beamY + 30} color="teal" weight="bold" anchor="end">
          RA ≈ 21.78 N
        </Label>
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
          ΣFy = 0 → RA + RB = w₁ + w₂ + w₃ = 45 N → RA = 45 − 23.22 = 21.78 N
        </Label>
      </Layer>
    </svg>
  );
}

function PointLoad({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <Vector x1={x} y1={y - 60} x2={x} y2={y - 12} color="amber" strokeWidth={2.5} />
      <Label x={x} y={y - 75} color="amber" weight="bold" size={12}>
        {label}
      </Label>
    </g>
  );
}
