import type { ComponentType } from "react";
import type { DiagramProps } from "@/lib/mechanics/types";
import { BeamDiagram } from "./BeamDiagram";
import { CentroidDiagram } from "./CentroidDiagram";
import { FrictionDiagram } from "./FrictionDiagram";
import { JibCraneDiagram } from "./JibCraneDiagram";
import { MomentsDiagram } from "./MomentsDiagram";
import { TensionDiagram } from "./TensionDiagram";
import { UnitsDiagram } from "./UnitsDiagram";

export const diagramRegistry: Record<string, ComponentType<DiagramProps>> = {
  units: UnitsDiagram,
  tension: TensionDiagram,
  "jib-crane": JibCraneDiagram,
  centroid: CentroidDiagram,
  "beam-reactions": BeamDiagram,
  moments: MomentsDiagram,
  friction: FrictionDiagram,
};
