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
 * Frames:
 * 0 — Bare apparatus (vertical post, chain, jib, horizontal link, hanger)
 * 1 — Load applied
 * 2 — FBD at the joint J (where chain + jib meet) — show Fc and Fj
 * 3 — Resolve into components (Fc cos α, Fc sin α and Fj cos β, Fj sin β)
 * 4 — Result: chain in tension, jib in compression, Fc ≈ 1.15 Fj
 */
export function JibCraneDiagram({ frameIndex }: DiagramProps) {
  // Geometry of the crane
  const post = { top: 80, bottom: 400, x: 200 };
  const J = { x: 580, y: 230 }; // joint where chain + jib meet
  const chainTop = { x: post.x, y: post.top + 20 };
  const jibBase = { x: post.x, y: 360 };

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-auto w-full"
      role="img"
      aria-label="Step-wise diagram of forces in a jib crane"
    >
      <ArrowDefs />
      <rect x={0} y={0} width={800} height={480} fill={PALETTE.bg} />

      {/* Apparatus */}
      <Layer show={frameIndex >= 0}>
        {/* base */}
        <Ground x={140} y={400} width={120} />
        {/* vertical post */}
        <line
          x1={post.x}
          y1={post.top}
          x2={post.x}
          y2={post.bottom}
          stroke={PALETTE.ink}
          strokeWidth={4}
        />
        {/* chain (top member) */}
        <line
          x1={chainTop.x}
          y1={chainTop.y}
          x2={J.x}
          y2={J.y}
          stroke={PALETTE.amber}
          strokeWidth={2.5}
          strokeDasharray="6 3"
        />
        <Label x={380} y={140} color="amber" weight="bold">
          Chain (tension)
        </Label>
        {/* jib (bottom member, compression) */}
        <line
          x1={jibBase.x}
          y1={jibBase.y}
          x2={J.x}
          y2={J.y}
          stroke={PALETTE.teal}
          strokeWidth={5}
        />
        <Label x={380} y={335} color="teal" weight="bold">
          Jib (compression)
        </Label>
        {/* joint */}
        <circle cx={J.x} cy={J.y} r={6} fill={PALETTE.ink} />
        <Label x={J.x + 14} y={J.y - 8} color="mute" size={11}>
          Joint J
        </Label>
        {/* hanger string + plate */}
        <line
          x1={J.x}
          y1={J.y}
          x2={J.x}
          y2={J.y + 60}
          stroke={PALETTE.mute}
          strokeWidth={1.25}
        />
      </Layer>

      {/* Load */}
      <Layer show={frameIndex >= 1}>
        <rect
          x={J.x - 22}
          y={J.y + 60}
          width={44}
          height={28}
          fill={PALETTE.ink}
          rx={3}
        />
        <Label x={J.x} y={J.y + 110} color="amber" weight="bold">
          W = 4 N
        </Label>
      </Layer>

      {/* FBD vectors at joint */}
      <Layer show={frameIndex >= 2}>
        {/* Fc — pulls joint up-and-to-the-left along the chain */}
        <Vector
          x1={J.x}
          y1={J.y}
          x2={J.x - 130}
          y2={J.y - 80}
          color="amber"
          strokeWidth={3}
        />
        <Label x={J.x - 110} y={J.y - 95} color="amber" weight="bold">
          Fc
        </Label>
        {/* Fj — pushes joint up-and-to-the-right along the jib */}
        <Vector
          x1={J.x}
          y1={J.y}
          x2={J.x - 110}
          y2={J.y + 70}
          color="teal"
          strokeWidth={3}
        />
        <Label x={J.x - 130} y={J.y + 60} color="teal" weight="bold">
          Fj
        </Label>
        {/* W — straight down */}
        <Vector
          x1={J.x}
          y1={J.y}
          x2={J.x}
          y2={J.y + 50}
          color="ink"
          strokeWidth={2.5}
        />
        <Label x={J.x + 18} y={J.y + 38} weight="bold">
          W
        </Label>
        <AngleArc
          cx={J.x}
          cy={J.y}
          radius={32}
          startDeg={180}
          endDeg={212}
          text="α (chain)"
        />
        <AngleArc
          cx={J.x}
          cy={J.y}
          radius={32}
          startDeg={148}
          endDeg={180}
          text="β (jib)"
        />
      </Layer>

      {/* Components dashed */}
      <Layer show={frameIndex >= 3}>
        <line
          x1={J.x}
          y1={J.y}
          x2={J.x - 130}
          y2={J.y}
          stroke={PALETTE.amber}
          strokeWidth={1.25}
          strokeDasharray="3 4"
        />
        <line
          x1={J.x - 130}
          y1={J.y}
          x2={J.x - 130}
          y2={J.y - 80}
          stroke={PALETTE.amber}
          strokeWidth={1.25}
          strokeDasharray="3 4"
        />
        <line
          x1={J.x - 110}
          y1={J.y}
          x2={J.x - 110}
          y2={J.y + 70}
          stroke={PALETTE.teal}
          strokeWidth={1.25}
          strokeDasharray="3 4"
        />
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
        <Label x={70} y={446} anchor="start" color="mute" size={12}>
          ΣFx = 0 → Fc cos α = Fj cos β
        </Label>
        <Label x={400} y={446} anchor="start" color="mute" size={12}>
          ΣFy = 0 → Fc sin α + Fj sin β = W
        </Label>
        <Label x={70} y={462} anchor="start" color="amber" size={11}>
          For 2 N load → Fc ≈ 1.15 · Fj  → Fj ≈ 1.73 N, Fc ≈ 1.99 N
        </Label>
      </Layer>
    </svg>
  );
}
