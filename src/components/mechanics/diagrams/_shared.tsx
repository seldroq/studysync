import { cn } from "@/lib/utils";

export const PALETTE = {
  ink: "#1c1917", // stone-900
  mute: "#78716c", // stone-500
  faint: "#d6d3d1", // stone-300
  bg: "#fafaf9", // stone-50
  amber: "#d97706", // amber-600 (force / load)
  amberSoft: "#fef3c7", // amber-100
  teal: "#0d9488", // teal-600 (reaction / internal)
  tealSoft: "#ccfbf1", // teal-100
  rose: "#e11d48", // rose-600 (negative / hole)
  roseSoft: "#ffe4e6", // rose-100
  ring: "#a8a29e", // stone-400
} as const;

export type LayerProps = {
  show: boolean;
  children: React.ReactNode;
  className?: string;
};

/** A reveal layer — fades in/out based on `show`. */
export function Layer({ show, children, className }: LayerProps) {
  return (
    <g
      className={cn(
        "transition-opacity duration-500 ease-out",
        show ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {children}
    </g>
  );
}

/** Defs block for arrowhead markers. Drop one of these into each diagram's <svg>. */
export function ArrowDefs() {
  return (
    <defs>
      <marker
        id="arrow-amber"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill={PALETTE.amber} />
      </marker>
      <marker
        id="arrow-teal"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill={PALETTE.teal} />
      </marker>
      <marker
        id="arrow-ink"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill={PALETTE.ink} />
      </marker>
      <marker
        id="arrow-rose"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill={PALETTE.rose} />
      </marker>
    </defs>
  );
}

type VectorProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: "amber" | "teal" | "ink" | "rose";
  strokeWidth?: number;
  dashed?: boolean;
};

/** A vector arrow from (x1,y1) to (x2,y2). */
export function Vector({
  x1,
  y1,
  x2,
  y2,
  color = "amber",
  strokeWidth = 2.25,
  dashed = false,
}: VectorProps) {
  const stroke =
    color === "amber"
      ? PALETTE.amber
      : color === "teal"
        ? PALETTE.teal
        : color === "rose"
          ? PALETTE.rose
          : PALETTE.ink;
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={stroke}
      strokeWidth={strokeWidth}
      markerEnd={`url(#arrow-${color})`}
      strokeDasharray={dashed ? "4 4" : undefined}
      strokeLinecap="round"
    />
  );
}

type LabelProps = {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  weight?: "normal" | "medium" | "bold";
  color?: "ink" | "mute" | "amber" | "teal" | "rose";
  anchor?: "start" | "middle" | "end";
  italic?: boolean;
};

export function Label({
  x,
  y,
  children,
  size = 13,
  weight = "medium",
  color = "ink",
  anchor = "middle",
  italic = false,
}: LabelProps) {
  const fill =
    color === "ink"
      ? PALETTE.ink
      : color === "mute"
        ? PALETTE.mute
        : color === "amber"
          ? PALETTE.amber
          : color === "teal"
            ? PALETTE.teal
            : PALETTE.rose;
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontFamily="var(--font-geist), ui-sans-serif, system-ui"
      fontWeight={weight === "bold" ? 600 : weight === "medium" ? 500 : 400}
      fontStyle={italic ? "italic" : "normal"}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="middle"
    >
      {children}
    </text>
  );
}

type DimProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  text: string;
  offset?: number;
  side?: "above" | "below" | "left" | "right";
};

/** A dimension line with double-headed arrows and a label. */
export function Dim({
  x1,
  y1,
  x2,
  y2,
  text,
  offset = 0,
  side = "below",
}: DimProps) {
  const dx = side === "above" ? 0 : side === "below" ? 0 : side === "left" ? -offset : offset;
  const dy = side === "above" ? -offset : side === "below" ? offset : 0;
  const lx1 = x1 + dx;
  const ly1 = y1 + dy;
  const lx2 = x2 + dx;
  const ly2 = y2 + dy;
  const mx = (lx1 + lx2) / 2;
  const my = (ly1 + ly2) / 2;
  const labelDx = side === "above" ? 0 : side === "below" ? 0 : side === "left" ? -10 : 10;
  const labelDy = side === "above" ? -8 : side === "below" ? 12 : 0;
  return (
    <g>
      <line
        x1={lx1}
        y1={ly1}
        x2={lx2}
        y2={ly2}
        stroke={PALETTE.mute}
        strokeWidth={1}
        markerStart="url(#arrow-ink)"
        markerEnd="url(#arrow-ink)"
      />
      <Label x={mx + labelDx} y={my + labelDy} color="mute" size={11}>
        {text}
      </Label>
    </g>
  );
}

type AngleArcProps = {
  cx: number;
  cy: number;
  radius?: number;
  startDeg: number;
  endDeg: number;
  text: string;
};

/** A small arc indicating an angle, with a label. */
export function AngleArc({
  cx,
  cy,
  radius = 22,
  startDeg,
  endDeg,
  text,
}: AngleArcProps) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(toRad(startDeg));
  const y1 = cy + radius * Math.sin(toRad(startDeg));
  const x2 = cx + radius * Math.cos(toRad(endDeg));
  const y2 = cy + radius * Math.sin(toRad(endDeg));
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 1 : 0;
  const midDeg = (startDeg + endDeg) / 2;
  const lx = cx + (radius + 14) * Math.cos(toRad(midDeg));
  const ly = cy + (radius + 14) * Math.sin(toRad(midDeg));
  return (
    <g>
      <path
        d={`M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke={PALETTE.mute}
        strokeWidth={1.25}
      />
      <Label x={lx} y={ly} color="mute" size={11} italic>
        {text}
      </Label>
    </g>
  );
}

/** A subtle rectangular hatched ground / fixture. */
export function Ground({ x, y, width }: { x: number; y: number; width: number }) {
  const lines: React.ReactNode[] = [];
  const step = 8;
  for (let i = 0; i < width; i += step) {
    lines.push(
      <line
        key={i}
        x1={x + i}
        y1={y}
        x2={x + i - 6}
        y2={y + 8}
        stroke={PALETTE.mute}
        strokeWidth={1}
      />,
    );
  }
  return (
    <g>
      <line
        x1={x}
        y1={y}
        x2={x + width}
        y2={y}
        stroke={PALETTE.ink}
        strokeWidth={1.5}
      />
      {lines}
    </g>
  );
}
