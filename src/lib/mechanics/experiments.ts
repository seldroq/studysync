import type { Experiment } from "./types";

export const experiments: Experiment[] = [
  {
    slug: "units",
    number: "01",
    title: "System of Units & Unit Conversions",
    oneLiner:
      "Why 1 in² is not 2.54 cm² — the squared-and-cubed trap that wrecks half of all calculations.",
    bigIdea:
      "Engineering data flows in two unit systems — SI (m, kg, N) and FPS (ft, lb, lbf). The catch: when a unit is squared or cubed, the conversion factor must be too. This experiment measures a wooden cube, beam, concrete cylinder, and a real plot — three times each — then converts and cross-checks against Google Maps. Every error you see in the report (≤2 %) traces back to either rounding in averaging or forgetting to cube a factor.",
    formulas: [
      { label: "Length", tex: "1\\,\\text{in} = 2.54\\,\\text{cm},\\quad 1\\,\\text{ft} = 12\\,\\text{in},\\quad 1\\,\\text{mile} = 1.609\\,\\text{km}" },
      { label: "Area (squared)", tex: "1\\,\\text{in}^2 = (2.54)^2\\,\\text{cm}^2 = 6.4516\\,\\text{cm}^2" },
      { label: "Volume (cubed)", tex: "1\\,\\text{in}^3 = (2.54)^3\\,\\text{cm}^3 = 16.387\\,\\text{cm}^3" },
      { label: "Cylinder TSA", tex: "A_{\\text{tot}} = 2\\pi r^2 + 2\\pi r h" },
      { label: "Cylinder volume", tex: "V = \\pi r^2 h" },
      { label: "% Error", tex: "\\varepsilon = \\dfrac{|x_{\\text{measured}} - x_{\\text{reference}}|}{x_{\\text{reference}}} \\times 100\\%" },
    ],
    steps: [
      "Cube — measure L, W, H three times each in inches, cm, and mm; average to suppress reading error.",
      "Beam — long, thin prism: same drill (L, W, H ×3); area is L·W, volume is L·W·H.",
      "Cylinder — measure radius r and height h. Compute cross-section πr², total surface 2πr² + 2πrh, and volume πr²h.",
      "Plot — split the irregular ground into three rectangles, sum their areas, and verify against Google Maps' 'Measure distance' tool.",
    ],
    watchOuts: [
      {
        title: "Square & cube the conversion factor",
        body: "1 in = 2.54 cm — fine. But 1 in² = 6.4516 cm² and 1 in³ = 16.387 cm³. Forgetting this gives errors of hundreds of percent.",
      },
      {
        title: "Average three readings",
        body: "Single measurements drift. Take three, average, then convert. The lab report's < 2 % error comes from this discipline alone.",
      },
      {
        title: "Marla, Kanal, Acre",
        body: "Local units the examiner may ask: 1 marla = 272 ft² (commercial) or 252 ft² (residential), 1 kanal = 20 marla, 1 acre = 8 kanal.",
      },
      {
        title: "Decompose, don't guess",
        body: "Irregular plots are sums (or differences) of standard shapes. Sketch the split before you measure.",
      },
    ],
    mnemonics: [
      {
        hook: "“Square the unit, square the factor.”",
        explain: "Whenever a unit appears with an exponent, the conversion factor takes the same exponent. Cubed too.",
      },
      {
        hook: "“Three reads, one truth.”",
        explain: "Always measure each dimension three times and average — the report's accuracy hinges on this.",
      },
    ],
    vivaQA: [
      { q: "What's the difference between mass and weight?", a: "Mass is the amount of matter in a body (scalar, kg or slug). Weight is the gravitational force on that mass (vector, W = mg, in N or lbf). Mass is universal; weight depends on local g." },
      { q: "Why does FPS use 'pound' for both mass and force?", a: "Historically, 1 lb-mass weighs 1 lb-force on Earth, so engineers used the same word. Modern FPS distinguishes lbm (mass) and lbf (force), with the slug as the proper FPS mass unit (1 slug = 32.2 lbm)." },
      { q: "Convert 5 in² to mm².", a: "5 in² × (25.4 mm / in)² = 5 × 645.16 mm² = 3225.8 mm²." },
      { q: "How does Google Maps measure area?", a: "By converting click points to lat/lon, then projecting onto a plane and summing the polygon area. Accurate enough for verifying hand measurements within ~1–2 %." },
      { q: "Why was each dimension averaged from three readings?", a: "To suppress random reading error (parallax, tape sag). Averaging three independent measurements reduces the standard error by √3." },
      { q: "Total surface area vs lateral surface area for a cylinder?", a: "Lateral = 2πrh (just the curved side). Total = 2πrh + 2πr² (adds both circular ends)." },
      { q: "Express 1 m³ in litres.", a: "1 m³ = 1000 L (because 1 L = 0.001 m³ = 1 dm³)." },
      { q: "Why is unit consistency critical in design?", a: "Mixing units silently gives wrong magnitudes — the Mars Climate Orbiter (1999) was lost because Lockheed used lbf·s while NASA expected N·s. Design errors of 10² to 10⁴ are easy if you skip checks." },
    ],
    sampleData: {
      caption: "Cube measurements (one face, three readings, then averaged)",
      headers: ["Reading", "Inch", "Centimeter", "Millimeter"],
      rows: [
        [1, 4.0, 10.2, 102],
        [2, 4.0, 10.2, 102],
        [3, 4.0, 10.2, 102],
        ["Avg", 4.0, 10.2, 102],
      ],
    },
  },

  {
    slug: "tension",
    number: "02",
    title: "Tension in Cables Under Static Equilibrium",
    oneLiner:
      "Two ropes, one weight, two equilibrium equations — and the rope angles decide who carries what.",
    bigIdea:
      "Hang a weight from a single point where two ropes meet. The system is in static equilibrium if and only if the vector sum of forces on the junction is zero. Resolve each rope tension into horizontal (cos θ) and vertical (sin θ) components, set ΣFx = 0 and ΣFy = 0, and solve. In the symmetric case the two tensions are equal; in the asymmetric case the rope at the steeper angle carries more.",
    formulas: [
      { label: "Equilibrium x", tex: "\\Sigma F_x = T_1 \\cos\\theta_1 - T_2 \\cos\\theta_2 = 0" },
      { label: "Equilibrium y", tex: "\\Sigma F_y = T_1 \\sin\\theta_1 + T_2 \\sin\\theta_2 - W = 0" },
      { label: "Symmetric shortcut", tex: "T_1 = T_2 = \\dfrac{W}{2 \\sin\\theta}" },
      { label: "Tension ratio (asymmetric)", tex: "\\dfrac{T_1}{T_2} = \\dfrac{\\cos\\theta_2}{\\cos\\theta_1}" },
      { label: "Angle from geometry", tex: "\\theta = \\tan^{-1}\\!\\left(\\dfrac{y}{x}\\right)" },
      { label: "Direct measurement", tex: "T = m g \\quad (g = 9.81\\,\\text{m/s}^2)" },
    ],
    steps: [
      "Two-rope frame with pulleys + force gauges; verify zero error on each gauge before starting.",
      "Hang a single load (asymmetric here): two strings form a V meeting at the junction.",
      "Draw the three forces at the junction — T₁, T₂ (out along each rope) and W (straight down).",
      "Resolve each tension into horizontal and vertical components — the dashed teal lines.",
      "Apply ΣFx = 0 and ΣFy = 0. For the symmetric case, T₁ = T₂ = W ⁄ (2 sin θ).",
    ],
    watchOuts: [
      {
        title: "Subtract zero error from every gauge reading",
        body: "Force gauges in the lab read 250–550 g with no load. Always note and subtract before converting to N.",
      },
      {
        title: "Angles are measured from the horizontal",
        body: "If you accidentally use the angle from the vertical, sin and cos swap and your answers flip.",
      },
      {
        title: "Steeper rope carries more tension",
        body: "Whichever rope is closer to vertical takes the bigger share. Quick sanity check before computing.",
      },
      {
        title: "Tension is a pull only",
        body: "A rope can only pull, not push. If your equations give a negative tension, your assumed direction is wrong.",
      },
    ],
    mnemonics: [
      {
        hook: "“Steeper rope, heavier rope.”",
        explain: "The rope closer to vertical (larger angle from horizontal) carries the larger tension.",
      },
      {
        hook: "“sin holds, cos cancels.”",
        explain: "The vertical (sin) components must add up to W. The horizontal (cos) components cancel each other.",
      },
    ],
    vivaQA: [
      { q: "What happens to T as both ropes approach horizontal (θ → 0)?", a: "T = W/(2 sin θ) → ∞. That's why power lines and clotheslines never go truly horizontal: the tension would tear them apart." },
      { q: "Why is tension a pulling force only?", a: "A flexible rope/string has no bending or compressive stiffness; if you push, it just buckles. So the constraint can only transmit force along its length, away from the body it's attached to." },
      { q: "What two equations describe planar static equilibrium of a particle?", a: "ΣFx = 0 and ΣFy = 0 (forces only — moments are automatic for a particle with concurrent forces)." },
      { q: "If you double the load, what happens to the tensions?", a: "Both tensions double. The system is linear in W, so all force magnitudes scale together." },
      { q: "Why do we measure x and y of the triangle to get θ?", a: "We can't measure the angle directly with a ruler. We measure base x and perpendicular y, then θ = tan⁻¹(y/x). Trig converts geometry into the angle the equations need." },
      { q: "What's the role of the pulley?", a: "It changes the direction of the rope's tension without changing its magnitude (assuming the pulley is frictionless)." },
      { q: "Real-world example?", a: "Suspension bridges, transmission towers, crane rigging, the cables in a chairlift — anywhere a load hangs from two or more cables." },
      { q: "Symmetric case: ropes at 45° each, load 10 N. Each tension?", a: "T = 10 / (2 · sin 45°) = 10 / 1.414 ≈ 7.07 N each." },
    ],
    sampleData: {
      caption: "Symmetric case (single 4 N load, θ ≈ 48.4°)",
      headers: ["Method", "T₁ (N)", "T₂ (N)", "Error"],
      rows: [
        ["Direct (force gauge)", 2.943, 2.943, "—"],
        ["Indirect (W ⁄ 2 sin θ)", 2.67, 2.67, "10.22 %"],
      ],
    },
  },

  {
    slug: "jib-crane",
    number: "03",
    title: "Forces in a Jib Crane",
    oneLiner:
      "One member pulls (chain), one pushes (jib) — a classic two-force-member story at a single joint.",
    bigIdea:
      "A jib crane has two structural members joining at a free end where the load hangs. The upper member (chain) is in tension; the lower member (jib) is in compression. As load grows, the chain stretches and the jib shortens — but the horizontal link stays fixed, so the angles change. Equilibrium at the joint gives Fc and Fj.",
    formulas: [
      { label: "Equilibrium x at joint", tex: "F_c \\cos\\alpha = F_j \\cos\\beta" },
      { label: "Equilibrium y at joint", tex: "F_c \\sin\\alpha + F_j \\sin\\beta = W" },
      { label: "Angles from geometry", tex: "\\alpha = \\cos^{-1}\\!\\left(\\dfrac{x}{F_c}\\right),\\quad \\beta = \\cos^{-1}\\!\\left(\\dfrac{x}{F_j}\\right)" },
      { label: "Combine", tex: "F_j = \\dfrac{W}{\\sin\\beta + \\dfrac{\\cos\\beta}{\\cos\\alpha}\\sin\\alpha},\\quad F_c = F_j \\dfrac{\\cos\\beta}{\\cos\\alpha}" },
    ],
    steps: [
      "Bare apparatus: vertical post, chain (top), jib (bottom), horizontal link, hanger at the joint.",
      "Apply load W on the hanger. Chain stretches, jib shortens; angles change.",
      "Free-body diagram at the joint: Fc along the chain (tension, pulls joint up-left), Fj along the jib (compression, pushes joint up-right), W down.",
      "Resolve each force into horizontal and vertical components.",
      "Solve simultaneously — for a 2 N load the report gets Fc ≈ 1.99 N and Fj ≈ 1.73 N (Fc ≈ 1.15 Fj).",
    ],
    watchOuts: [
      {
        title: "Chain pulls, jib pushes",
        body: "The chain is in tension (positive force along its length, away from the joint). The jib is in compression (force along its length, into the joint). Get the directions right or your equations will lie.",
      },
      {
        title: "The horizontal link is the fixed base",
        body: "Its length doesn't change with load. That's why you measure the chain and jib lengths each time and back out the angles.",
      },
      {
        title: "Compression device can be zeroed; force gauge can't",
        body: "Note the gauge's zero error (~800 g in the report) and subtract it from every reading.",
      },
      {
        title: "α + β + horizontal-link angle = 180°",
        body: "Geometry sanity check: the three angles inside the triangle of members must sum to 180°.",
      },
    ],
    mnemonics: [
      {
        hook: "“Chain pulls, jib pushes.”",
        explain: "Tension in the upper member, compression in the lower. The whole experiment is built around this distinction.",
      },
      {
        hook: "“Sum of sines lifts the load.”",
        explain: "It's the vertical components (sin) that add up to W. The horizontal components must cancel.",
      },
    ],
    vivaQA: [
      { q: "Why is the jib in compression and the chain in tension?", a: "The load pulls the joint downward. To stay in equilibrium, the chain must pull the joint up and back (tension), while the jib must push the joint up and out (compression)." },
      { q: "What if the chain attachment moves higher up the post?", a: "α (chain angle from horizontal) increases — the chain becomes more vertical. By ΣFy, the chain takes more of the load and the jib's compression drops." },
      { q: "Could you use a rope in place of the jib?", a: "No. A rope has no compressive stiffness — it would just buckle. The jib must be a rigid member to push." },
      { q: "What's a free-body diagram?", a: "An isolated sketch of one body (here, the joint) showing every external force acting on it. It's the foundation of all statics." },
      { q: "Why three readings (2, 4, 6 N)?", a: "To verify linearity: doubling W should double Fc and Fj. The plotted line confirms the system is linear-elastic." },
      { q: "Real-world examples?", a: "Tower cranes, bicycle frames (the top tube is in tension when you hit a bump, the down tube is in compression), suspension-bridge towers + cable + deck." },
      { q: "What if you hung the load from the chain end instead of the joint?", a: "The chain would no longer be a two-force member — bending would appear. The neat tension-only / compression-only split disappears." },
      { q: "Define a two-force member.", a: "A structural member loaded only at two points, with no other forces along its length. The internal force must lie along the line joining the two points (so it's pure tension or pure compression)." },
    ],
    sampleData: {
      caption: "2 N load — direct vs indirect",
      headers: ["Quantity", "Direct (gauge)", "Indirect (eqns)", "Error"],
      rows: [
        ["Fc — chain", 1.962, 1.99, "1.41 %"],
        ["Fj — jib", 1.75, 1.73, "1.16 %"],
      ],
    },
  },

  {
    slug: "centroid",
    number: "04",
    title: "Centroid & Center of Gravity of Composite Shapes",
    oneLiner:
      "Hang the shape twice, draw two plumb lines, and the centroid sits where they cross — or compute it as a weighted average of areas.",
    bigIdea:
      "For any uniform plate, the centroid is the geometric center where the entire area can be treated as concentrated. Experimentally: hang from a point, drop a plumb line — the CG must lie below the suspension point. Two lines intersect at the centroid. Mathematically: split the shape into simple pieces, multiply each area by its centroid coordinate, sum, and divide by the total area. Holes count as negative area.",
    formulas: [
      { label: "Composite x-centroid", tex: "\\bar{X} = \\dfrac{\\sum A_i x_i}{\\sum A_i}" },
      { label: "Composite y-centroid", tex: "\\bar{Y} = \\dfrac{\\sum A_i y_i}{\\sum A_i}" },
      { label: "Holes (subtract)", tex: "A_{\\text{hole}} \\to -A_{\\text{hole}} \\text{ in the sum}" },
      { label: "Triangle (right-angle at origin)", tex: "\\bar{x} = \\tfrac{b}{3},\\quad \\bar{y} = \\tfrac{h}{3}" },
      { label: "Semicircle (flat side on x-axis)", tex: "\\bar{y} = \\dfrac{4r}{3\\pi}" },
    ],
    steps: [
      "Outline the composite shape with a clear reference axis (origin at a convenient corner).",
      "Decompose into named pieces — rectangles, triangles, circles. A circular hole becomes piece ② with negative area.",
      "Mark the centroid of each individual piece (rectangle ⇒ middle, circle ⇒ centre, triangle ⇒ b/3 from each leg).",
      "Apply X̄ = ΣAᵢxᵢ / ΣAᵢ and Ȳ = ΣAᵢyᵢ / ΣAᵢ — holes contribute with a negative sign.",
      "Plot the result. For the experimental check: hang the plate from a couple of holes, drop plumb lines, the lines cross at the centroid.",
    ],
    watchOuts: [
      {
        title: "Holes have negative area",
        body: "Forgetting the minus sign on a hole is the most common centroid mistake. Be explicit in the table.",
      },
      {
        title: "Reference axis matters",
        body: "Choose origin at a corner so all xᵢ and yᵢ are positive. Switching axes changes coordinates but not the physical centroid location.",
      },
      {
        title: "CG, COM, and centroid only coincide for uniform bodies in uniform gravity",
        body: "They split if density varies (CG ≠ COM) or if g varies (CG ≠ COM ≠ centroid). For lab plates, all three are the same point.",
      },
      {
        title: "Plumb-line setup must be free to swing",
        body: "If the suspension hole is tight or the plate touches the wall, the body won't reach equilibrium and the line will be off.",
      },
    ],
    mnemonics: [
      {
        hook: "“Hang twice — the lines cross at home.”",
        explain: "Two plumb-line drops give two lines; their intersection is the centroid.",
      },
      {
        hook: "“Weighted average of pieces.”",
        explain: "Each Aᵢxᵢ term is an area weighted by its position. Divide by ΣAᵢ for the average — that's the centroid coordinate.",
      },
    ],
    vivaQA: [
      { q: "What's the difference between centroid, center of mass, and center of gravity?", a: "Centroid is purely geometric (no mass). COM weights by mass density. CG weights by gravitational pull. They coincide only for a uniform body in a uniform gravitational field — true for lab plates." },
      { q: "Where is the centroid of a ring (annulus)?", a: "At its geometric center — even though that point is not on the body." },
      { q: "Why is the centroid important in beam design?", a: "It's the point about which the moment of inertia is minimum, and the bending-stress formula σ = Mc/I is referenced to the centroidal axis." },
      { q: "Triangle of base 6 cm and height 9 cm — centroid relative to a corner of the right angle?", a: "(b/3, h/3) = (2 cm, 3 cm)." },
      { q: "How would you find a 3-D centroid?", a: "Same idea, but with volumes: (X̄, Ȳ, Z̄) = ΣVᵢ(xᵢ, yᵢ, zᵢ) / ΣVᵢ." },
      { q: "Why does the plumb-line method work?", a: "When suspended freely, a body rotates until its CG is directly below the suspension point — otherwise gravity exerts a moment. So the vertical line through any suspension point passes through the CG." },
      { q: "What if the shape has a hole and a bulge of equal area?", a: "They cancel in ΣAᵢ but their xᵢ and yᵢ generally differ, so the centroid still shifts." },
      { q: "Why does seismic analysis care about the COM/center-of-rigidity offset?", a: "If the COM is offset from the center of rigidity, lateral inertia loads create torsion on the building. Modern codes limit this offset." },
    ],
    sampleData: {
      caption: "Composite shape (3rd shape from the report)",
      headers: ["Method", "X̄ (cm)", "Ȳ (cm)", "Error"],
      rows: [
        ["Mathematical", 15.99, 21.13, "—"],
        ["Plumb-line", 16.20, 21.50, "1.31 % / 1.75 %"],
      ],
    },
  },

  {
    slug: "beam-reactions",
    number: "05",
    title: "Reactions on a Simply Supported Beam",
    oneLiner:
      "Two supports, three loads, two unknowns — take moments about one support to kill its reaction, then sum forces.",
    bigIdea:
      "A simply supported beam rests on a pin (gives RAx + RAy) and a roller (gives only RBy). Vertical loads make this a 2-unknown problem with two equations: ΣFy = 0 and ΣM = 0 about any point. The trick: take moments about A, and RA disappears from the equation, leaving RB alone. Once RB is known, ΣFy gives RA in one line.",
    formulas: [
      { label: "Vertical equilibrium", tex: "\\Sigma F_y = R_A + R_B - \\sum w_i = 0" },
      { label: "Moment about A", tex: "\\Sigma M_A = R_B \\cdot L - \\sum (w_i \\cdot d_i) = 0" },
      { label: "Solve RB then RA", tex: "R_B = \\dfrac{\\sum w_i d_i}{L},\\quad R_A = \\sum w_i - R_B" },
      { label: "% Error", tex: "\\varepsilon = \\dfrac{|R_{\\text{theory}} - R_{\\text{exp}}|}{R_{\\text{theory}}} \\times 100\\%" },
    ],
    steps: [
      "Beam on a pin support at A (left) and a roller at B (right). Note: pin provides Rx + Ry, roller only Ry.",
      "Hang three known weights at measured distances from A — w₁ at C, w₂ at D, w₃ at E.",
      "Take moments about A. RA's moment arm is zero, so RA drops out: RB · AB = w₁·AC + w₂·AD + w₃·AE.",
      "Solve for RB.",
      "Use ΣFy = 0 to get RA = (w₁ + w₂ + w₃) − RB. Compare against spring-balance readings.",
    ],
    watchOuts: [
      {
        title: "Spring-balance zero error",
        body: "Both spring balances drift. Note their no-load reading and subtract from every measurement.",
      },
      {
        title: "Take moments about the support whose reaction you want to eliminate",
        body: "If you want to find RB cleanly, take moments about A — RA's moment arm is 0, so RA leaves the equation.",
      },
      {
        title: "All distances measured from the same datum",
        body: "Mixing 'distance from A' and 'distance from B' in one moment equation is a common slip-up.",
      },
      {
        title: "Pin vs roller vs fixed",
        body: "Pin → 2 reactions (Rx, Ry); roller → 1 (Ry only); fixed → 3 (Rx, Ry, M). A simply supported beam (pin + roller) has 3 unknowns and exactly 3 equations — statically determinate.",
      },
    ],
    mnemonics: [
      {
        hook: "“Moment at A kills RA.”",
        explain: "The reaction at the point you take moments about contributes zero — it falls out of the equation, leaving you with one unknown.",
      },
      {
        hook: "“Pin holds, roller rolls.”",
        explain: "Pin restrains horizontal + vertical motion; roller only restrains vertical, allowing horizontal slide and rotation.",
      },
    ],
    vivaQA: [
      { q: "Difference between pin, roller, and fixed support?", a: "Pin: prevents translation, allows rotation → 2 reactions (Rx, Ry). Roller: prevents translation in one direction only → 1 reaction (Ry). Fixed: prevents translation + rotation → 3 reactions (Rx, Ry, M)." },
      { q: "What makes a beam statically determinate?", a: "When the number of reaction unknowns equals the number of available equilibrium equations (3 in 2-D: ΣFx, ΣFy, ΣM). A simply supported beam (3 unknowns, 3 eqns) is determinate; a beam fixed at both ends (6 unknowns) is not." },
      { q: "Why is the moment about a point useful?", a: "It gives an independent equation involving only forces with non-zero moment arm — letting you eliminate unknowns at the chosen point." },
      { q: "Three types of loads?", a: "Point load (single concentrated force), uniformly distributed load (UDL — same intensity over a length), uniformly varying load (UVL — linearly varying intensity)." },
      { q: "Convert a UDL of w N/m over length L to an equivalent point load.", a: "Magnitude = w·L, located at the midpoint of the loaded length (centroid of the rectangular load diagram)." },
      { q: "Why doesn't horizontal equilibrium give a useful equation here?", a: "All applied loads are vertical. Pin's Rx must be 0 — ΣFx is trivially satisfied with no information." },
      { q: "If RB came out negative, what would it mean?", a: "Either the assumed direction was wrong (B is being pulled down, not up — possible if the beam is loaded only on one side and not weighted enough on the other), or there's an error in the setup." },
      { q: "Real-world examples of simply supported beams?", a: "Bridge spans on two abutments, floor joists between two walls, simply supported steel girders — anywhere a horizontal element rests on two supports and carries gravity loads." },
    ],
    sampleData: {
      caption: "Three-load case (w₁ = 10 N at 0.218 m, w₂ = 20 N at 0.445 m, w₃ = 15 N at 0.668 m)",
      headers: ["Reaction", "Theoretical (N)", "Experimental (N)", "Error"],
      rows: [
        ["RA", 21.78, 22.25, "2.13 %"],
        ["RB", 23.22, 26.69, "14.94 %"],
      ],
    },
  },

  {
    slug: "moments",
    number: "06",
    title: "Principle of Moments",
    oneLiner:
      "For rotational equilibrium, the clockwise moments must equal the anticlockwise moments — and the distance must be perpendicular to the force.",
    bigIdea:
      "A force can rotate a body about a pivot. The turning effect — the moment — is force times the perpendicular distance from the pivot to the force's line of action. For a body in rotational equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments. The disk apparatus tests this with five hangers pulling in different directions; the perpendiculars are dropped from the pivot to each string's line of action.",
    formulas: [
      { label: "Moment of a force", tex: "M = F \\cdot d_{\\perp}" },
      { label: "Rotational equilibrium", tex: "\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}" },
      { label: "Equivalent vector form", tex: "\\sum M_O = 0" },
      { label: "Vector definition", tex: "\\mathbf{M} = \\mathbf{r} \\times \\mathbf{F}" },
    ],
    steps: [
      "Disk pivoted at the center with five hanger pulleys (A–E) on the rim — A, B, C tend to rotate clockwise; D, E anticlockwise.",
      "Add equal weights (1 N each) on every hanger; the disk rotates until equilibrium.",
      "For each hanger, mark the line of action of the rope on a piece of paper taped to the disk.",
      "From the pivot, drop a perpendicular to each line of action; that perpendicular distance is dᵢ.",
      "Sum: ΣM_cw = ΣM_acw. The report finds 0.156 N·m vs 0.166 N·m — the small gap (0.010 N·m) is measurement error.",
    ],
    watchOuts: [
      {
        title: "Distance must be perpendicular to the line of force",
        body: "Not the distance along the string, not the chord, not 'kind of close to perpendicular' — drop a true perpendicular from the pivot to the force's line of action.",
      },
      {
        title: "A force whose line passes through the pivot has zero moment",
        body: "If d⊥ = 0, M = 0. Useful: choosing the moment center cleverly can eliminate unknowns from your equation.",
      },
      {
        title: "Be consistent with sign convention",
        body: "Pick CCW = positive (or CW = positive) and stick with it. Mixing signs is a fast way to lose marks.",
      },
      {
        title: "Pulley friction is a real-world error source",
        body: "The strings pass over pulleys; tiny friction means the apparatus reads slightly off. That's why the cw/acw sums don't quite match.",
      },
    ],
    mnemonics: [
      {
        hook: "“Perp arm or no arm.”",
        explain: "The lever arm in M = F · d is always the perpendicular distance from the pivot to the line of action.",
      },
      {
        hook: "“Pivot the unknown away.”",
        explain: "Take moments about an unknown's point of application to cancel it from the equation (since its arm is zero).",
      },
    ],
    vivaQA: [
      { q: "Why must the distance be perpendicular?", a: "Only the component of force perpendicular to r contributes to rotation about the pivot. M = rF sin α, and the geometric factor (r sin α) is exactly the perpendicular distance from the pivot to the line of action." },
      { q: "What's a couple? How does it differ from a single moment?", a: "A couple is two equal, opposite, non-collinear forces — net force is zero but net moment is non-zero, and that moment is the same about any point." },
      { q: "Daily-life examples of moments?", a: "Opening a door (push far from the hinge for less force), a wrench (longer handle = more torque), seesaw, balance scale, steering wheel." },
      { q: "What does ΣM = 0 imply physically?", a: "No net rotational tendency — the body is in rotational equilibrium and won't start spinning." },
      { q: "Units of moment?", a: "N·m (SI) or lbf·ft (FPS). Same units as energy, but the physical meaning is different." },
      { q: "Can a body have ΣF = 0 but ΣM ≠ 0?", a: "Yes — that's a couple. Translational equilibrium without rotational equilibrium." },
      { q: "Why pick a different axis for moments?", a: "Choose an axis that passes through unknowns to eliminate them. For example, take moments about a pin support to remove its two reactions from the equation." },
      { q: "If you double the force at hanger A, what happens to the equilibrium?", a: "ΣM_cw rises while ΣM_acw is unchanged → the disk rotates clockwise until either friction stops it or you compensate by adjusting another hanger." },
    ],
    sampleData: {
      caption: "Five 1 N loads — perpendicular distances from pivot",
      headers: ["Hanger", "Force (N)", "d⊥ (m)", "Moment (N·m)", "Sense"],
      rows: [
        ["A", 1, 0.098, 0.098, "cw"],
        ["B", 1, 0.033, 0.033, "cw"],
        ["C", 1, 0.025, 0.025, "cw"],
        ["D", 1, 0.057, 0.057, "acw"],
        ["E", 1, 0.109, 0.109, "acw"],
      ],
    },
  },

  {
    slug: "friction",
    number: "07",
    title: "Friction on an Inclined Plane",
    oneLiner:
      "Slide a box up a ramp until it's just about to move — the slope of f-vs-N is the coefficient of friction.",
    bigIdea:
      "Friction is the force that resists relative sliding between two surfaces in contact. On an inclined plane, the weight resolves into a normal component W cos θ (pressing into the surface) and a parallel component W sin θ (pulling down the slope). Pull the box up via a string-and-pulley with applied load P; the friction f balances P and W sin θ at the point of impending motion. Then μ = f / N. Better: plot f against N for several total weights — the slope of the line is μ.",
    formulas: [
      { label: "Normal force", tex: "N = W \\cos\\theta" },
      { label: "Friction at impending motion", tex: "f = P - W \\sin\\theta" },
      { label: "Coefficient of friction", tex: "\\mu = \\dfrac{f}{N}" },
      { label: "Best estimate (graphical)", tex: "\\mu = \\text{slope of }(f \\text{ vs } N) \\text{ line}" },
      { label: "Static vs kinetic", tex: "\\mu_s > \\mu_k" },
      { label: "Angle of repose", tex: "\\tan\\theta_{\\text{repose}} = \\mu_s" },
    ],
    steps: [
      "Set the inclined plank to a fixed angle θ (the report uses 11°). Place the box on it.",
      "Run a string from the box, over the pulley at the top, to a hanger that holds the applied load P.",
      "Free-body diagram on the box: weight W down, normal N perpendicular to the slope, friction f along the slope opposing impending motion.",
      "Resolve W into W cos θ (perpendicular to slope) and W sin θ (parallel down the slope). Apply ΣF = 0 along and perpendicular to the slope.",
      "Repeat for three increasing total weights, plot f vs N — the slope is the theoretical μ for that material pair.",
    ],
    watchOuts: [
      {
        title: "Friction direction depends on impending motion",
        body: "Friction always opposes the direction the body is about to slide. If the applied load is pulling the box up the slope, friction acts down the slope (and vice versa).",
      },
      {
        title: "μs > μk",
        body: "Static friction is larger than kinetic. The 'first jerk' to start sliding requires more force than to keep sliding. Catch the load just before motion starts to measure μs.",
      },
      {
        title: "Friction is independent of contact area",
        body: "Doubling the contact patch does not double friction. Only the materials and the normal force matter (μ and N).",
      },
      {
        title: "μ depends on the surfaces, not on either material alone",
        body: "It's a property of the *pair* — wood-on-wood differs from wood-on-steel. Tabulated values always specify both surfaces.",
      },
    ],
    mnemonics: [
      {
        hook: "“F over N — slope is your μ.”",
        explain: "Coefficient of friction = friction force divided by normal force. On the f-vs-N graph, the slope of the line directly gives μ.",
      },
      {
        hook: "“Cos for press, sin for slip.”",
        explain: "On a ramp, weight resolves into W cos θ (presses into the slope, gives N) and W sin θ (tries to slide the body down).",
      },
    ],
    vivaQA: [
      { q: "Why does μ depend on materials but not on contact area?", a: "Real surfaces touch only at microscopic asperities. Adding area spreads the same load over more asperities, so each is less loaded — net friction stays the same. Only the materials (their adhesion and roughness) matter." },
      { q: "Static vs kinetic friction?", a: "Static friction acts when there's no relative motion (resists impending motion); kinetic friction acts during sliding. μs > μk because once sliding starts, the asperities don't have time to interlock." },
      { q: "What's the angle of repose?", a: "The maximum tilt of a surface at which a body can rest without sliding. tan θ_repose = μs. Above that angle, the box slides." },
      { q: "Why is friction useful (and not always bad)?", a: "Without friction we couldn't walk, drive, hold a pen, or build foundations. Brake systems, clutches, screws, nails, and soil bearing capacity all depend on friction." },
      { q: "Where does the energy go in kinetic friction?", a: "Into heat (and a tiny bit of sound, surface wear, and elastic vibration). That's why brakes get hot." },
      { q: "Limit on μ?", a: "No physical upper limit, but for typical engineering surfaces μ is between 0.1 and 1. Rubber-on-asphalt can exceed 1." },
      { q: "Why measure three readings instead of one?", a: "To verify f ∝ N (linearity) and to extract μ as the slope of a best-fit line — averages out single-reading noise." },
      { q: "If you increase θ until the box just slides on its own (no applied load), what equation holds?", a: "At impending slip down the slope: W sin θ = μs W cos θ → tan θ = μs. So tilt-test gives μs directly." },
    ],
    sampleData: {
      caption: "Three boxes on the wooden ramp at θ = 11°",
      headers: ["Material", "μ (experimental)", "μ (graph slope)", "Error"],
      rows: [
        ["Wood", 0.352, 0.344, "2.33 %"],
        ["Brass", 0.215, 0.198, "8.59 %"],
        ["Iron", 0.301, 0.330, "8.79 %"],
      ],
    },
  },
];

export function getExperiment(slug: string): Experiment | undefined {
  return experiments.find((e) => e.slug === slug);
}

export function getNeighbors(slug: string): {
  prev: Experiment | undefined;
  next: Experiment | undefined;
} {
  const i = experiments.findIndex((e) => e.slug === slug);
  return {
    prev: i > 0 ? experiments[i - 1] : undefined,
    next: i >= 0 && i < experiments.length - 1 ? experiments[i + 1] : undefined,
  };
}
