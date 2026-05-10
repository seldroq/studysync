import {
  AngleArc,
  ArrowDefs,
  Ground,
  Label,
  Layer,
  PALETTE,
  Vector,
} from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames for friction on an inclined plane:
 * 0 — Inclined plank with adjustable angle θ, box at rest on it
 * 1 — Pulley at top, string over the pulley, hanger off the end with applied load P
 * 2 — Free-body diagram on the box: W (down), N (perp to slope), f (along slope, opposing motion)
 * 3 — Components: W resolved into W cosθ (perp) and W sinθ (along); equilibrium equations
 * 4 — Mini graph: F vs N for three readings, slope = μ
 */
export function FrictionDiagram({ frameIndex }: DiagramProps) {
  // Ramp geometry
  const baseY = 360;
  const baseX0 = 100;
  const baseX1 = 580;
  const peakX = 580;
  const peakY = 180;
  const theta = 11; // degrees, matches the report
  // Box position on the ramp (about 60% up)
  const t = 0.55;
  const boxC = {
    x: baseX0 + t * (peakX - baseX0),
    y: baseY + t * (peakY - baseY),
  };
  // Slope unit vectors
  const slopeAngleRad = Math.atan2(peakY - baseY, peakX - baseX0); // negative because peak above base
  const ux = Math.cos(slopeAngleRad);
  const uy = Math.sin(slopeAngleRad);
  // Perpendicular to slope (outward from ramp surface)
  const nx = -uy;
  const ny = ux;

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of friction on an inclined plane"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Ramp */}
      <Layer show={frameIndex >= 0}>
        <Ground x={baseX0 - 20} y={baseY + 30} width={baseX1 - baseX0 + 60} />
        <polygon
          points={`${baseX0},${baseY} ${peakX},${baseY} ${peakX},${peakY}`}
          fill={PALETTE.amberSoft}
          stroke={PALETTE.amber}
          strokeWidth={2}
        />
        {/* Box on the ramp */}
        <g
          transform={`translate(${boxC.x}, ${boxC.y}) rotate(${(slopeAngleRad * 180) / Math.PI})`}
        >
          <rect
            x={-30}
            y={-50}
            width={60}
            height={42}
            fill={PALETTE.tealSoft}
            stroke={PALETTE.teal}
            strokeWidth={2}
            rx={3}
          />
          <Label x={0} y={-29} weight="bold" color="teal" size={12}>
            box
          </Label>
        </g>
        <AngleArc
          cx={peakX}
          cy={baseY}
          radius={60}
          startDeg={180}
          endDeg={180 + theta}
          text={`θ = ${theta}°`}
        />
      </Layer>

      {/* Pulley + hanger */}
      <Layer show={frameIndex >= 1}>
        <circle cx={peakX} cy={peakY - 14} r={10} fill="white" stroke={PALETTE.ink} strokeWidth={2} />
        {/* string from box up the slope to pulley, then down to hanger */}
        <line
          x1={boxC.x + 30 * ux}
          y1={boxC.y + 30 * uy - 25 * nx}
          x2={peakX}
          y2={peakY - 14}
          stroke={PALETTE.mute}
          strokeWidth={1.5}
        />
        <line
          x1={peakX}
          y1={peakY - 14}
          x2={peakX}
          y2={peakY + 130}
          stroke={PALETTE.mute}
          strokeWidth={1.5}
        />
        <rect
          x={peakX - 18}
          y={peakY + 130}
          width={36}
          height={28}
          fill={PALETTE.ink}
          rx={3}
        />
        <Label x={peakX + 28} y={peakY + 145} color="amber" weight="bold" anchor="start">
          P (applied load)
        </Label>
      </Layer>

      {/* FBD on the box: W down, N perp, f along slope */}
      <Layer show={frameIndex >= 2}>
        {/* W */}
        <Vector
          x1={boxC.x}
          y1={boxC.y - 20}
          x2={boxC.x}
          y2={boxC.y + 50}
          color="ink"
          strokeWidth={2.5}
        />
        <Label x={boxC.x + 20} y={boxC.y + 40} weight="bold">
          W
        </Label>
        {/* N (perpendicular to slope, outward = upward-leftward) */}
        <Vector
          x1={boxC.x}
          y1={boxC.y - 30}
          x2={boxC.x + 70 * nx}
          y2={boxC.y + 70 * ny - 30}
          color="teal"
          strokeWidth={2.5}
        />
        <Label
          x={boxC.x + 70 * nx + 4}
          y={boxC.y + 70 * ny - 40}
          color="teal"
          weight="bold"
        >
          N
        </Label>
        {/* friction f, opposing impending motion (down the slope when box about to slide up) */}
        <Vector
          x1={boxC.x - 20 * ux}
          y1={boxC.y - 20 * uy - 22 * nx}
          x2={boxC.x - 80 * ux}
          y2={boxC.y - 80 * uy - 22 * nx}
          color="amber"
          strokeWidth={2.5}
        />
        <Label
          x={boxC.x - 90 * ux}
          y={boxC.y - 90 * uy - 26 * nx}
          color="amber"
          weight="bold"
        >
          f
        </Label>
      </Layer>

      {/* Component decomposition + equation panel */}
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
        <Label x={70} y={444} anchor="start" color="mute" size={12}>
          ΣF⊥ = 0  →  N = W cos θ
        </Label>
        <Label x={300} y={444} anchor="start" color="mute" size={12}>
          ΣF∥ = 0  →  P − f − W sin θ = 0
        </Label>
        <Label x={560} y={444} anchor="start" color="amber" size={12}>
          μ = f ⁄ N
        </Label>
        <Label x={70} y={462} anchor="start" color="mute" size={11}>
          So f = P − W sin θ.  μ also equals the slope of the f-vs-N line.
        </Label>
      </Layer>

      {/* Mini graph in the corner */}
      <Layer show={frameIndex >= 4}>
        <g transform="translate(560, 60)">
          <rect x={0} y={0} width={200} height={140} fill="white" stroke={PALETTE.faint} rx={6} />
          {/* axes */}
          <line x1={20} y1={120} x2={180} y2={120} stroke={PALETTE.mute} strokeWidth={1} />
          <line x1={20} y1={120} x2={20} y2={20} stroke={PALETTE.mute} strokeWidth={1} />
          {/* trend line: slope ≈ 0.34 */}
          <line x1={20} y1={120} x2={180} y2={45} stroke={PALETTE.amber} strokeWidth={2} />
          {/* points */}
          <circle cx={45} cy={108} r={3} fill={PALETTE.amber} />
          <circle cx={95} cy={84} r={3} fill={PALETTE.amber} />
          <circle cx={155} cy={56} r={3} fill={PALETTE.amber} />
          <Label x={100} y={138} color="mute" size={10}>
            Normal force N
          </Label>
          <Label x={6} y={70} color="mute" size={10} anchor="start">
            f
          </Label>
          <Label x={170} y={32} color="amber" size={11} anchor="end">
            slope = μ
          </Label>
        </g>
      </Layer>
    </svg>
  );
}
