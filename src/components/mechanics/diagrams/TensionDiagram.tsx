import {
  AngleArc,
  ArrowDefs,
  Label,
  Layer,
  PALETTE,
  Vector,
} from "./_shared";
import type { DiagramProps } from "@/lib/mechanics/types";

/**
 * Frames:
 * 0 — Frame + horizontal beam, two pulleys, no load
 * 1 — Load hung asymmetrically — strings form a V from a junction node
 * 2 — Force vectors T1, T2, W drawn from the junction
 * 3 — Each tension resolved into x/y components (dashed)
 * 4 — Equations and the symmetric-case shortcut shown
 */
export function TensionDiagram({ frameIndex }: DiagramProps) {
  // Apparatus geometry
  const leftPulley = { x: 120, y: 100 };
  const rightPulley = { x: 680, y: 100 };
  // Junction (asymmetric: closer to right pulley)
  const J = { x: 460, y: 260 };
  // Load hangs straight down
  const load = { x: J.x, y: 360 };

  // Tension lines go from J toward each pulley; tension force vector points
  // FROM the junction OUTWARD along the rope (the rope pulls the junction).
  // We render them as arrows out from J toward the pulleys.
  const T1End = { x: J.x - 110, y: J.y - 80 }; // toward left pulley direction
  const T2End = { x: J.x + 70, y: J.y - 110 }; // toward right pulley (steeper)

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of tension in cables"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* === Frame 0 onwards: apparatus === */}
      <Layer show={frameIndex >= 0}>
        {/* horizontal beam */}
        <line
          x1={80}
          y1={100}
          x2={720}
          y2={100}
          stroke={PALETTE.ink}
          strokeWidth={3}
        />
        {/* vertical posts */}
        <line
          x1={80}
          y1={100}
          x2={80}
          y2={420}
          stroke={PALETTE.ink}
          strokeWidth={3}
        />
        <line
          x1={720}
          y1={100}
          x2={720}
          y2={420}
          stroke={PALETTE.ink}
          strokeWidth={3}
        />
        {/* base */}
        <line
          x1={60}
          y1={420}
          x2={740}
          y2={420}
          stroke={PALETTE.ink}
          strokeWidth={3}
        />
        {/* pulleys */}
        <circle cx={leftPulley.x} cy={leftPulley.y} r={6} fill={PALETTE.ink} />
        <circle cx={rightPulley.x} cy={rightPulley.y} r={6} fill={PALETTE.ink} />
      </Layer>

      {/* === Frame 1+: strings + load === */}
      <Layer show={frameIndex >= 1}>
        {/* strings from pulleys to junction */}
        <line
          x1={leftPulley.x}
          y1={leftPulley.y}
          x2={J.x}
          y2={J.y}
          stroke={PALETTE.mute}
          strokeWidth={1.75}
        />
        <line
          x1={rightPulley.x}
          y1={rightPulley.y}
          x2={J.x}
          y2={J.y}
          stroke={PALETTE.mute}
          strokeWidth={1.75}
        />
        {/* string from junction to load */}
        <line
          x1={J.x}
          y1={J.y}
          x2={load.x}
          y2={load.y}
          stroke={PALETTE.mute}
          strokeWidth={1.75}
        />
        {/* load */}
        <circle cx={load.x} cy={load.y} r={14} fill={PALETTE.ink} />
        <Label x={load.x + 28} y={load.y} color="amber" weight="bold">
          W = 4 N
        </Label>
        {/* junction node */}
        <circle cx={J.x} cy={J.y} r={4} fill={PALETTE.ink} />
        {/* horizontal reference at J */}
        <line
          x1={J.x - 130}
          y1={J.y}
          x2={J.x + 130}
          y2={J.y}
          stroke={PALETTE.faint}
          strokeWidth={1}
          strokeDasharray="3 4"
        />
      </Layer>

      {/* === Frame 2+: T1, T2, W vectors === */}
      <Layer show={frameIndex >= 2}>
        <Vector
          x1={J.x}
          y1={J.y}
          x2={T1End.x}
          y2={T1End.y}
          color="amber"
          strokeWidth={2.5}
        />
        <Vector
          x1={J.x}
          y1={J.y}
          x2={T2End.x}
          y2={T2End.y}
          color="amber"
          strokeWidth={2.5}
        />
        {/* W (down) */}
        <Vector
          x1={J.x}
          y1={J.y}
          x2={J.x}
          y2={J.y + 70}
          color="amber"
          strokeWidth={2.5}
        />
        <Label x={T1End.x - 18} y={T1End.y - 6} color="amber" weight="bold">
          T₁
        </Label>
        <Label x={T2End.x + 14} y={T2End.y - 6} color="amber" weight="bold">
          T₂
        </Label>
        <Label x={J.x + 14} y={J.y + 60} color="amber" weight="bold">
          W
        </Label>
        <AngleArc
          cx={J.x}
          cy={J.y}
          radius={36}
          startDeg={180}
          endDeg={216}
          text="θ₁ ≈ 38.5°"
        />
        <AngleArc
          cx={J.x}
          cy={J.y}
          radius={36}
          startDeg={302}
          endDeg={360}
          text="θ₂ ≈ 59.5°"
        />
      </Layer>

      {/* === Frame 3+: components (dashed) === */}
      <Layer show={frameIndex >= 3}>
        {/* T1 components */}
        <line
          x1={J.x}
          y1={J.y}
          x2={T1End.x}
          y2={J.y}
          stroke={PALETTE.teal}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <line
          x1={T1End.x}
          y1={J.y}
          x2={T1End.x}
          y2={T1End.y}
          stroke={PALETTE.teal}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        {/* T2 components */}
        <line
          x1={J.x}
          y1={J.y}
          x2={T2End.x}
          y2={J.y}
          stroke={PALETTE.teal}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <line
          x1={T2End.x}
          y1={J.y}
          x2={T2End.x}
          y2={T2End.y}
          stroke={PALETTE.teal}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <Label x={(J.x + T1End.x) / 2 - 4} y={J.y + 14} color="teal" size={11}>
          T₁ cos θ₁
        </Label>
        <Label x={(J.x + T2End.x) / 2 + 4} y={J.y + 14} color="teal" size={11}>
          T₂ cos θ₂
        </Label>
      </Layer>

      {/* === Frame 4: equations panel === */}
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
        <Label x={70} y={446} anchor="start" color="mute" size={12}>
          ΣFx = 0  →  T₁ cos θ₁ = T₂ cos θ₂
        </Label>
        <Label x={400} y={446} anchor="start" color="mute" size={12}>
          ΣFy = 0  →  T₁ sin θ₁ + T₂ sin θ₂ = W
        </Label>
        <Label x={70} y={462} anchor="start" color="amber" size={11}>
          Symmetric case (θ₁ = θ₂):  T₁ = T₂ = W ⁄ (2 sin θ)
        </Label>
      </Layer>
    </svg>
  );
}
