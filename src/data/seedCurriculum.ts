import {
  ChapterMeta,
  LearningUnit,
  QuickCheckQuestion,
  SubjectMeta,
} from '../types/curriculum';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'physics',
    name: 'Physics',
    examCode: 'CUET 322',
    unitSummary: 'Unit 1 · Electrostatics',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    examCode: 'CUET 319',
    unitSummary: 'Unit 2 · Algebra',
  },
];

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch-electric-charges',
    subjectId: 'physics',
    unitNumber: 'Unit 1',
    unitTitle: 'Electrostatics',
    title: 'Electric Charges & Fields',
    description:
      'Vector Coulomb interactions, flux geometry, dipole dynamics, and Gauss symmetry arguments.',
  },
  {
    id: 'ch-potential-capacitance',
    subjectId: 'physics',
    unitNumber: 'Unit 1',
    unitTitle: 'Electrostatics',
    title: 'Electrostatic Potential & Capacitance',
    description:
      'Equipotential geometry, potential gradients, and dielectric insertion energetics.',
  },
  {
    id: 'ch-matrices-determinants',
    subjectId: 'mathematics',
    unitNumber: 'Unit 2',
    unitTitle: 'Algebra',
    title: 'Matrices & Determinants',
    description:
      'Non-commutative matrix algebra, cofactor structure, and determinant-adjoint identities.',
  },
];

export const LEARNING_UNITS: LearningUnit[] = [
  // =========================================================================
  // PHYSICS — CHAPTER 1: ELECTRIC CHARGES & FIELDS (Units 1 to 4)
  // =========================================================================
  {
    id: 'unit-coulombs-law',
    slug: 'coulombs-law-vector-form',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-electric-charges',
    chapterTitle: 'Electric Charges & Fields',
    sequenceInChapter: 1,
    totalInChapter: 4,
    globalOrder: 1,
    title: "Coulomb's Law in Vector Form",
    subtitle: 'Direction-preserving electrostatic force between stationary point charges',
    summary:
      "The vector form of Coulomb's law captures both inverse-square magnitude and direction along the line joining two charges. Writing the unit vector as $\\hat{r}_{21} = (\\vec{r}_2 - \\vec{r}_1)/|\\vec{r}_2 - \\vec{r}_1|$ makes the denominator cubic in separation and automatically encodes attraction or repulsion from the algebraic sign of $q_1 q_2$.",
    primaryEquation: {
      latex:
        '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3}(\\vec{r}_2 - \\vec{r}_1)',
      caption: 'Electrostatic force exerted on charge q₂ by charge q₁ in vacuum',
      variables: [
        { symbol: '\\vec{F}_{21}', meaning: 'Force on charge $q_2$ due to $q_1$', unit: 'N' },
        { symbol: '\\vec{r}_1, \\vec{r}_2', meaning: 'Position vectors of $q_1$ and $q_2$', unit: 'm' },
        {
          symbol: '\\frac{1}{4\\pi\\varepsilon_0}',
          meaning: 'Coulomb constant ($9 \\times 10^9$)',
          unit: 'N·m²/C²',
        },
        { symbol: '\\varepsilon_r', meaning: 'Relative permittivity in a medium ($F_m = F_0 / \\varepsilon_r$)' },
      ],
    },
    microExample: {
      prompt:
        'Find $\\vec{F}_{21}$ on $q_2 = +3\\,\\mu\\text{C}$ at $(3\\hat{i} + 4\\hat{j})\\,\\text{m}$ due to $q_1 = +2\\,\\mu\\text{C}$ placed at the origin.',
      given: [
        '$q_1 = 2 \\times 10^{-6}\\,\\text{C}$, $q_2 = 3 \\times 10^{-6}\\,\\text{C}$',
        '$\\vec{r}_2 - \\vec{r}_1 = 3\\hat{i} + 4\\hat{j}\\,\\text{m} \\implies |\\vec{r}_2 - \\vec{r}_1| = 5\\,\\text{m}$',
      ],
      solutionSteps: [
        'Compute the scalar prefactor using $r^3 = 5^3 = 125\\,\\text{m}^3$: $\\frac{9\\times 10^9 \\times 6\\times 10^{-12}}{125} = 0.432 \\times 10^{-3}\\,\\text{N/m}$.',
        'Multiply by the displacement vector $(3\\hat{i} + 4\\hat{j})$: $\\vec{F}_{21} = (1.296\\hat{i} + 1.728\\hat{j})\\,\\text{mN}$.',
      ],
      finalAnswer: '$\\vec{F}_{21} = (1.296\\hat{i} + 1.728\\hat{j})\\,\\text{mN}$ (repulsive, outward from origin)',
    },
    quickCheck: {
      id: 'qc-coulomb-1',
      unitSlug: 'coulombs-law-vector-form',
      subjectId: 'physics',
      chapterId: 'ch-electric-charges',
      difficulty: 'CUET Standard',
      stem:
        'Two identical point charges $+q$ separated by distance $r$ in vacuum repel each other with force $F$. If they are immersed in a dielectric liquid of relative permittivity $\\varepsilon_r = 4$ at separation $r/2$, the new electrostatic force is:',
      hint: 'In a medium, replace $\\varepsilon_0$ by $\\varepsilon_0 \\varepsilon_r$ and substitute $r\' = r/2$ into the inverse-square term.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$F/4$',
          distractorReason:
            'This divides by $\\varepsilon_r = 4$ but forgets that halving the separation increases the force by a factor of $(1/2)^{-2} = 4$.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$F$',
          distractorReason:
            'Correct! Halving $r$ multiplies the force by $4$, while the medium with $\\varepsilon_r = 4$ divides it by $4$, leaving $F\' = (4/4)F = F$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$4F$',
          distractorReason:
            'This accounts for the halved separation ($4\\times$) but omits the screening effect of the dielectric medium.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$16F$',
          distractorReason:
            'This mistakenly multiplies by $\\varepsilon_r$ instead of dividing by $\\varepsilon_r$ in the denominator.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'In vacuum: $F = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q^2}{r^2}$.',
        'In the dielectric medium at distance $r/2$: $F\' = \\frac{1}{4\\pi\\varepsilon_0 (4)} \\frac{q^2}{(r/2)^2} = \\frac{4}{4} \\cdot \\frac{1}{4\\pi\\varepsilon_0} \\frac{q^2}{r^2} = F$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 5,
      objectives: [
        'Express electrostatic force between arbitrary 3D coordinates using position vectors without guessing sign directions.',
        'Verify Newton\'s third law ($\\vec{F}_{12} = -\\vec{F}_{21}$) directly from vector antisymmetry.',
        'Apply dielectric permittivity scaling and superposition cleanly in CUET numericals.',
      ],
      definition: {
        term: "Vector Coulomb's Law & Central Force Character",
        statement:
          'The electrostatic force between two stationary point charges $q_1$ and $q_2$ acts strictly along the line joining them, is proportional to the signed product $q_1 q_2$, and varies inversely with the square of their separation.',
        physicalInsight:
          'Because $\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1 = -\\vec{r}_{12}$, swapping indices immediately flips the force vector: $\\vec{F}_{12} = -\\vec{F}_{21}$. Even when charges have unequal magnitudes, the force pair is always equal in magnitude and opposite in direction.',
      },
      keyEquations: [
        {
          title: 'Unit-Vector Form',
          latex: '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{21}^2}\\,\\hat{r}_{21}',
          caption: 'Best when distance and direction angle are directly specified.',
          variables: [
            { symbol: '\\hat{r}_{21}', meaning: 'Unit vector directed from $q_1$ to $q_2$' },
            { symbol: 'r_{21}', meaning: 'Scalar separation $|\\vec{r}_2 - \\vec{r}_1|$', unit: 'm' },
          ],
        },
        {
          title: 'Coordinate / Position-Vector Form',
          latex: '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0 \\varepsilon_r} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3}(\\vec{r}_2 - \\vec{r}_1)',
          caption: 'Best for 3D coordinate problems; never forget the cube in the denominator.',
          variables: [
            { symbol: '\\varepsilon_r', meaning: 'Dielectric constant ($1$ for vacuum/air)' },
            { symbol: '\\vec{r}_2 - \\vec{r}_1', meaning: 'Displacement vector from source $q_1$ to target $q_2$', unit: 'm' },
          ],
        },
      ],
      derivation: {
        title: "Deriving the Cubic Denominator & Newton's Third Law",
        setup:
          'Consider two point charges $q_1$ and $q_2$ located at position vectors $\\vec{r}_1$ and $\\vec{r}_2$ in a Cartesian frame.',
        steps: [
          {
            title: 'Define the relative displacement vector',
            explanation:
              'The vector pointing from the source charge $q_1$ toward the target charge $q_2$ is the head-minus-tail difference.',
            latex: '\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1, \\qquad r_{21} = |\\vec{r}_2 - \\vec{r}_1|',
          },
          {
            title: 'Construct the unit direction vector',
            explanation:
              'Normalize $\\vec{r}_{21}$ by dividing by its magnitude so only directional information remains.',
            latex: '\\hat{r}_{21} = \\frac{\\vec{r}_{21}}{|\\vec{r}_{21}|} = \\frac{\\vec{r}_2 - \\vec{r}_1}{|\\vec{r}_2 - \\vec{r}_1|}',
          },
          {
            title: 'Substitute into Coulomb magnitude law',
            explanation:
              'Multiplying the inverse-square magnitude by $\\hat{r}_{21}$ raises the denominator power from $2$ to $3$.',
            latex:
              '\\vec{F}_{21} = \\left(\\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^2}\\right)\\frac{\\vec{r}_2 - \\vec{r}_1}{|\\vec{r}_2 - \\vec{r}_1|} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3}(\\vec{r}_2 - \\vec{r}_1)',
          },
          {
            title: 'Check index reversal symmetry',
            explanation:
              'Interchanging $1 \\leftrightarrow 2$ leaves $|\\vec{r}_1 - \\vec{r}_2|^3$ unchanged while reversing $(\\vec{r}_1 - \\vec{r}_2) = -(\\vec{r}_2 - \\vec{r}_1)$.',
            latex: '\\vec{F}_{12} = -\\vec{F}_{21}',
          },
        ],
      },
      workedExample: {
        title: '3D Coordinate Electrostatic Attraction',
        difficulty: 'CUET Standard',
        problemStatement:
          'Point charges $q_1 = +4\\,\\mu\\text{C}$ and $q_2 = -2\\,\\mu\\text{C}$ are fixed at $P_1(1, 2, 0)\\,\\text{m}$ and $P_2(4, 6, 0)\\,\\text{m}$ in air. Determine the vector force $\\vec{F}_{21}$ exerted on $q_2$ by $q_1$.',
        strategy:
          'Always compute $\\vec{r}_{21} = \\vec{r}_{\\text{target}} - \\vec{r}_{\\text{source}}$ first and keep the algebraic signs of $q_1$ and $q_2$ inside the formula.',
        steps: [
          {
            label: 'Displacement vector',
            detail: 'Subtract source coordinates $P_1$ from target coordinates $P_2$.',
            latex: '\\vec{r}_{21} = (4-1)\\hat{i} + (6-2)\\hat{j} = 3\\hat{i} + 4\\hat{j}\\,\\text{m}',
          },
          {
            label: 'Magnitude and cube',
            detail: 'Recognize the $3\\text{-}4\\text{-}5$ Pythagorean triple to save exam time.',
            latex: '|\\vec{r}_{21}| = \\sqrt{3^2 + 4^2} = 5\\,\\text{m} \\implies |\\vec{r}_{21}|^3 = 125\\,\\text{m}^3',
          },
          {
            label: 'Evaluate signed force vector',
            detail: 'Substitute $q_1 q_2 = (4\\times 10^{-6})(-2\\times 10^{-6}) = -8\\times 10^{-12}\\,\\text{C}^2$.',
            latex:
              '\\vec{F}_{21} = \\frac{9\\times 10^9 \\times (-8\\times 10^{-12})}{125}(3\\hat{i} + 4\\hat{j}) = -0.576\\times 10^{-3}(3\\hat{i} + 4\\hat{j})\\,\\text{N}',
          },
        ],
        answer: '$\\vec{F}_{21} = (-1.728\\hat{i} - 2.304\\hat{j})\\,\\text{mN}$ (points from $q_2$ back toward $q_1$)',
      },
      pitfall: {
        title: 'The $r^2$ vs. $r^3$ Denominator Trap',
        trapDescription:
          'Students frequently write $\\frac{q_1 q_2}{r^2}(\\vec{r}_2 - \\vec{r}_1)$ — mixing the unnormalized vector $(\\vec{r}_2 - \\vec{r}_1)$ with $r^2$ in the denominator. This inflates the numerical answer by a factor of $r$.',
        correctApproach:
          'Verify dimensions visually: $(\\vec{r}_2 - \\vec{r}_1)$ carries one power of length, so the denominator MUST be $r^3$ when using a full vector, and $r^2$ ONLY when paired with a unit vector $\\hat{r}_{21}$.',
        cuetTip:
          'Also remember: placing a dielectric medium between two charges reduces the net force on each charge by $\\varepsilon_r$, yet the bare force exerted directly by $q_1$ on $q_2$ is unchanged — induced surface charges on the medium supply the opposing field.',
      },
      takeaways: [
        'Use $r^2$ with unit vector $\\hat{r}_{21}$ and $r^3$ with position difference $(\\vec{r}_2 - \\vec{r}_1)$.',
        'Keep the signs of $q_1$ and $q_2$: $q_1 q_2 > 0$ automatically points along $+\\vec{r}_{21}$ (repulsion) and $q_1 q_2 < 0$ along $-\\vec{r}_{21}$ (attraction).',
        'The force between two charges obeys superposition independently of other charges present.',
      ],
      formulaSheet: [
        { name: 'Vector Coulomb Law', latex: '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_2-\\vec{r}_1|^3}(\\vec{r}_2-\\vec{r}_1)' },
        { name: 'Dielectric Scaling', latex: 'F_{\\text{medium}} = \\frac{F_{\\text{vacuum}}}{\\varepsilon_r}' },
        { name: 'Permittivity Constant', latex: '\\varepsilon_0 = 8.854 \\times 10^{-12}\\,\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}' },
        { name: 'Superposition Principle', latex: '\\vec{F}_1 = \\sum_{i=2}^{N} \\vec{F}_{1i}' },
      ],
    },
  },

  {
    id: 'unit-field-lines-flux',
    slug: 'electric-field-lines-and-flux',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-electric-charges',
    chapterTitle: 'Electric Charges & Fields',
    sequenceInChapter: 2,
    totalInChapter: 4,
    globalOrder: 2,
    title: 'Electric Field Lines & Electric Flux',
    subtitle: 'Area vectors, surface normals, and scalar flux through planar & curved surfaces',
    summary:
      'Electric flux $\\Phi_E$ counts the effective flow of the electric field through a surface. Critically, the angle $\\theta$ in $\\Phi_E = EA\\cos\\theta$ is measured between $\\vec{E}$ and the **area vector $\\vec{A}$ normal to the surface** — never between $\\vec{E}$ and the plane itself.',
    primaryEquation: {
      latex: '\\Phi_E = \\int_S \\vec{E} \\cdot d\\vec{A} = E A \\cos\\theta \\quad (\\text{for uniform } \\vec{E} \\text{ on planar } S)',
      caption: 'Electric flux is a signed scalar quantity measured in N·m²/C or V·m',
      variables: [
        { symbol: '\\Phi_E', meaning: 'Electric flux through surface $S$', unit: 'N·m²/C' },
        { symbol: 'd\\vec{A}', meaning: 'Outward normal area element $\\hat{n}\\,dA$', unit: 'm²' },
        { symbol: '\\theta', meaning: 'Angle between $\\vec{E}$ and surface normal $\\hat{n}$', unit: 'rad / deg' },
      ],
    },
    microExample: {
      prompt:
        'A uniform electric field $\\vec{E} = 4 \\times 10^3\\,\\hat{i}\\,\\text{N/C}$ passes through a square of side $10\\,\\text{cm}$ whose **plane** is inclined at $30^\\circ$ to the $x$-axis. Calculate $\\Phi_E$.',
      given: [
        '$E = 4 \\times 10^3\\,\\text{N/C}$, $A = (0.10)^2 = 10^{-2}\\,\\text{m}^2$',
        'Angle between plane and $\\vec{E}$ is $\\alpha = 30^\\circ \\implies \\theta = 90^\\circ - 30^\\circ = 60^\\circ$',
      ],
      solutionSteps: [
        'Convert the plane inclination into the normal angle: $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$.',
        'Apply $\\Phi_E = EA\\cos 60^\\circ = (4 \\times 10^3)(10^{-2})(0.5) = 20\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$.',
      ],
      finalAnswer: '$\\Phi_E = 20\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
    },
    quickCheck: {
      id: 'qc-flux-2',
      unitSlug: 'electric-field-lines-and-flux',
      subjectId: 'physics',
      chapterId: 'ch-electric-charges',
      difficulty: 'High-Yield',
      stem:
        'A circular disc of radius $R$ is placed in a uniform electric field $\\vec{E}$ such that the **plane of the disc** makes an angle of $30^\\circ$ with $\\vec{E}$. The electric flux linked with the disc is:',
      hint: 'Sketch the disc edge-on and draw the normal vector $\\hat{n}$ perpendicular to the disc plane.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$\\frac{\\sqrt{3}}{2} E \\pi R^2$',
          distractorReason:
            'Classic CUET trap: uses $\\cos 30^\\circ$ directly on the plane angle instead of the normal angle $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$\\frac{1}{2} E \\pi R^2$',
          distractorReason:
            'Correct! Because the plane makes $30^\\circ$ with $\\vec{E}$, the normal makes $60^\\circ$, giving $\\Phi_E = E(\\pi R^2)\\cos 60^\\circ = \\frac{1}{2}E\\pi R^2$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$E \\pi R^2$',
          distractorReason:
            'This assumes the disc plane is perpendicular to $\\vec{E}$ ($\\theta = 0^\\circ$), yielding maximum flux.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$0$',
          distractorReason:
            'Flux is zero only when the plane of the disc lies parallel to $\\vec{E}$ ($\\theta = 90^\\circ$).',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'Area of the circular disc is $A = \\pi R^2$.',
        'Angle between $\\vec{E}$ and normal $\\hat{n}$ is $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$.',
        'Therefore $\\Phi_E = E A \\cos 60^\\circ = \\frac{1}{2} E \\pi R^2$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 5,
      objectives: [
        'Distinguish clearly between surface-plane inclination and area-vector normal angle.',
        'Recall the topological rules of electrostatic field lines (no intersections, no closed loops).',
        'Evaluate dot-product flux in Cartesian components $\\vec{E}\\cdot\\vec{A}$.',
      ],
      definition: {
        term: 'Electric Field Lines & Area Vector Convention',
        statement:
          'An electric field line is an oriented curve whose tangent at every point gives the direction of the net electrostatic field $\\vec{E}$. For any closed surface, the area element $d\\vec{A} = \\hat{n}\\,dA$ is defined strictly along the outward normal.',
        physicalInsight:
          'Field line density per unit cross-sectional area perpendicular to $\\vec{E}$ is directly proportional to $|\\vec{E}|$. Hence $\\Phi_E = \\vec{E}\\cdot\\vec{A}$ is literally a signed count of net field lines exiting the surface.',
      },
      keyEquations: [
        {
          title: 'General Surface Integral',
          latex: '\\Phi_E = \\iint_S \\vec{E} \\cdot d\\vec{A}',
          caption: 'Applies even when $\\vec{E}$ varies across a curved surface.',
          variables: [
            { symbol: '\\vec{E}', meaning: 'Local electric field vector on $dA$', unit: 'N/C' },
            { symbol: 'd\\vec{A}', meaning: 'Outward normal surface element', unit: 'm²' },
          ],
        },
        {
          title: 'Planar Dot-Product Shortcut',
          latex: '\\Phi_E = E_x A_x + E_y A_y + E_z A_z',
          caption: 'Fastest method when $\\vec{E}$ is given in $\\hat{i},\\hat{j},\\hat{k}$ form and the surface lies in a coordinate plane.',
          variables: [
            { symbol: 'A_x', meaning: 'Area lying in the $yz$-plane (normal along $\\hat{i}$)', unit: 'm²' },
          ],
        },
      ],
      derivation: {
        title: 'Why Electrostatic Field Lines Never Form Closed Loops',
        setup:
          'Suppose a static electric field line formed a closed loop $C$ in space without time-varying magnetic fields.',
        steps: [
          {
            title: 'Integrate along the hypothesized closed field line',
            explanation:
              'At every segment $d\\vec{l}$ along a field line, $\\vec{E}$ is parallel to $d\\vec{l}$ with $|\\vec{E}| > 0$.',
            latex: '\\oint_C \\vec{E} \\cdot d\\vec{l} = \\oint_C E\\,dl > 0',
          },
          {
            title: 'Invoke conservative nature of electrostatic fields',
            explanation:
              'Electrostatic force is conservative, meaning work done around any closed path must be identically zero.',
            latex: '\\oint_C \\vec{E} \\cdot d\\vec{l} = 0',
          },
          {
            title: 'Contradiction resolves the topology',
            explanation:
              'A strictly positive integral cannot equal zero. Thus static field lines must start on positive charges (or infinity) and terminate on negative charges (or infinity).',
            latex: '\\oint_C E\\,dl > 0 \\;\\perp\\; \\oint_C \\vec{E}\\cdot d\\vec{l} = 0',
          },
        ],
      },
      workedExample: {
        title: 'Flux Through a Coordinate-Plane Surface',
        difficulty: 'Foundation',
        problemStatement:
          'Given a uniform electric field $\\vec{E} = (6\\hat{i} + 3\\hat{j} + 4\\hat{k}) \\times 10^2\\,\\text{N/C}$, find the electric flux through a rectangular surface of area $20\\,\\text{cm}^2$ placed in the $yz$-plane.',
        strategy:
          'Identify the unit normal to the $yz$-plane ($\\hat{i}$), convert area to $\\text{m}^2$, and take the dot product.',
        steps: [
          {
            label: 'Write the area vector',
            detail: 'A surface in the $yz$-plane has its normal along the $x$-axis ($\\hat{i}$). Convert $20\\,\\text{cm}^2 = 20 \\times 10^{-4}\\,\\text{m}^2$.',
            latex: '\\vec{A} = (20 \\times 10^{-4}\\,\\hat{i})\\,\\text{m}^2',
          },
          {
            label: 'Compute the dot product',
            detail: 'Only the $\\hat{i}$ component of $\\vec{E}$ contributes because $\\hat{j}\\cdot\\hat{i} = \\hat{k}\\cdot\\hat{i} = 0$.',
            latex: '\\Phi_E = (600\\hat{i} + 300\\hat{j} + 400\\hat{k}) \\cdot (20 \\times 10^{-4}\\hat{i}) = 1.2\\,\\text{N}\\cdot\\text{m}^2/\\text{C}',
          },
        ],
        answer: '$\\Phi_E = 1.2\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
      },
      pitfall: {
        title: 'Confusing Surface Plane Angle with Normal Angle',
        trapDescription:
          'Over 60% of CUET negative-marking errors in flux questions come from plugging the angle between $\\vec{E}$ and the **plane** straight into $\\cos\\theta$.',
        correctApproach:
          'Read the wording twice: "normal makes angle $\\theta$" $\\to \\cos\\theta$; "plane makes angle $\\alpha$" $\\to \\cos(90^\\circ - \\alpha) = \\sin\\alpha$.',
        cuetTip:
          'Remember also that net flux through ANY closed surface placed in a uniform electric field with zero enclosed charge is always identically $0$, regardless of shape.',
      },
      takeaways: [
        'Area vector $\\vec{A}$ is perpendicular to the plane; $yz$-plane $\\leftrightarrow \\hat{i}$, $xz$-plane $\\leftrightarrow \\hat{j}$, $xy$-plane $\\leftrightarrow \\hat{k}$.',
        'Two field lines never intersect because the field cannot have two distinct directions at one point.',
        'SI unit of electric flux is $\\text{N}\\cdot\\text{m}^2\\text{C}^{-1}$, which equals $\\text{V}\\cdot\\text{m}$.',
      ],
      formulaSheet: [
        { name: 'Uniform Flux', latex: '\\Phi_E = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta' },
        { name: 'Plane Inclination α', latex: '\\Phi_E = EA\\sin\\alpha' },
        { name: 'Flux Dimensions', latex: '[\\Phi_E] = [M^1 L^3 T^{-3} A^{-1}]' },
      ],
    },
  },

  {
    id: 'unit-electric-dipole',
    slug: 'electric-dipole-torque-axial-field',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-electric-charges',
    chapterTitle: 'Electric Charges & Fields',
    sequenceInChapter: 3,
    totalInChapter: 4,
    globalOrder: 3,
    title: 'Electric Dipole: Axial Field & Torque',
    subtitle: 'Short-dipole field ratios, rotational alignment, and equilibrium stability',
    summary:
      'An electric dipole ($-q, +q$ separated by $2a$) is characterized by dipole moment $\\vec{p} = q(2\\vec{a})$ directed from **negative to positive charge**. In a uniform field, net translational force is zero, but torque $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ rotates $\\vec{p}$ toward alignment with $\\vec{E}$.',
    primaryEquation: {
      latex:
        '\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\qquad \\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3} \\; (r \\gg a)',
      caption: 'Torque in a uniform field and far-field axial electric field of a short dipole',
      variables: [
        { symbol: '\\vec{p}', meaning: 'Dipole moment $q(2\\vec{a})$, directed $-q \\to +q$', unit: 'C·m' },
        { symbol: '\\vec{\\tau}', meaning: 'Restoring torque magnitude $pE\\sin\\theta$', unit: 'N·m' },
        { symbol: 'U', meaning: 'Dipole potential energy $-\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$', unit: 'J' },
      ],
    },
    microExample: {
      prompt:
        'An electric dipole with $p = 4 \\times 10^{-9}\\,\\text{C}\\cdot\\text{m}$ is aligned at $30^\\circ$ with a uniform electric field $E = 5 \\times 10^4\\,\\text{N/C}$. Find the torque magnitude.',
      given: [
        '$p = 4 \\times 10^{-9}\\,\\text{C}\\cdot\\text{m}$, $E = 5 \\times 10^4\\,\\text{N/C}$',
        '$\\theta = 30^\\circ \\implies \\sin 30^\\circ = 0.5$',
      ],
      solutionSteps: [
        'Apply $\\tau = pE\\sin\\theta = (4 \\times 10^{-9})(5 \\times 10^4)(0.5)$.',
        'Simplify powers of ten: $20 \\times 0.5 \\times 10^{-5} = 1.0 \\times 10^{-4}\\,\\text{N}\\cdot\\text{m}$.',
      ],
      finalAnswer: '$\\tau = 1.0 \\times 10^{-4}\\,\\text{N}\\cdot\\text{m}$',
    },
    quickCheck: {
      id: 'qc-dipole-3',
      unitSlug: 'electric-dipole-torque-axial-field',
      subjectId: 'physics',
      chapterId: 'ch-electric-charges',
      difficulty: 'High-Yield',
      stem:
        'For a short electric dipole ($r \\gg a$), what is the ratio of electric field magnitudes $E_{\\text{axial}} : E_{\\text{equatorial}}$ at the same distance $r$, and what is the angle between $\\vec{E}_{\\text{axial}}$ and $\\vec{E}_{\\text{equatorial}}$?',
      hint: 'Check both the factor of $2$ and the sign in $\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}$.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$2 : 1$ and $0^\\circ$',
          distractorReason:
            'The magnitude ratio $2:1$ is right, but $\\vec{E}_{\\text{eq}}$ points opposite to $\\vec{p}$ whereas $\\vec{E}_{\\text{axial}}$ points along $\\vec{p}$.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$2 : 1$ and $180^\\circ$',
          distractorReason:
            'Correct! $E_{\\text{axial}} = 2 E_{\\text{eq}}$, and $\\vec{E}_{\\text{axial}} \\parallel +\\vec{p}$ while $\\vec{E}_{\\text{eq}} \\parallel -\\vec{p}$, so the angle is $180^\\circ$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$1 : 2$ and $180^\\circ$',
          distractorReason:
            'The ratio is inverted; the axial field is twice as strong as the equatorial field at equal distance.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$2 : 1$ and $90^\\circ$',
          distractorReason:
            'The position vectors are $90^\\circ$ apart, not the electric field vectors themselves.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        '$\\vec{E}_{\\text{axial}} = +\\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}$ (parallel to $\\vec{p}$).',
        '$\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}$ (antiparallel to $\\vec{p}$).',
        'Magnitude ratio is $2:1$ and angle between $+\\vec{p}$ and $-\\vec{p}$ is $180^\\circ$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 6,
      objectives: [
        'Derive the exact axial electric field of a dipole and take the short-dipole limit ($r \\gg a$).',
        'Contrast uniform-field behavior ($\\vec{F}_{\\text{net}} = 0, \\vec{\\tau} \\neq 0$) against non-uniform fields ($\\vec{F}_{\\text{net}} \\neq 0$).',
        'Distinguish stable ($\\theta = 0^\\circ$) vs. unstable ($\\theta = 180^\\circ$) equilibrium using potential energy $U = -pE\\cos\\theta$.',
      ],
      definition: {
        term: 'Electric Dipole Moment & Equilibrium States',
        statement:
          'A pair of equal and opposite point charges $+q$ and $-q$ separated by displacement $2\\vec{a}$ (from $-q$ to $+q$) forms an electric dipole of moment $\\vec{p} = 2q\\vec{a}$.',
        physicalInsight:
          'At large distances, the monopole ($1/r^2$) fields of $+q$ and $-q$ cancel to leading order, leaving a steeper $1/r^3$ decay governed purely by $\\vec{p}$.',
      },
      keyEquations: [
        {
          title: 'Exact Axial Field',
          latex: '\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2}\\,\\hat{p}',
          caption: 'Exact at any distance $r > a$ along the dipole axis.',
          variables: [
            { symbol: 'r', meaning: 'Distance from dipole midpoint', unit: 'm' },
            { symbol: 'a', meaning: 'Half-separation between charges', unit: 'm' },
          ],
        },
        {
          title: 'Work to Rotate a Dipole',
          latex: 'W_{\\theta_1 \\to \\theta_2} = pE(\\cos\\theta_1 - \\cos\\theta_2)',
          caption: 'Rotating from stable ($0^\\circ$) to unstable ($180^\\circ$) equilibrium requires $W = 2pE$.',
          variables: [
            { symbol: '\\theta_1, \\theta_2', meaning: 'Initial and final angles between $\\vec{p}$ and $\\vec{E}$' },
          ],
        },
      ],
      derivation: {
        title: 'Step-by-Step Derivation of Axial Dipole Field',
        setup:
          'Place $-q$ at $x = -a$ and $+q$ at $x = +a$ along the $x$-axis, and evaluate the net field at $P(r, 0)$ with $r > a$.',
        steps: [
          {
            title: 'Superpose fields of $+q$ and $-q$',
            explanation:
              'At $P$, the nearer charge $+q$ pushes outward ($+\\hat{p}$) while the farther charge $-q$ pulls inward ($-\\hat{p}$).',
            latex:
              '\\vec{E}_{\\text{axial}} = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{(r-a)^2} - \\frac{1}{(r+a)^2}\\right]\\hat{p}',
          },
          {
            title: 'Combine over a common denominator',
            explanation:
              'Expand $(r+a)^2 - (r-a)^2 = 4ar$ and factor $(r-a)^2(r+a)^2 = (r^2 - a^2)^2$.',
            latex: '\\vec{E}_{\\text{axial}} = \\frac{q}{4\\pi\\varepsilon_0} \\frac{4ar}{(r^2 - a^2)^2}\\,\\hat{p}',
          },
          {
            title: 'Substitute dipole moment $p = 2qa$',
            explanation:
              'Group $q \\cdot 4ar = 2(2qa)r = 2pr$ to express the result purely in terms of $\\vec{p}$.',
            latex: '\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2r\\vec{p}}{(r^2 - a^2)^2}',
          },
          {
            title: 'Apply the short-dipole approximation ($r \\gg a$)',
            explanation:
              'Drop $a^2$ relative to $r^2$ so $(r^2 - a^2)^2 \\approx r^4$, leaving inverse-cube decay.',
            latex: '\\vec{E}_{\\text{axial}} \\approx \\frac{1}{4\\pi\\varepsilon_0} \\frac{2\\vec{p}}{r^3}',
          },
        ],
      },
      workedExample: {
        title: 'Work Done Rotating a Dipole Between Equilibrium States',
        difficulty: 'CUET Standard',
        problemStatement:
          'A dipole of moment $p = 2 \\times 10^{-8}\\,\\text{C}\\cdot\\text{m}$ sits in stable equilibrium inside a uniform field $E = 3 \\times 10^4\\,\\text{N/C}$. Find the work required to rotate it to unstable equilibrium.',
        strategy:
          'Stable equilibrium corresponds to $\\theta_1 = 0^\\circ$ ($U = -pE$), and unstable equilibrium to $\\theta_2 = 180^\\circ$ ($U = +pE$).',
        steps: [
          {
            label: 'Identify initial and final angles',
            detail: 'Stable equilibrium has $\\vec{p} \\parallel \\vec{E}$ ($0^\\circ$); unstable has $\\vec{p}$ antiparallel ($180^\\circ$).',
            latex: 'W = U_f - U_i = pE(\\cos 0^\\circ - \\cos 180^\\circ) = 2pE',
          },
          {
            label: 'Substitute numerical values',
            detail: 'Compute $2 \\times (2 \\times 10^{-8}) \\times (3 \\times 10^4)$.',
            latex: 'W = 12 \\times 10^{-4}\\,\\text{J} = 1.2\\,\\text{mJ}',
          },
        ],
        answer: '$W = 1.2\\,\\text{mJ}$',
      },
      pitfall: {
        title: 'Zero Torque Does Not Guarantee Stable Equilibrium',
        trapDescription:
          'Both $\\theta = 0^\\circ$ and $\\theta = 180^\\circ$ give $\\tau = pE\\sin\\theta = 0$, tempting students to mark both as stable or to claim $U = 0$ at $\\theta = 0^\\circ$.',
        correctApproach:
          'Check potential energy $U = -pE\\cos\\theta$: at $\\theta = 0^\\circ$, $U = -pE$ (minimum $\\to$ stable); at $\\theta = 90^\\circ$, $U = 0$ (maximum torque); at $\\theta = 180^\\circ$, $U = +pE$ (maximum $\\to$ unstable).',
        cuetTip:
          'Watch the dipole direction convention: physics defines $\\vec{p}$ from $-q$ to $+q$ (opposite to chemistry\'s arrow notation).',
      },
      takeaways: [
        'Short dipole fields decay as $1/r^3$, faster than a point charge ($1/r^2$).',
        'In a uniform field, $\\vec{F}_{\\text{net}} = 0$ always, while torque $\\tau = pE\\sin\\theta$ peaks at $\\theta = 90^\\circ$.',
        'In a non-uniform field, a dipole experiences both a torque and a net force toward regions of stronger field if aligned with $\\vec{E}$.',
      ],
      formulaSheet: [
        { name: 'Dipole Moment', latex: '\\vec{p} = q(2\\vec{a})' },
        { name: 'Axial Field (short)', latex: '\\vec{E}_{\\text{ax}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}' },
        { name: 'Equatorial Field (short)', latex: '\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}' },
        { name: 'Torque & Energy', latex: '\\vec{\\tau} = \\vec{p}\\times\\vec{E}, \\quad U = -\\vec{p}\\cdot\\vec{E}' },
      ],
    },
  },

  {
    id: 'unit-gauss-law',
    slug: 'gauss-law-symmetry-applications',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-electric-charges',
    chapterTitle: 'Electric Charges & Fields',
    sequenceInChapter: 4,
    totalInChapter: 4,
    globalOrder: 4,
    title: "Gauss's Law & Symmetry Applications",
    subtitle: 'Flux invariance, fractional Gaussian enclosures, and standard field geometries',
    summary:
      "Gauss's law links the total outward electric flux through any closed surface solely to the **net enclosed charge** $q_{\\text{enc}}/\\varepsilon_0$, completely independent of surface shape, size, or external charges. Symmetry converts this integral law into instant field formulas for lines, sheets, and shells.",
    primaryEquation: {
      latex: '\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}',
      caption: 'Integral form of Gauss\'s law for any closed Gaussian surface S in vacuum',
      variables: [
        { symbol: 'q_{\\text{enc}}', meaning: 'Algebraic sum of all charges strictly inside $S$', unit: 'C' },
        { symbol: '\\vec{E}', meaning: 'Net field on $S$ due to BOTH inside and outside charges', unit: 'N/C' },
        { symbol: '\\lambda, \\sigma', meaning: 'Linear ($\\text{C/m}$) and surface ($\\text{C/m}^2$) charge densities' },
      ],
    },
    microExample: {
      prompt:
        'A point charge $q$ is positioned exactly at the centre of one face of a cube of side $a$. What is the electric flux passing through the cube?',
      given: [
        'Charge $q$ sits on the boundary face of one cube (not symmetrically enclosed yet).',
        'Mirroring an identical second cube across that face places $q$ at the exact centre of the 2-cube assembly.',
      ],
      solutionSteps: [
        'Total flux exiting the symmetric 2-cube closed surface is $q/\\varepsilon_0$.',
        'By reflection symmetry, each cube captures exactly half of the total flux: $\\Phi_{\\text{cube}} = \\frac{q}{2\\varepsilon_0}$.',
      ],
      finalAnswer: '$\\Phi_{\\text{cube}} = \\frac{q}{2\\varepsilon_0}$',
    },
    quickCheck: {
      id: 'qc-gauss-4',
      unitSlug: 'gauss-law-symmetry-applications',
      subjectId: 'physics',
      chapterId: 'ch-electric-charges',
      difficulty: 'High-Yield',
      stem:
        'A point charge $q$ is placed at one **corner** of a cube of edge $a$. The total electric flux passing through the cube is:',
      hint: 'Count how many identical cubes must meet at a single vertex to completely enclose the corner charge symmetrically.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$\\frac{q}{6\\varepsilon_0}$',
          distractorReason:
            'This is the flux through one face when the charge is at the centre of the cube, not at a corner.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$\\frac{q}{8\\varepsilon_0}$',
          distractorReason:
            'Correct! Eight identical cubes share a corner to form a symmetric $2a \\times 2a \\times 2a$ cube enclosing $q$, so one cube receives $\\frac{q}{8\\varepsilon_0}$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$\\frac{q}{24\\varepsilon_0}$',
          distractorReason:
            'That is the flux through a single non-adjacent face of the cube ($\\frac{1}{3} \\times \\frac{q}{8\\varepsilon_0}$), not the entire cube.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$\\frac{q}{\\varepsilon_0}$',
          distractorReason:
            'Only a charge strictly inside the cube produces total flux $q/\\varepsilon_0$.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'Assemble 8 identical cubes around the corner so $q$ sits at the exact centre of the combined super-cube.',
        'By Gauss\'s law, total flux out of the 8-cube assembly is $q/\\varepsilon_0$.',
        'By 8-fold symmetry, the flux through one cube is $\\Phi = \\frac{q}{8\\varepsilon_0}$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 6,
      objectives: [
        'Use symmetric enclosure tricks (2 cubes for face, 4 for edge, 8 for corner) to solve CUET flux questions in seconds.',
        'Derive fields of an infinite line charge, infinite plane sheet, and spherical shell via Gaussian surfaces.',
        'Separate what depends on external charges ($\\vec{E}$ locally) from what does not ($\\oint \\vec{E}\\cdot d\\vec{A}$).',
      ],
      definition: {
        term: "Gauss's Law & Gaussian Symmetry Principle",
        statement:
          'The surface integral of the normal component of $\\vec{E}$ over any closed surface equals $1/\\varepsilon_0$ times the net charge enclosed. When the charge distribution has planar, cylindrical, or spherical symmetry, we choose a matching surface where $|\\vec{E}|$ is constant and pulls out of the integral.',
        physicalInsight:
          'Doubling the radius of a sphere enclosing a point charge does NOT change the total flux at all: the area grows by $4\\times$ while $E$ falls by $1/4\\times$, leaving $E\\cdot 4\\pi r^2 = q/\\varepsilon_0$ invariant.',
      },
      keyEquations: [
        {
          title: 'Infinite Line Charge (Cylindrical Symmetry)',
          latex: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
          caption: 'Radial field falls off as $1/r$ around a uniformly charged wire.',
          variables: [
            { symbol: '\\lambda', meaning: 'Linear charge density ($dq/dl$)', unit: 'C/m' },
            { symbol: 'r', meaning: 'Perpendicular distance from the wire', unit: 'm' },
          ],
        },
        {
          title: 'Infinite Non-Conducting Sheet vs. Conducting Surface',
          latex: 'E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\qquad E_{\\text{conductor}} = \\frac{\\sigma}{\\varepsilon_0}',
          caption: 'Independent of distance $r$ from the infinite plane.',
          variables: [
            { symbol: '\\sigma', meaning: 'Surface charge density ($dq/dA$)', unit: 'C/m²' },
          ],
        },
      ],
      derivation: {
        title: 'Electric Field of a Uniformly Charged Thin Spherical Shell',
        setup:
          'A thin spherical shell of radius $R$ carries total charge $Q$ distributed uniformly over its surface.',
        steps: [
          {
            title: 'Case 1: Outside the shell ($r > R$)',
            explanation:
              'Draw a concentric spherical Gaussian surface of radius $r > R$. It encloses the entire charge $Q$, and by spherical symmetry $\\vec{E}$ is radial with uniform magnitude.',
            latex: 'E(4\\pi r^2) = \\frac{Q}{\\varepsilon_0} \\implies E_{\\text{out}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}',
          },
          {
            title: 'Case 2: On the surface ($r = R$)',
            explanation:
              'Evaluate at the outer limit $r \\to R^+$, where $Q = 4\\pi R^2 \\sigma$.',
            latex: 'E_{\\text{surface}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2} = \\frac{\\sigma}{\\varepsilon_0}',
          },
          {
            title: 'Case 3: Inside the hollow shell ($r < R$)',
            explanation:
              'A concentric Gaussian sphere of radius $r < R$ encloses zero charge ($q_{\\text{enc}} = 0$).',
            latex: 'E_{\\text{in}}(4\\pi r^2) = 0 \\implies E_{\\text{in}} = 0',
          },
        ],
      },
      workedExample: {
        title: 'Two Parallel Oppositely Charged Infinite Sheets',
        difficulty: 'CUET Standard',
        problemStatement:
          'Two large thin parallel non-conducting sheets carry uniform surface charge densities $+\\sigma$ and $-\\sigma$ respectively, where $\\sigma = 17.7 \\times 10^{-12}\\,\\text{C/m}^2$. Find the electric field (a) outside the plates and (b) between the plates.',
        strategy:
          'Superpose the uniform field $\\sigma/(2\\varepsilon_0)$ from each sheet carefully tracking direction.',
        steps: [
          {
            label: 'Region outside the plates',
            detail: 'Fields from $+\\sigma$ (outward) and $-\\sigma$ (inward) are equal in magnitude and opposite in direction.',
            latex: 'E_{\\text{outside}} = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0} = 0',
          },
          {
            label: 'Region between the plates',
            detail: 'Both sheets produce fields directed from the positive sheet toward the negative sheet, so they add.',
            latex:
              'E_{\\text{between}} = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0} = \\frac{17.7 \\times 10^{-12}}{8.85 \\times 10^{-12}} = 2.0\\,\\text{N/C}',
          },
        ],
        answer: '$E_{\\text{outside}} = 0$ and $E_{\\text{between}} = 2.0\\,\\text{N/C}$ (from $+\\sigma$ to $-\\sigma$)',
      },
      pitfall: {
        title: 'Assuming $\\vec{E} = 0$ Whenever $q_{\\text{enc}} = 0$',
        trapDescription:
          'Many students conclude that if a closed surface encloses zero net charge, then $\\vec{E}$ must be zero at every point on that surface.',
        correctApproach:
          '$q_{\\text{enc}} = 0$ guarantees only that the **net flux** $\\oint \\vec{E}\\cdot d\\vec{A} = 0$ (incoming flux equals outgoing flux). External charges still produce a non-zero $\\vec{E}$ at points on the surface.',
        cuetTip:
          'Remember the sheet vs. conductor factor of 2: a thin sheet has $\\sigma/(2\\varepsilon_0)$, while a thick conducting plate in electrostatic equilibrium has $\\sigma/\\varepsilon_0$ just outside its surface.',
      },
      takeaways: [
        'Total flux through a closed surface depends ONLY on $q_{\\text{enc}}$ and $\\varepsilon_0$, never on radius or shape.',
        'Corner charge on cube: $\\frac{q}{8\\varepsilon_0}$ through cube, $\\frac{q}{24\\varepsilon_0}$ through each of the 3 non-adjacent faces.',
        'Inside a uniformly charged hollow spherical shell, $E = 0$ everywhere while $V$ remains constant and non-zero.',
      ],
      formulaSheet: [
        { name: "Gauss's Law", latex: '\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}' },
        { name: 'Infinite Wire', latex: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}' },
        { name: 'Thin Plane Sheet', latex: 'E = \\frac{\\sigma}{2\\varepsilon_0}' },
        { name: 'Spherical Shell (r ≥ R)', latex: 'E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}' },
      ],
    },
  },

  // =========================================================================
  // PHYSICS — CHAPTER 2: ELECTROSTATIC POTENTIAL & CAPACITANCE (Units 5 to 6)
  // =========================================================================
  {
    id: 'unit-equipotential-surfaces',
    slug: 'equipotential-surfaces-potential-gradient',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-potential-capacitance',
    chapterTitle: 'Electrostatic Potential & Capacitance',
    sequenceInChapter: 1,
    totalInChapter: 2,
    globalOrder: 5,
    title: 'Equipotential Surfaces & Potential Gradient',
    subtitle: 'Orthogonality of $\\vec{E}$ to equipotentials and negative spatial derivatives of $V$',
    summary:
      'Every point on an equipotential surface shares the same electrostatic potential, so zero work is done moving a charge along it. Consequently, $\\vec{E}$ is always **perpendicular** to equipotential surfaces and points strictly in the direction of **steepest decrease** of potential.',
    primaryEquation: {
      latex:
        '\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)',
      caption: 'Electric field equals the negative spatial gradient of electrostatic potential',
      variables: [
        { symbol: 'V(x,y,z)', meaning: 'Scalar electrostatic potential', unit: 'V (J/C)' },
        { symbol: '-\\frac{dV}{dr}', meaning: 'Rate of potential drop along $\\vec{E}$', unit: 'V/m' },
        { symbol: 'W_{AB}', meaning: 'Work done by external agent $q(V_B - V_A)$', unit: 'J' },
      ],
    },
    microExample: {
      prompt:
        'In a region of space, electrostatic potential varies as $V(x, y) = 3x^2 - 4y$ (volts, with $x, y$ in metres). Determine $\\vec{E}$ at the point $(2, 1)\\,\\text{m}$.',
      given: [
        '$V(x, y) = 3x^2 - 4y$',
        'Evaluation coordinates: $x = 2\\,\\text{m},\\; y = 1\\,\\text{m}$',
      ],
      solutionSteps: [
        'Take partial derivatives: $E_x = -\\frac{\\partial V}{\\partial x} = -6x$ and $E_y = -\\frac{\\partial V}{\\partial y} = -(-4) = +4$.',
        'Evaluate at $x = 2$: $E_x = -12\\,\\text{V/m}$, $E_y = +4\\,\\text{V/m}$.',
      ],
      finalAnswer: '$\\vec{E} = (-12\\hat{i} + 4\\hat{j})\\,\\text{V/m}$',
    },
    quickCheck: {
      id: 'qc-equipotential-5',
      unitSlug: 'equipotential-surfaces-potential-gradient',
      subjectId: 'physics',
      chapterId: 'ch-potential-capacitance',
      difficulty: 'CUET Standard',
      stem:
        'Inside a positively charged hollow conducting sphere of radius $R$, the electrostatic potential is measured to be $+50\\,\\text{V}$ at the surface. What are the values of potential $V$ and electric field $E$ at distance $R/2$ from the centre?',
      hint: 'Inside a conductor in electrostatic equilibrium, no work is required to move a charge from the surface to any interior point.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$V = 0,\\; E = 0$',
          distractorReason:
            'Classic CUET trap: $E = 0$ implies $dV/dr = 0$, which means $V$ is constant, NOT zero.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$V = +50\\,\\text{V},\\; E = 0$',
          distractorReason:
            'Correct! Because $E = 0$ inside the conducting shell, $V$ stays constant throughout the interior and equals the surface potential $+50\\,\\text{V}$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$V = +100\\,\\text{V},\\; E = 0$',
          distractorReason:
            'Inverse-$r$ scaling ($V \\propto 1/r$) applies only outside the shell ($r \\ge R$), not inside.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$V = +50\\,\\text{V},\\; E = 100/R\\,\\text{V/m}$',
          distractorReason:
            'A uniform potential cannot coexist with a non-zero electric field since $\\vec{E} = -\\nabla V$.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'By Gauss\'s law, $E = 0$ everywhere for $r < R$.',
        'Since $dV = -\\vec{E}\\cdot d\\vec{r} = 0$, potential is uniform throughout the interior: $V(R/2) = V(R) = +50\\,\\text{V}$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 5,
      objectives: [
        'Use $E = -dV/dr$ to read field strength directly from equipotential surface spacing.',
        'Compute 3D electric field vectors from scalar potential polynomials $V(x,y,z)$.',
        'Recognize why zero field does not imply zero potential (and vice versa).',
      ],
      definition: {
        term: 'Equipotential Surface & Spacing Rule',
        statement:
          'An equipotential surface is the locus of all points sharing a constant potential $V$. For equal potential steps $|\\Delta V|$, the spacing between adjacent surfaces satisfies $\\Delta r = |\\Delta V|/E$.',
        physicalInsight:
          'Crowded equipotential surfaces signify a strong electric field ($E$ large $\\implies \\Delta r$ small), whereas widely spaced equipotentials mark a weak field. That is why concentric equipotentials around a point charge grow farther apart as $r$ increases.',
      },
      keyEquations: [
        {
          title: 'Differential Potential-Field Relation',
          latex: 'dV = -\\vec{E} \\cdot d\\vec{r}',
          caption: 'Moving along an equipotential ($dV = 0$) forces $\\vec{E} \\perp d\\vec{r}$.',
          variables: [
            { symbol: 'd\\vec{r}', meaning: 'Infinitesimal displacement vector', unit: 'm' },
            { symbol: 'dV', meaning: 'Change in electrostatic potential', unit: 'V' },
          ],
        },
        {
          title: 'Work Done Moving Charge Between Equipotentials',
          latex: 'W_{\\text{ext}} = q(V_B - V_A), \\qquad W_{\\text{field}} = q(V_A - V_B)',
          caption: 'Path-independent because the electrostatic field is conservative.',
          variables: [
            { symbol: 'W_{\\text{ext}}', meaning: 'Work done by external agent without changing kinetic energy', unit: 'J' },
          ],
        },
      ],
      derivation: {
        title: 'Proving Orthogonality & Steepest Descent',
        setup:
          'Consider two closely spaced equipotential surfaces $S_1$ (at potential $V$) and $S_2$ (at potential $V + dV$).',
        steps: [
          {
            title: 'Work done by the field along a tangent step',
            explanation:
              'Displace a unit positive test charge by $d\\vec{l}$ strictly along $S_1$. Since $V$ does not change, $dV = 0$.',
            latex: 'dW = -dV = \\vec{E} \\cdot d\\vec{l} = 0 \\implies \\vec{E} \\perp d\\vec{l}',
          },
          {
            title: 'Move perpendicular across surfaces by distance $dr$',
            explanation:
              'Taking $d\\vec{r}$ parallel to $\\vec{E}$ minimizes the distance between $S_1$ and $S_2$.',
            latex: 'dV = -E\\,dr \\implies E = -\\frac{dV}{dr}',
          },
          {
            title: 'Interpret the minus sign',
            explanation:
              'Since $E > 0$ and $dr > 0$ along $\\vec{E}$, $dV$ must be negative: moving along an electric field line always lowers the potential.',
            latex: 'V(\\vec{r} + d\\vec{r}) < V(\\vec{r}) \\quad \\text{along } \\vec{E}',
          },
        ],
      },
      workedExample: {
        title: 'Electric Field from Equipotential Planes',
        difficulty: 'CUET Standard',
        problemStatement:
          'Parallel equipotential planes at $x = 0$, $x = 2\\,\\text{cm}$, and $x = 4\\,\\text{cm}$ are held at potentials $60\\,\\text{V}$, $40\\,\\text{V}$, and $20\\,\\text{V}$ respectively. Find the magnitude and direction of the electric field.',
        strategy:
          'Verify uniform spacing and drop, then apply $E_x = -\\Delta V / \\Delta x$ in SI units.',
        steps: [
          {
            label: 'Compute potential difference and separation in SI units',
            detail: 'From $x_1 = 0$ to $x_2 = 0.02\\,\\text{m}$, $\\Delta V = 40 - 60 = -20\\,\\text{V}$.',
            latex: '\\Delta x = 0.02\\,\\text{m}, \\qquad \\Delta V = -20\\,\\text{V}',
          },
          {
            label: 'Evaluate field component',
            detail: 'Apply the negative gradient along the $x$-axis.',
            latex: 'E_x = -\\frac{\\Delta V}{\\Delta x} = -\\frac{-20}{0.02} = +1000\\,\\text{V/m}',
          },
        ],
        answer: '$\\vec{E} = +1000\\,\\hat{i}\\,\\text{V/m}$ (along the positive $x$-direction, toward lower potential)',
      },
      pitfall: {
        title: 'Zero Potential Does Not Mean Zero Field (And Vice Versa)',
        trapDescription:
          'Students often equate $V = 0$ with $E = 0$. At the midpoint between $+q$ and $-q$, $V = 0$ while $E$ is actually very large! Conversely, inside a charged conducting shell, $E = 0$ while $V = kQ/R \\neq 0$.',
        correctApproach:
          'Field depends on the **derivative** (slope) of $V$, never on the numerical value of $V$ at a single point.',
        cuetTip:
          'Two equipotential surfaces can NEVER intersect — if they did, the intersection point would simultaneously have two different potentials.',
      },
      takeaways: [
        'Electric field lines always cross equipotential surfaces at $90^\\circ$ toward decreasing $V$.',
        'Zero work is done moving any charge along an equipotential surface.',
        'For a uniform field, equipotentials are equally spaced parallel planes perpendicular to $\\vec{E}$.',
      ],
      formulaSheet: [
        { name: 'Potential Gradient', latex: '\\vec{E} = -\\nabla V' },
        { name: 'Point Charge Potential', latex: 'V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}' },
        { name: 'Shell Interior Potential', latex: 'V_{\\text{in}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} \\; (r \\le R)' },
        { name: 'Equipotential Spacing', latex: '\\Delta r = \\frac{|\\Delta V|}{E}' },
      ],
    },
  },

  {
    id: 'unit-capacitor-dielectric',
    slug: 'parallel-plate-capacitor-dielectric',
    subjectId: 'physics',
    subjectName: 'Physics',
    unitLabel: 'Unit 1 · Electrostatics',
    chapterId: 'ch-potential-capacitance',
    chapterTitle: 'Electrostatic Potential & Capacitance',
    sequenceInChapter: 2,
    totalInChapter: 2,
    globalOrder: 6,
    title: 'Parallel Plate Capacitor with Dielectric',
    subtitle: 'Partial slab capacitance and Battery-Connected vs. Battery-Disconnected energetics',
    summary:
      'Inserting a dielectric slab of constant $K$ and thickness $t$ reduces the internal electric field to $E_0/K$, lowering the potential drop across the slab and boosting capacitance to $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$. In CUET problems, the single most important check is whether the **battery remains connected** ($V$ constant) or is **disconnected** ($Q$ constant).',
    primaryEquation: {
      latex: 'C = \\frac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}',
      caption: 'Capacitance of a parallel plate capacitor with a dielectric slab of thickness t ≤ d',
      variables: [
        { symbol: 'A', meaning: 'Overlapping area of each plate', unit: 'm²' },
        { symbol: 'd', meaning: 'Total separation between plates', unit: 'm' },
        { symbol: 't', meaning: 'Thickness of dielectric slab ($0 \\le t \\le d$)', unit: 'm' },
        { symbol: 'K', meaning: 'Dielectric constant ($K \\to \\infty$ for a conducting slab)' },
      ],
    },
    microExample: {
      prompt:
        'An air-filled parallel plate capacitor has $C_0 = 12\\,\\text{pF}$. A dielectric slab of constant $K = 3$ and thickness $t = d/2$ is inserted between the plates. Find the new capacitance $C$.',
      given: [
        '$C_0 = \\frac{\\varepsilon_0 A}{d} = 12\\,\\text{pF}$',
        '$t = d/2,\\; K = 3$',
      ],
      solutionSteps: [
        'Compute the effective air gap: $d_{\\text{eff}} = d - \\frac{d}{2} + \\frac{d/2}{3} = d\\left(\\frac{1}{2} + \\frac{1}{6}\\right) = \\frac{2}{3}d$.',
        'Substitute into capacitance: $C = \\frac{\\varepsilon_0 A}{(2/3)d} = \\frac{3}{2} C_0 = \\frac{3}{2}(12\\,\\text{pF}) = 18\\,\\text{pF}$.',
      ],
      finalAnswer: '$C = 18\\,\\text{pF}$',
    },
    quickCheck: {
      id: 'qc-capacitor-6',
      unitSlug: 'parallel-plate-capacitor-dielectric',
      subjectId: 'physics',
      chapterId: 'ch-potential-capacitance',
      difficulty: 'High-Yield',
      stem:
        'A parallel plate capacitor is charged to potential $V_0$ and then **disconnected from the battery**. A dielectric slab ($K > 1$) is now inserted to completely fill the space between the plates. Which pair of quantities **decreases** by a factor of $K$?',
      hint: 'When the battery is disconnected, charge $Q$ has nowhere to flow and remains strictly conserved.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Charge $Q$ and Capacitance $C$',
          distractorReason:
            'Charge stays constant (battery disconnected) while capacitance increases to $K C_0$.',
        },
        {
          id: 'b',
          label: 'B',
          text: 'Potential difference $V$ and Stored Energy $U$',
          distractorReason:
            'Correct! With $Q$ constant and $C = K C_0$, both $V = Q/C = V_0/K$ and $U = Q^2/(2C) = U_0/K$ drop by a factor of $K$.',
        },
        {
          id: 'c',
          label: 'C',
          text: 'Electric field $E$ and Charge $Q$',
          distractorReason:
            'Electric field decreases by $K$ ($E = E_0/K$), but charge $Q$ remains unchanged.',
        },
        {
          id: 'd',
          label: 'D',
          text: 'Potential difference $V$ only (Energy $U$ increases by $K$)',
          distractorReason:
            'Energy increases by $K$ ($U = \\frac{1}{2} K C_0 V_0^2$) ONLY when the battery stays connected at constant $V_0$.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'Battery disconnected $\\implies Q = Q_0$ (constant) and $C = K C_0$.',
        'Potential difference: $V = \\frac{Q_0}{K C_0} = \\frac{V_0}{K}$.',
        'Stored energy: $U = \\frac{Q_0^2}{2(K C_0)} = \\frac{U_0}{K}$ (the missing energy is converted into work pulling the slab into the capacitor).',
      ],
    },
    deepDive: {
      readingTimeMinutes: 6,
      objectives: [
        'Derive partial dielectric slab capacitance by summing potential drops in air and dielectric.',
        'Master the Battery-Connected vs. Battery-Disconnected matrix for $Q, C, V, E, U$.',
        'Apply the conducting-slab limit ($K \\to \\infty$) to instantly compute $C = \\frac{\\varepsilon_0 A}{d - t}$.',
      ],
      definition: {
        term: 'Dielectric Polarization & Effective Air Gap',
        statement:
          'Inside a linear dielectric of constant $K$, bound surface charges oppose the applied field $E_0$, reducing the net field inside the slab to $E = E_0 / K$.',
        physicalInsight:
          'Think of a dielectric slab of thickness $t$ as shrinking its optical/electrostatic path length from $t$ down to $t/K$. A metal slab ($K \\to \\infty$) shrinks its contribution to zero, acting like a shorter capacitor of gap $d - t$.',
      },
      keyEquations: [
        {
          title: 'Energy Forms (Choose by Constant Quantity)',
          latex: 'U = \\frac{Q^2}{2C} \\;(\\text{battery off}) \\qquad \\text{vs.} \\qquad U = \\frac{1}{2}CV^2 \\;(\\text{battery on})',
          caption: 'Picking the formula containing the conserved variable eliminates sign errors immediately.',
          variables: [
            { symbol: 'U', meaning: 'Electrostatic energy stored in the field', unit: 'J' },
            { symbol: 'u_E', meaning: 'Energy density $\\frac{1}{2}K\\varepsilon_0 E^2$', unit: 'J/m³' },
          ],
        },
        {
          title: 'Conducting Slab Limit ($K \\to \\infty$)',
          latex: 'C_{\\text{metal}} = \\frac{\\varepsilon_0 A}{d - t}',
          caption: 'Valid for an uncharged metallic plate of thickness $t < d$ inserted anywhere parallel to the plates.',
          variables: [
            { symbol: 't', meaning: 'Thickness of inserted metal slab', unit: 'm' },
          ],
        },
      ],
      derivation: {
        title: 'Deriving Partial Dielectric Slab Capacitance',
        setup:
          'A parallel plate capacitor of plate area $A$ and separation $d$ carries charges $+Q$ and $-Q$. A dielectric slab of thickness $t$ and constant $K$ is placed between the plates.',
        steps: [
          {
            title: 'Write electric fields in air and inside the dielectric',
            explanation:
              'In the air region of thickness $(d - t)$, field is $E_0 = \\sigma / \\varepsilon_0$; inside the dielectric of thickness $t$, polarization reduces the field by $K$.',
            latex: 'E_0 = \\frac{Q}{\\varepsilon_0 A}, \\qquad E_{\\text{slab}} = \\frac{E_0}{K} = \\frac{Q}{K\\varepsilon_0 A}',
          },
          {
            title: 'Sum the total potential difference between the plates',
            explanation:
              'Integrate $E$ across both regions along a straight line from positive to negative plate.',
            latex: 'V = E_0(d - t) + E_{\\text{slab}} t = \\frac{Q}{\\varepsilon_0 A}\\left(d - t + \\frac{t}{K}\\right)',
          },
          {
            title: 'Take the ratio $C = Q / V$',
            explanation:
              'Charge $Q$ cancels, showing capacitance depends strictly on geometry and dielectric constant.',
            latex: 'C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}',
          },
        ],
      },
      workedExample: {
        title: 'Series vs. Parallel Dielectric Split',
        difficulty: 'High-Yield',
        problemStatement:
          'A parallel plate capacitor of capacitance $C_0$ has its plate gap completely filled by two dielectric slabs of equal thickness $d/2$ stacked in series, with constants $K_1 = 2$ and $K_2 = 6$. Find the equivalent capacitance in terms of $C_0$.',
        strategy:
          'Slabs stacked along the plate separation act as two capacitors in series, each with gap $d/2$ (so base capacitance $2 C_0$).',
        steps: [
          {
            label: 'Capacitance of each half-gap layer',
            detail: 'Halving the gap doubles the geometric capacitance before multiplying by $K$.',
            latex: 'C_1 = \\frac{K_1 \\varepsilon_0 A}{d/2} = 2 K_1 C_0 = 4 C_0, \\qquad C_2 = 2 K_2 C_0 = 12 C_0',
          },
          {
            label: 'Combine in series',
            detail: 'Use $C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2}$ (harmonic mean shortcut: $\\frac{2 K_1 K_2}{K_1 + K_2} C_0$).',
            latex: 'C_{\\text{eq}} = \\frac{(4 C_0)(12 C_0)}{4 C_0 + 12 C_0} = \\frac{48}{16} C_0 = 3 C_0',
          },
        ],
        answer: '$C_{\\text{eq}} = 3 C_0$',
      },
      pitfall: {
        title: 'Using $U = \\frac{1}{2}CV^2$ When the Battery Is Disconnected',
        trapDescription:
          'Because $C$ increases by $K$, students plug $C = KC_0$ into $\\frac{1}{2}CV^2$ and mistakenly conclude stored energy increases even when the battery was removed.',
        correctApproach:
          'Always ask first: **Is the battery still connected?** Connected $\\to V$ fixed $\\to U = \\frac{1}{2}CV^2$ (increases as $K U_0$). Disconnected $\\to Q$ fixed $\\to U = \\frac{Q^2}{2C}$ (decreases as $U_0/K$).',
        cuetTip:
          'Notice that when slabs split the plate **area** ($A/2$ each), they are in **parallel**: $C_{\\text{eq}} = \\frac{K_1 + K_2}{2} C_0$. When they split the **distance** ($d/2$ each), they are in **series**: $C_{\\text{eq}} = \\frac{2 K_1 K_2}{K_1 + K_2} C_0$.',
      },
      takeaways: [
        'Battery connected ($V$ constant): $C \\to KC_0$, $Q \\to KQ_0$, $E \\to E_0$, $U \\to KU_0$.',
        'Battery disconnected ($Q$ constant): $C \\to KC_0$, $V \\to V_0/K$, $E \\to E_0/K$, $U \\to U_0/K$.',
        'Slab position between the plates does NOT affect $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$.',
      ],
      formulaSheet: [
        { name: 'Partial Slab', latex: 'C = \\frac{\\varepsilon_0 A}{d - t + t/K}' },
        { name: 'Series Half-Slabs (d/2)', latex: 'C_{\\text{eq}} = \\frac{2K_1 K_2}{K_1 + K_2}C_0' },
        { name: 'Parallel Half-Slabs (A/2)', latex: 'C_{\\text{eq}} = \\frac{K_1 + K_2}{2}C_0' },
        { name: 'Energy Density', latex: 'u_E = \\frac{1}{2}K\\varepsilon_0 E^2' },
      ],
    },
  },

  // =========================================================================
  // MATHEMATICS — CHAPTER 3: MATRICES & DETERMINANTS (Units 7 to 8)
  // =========================================================================
  {
    id: 'unit-matrix-multiplication',
    slug: 'matrix-multiplication-non-commutativity',
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    unitLabel: 'Unit 2 · Algebra',
    chapterId: 'ch-matrices-determinants',
    chapterTitle: 'Matrices & Determinants',
    sequenceInChapter: 1,
    totalInChapter: 2,
    globalOrder: 7,
    title: 'Matrix Multiplication & Non-Commutativity',
    subtitle: 'Conformability, reversal law of transpose, and algebraic identities that break',
    summary:
      'The product $AB$ exists only when the column count of $A$ matches the row count of $B$, yielding an $m \\times p$ matrix from $(m \\times n)(n \\times p)$. Unlike real numbers, matrix multiplication is **non-commutative** ($AB \\neq BA$ in general) and admits non-zero divisors of zero ($AB = O$ does not force $A = O$ or $B = O$).',
    primaryEquation: {
      latex: '(AB)_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}, \\qquad (AB)^T = B^T A^T',
      caption: 'Row-by-column inner product definition and reversal law for transposes',
      variables: [
        { symbol: 'A_{m \\times n}, B_{n \\times p}', meaning: 'Conformable matrices producing $(AB)_{m \\times p}$' },
        { symbol: '(AB)^T', meaning: 'Transpose reverses order: $(AB)^T = B^T A^T$' },
        { symbol: 'O', meaning: 'Zero matrix; $AB = O$ can occur even if $A \\neq O, B \\neq O$' },
      ],
    },
    microExample: {
      prompt:
        'Verify that $AB \\neq BA$ for $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.',
      given: [
        'Both $A$ and $B$ are $2 \\times 2$, so both $AB$ and $BA$ are defined.',
      ],
      solutionSteps: [
        'Compute $AB = \\begin{pmatrix} 1(0)+2(1) & 1(1)+2(0) \\\\ 0(0)+1(1) & 0(1)+1(0) \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$.',
        'Compute $BA = \\begin{pmatrix} 0(1)+1(0) & 0(2)+1(1) \\\\ 1(1)+0(0) & 1(2)+0(1) \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ 1 & 2 \\end{pmatrix}$.',
      ],
      finalAnswer: '$AB = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix} \\neq \\begin{pmatrix} 0 & 1 \\\\ 1 & 2 \\end{pmatrix} = BA$',
    },
    quickCheck: {
      id: 'qc-matrices-7',
      unitSlug: 'matrix-multiplication-non-commutativity',
      subjectId: 'mathematics',
      chapterId: 'ch-matrices-determinants',
      difficulty: 'CUET Standard',
      stem:
        'If $A$ and $B$ are square matrices of the same order $n$ such that $(A + B)^2 = A^2 + 2AB + B^2$, which condition MUST hold?',
      hint: 'Expand $(A + B)(A + B)$ strictly using distributivity without swapping the order of $A$ and $B$.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$A = B$',
          distractorReason:
            'Too restrictive: $A = B$ is sufficient, not necessary (for instance, $B = I$ works for any $A$).',
        },
        {
          id: 'b',
          label: 'B',
          text: '$AB = BA$',
          distractorReason:
            'Correct! Expanding gives $A^2 + AB + BA + B^2 = A^2 + 2AB + B^2 \\iff BA = AB$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$AB = -BA$',
          distractorReason:
            'If $AB = -BA$, the cross terms cancel completely and $(A + B)^2 = A^2 + B^2$.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$A$ and $B$ must be invertible',
          distractorReason:
            'Invertibility is irrelevant to commutativity; even $A = O$ satisfies the identity.',
        },
      ],
      correctIndex: 1,
      solutionSteps: [
        'Use matrix distributivity: $(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$.',
        'Equate to $A^2 + 2AB + B^2$: $AB + BA = 2AB \\implies BA = AB$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 5,
      objectives: [
        'Check matrix product dimensions rapidly using inner-dimension cancellation $(m \\times n)(n \\times p) \\to (m \\times p)$.',
        'Expand matrix polynomials correctly without assuming $AB = BA$.',
        'Use $(AB)^T = B^T A^T$ to test symmetric and skew-symmetric matrix combinations.',
      ],
      definition: {
        term: 'Matrix Multiplication as Linear Map Composition',
        statement:
          'If $A$ has order $m \\times n$ and $B$ has order $n \\times p$, then $C = AB$ has order $m \\times p$ with entry $C_{ij}$ equal to the dot product of row $i$ of $A$ with column $j$ of $B$.',
        physicalInsight:
          'Matrix multiplication represents applying transformation $B$ first, then transformation $A$. Just as rotating a book $90^\\circ$ around $x$ then $y$ gives a different orientation than $y$ then $x$, $AB$ and $BA$ generally differ.',
      },
      keyEquations: [
        {
          title: 'Order-Safe Binomial Expansion',
          latex: '(A + B)^2 = A^2 + AB + BA + B^2, \\qquad (A + B)(A - B) = A^2 - AB + BA - B^2',
          caption: 'Collapses to high-school algebra ONLY when $AB = BA$ (e.g., when $B = kI$ or $B = A^m$).',
          variables: [
            { symbol: 'I', meaning: 'Identity matrix, which commutes with every square matrix ($AI = IA = A$)' },
          ],
        },
        {
          title: 'Transpose Reversal & Symmetry Test',
          latex: '(AB - BA)^T = B^T A^T - A^T B^T',
          caption: 'If $A$ and $B$ are symmetric ($A^T=A, B^T=B$), then $AB - BA$ is always skew-symmetric.',
          variables: [
            { symbol: 'A^T = A', meaning: 'Symmetric matrix' },
            { symbol: 'A^T = -A', meaning: 'Skew-symmetric matrix (diagonal entries are all $0$)' },
          ],
        },
      ],
      derivation: {
        title: 'Why $AB - BA$ Is Skew-Symmetric for Symmetric Matrices',
        setup:
          'Let $A$ and $B$ be symmetric square matrices of order $n$, so $A^T = A$ and $B^T = B$.',
        steps: [
          {
            title: 'Take the transpose of the commutator $M = AB - BA$',
            explanation: 'Transpose distributes linearly across matrix subtraction.',
            latex: 'M^T = (AB - BA)^T = (AB)^T - (BA)^T',
          },
          {
            title: 'Apply the reversal law $(XY)^T = Y^T X^T$',
            explanation: 'Each product reverses its factor order under transposition.',
            latex: 'M^T = B^T A^T - A^T B^T',
          },
          {
            title: 'Substitute $A^T = A$ and $B^T = B$',
            explanation: 'Factor out $-1$ to compare directly with $M$.',
            latex: 'M^T = BA - AB = -(AB - BA) = -M',
          },
        ],
      },
      workedExample: {
        title: 'Zero Product of Two Non-Zero Matrices',
        difficulty: 'CUET Standard',
        problemStatement:
          'Find the value of $k$ such that $AB = O$ for the non-zero matrices $A = \\begin{pmatrix} 1 & -2 \\\\ -2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & k \\\\ 1 & 3 \\end{pmatrix}$.',
        strategy:
          'Multiply row 1 of $A$ with column 2 of $B$ and set the $(1,2)$ entry to $0$; verify row 2 confirms the same $k$.',
        steps: [
          {
            label: 'Compute the product $AB$',
            detail: 'Evaluate each row-column dot product systematically.',
            latex:
              'AB = \\begin{pmatrix} 1(2) + (-2)(1) & 1(k) + (-2)(3) \\\\ (-2)(2) + 4(1) & (-2)(k) + 4(3) \\end{pmatrix} = \\begin{pmatrix} 0 & k - 6 \\\\ 0 & 12 - 2k \\end{pmatrix}',
          },
          {
            label: 'Equate to the zero matrix $O$',
            detail: 'Both $k - 6 = 0$ and $12 - 2k = 0$ yield a unique consistent value.',
            latex: 'k - 6 = 0 \\implies k = 6',
          },
        ],
        answer: '$k = 6$ (showing $AB = O$ even though neither $A$ nor $B$ is zero)',
      },
      pitfall: {
        title: 'Cancelling a Matrix Factor Without Checking Invertibility',
        trapDescription:
          'In CUET algebra questions like $A^2 = A$ or $AB = AC$, students divide out $A$ to claim $A = I$ or $B = C$.',
        correctApproach:
          'You may cancel $A$ ONLY if $|A| \\neq 0$ (so $A^{-1}$ exists). Otherwise, factor to $A(B - C) = O$ and check singular solutions as well.',
        cuetTip:
          'Remember: any matrix commutes with the identity matrix $I$ and with powers of itself ($A \\cdot A^k = A^k \\cdot A$), so $(A + I)^2 = A^2 + 2A + I$ IS always valid!',
      },
      takeaways: [
        'For $AB$ to exist: columns of $A$ must equal rows of $B$.',
        'Matrix multiplication is associative $(AB)C = A(BC)$ and distributive, but NOT commutative.',
        'Reversal law applies to both transpose and inverse: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1} A^{-1}$.',
      ],
      formulaSheet: [
        { name: 'Dimension Rule', latex: 'A_{m\\times n} \\cdot B_{n\\times p} = C_{m\\times p}' },
        { name: 'Transpose Reversal', latex: '(AB)^T = B^T A^T' },
        { name: 'Commutator Symmetry', latex: 'A^T=A, B^T=B \\implies (AB - BA)^T = -(AB - BA)' },
        { name: 'Polynomial with I', latex: '(A + kI)^2 = A^2 + 2kA + k^2 I' },
      ],
    },
  },

  {
    id: 'unit-adjoint-inverse',
    slug: 'adjoint-inverse-shortcuts',
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    unitLabel: 'Unit 2 · Algebra',
    chapterId: 'ch-matrices-determinants',
    chapterTitle: 'Matrices & Determinants',
    sequenceInChapter: 2,
    totalInChapter: 2,
    globalOrder: 8,
    title: 'Adjoint, Determinants & Inverse Shortcuts',
    subtitle: 'High-speed CUET power identities for $|kA|$, $|\\operatorname{adj}(A)|$, and $2\\times 2$ inverses',
    summary:
      'Every non-singular square matrix $A$ of order $n$ satisfies the fundamental identity $A(\\operatorname{adj} A) = |A|I_n$. Taking determinants on both sides unlocks the highest-yield CUET shortcut family: $|kA| = k^n |A|$ and $|\\operatorname{adj}(A)| = |A|^{n-1}$, letting you solve order-3 determinant problems in 10 seconds without computing a single cofactor.',
    primaryEquation: {
      latex:
        'A^{-1} = \\frac{1}{|A|}\\operatorname{adj}(A), \\qquad |\\operatorname{adj}(A)| = |A|^{n-1}, \\qquad |kA| = k^n |A|',
      caption: 'Core adjoint-determinant identities for a square matrix A of order n with |A| ≠ 0',
      variables: [
        { symbol: 'n', meaning: 'Order (dimension) of the square matrix $A_{n \\times n}$' },
        { symbol: '\\operatorname{adj}(A)', meaning: 'Transpose of the cofactor matrix of $A$' },
        { symbol: '|kA|', meaning: 'Scalar $k$ pulls out once from each of the $n$ rows: $k^n |A|$' },
      ],
    },
    microExample: {
      prompt:
        'If $A$ is a $3 \\times 3$ non-singular matrix with $|A| = 4$, evaluate $|2\\,\\operatorname{adj}(A)|$.',
      given: [
        'Order $n = 3$, $|A| = 4$',
        'Note that $\\operatorname{adj}(A)$ is also a $3 \\times 3$ matrix',
      ],
      solutionSteps: [
        'Pull scalar $2$ out of all $3$ rows: $|2\\,\\operatorname{adj}(A)| = 2^3 |\\operatorname{adj}(A)| = 8|\\operatorname{adj}(A)|$.',
        'Apply $|\\operatorname{adj}(A)| = |A|^{n-1} = 4^{3-1} = 16$.',
        'Multiply: $8 \\times 16 = 128$.',
      ],
      finalAnswer: '$|2\\,\\operatorname{adj}(A)| = 128$',
    },
    quickCheck: {
      id: 'qc-adjoint-8',
      unitSlug: 'adjoint-inverse-shortcuts',
      subjectId: 'mathematics',
      chapterId: 'ch-matrices-determinants',
      difficulty: 'High-Yield',
      stem:
        'If $A$ is a square matrix of order $3$ such that $|A| = 5$, what is the value of $|\\operatorname{adj}(\\operatorname{adj} A)|$?',
      hint: 'Apply $|\\operatorname{adj}(B)| = |B|^{n-1}$ twice with $B = \\operatorname{adj}(A)$ and $n = 3$.',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '$25$',
          distractorReason:
            'This is $|\\operatorname{adj}(A)| = 5^{3-1} = 25$; it applies the adjoint identity only once.',
        },
        {
          id: 'b',
          label: 'B',
          text: '$125$',
          distractorReason:
            'This computes $|A|^3$ instead of $|A|^{(n-1)^2}$.',
        },
        {
          id: 'c',
          label: 'C',
          text: '$625$',
          distractorReason:
            'Correct! $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2} = 5^{(3-1)^2} = 5^4 = 625$.',
        },
        {
          id: 'd',
          label: 'D',
          text: '$3125$',
          distractorReason:
            'This uses $5^5$ instead of $5^{(3-1)^2} = 5^4$.',
        },
      ],
      correctIndex: 2,
      solutionSteps: [
        'First adjoint: $|\\operatorname{adj}(A)| = |A|^{3-1} = 5^2 = 25$.',
        'Second adjoint: $|\\operatorname{adj}(\\operatorname{adj} A)| = |\\operatorname{adj}(A)|^{3-1} = (5^2)^2 = 5^4 = 625$.',
      ],
    },
    deepDive: {
      readingTimeMinutes: 6,
      objectives: [
        'Derive $|\\operatorname{adj}(A)| = |A|^{n-1}$ and $\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A$ from first principles.',
        'Compute $2\\times 2$ adjoints and inverses mentally in under 5 seconds.',
        'Avoid the scalar-factor trap when combining $|kA|$, $|A^{-1}|$, and $|\\operatorname{adj}(A)|$.',
      ],
      definition: {
        term: 'Adjoint Matrix & Fundamental Cofactor Identity',
        statement:
          'For a square matrix $A = [a_{ij}]_{n \\times n}$, the adjoint $\\operatorname{adj}(A)$ is the transpose of the matrix of cofactors $[C_{ij}]^T$. Multiplying any row of $A$ by its own cofactors gives $|A|$, while multiplying by another row\'s cofactors yields $0$.',
        physicalInsight:
          'That exact orthogonality produces $A(\\operatorname{adj} A) = |A|I_n$. Once you remember this one master equation, every determinant-adjoint shortcut in CUET follows in two algebraic lines.',
      },
      keyEquations: [
        {
          title: '2×2 Instant Adjoint & Inverse Shortcut',
          latex:
            'A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies \\operatorname{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}, \\quad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
          caption: 'Swap main diagonal entries; negate off-diagonal entries; divide by determinant.',
          variables: [
            { symbol: 'ad - bc', meaning: 'Determinant $|A|$; must be non-zero for $A^{-1}$ to exist' },
          ],
        },
        {
          title: 'Master CUET Power Tower (Order n)',
          latex:
            '|\\operatorname{adj}(A)| = |A|^{n-1}, \\quad \\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A, \\quad |A^{-1}| = \\frac{1}{|A|}',
          caption: 'Check $n$ carefully before plugging in exponents.',
          variables: [
            { symbol: 'n', meaning: 'Matrix order ($n = 2$ or $n = 3$ in almost all CUET papers)' },
          ],
        },
      ],
      derivation: {
        title: 'Deriving $|\\operatorname{adj}(A)|$ and $\\operatorname{adj}(\\operatorname{adj} A)$',
        setup:
          'Start from the cofactor identity $A(\\operatorname{adj} A) = |A| I_n$ for a non-singular $n \\times n$ matrix $A$.',
        steps: [
          {
            title: 'Take determinants of both sides',
            explanation:
              'Use $|XY| = |X||Y|$ on the left and $|kI_n| = k^n |I_n| = k^n$ on the right (here $k = |A|$).',
            latex: '|A|\\,|\\operatorname{adj}(A)| = ||A| I_n| = |A|^n',
          },
          {
            title: 'Divide both sides by $|A| \\neq 0$',
            explanation: 'Cancelling one power of $|A|$ gives the flagship adjoint determinant rule.',
            latex: '|\\operatorname{adj}(A)| = |A|^{n-1}',
          },
          {
            title: 'Replace $A$ by $\\operatorname{adj}(A)$ in the master identity',
            explanation: 'Apply $B(\\operatorname{adj} B) = |B|I_n$ with $B = \\operatorname{adj}(A)$.',
            latex: '(\\operatorname{adj} A)\\,\\operatorname{adj}(\\operatorname{adj} A) = |\\operatorname{adj}(A)| I_n = |A|^{n-1} I_n',
          },
          {
            title: 'Left-multiply by $A$ and cancel $|A|$',
            explanation: 'Since $A(\\operatorname{adj} A) = |A|I_n$, left-multiplying cleanly isolates $\\operatorname{adj}(\\operatorname{adj} A)$.',
            latex: '|A|\\,\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-1} A \\implies \\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A',
          },
        ],
      },
      workedExample: {
        title: 'Combined Scalar, Inverse, and Adjoint Determinant',
        difficulty: 'High-Yield',
        problemStatement:
          'Let $A$ be a $3 \\times 3$ matrix with $|A| = 3$. Compute the value of $|3 A^{-1}| + |\\operatorname{adj}(2A)|$.',
        strategy:
          'Evaluate each determinant term separately, watching the order $n = 3$ on every scalar factor.',
        steps: [
          {
            label: 'Evaluate $|3 A^{-1}|$',
            detail: 'Pull $3$ out of $n = 3$ rows, then use $|A^{-1}| = 1/|A|$.',
            latex: '|3 A^{-1}| = 3^3 |A^{-1}| = 27 \\cdot \\frac{1}{3} = 9',
          },
          {
            label: 'Evaluate $|\\operatorname{adj}(2A)|$',
            detail: 'Use $|\\operatorname{adj}(B)| = |B|^{3-1} = |B|^2$ with $B = 2A$, where $|2A| = 2^3|A| = 8(3) = 24$.',
            latex: '|\\operatorname{adj}(2A)| = |2A|^2 = (24)^2 = 576',
          },
          {
            label: 'Add the two terms',
            detail: 'Sum $9 + 576$.',
            latex: '|3 A^{-1}| + |\\operatorname{adj}(2A)| = 9 + 576 = 585',
          },
        ],
        answer: '$585$',
      },
      pitfall: {
        title: 'Forgetting the $k^n$ Power When Factoring a Scalar Out of a Determinant',
        trapDescription:
          'Writing $|2A| = 2|A|$ instead of $2^n|A|$ is the single most common negative-marking mistake in CUET Determinants.',
        correctApproach:
          'Multiplying a matrix $A$ by $k$ multiplies **every** row by $k$. Since a determinant is linear in each row separately, factoring $k$ out of $n$ rows always produces $k^n$.',
        cuetTip:
          'Beware also of $\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj}(A)$ (because each cofactor is an $(n-1)\\times(n-1)$ determinant!).',
      },
      takeaways: [
        'Master identity: $A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_n$.',
        'For order $n$: $|kA| = k^n|A|$, $|\\operatorname{adj}(A)| = |A|^{n-1}$, and $\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj}(A)$.',
        'Inverse reversal law: $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$.',
      ],
      formulaSheet: [
        { name: 'Scalar Determinant', latex: '|kA| = k^n |A|' },
        { name: 'Adjoint Determinant', latex: '|\\operatorname{adj}(A)| = |A|^{n-1}' },
        { name: 'Double Adjoint', latex: '\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A' },
        { name: 'Inverse Determinant', latex: '|A^{-1}| = |A|^{-1}' },
      ],
    },
  },
];

// Additional curated CUET-level Practice Bank questions (paired with Quick Checks = 16 total practice MCQs)
export const EXTRA_PRACTICE_QUESTIONS: QuickCheckQuestion[] = [
  {
    id: 'pq-coulomb-extra-1',
    unitSlug: 'coulombs-law-vector-form',
    subjectId: 'physics',
    chapterId: 'ch-electric-charges',
    difficulty: 'CUET Standard',
    stem:
      'Two point charges $+4q$ and $+q$ are fixed at distance $L$ apart. Where on the line joining them should a third charge $Q$ be placed so that it remains in equilibrium?',
    hint: 'Since both charges have the same sign, the equilibrium point must lie between them and closer to the smaller magnitude charge.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: 'At distance $L/3$ from $+q$',
        distractorReason:
          'Correct! Setting $\\frac{4q}{(L-x)^2} = \\frac{q}{x^2}$ gives $L - x = 2x \\implies x = L/3$ from $+q$.',
      },
      {
        id: 'b',
        label: 'B',
        text: 'At distance $L/3$ from $+4q$',
        distractorReason:
          'Equilibrium lies nearer the weaker charge $+q$, not nearer the stronger charge $+4q$.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'At distance $L/2$ from either charge',
        distractorReason:
          'The midpoint only balances forces when the two charges have equal magnitudes.',
      },
      {
        id: 'd',
        label: 'D',
        text: 'At distance $L$ beyond $+q$',
        distractorReason:
          'Outside the two like charges, both electrostatic forces point in the same direction and can never cancel.',
      },
    ],
    correctIndex: 0,
    solutionSteps: [
      'Let $Q$ be at distance $x$ from $+q$ between the charges (so distance $L - x$ from $+4q$).',
      'Balance force magnitudes: $\\frac{k(4q)Q}{(L-x)^2} = \\frac{k(q)Q}{x^2} \\implies \\frac{2}{L-x} = \\frac{1}{x}$.',
      'Solving gives $2x = L - x \\implies x = L/3$ from $+q$.',
    ],
  },
  {
    id: 'pq-flux-extra-2',
    unitSlug: 'electric-field-lines-and-flux',
    subjectId: 'physics',
    chapterId: 'ch-electric-charges',
    difficulty: 'Foundation',
    stem:
      'A closed cylinder of radius $R$ and length $L$ is placed in a uniform electric field $\\vec{E}$ parallel to the cylinder axis. The total net electric flux through the entire closed surface of the cylinder is:',
    hint: 'Compare the flux entering the left flat face with the flux exiting the right flat face, and check the curved wall.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$2\\pi R^2 E$',
        distractorReason:
          'This adds the magnitudes of the two flat-face fluxes instead of accounting for opposite outward normal signs.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$\\pi R^2 E$',
        distractorReason:
          'This counts only the outgoing end-cap flux and ignores the incoming flux $-\\pi R^2 E$ on the opposite cap.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$0$',
        distractorReason:
          'Correct! Left cap gives $-\\pi R^2 E$, right cap gives $+\\pi R^2 E$, curved wall gives $0$, so total flux is $0$.',
      },
      {
        id: 'd',
        label: 'D',
        text: '$2\\pi R L E$',
        distractorReason:
          'The curved surface normal is everywhere perpendicular to $\\vec{E}$ ($\\cos 90^\\circ = 0$), contributing zero flux.',
      },
    ],
    correctIndex: 2,
    solutionSteps: [
      'Left cap: $\\hat{n}$ opposes $\\vec{E} \\implies \\Phi_1 = -\\pi R^2 E$.',
      'Right cap: $\\hat{n}$ aligns with $\\vec{E} \\implies \\Phi_2 = +\\pi R^2 E$.',
      'Curved wall: $\\hat{n} \\perp \\vec{E} \\implies \\Phi_3 = 0$. Total $\\Phi_{\\text{net}} = 0$.',
    ],
  },
  {
    id: 'pq-dipole-extra-3',
    unitSlug: 'electric-dipole-torque-axial-field',
    subjectId: 'physics',
    chapterId: 'ch-electric-charges',
    difficulty: 'CUET Standard',
    stem:
      'An electric dipole is placed in a **non-uniform** electric field directed along the $+x$-axis whose magnitude increases along $+x$. If $\\vec{p}$ is aligned parallel to $+x$, the dipole experiences:',
    hint: 'Compare the force magnitudes on $+q$ (at higher field) and $-q$ (at lower field).',
    options: [
      {
        id: 'a',
        label: 'A',
        text: 'Zero torque and a net force along $+x$',
        distractorReason:
          'Correct! $\\theta = 0^\\circ \\implies \\tau = 0$, while $+q$ sits in a stronger field than $-q$, producing a net pull along $+x$.',
      },
      {
        id: 'b',
        label: 'B',
        text: 'Zero torque and zero net force',
        distractorReason:
          'Net force vanishes only in a uniform electric field.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'Non-zero torque and a net force along $-x$',
        distractorReason:
          'Since $\\vec{p} \\parallel \\vec{E}$, $\\vec{p} \\times \\vec{E} = 0$, and the net force is toward stronger field ($+x$).',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Zero torque and a net force along $-x$',
        distractorReason:
          'A force along $-x$ occurs only if $\\vec{p}$ is antiparallel to $\\vec{E}$ ($\\theta = 180^\\circ$).',
      },
    ],
    correctIndex: 0,
    solutionSteps: [
      'Torque: $\\tau = pE\\sin 0^\\circ = 0$.',
      'Net force: $F_x = qE(x + a) - qE(x - a) \\approx p\\frac{dE}{dx} > 0$, directed along $+x$.',
    ],
  },
  {
    id: 'pq-gauss-extra-4',
    unitSlug: 'gauss-law-symmetry-applications',
    subjectId: 'physics',
    chapterId: 'ch-electric-charges',
    difficulty: 'CUET Standard',
    stem:
      'A spherical Gaussian surface of radius $10\\,\\text{cm}$ encloses a point charge $q$ and has electric flux $-1.0 \\times 10^3\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$. If the radius of the Gaussian sphere is doubled to $20\\,\\text{cm}$, the new electric flux through it is:',
    hint: 'Does Gauss\'s law depend on the radius of the enclosing sphere?',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$-4.0 \\times 10^3\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
        distractorReason:
          'This scales by area ($4\\times$) without realizing $E$ simultaneously falls by $1/4$.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$-2.5 \\times 10^2\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
        distractorReason:
          'This scales by $1/r^2$ as if flux were electric field strength.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$-1.0 \\times 10^3\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
        distractorReason:
          'Correct! Since enclosed charge $q$ is unchanged, $\\Phi_E = q/\\varepsilon_0$ remains strictly unchanged.',
      },
      {
        id: 'd',
        label: 'D',
        text: '$+1.0 \\times 10^3\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$',
        distractorReason:
          'Changing radius cannot flip the sign of the enclosed negative charge.',
      },
    ],
    correctIndex: 2,
    solutionSteps: [
      'By Gauss\'s law, $\\Phi_E = q_{\\text{enc}} / \\varepsilon_0$, independent of Gaussian surface radius.',
      'Therefore the flux stays $-1.0 \\times 10^3\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$.',
    ],
  },
  {
    id: 'pq-equipotential-extra-5',
    unitSlug: 'equipotential-surfaces-potential-gradient',
    subjectId: 'physics',
    chapterId: 'ch-potential-capacitance',
    difficulty: 'High-Yield',
    stem:
      'What is the work done by the electrostatic field in moving a charge $q = +2\\,\\mu\\text{C}$ from point $A(3, 0, 0)$ to point $B(0, 3, 0)$ in the electric field of a point charge $Q = +5\\,\\text{mC}$ fixed at the origin?',
    hint: 'Compute the radial distances $r_A$ and $r_B$ from the origin before calculating any numbers.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$0\\,\\text{J}$',
        distractorReason:
          'Correct! Both $A$ and $B$ lie at radius $r = 3\\,\\text{m}$ on the same spherical equipotential surface ($V_A = V_B$), so $W = q(V_A - V_B) = 0$.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$30\\,\\text{J}$',
        distractorReason:
          'This computes $q V_A$ rather than the potential difference $q(V_A - V_B)$.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$-30\\,\\text{J}$',
        distractorReason:
          'Potential depends only on radial distance $r$, which is identical for $A$ and $B$.',
      },
      {
        id: 'd',
        label: 'D',
        text: '$15\\sqrt{2}\\,\\text{J}$',
        distractorReason:
          'This mistakenly multiplies field strength by the chord length $3\\sqrt{2}$.',
      },
    ],
    correctIndex: 0,
    solutionSteps: [
      'Distance of $A$: $r_A = \\sqrt{3^2 + 0 + 0} = 3\\,\\text{m}$.',
      'Distance of $B$: $r_B = \\sqrt{0 + 3^2 + 0} = 3\\,\\text{m}$.',
      'Since $r_A = r_B$, $V_A = V_B$, hence $W = q(V_A - V_B) = 0\\,\\text{J}$.',
    ],
  },
  {
    id: 'pq-capacitor-extra-6',
    unitSlug: 'parallel-plate-capacitor-dielectric',
    subjectId: 'physics',
    chapterId: 'ch-potential-capacitance',
    difficulty: 'CUET Standard',
    stem:
      'A parallel plate air capacitor has capacitance $C_0 = 8\\,\\mu\\text{F}$. An uncharged copper plate of thickness $t = d/4$ is inserted parallel to the plates without touching them. The new capacitance is:',
    hint: 'For a conducting (metal) slab, $K \\to \\infty$, so $t/K \\to 0$.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$6\\,\\mu\\text{F}$',
        distractorReason:
          'Inserting a conductor shrinks the effective gap and always INCREASES capacitance.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$10.67\\,\\mu\\text{F}$',
        distractorReason:
          'Correct! $C = \\frac{\\varepsilon_0 A}{d - d/4} = \\frac{4}{3} C_0 = \\frac{4}{3}(8) = 10.67\\,\\mu\\text{F}$.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$32\\,\\mu\\text{F}$',
        distractorReason:
          'This mistakenly uses $t = d/4$ in the denominator instead of the remaining air gap $d - t = 3d/4$.',
      },
      {
        id: 'd',
        label: 'D',
        text: '$8\\,\\mu\\text{F}$',
        distractorReason:
          'Capacitance remains unchanged only if the inserted metal foil has negligible thickness ($t \\to 0$).',
      },
    ],
    correctIndex: 1,
    solutionSteps: [
      'For a metal slab ($K \\to \\infty$): $C = \\frac{\\varepsilon_0 A}{d - t}$.',
      'With $t = d/4$: $C = \\frac{\\varepsilon_0 A}{3d/4} = \\frac{4}{3} C_0 = \\frac{32}{3}\\,\\mu\\text{F} \\approx 10.67\\,\\mu\\text{F}$.',
    ],
  },
  {
    id: 'pq-matrices-extra-7',
    unitSlug: 'matrix-multiplication-non-commutativity',
    subjectId: 'mathematics',
    chapterId: 'ch-matrices-determinants',
    difficulty: 'Foundation',
    stem:
      'If $A$ is a matrix of order $3 \\times 2$, $B$ has order $2 \\times 4$, and $C$ has order $4 \\times 3$, what is the order of the matrix $(ABC)^T$?',
    hint: 'Multiply dimensions left-to-right first, then swap rows and columns for the transpose.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$3 \\times 3$',
        distractorReason:
          'Correct! $(3\\times 2)(2\\times 4)(4\\times 3) \\to 3 \\times 3$, and the transpose of a $3\\times 3$ matrix is still $3\\times 3$.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$3 \\times 4$',
        distractorReason:
          'This stops at $AB$ without multiplying by $C$.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$4 \\times 2$',
        distractorReason:
          'Inner dimensions cancel during multiplication; they do not remain in the product order.',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Product is not defined',
        distractorReason:
          'All adjacent inner dimensions match ($2=2$ and $4=4$), so $ABC$ is well-defined.',
      },
    ],
    correctIndex: 0,
    solutionSteps: [
      '$AB$ has order $(3 \\times 2)(2 \\times 4) = 3 \\times 4$.',
      '$ABC$ has order $(3 \\times 4)(4 \\times 3) = 3 \\times 3$.',
      'Transpose of a $3 \\times 3$ matrix retains order $3 \\times 3$.',
    ],
  },
  {
    id: 'pq-adjoint-extra-8',
    unitSlug: 'adjoint-inverse-shortcuts',
    subjectId: 'mathematics',
    chapterId: 'ch-matrices-determinants',
    difficulty: 'High-Yield',
    stem:
      'If $A$ is a square matrix of order $3$ satisfying $A(\\operatorname{adj} A) = 10 I_3$, what is the value of $|\\operatorname{adj}(A)|$?',
    hint: 'Compare $A(\\operatorname{adj} A) = 10 I_3$ directly with the master identity $A(\\operatorname{adj} A) = |A| I_3$.',
    options: [
      {
        id: 'a',
        label: 'A',
        text: '$10$',
        distractorReason:
          'This is $|A| = 10$, not $|\\operatorname{adj}(A)|$.',
      },
      {
        id: 'b',
        label: 'B',
        text: '$100$',
        distractorReason:
          'Correct! From $A(\\operatorname{adj} A) = |A|I_3$, we read $|A| = 10$. Therefore $|\\operatorname{adj}(A)| = |A|^{3-1} = 10^2 = 100$.',
      },
      {
        id: 'c',
        label: 'C',
        text: '$1000$',
        distractorReason:
          'This is $|10 I_3| = |A|^3 = 1000$, forgetting to divide by one power of $|A|$.',
      },
      {
        id: 'd',
        label: 'D',
        text: '$30$',
        distractorReason:
          'Determinant scaling is exponential in order $n$, not linear ($3 \\times 10$).',
      },
    ],
    correctIndex: 1,
    solutionSteps: [
      'Match $A(\\operatorname{adj} A) = |A| I_3$ with $10 I_3$ to get $|A| = 10$.',
      'Apply $|\\operatorname{adj}(A)| = |A|^{n-1} = 10^{3-1} = 100$.',
    ],
  },
];

export const ALL_PRACTICE_QUESTIONS: QuickCheckQuestion[] = [
  ...LEARNING_UNITS.map((unit) => unit.quickCheck),
  ...EXTRA_PRACTICE_QUESTIONS,
];
