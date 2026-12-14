import { OrigamiModel } from '../../types/origami';

export const KINETIC_MODELS: OrigamiModel[] = [
  {
    id: 'sliding-piston',
    title: 'Sliding / Reciprocating Piston',
    subtitle: 'Linear guide sleeve & internal push-pull plunger linkage',
    category: 'Kinetic & Mechanisms',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    paper: {
      size: '15 cm × 15 cm (×2 sheets)',
      weight: '120–140 gsm light cardstock',
      type: 'Scored cardstock or heavy tant',
      colorTip: 'Use contrasting colors for the outer sleeve and inner plunger rod.',
    },
    frontColor: '#5b8291',
    backColor: '#f7f3eb',
    description:
      'A working paper mechanical piston built from a rigid square guide sleeve and a nested telescoping plunger rod with flared end-stops.',
    mechanismNote:
      'Push/pull force along the plunger rod is constrained to 1-axis linear travel by the 4-walled outer sleeve. Flared stopper tabs inside the sleeve collar catch on the narrowed exit lip so the piston cannot pull out completely.',
    baseUsed: 'Box-pleat Sleeve & Plunger Linkage',
    steps: [
      {
        id: 'piston-1',
        title: 'Divide Sleeve Sheet into Quarters',
        instruction:
          'Start with your sleeve sheet colored-side down. Valley-fold in half horizontally, unfold, then valley-fold the top and bottom edges to the center crease.',
        foldType: 'unfold',
        tip: 'Score gently along a ruler edge if using 120+ gsm cardstock so the box walls stay crisp.',
        troubleSpot: 'Leaving a gap at the center line makes the final sleeve cross-section lopsided.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' }],
        creases: [
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'unfold' },
          { x1: 25, y1: 62.5, x2: 175, y2: 62.5, type: 'valley' },
          { x1: 25, y1: 137.5, x2: 175, y2: 137.5, type: 'valley' },
        ],
        arrows: [
          { from: [100, 32], to: [100, 95], style: 'valley' },
          { from: [100, 168], to: [100, 105], style: 'valley' },
        ],
        animation: {
          axis: [25, 62.5, 175, 62.5],
          flapPoints: [[25, 25], [175, 25], [175, 62.5], [25, 62.5]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'piston-2',
        title: 'Form the 4-Wall Guide Sleeve',
        instruction:
          'Unfold the quarter creases, then mountain-fold the paper into a hollow 4-sided square tube, tucking one outer quarter panel cleanly inside the opposite wall.',
        foldType: 'interlock',
        tip: 'Leave about 1 mm of breathing room inside the tube so the inner plunger glides without binding.',
        troubleSpot: 'Gluing or taping too tightly creates pinch friction that jams the stroke.',
        polygons: [
          { points: [[30, 55], [170, 55], [170, 145], [30, 145]], side: 'front' },
          { points: [[30, 55], [170, 55], [170, 80], [30, 80]], side: 'front', shade: 0.12, label: 'Outer Wall' },
          { points: [[30, 120], [170, 120], [170, 145], [30, 145]], side: 'front', shade: -0.14 },
        ],
        creases: [
          { x1: 30, y1: 80, x2: 170, y2: 80, type: 'mountain' },
          { x1: 30, y1: 120, x2: 170, y2: 120, type: 'mountain' },
        ],
        arrows: [
          { from: [100, 140], to: [100, 86], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 40, text: 'Hollow Sleeve Cylinder' }],
      },
      {
        id: 'piston-3',
        title: 'Crimp the Sleeve Exit Collar',
        instruction:
          'At the front mouth of the sleeve, valley-fold a 1 cm collar flange inward on all four sides. This narrowed lip acts as the mechanical stop.',
        foldType: 'mountain',
        tip: 'Pinch the four corners first, then press each flat flange inward so it sits at 90 degrees.',
        troubleSpot: 'Folding the collar deeper than 1 cm narrows the bore too much for the plunger shaft.',
        polygons: [
          { points: [[30, 62], [170, 62], [170, 138], [30, 138]], side: 'front' },
          { points: [[154, 62], [170, 62], [170, 138], [154, 138]], side: 'back', shade: -0.05 },
        ],
        creases: [
          { x1: 154, y1: 62, x2: 154, y2: 138, type: 'mountain' },
          { x1: 30, y1: 82, x2: 154, y2: 82, type: 'existing' },
          { x1: 30, y1: 118, x2: 154, y2: 118, type: 'existing' },
        ],
        arrows: [
          { from: [176, 100], to: [148, 100], style: 'mountain' },
        ],
        annotations: [{ x: 162, y: 46, text: 'Stop Collar' }],
      },
      {
        id: 'piston-4',
        title: 'Fold the Narrower Plunger Rod',
        instruction:
          'Take the second sheet and fold it into fifths lengthwise (instead of quarters) so its square shaft is slightly narrower than the outer sleeve bore.',
        foldType: 'valley',
        tip: 'Test-fit the folded plunger inside the sleeve before locking its seam—it should slide smoothly by gravity.',
        troubleSpot: 'Using the exact same quarter width causes tight wall-on-wall friction.',
        polygons: [
          { points: [[25, 35], [175, 35], [175, 165], [25, 165]], side: 'back' },
          { points: [[25, 76], [175, 76], [175, 124], [25, 124]], side: 'front', shade: 0.08, label: 'Plunger Shaft' },
        ],
        creases: [
          { x1: 25, y1: 76, x2: 175, y2: 76, type: 'valley' },
          { x1: 25, y1: 124, x2: 175, y2: 124, type: 'valley' },
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'existing' },
        ],
        arrows: [
          { from: [100, 42], to: [100, 72], style: 'valley' },
          { from: [100, 158], to: [100, 128], style: 'valley' },
        ],
        animation: {
          axis: [25, 76, 175, 76],
          flapPoints: [[25, 35], [175, 35], [175, 76], [25, 76]],
          angleDeg: 170,
          underside: 'front',
        },
      },
      {
        id: 'piston-5',
        title: 'Flare the Piston Head Stopper',
        instruction:
          'At the back end of the plunger rod, reverse-fold two diagonal wings outward 35° to form the wider piston head that engages the sleeve’s inner collar.',
        foldType: 'reverse',
        tip: 'Symmetrical flares keep the piston centered along the bore axis during rapid strokes.',
        troubleSpot: 'Over-flaring the stopper ears will jam them mid-cylinder instead of at the end collar.',
        polygons: [
          { points: [[52, 82], [175, 82], [175, 118], [52, 118]], side: 'front' },
          { points: [[25, 62], [58, 82], [52, 98]], side: 'back', shade: -0.06 },
          { points: [[25, 138], [58, 118], [52, 102]], side: 'back', shade: -0.06 },
        ],
        creases: [
          { x1: 52, y1: 82, x2: 28, y2: 64, type: 'valley' },
          { x1: 52, y1: 118, x2: 28, y2: 136, type: 'valley' },
        ],
        arrows: [
          { from: [54, 86], to: [32, 68], style: 'valley' },
          { from: [54, 114], to: [32, 132], style: 'valley' },
        ],
        annotations: [{ x: 42, y: 46, text: 'Stopper Flare' }],
      },
      {
        id: 'piston-6',
        title: 'Insert Plunger & Engage Linkage',
        instruction:
          'Slide the plunger shaft into the rear of the sleeve until the flared piston head seats inside the cylinder, then close the rear end-cap.',
        foldType: 'interlock',
        tip: 'Pinch the sleeve walls gently square as you feed the plunger through the front collar.',
        troubleSpot: 'Forcing the flared head through the front collar bends the stopper ears backward.',
        polygons: [
          { points: [[26, 68], [134, 68], [134, 132], [26, 132]], side: 'front', label: 'Sleeve' },
          { points: [[134, 84], [186, 84], [186, 116], [134, 116]], side: 'back', shade: 0.04, label: 'Rod' },
          { points: [[38, 74], [52, 84], [52, 116], [38, 126]], side: 'back', shade: -0.15 },
        ],
        creases: [
          { x1: 134, y1: 68, x2: 134, y2: 132, type: 'existing' },
          { x1: 26, y1: 84, x2: 134, y2: 84, type: 'existing' },
          { x1: 26, y1: 116, x2: 134, y2: 116, type: 'existing' },
        ],
        arrows: [
          { from: [148, 100], to: [182, 100], style: 'push', bidirectional: true },
        ],
        annotations: [{ x: 162, y: 62, text: 'Reciprocating Stroke' }],
      },
      {
        id: 'piston-7',
        title: 'Test Reciprocating Push-Pull Action',
        instruction:
          'Hold the outer sleeve steady and push/pull the exposed plunger handle. Notice how the inner flares hit the exit collar cleanly at full extension.',
        foldType: 'mechanism',
        tip: 'Add a folded handle tab on the exposed tip to connect your piston to a paper crank or bellows!',
        troubleSpot: 'If the stroke feels stiff, run a bone folder lightly along the four sleeve corners to square them.',
        polygons: [
          { points: [[22, 68], [122, 68], [122, 132], [22, 132]], side: 'front', label: 'Guide Sleeve' },
          { points: [[122, 84], [178, 84], [178, 116], [122, 116]], side: 'back', label: 'Piston Rod' },
          { points: [[178, 72], [188, 72], [188, 128], [178, 128]], side: 'front', shade: -0.1 },
        ],
        creases: [
          { x1: 122, y1: 68, x2: 122, y2: 132, type: 'existing' },
          { x1: 178, y1: 84, x2: 178, y2: 116, type: 'valley' },
        ],
        arrows: [
          { from: [130, 100], to: [172, 100], style: 'push', bidirectional: true },
        ],
        annotations: [{ x: 100, y: 156, text: '1-Axis Linear Linkage' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square (Sleeve Unit)',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 57.5, x2: 185, y2: 57.5, type: 'mountain' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'mountain' },
        { x1: 15, y1: 142.5, x2: 185, y2: 142.5, type: 'mountain' },
        { x1: 165, y1: 15, x2: 165, y2: 185, type: 'valley' },
        { x1: 30, y1: 15, x2: 30, y2: 185, type: 'valley' },
      ],
      annotations: [
        { x: 100, y: 36, text: 'Sleeve Wall' },
        { x: 165, y: 100, text: 'Stop Collar' },
      ],
      notes:
        'Parallel mountain creases create the 4-walled linear sleeve; perpendicular valley creases at the right rim form the internal mechanical stop collar.',
    },
  },
  {
    id: 'telescoping-accordion',
    title: 'Expanding Telescoping Spring',
    subtitle: 'Bistable pleated bellows that compresses flat and springs open',
    category: 'Kinetic & Mechanisms',
    difficulty: 'Beginner',
    estimatedMinutes: 12,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '80–120 gsm kami or light cardstock',
      type: 'Crisp folding paper with good memory',
      colorTip: 'Single-sided paper clearly highlights the alternating zig-zag pleat ridges.',
    },
    frontColor: '#c76d44',
    backColor: '#faf6ef',
    description:
      'An elastic-feeling origami accordion column built from alternating mountain/valley pleats and locking corner tabs that store mechanical spring energy.',
    mechanismNote:
      'Alternating angular pleats act as living flexural hinges. When compressed axially, paper fibers store elastic bending energy along every crease, driving the spring back when released.',
    baseUsed: 'Alternating Accordion Pleat Matrix',
    steps: [
      {
        id: 'spring-1',
        title: 'Pre-Crease an 8-Band Fan Grid',
        instruction:
          'Starting colored-side up, fold the square in half, then divide both halves into quarters to create 8 equal horizontal strips. Unfold flat.',
        foldType: 'unfold',
        tip: 'Fold accurately edge-to-edge—even spacing ensures the spring compresses evenly without twisting.',
        troubleSpot: 'Uneven strip widths cause the bellows to lean to one side when compressed.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' }],
        creases: [
          { x1: 25, y1: 43.75, x2: 175, y2: 43.75, type: 'unfold' },
          { x1: 25, y1: 62.5, x2: 175, y2: 62.5, type: 'unfold' },
          { x1: 25, y1: 81.25, x2: 175, y2: 81.25, type: 'unfold' },
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'unfold' },
          { x1: 25, y1: 118.75, x2: 175, y2: 118.75, type: 'unfold' },
          { x1: 25, y1: 137.5, x2: 175, y2: 137.5, type: 'unfold' },
          { x1: 25, y1: 156.25, x2: 175, y2: 156.25, type: 'unfold' },
        ],
        arrows: [{ from: [100, 30], to: [100, 170], style: 'unfold', bidirectional: true }],
      },
      {
        id: 'spring-2',
        title: 'Alternate Valley & Mountain Pleats',
        instruction:
          'Accordion-fold all 7 horizontal creases by alternating valley and mountain folds so the sheet collapses into a dense zig-zag stack.',
        foldType: 'valley',
        tip: 'Press the compressed zig-zag stack firmly under a book for 10 seconds to set hinge memory.',
        troubleSpot: 'Folding two adjacent creases in the same direction creates a roll instead of a spring.',
        polygons: [
          { points: [[25, 76], [175, 76], [175, 92], [25, 92]], side: 'front', shade: 0.08 },
          { points: [[25, 92], [175, 92], [175, 108], [25, 108]], side: 'back', shade: -0.05 },
          { points: [[25, 108], [175, 108], [175, 124], [25, 124]], side: 'front', shade: -0.08 },
        ],
        creases: [
          { x1: 25, y1: 92, x2: 175, y2: 92, type: 'valley' },
          { x1: 25, y1: 108, x2: 175, y2: 108, type: 'mountain' },
        ],
        arrows: [
          { from: [100, 66], to: [100, 88], style: 'valley' },
          { from: [100, 134], to: [100, 112], style: 'mountain' },
        ],
        animation: {
          axis: [25, 92, 175, 92],
          flapPoints: [[25, 60], [175, 60], [175, 92], [25, 92]],
          angleDeg: 155,
          underside: 'back',
        },
      },
      {
        id: 'spring-3',
        title: 'Add Vertical Hinges at Quarter Marks',
        instruction:
          'While lightly compressed, valley-fold the vertical quarter lines (25% and 75% across the width) and unfold to divide the spring into 3 linked panels.',
        foldType: 'unfold',
        tip: 'These vertical creases turn a flat paper fan into a 3D U-channel or triangular spring column.',
        troubleSpot: 'Pressing too lightly leaves weak corners that unfold under load.',
        polygons: [
          { points: [[25, 68], [175, 68], [175, 132], [25, 132]], side: 'front' },
          { points: [[25, 84], [175, 84], [175, 100], [25, 100]], side: 'back', shade: -0.04 },
          { points: [[25, 100], [175, 100], [175, 116], [25, 116]], side: 'front', shade: -0.08 },
        ],
        creases: [
          { x1: 62.5, y1: 68, x2: 62.5, y2: 132, type: 'unfold' },
          { x1: 137.5, y1: 68, x2: 137.5, y2: 132, type: 'unfold' },
        ],
        arrows: [
          { from: [32, 100], to: [58, 100], style: 'unfold', bidirectional: true },
          { from: [168, 100], to: [142, 100], style: 'unfold', bidirectional: true },
        ],
      },
      {
        id: 'spring-4',
        title: 'Wrap Side Walls & Interlock Seam',
        instruction:
          'Curve the left and right quarter wings backward around the vertical hinges until they overlap, forming a pleated triangular or square spring column.',
        foldType: 'interlock',
        tip: 'Interlock the top and bottom pleat lips of the two side wings so the column holds its loop without tape.',
        troubleSpot: 'Only interlocking the middle pleat lets the ends splay open when compressed.',
        polygons: [
          { points: [[55, 58], [145, 58], [145, 142], [55, 142]], side: 'front' },
          { points: [[55, 72], [145, 72], [145, 86], [55, 86]], side: 'back', shade: -0.06 },
          { points: [[55, 100], [145, 100], [145, 114], [55, 114]], side: 'back', shade: -0.06 },
          { points: [[55, 128], [145, 128], [145, 142], [55, 142]], side: 'front', shade: -0.14 },
        ],
        creases: [
          { x1: 55, y1: 58, x2: 55, y2: 142, type: 'mountain' },
          { x1: 145, y1: 58, x2: 145, y2: 142, type: 'mountain' },
        ],
        arrows: [
          { from: [34, 100], to: [54, 100], style: 'interlock' },
          { from: [166, 100], to: [146, 100], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 40, text: 'Pleated Column' }],
      },
      {
        id: 'spring-5',
        title: 'Compress & Release to Test Spring Action',
        instruction:
          'Press the top and bottom faces together between your palm and desk, then release suddenly—the column rebounds along its pleated hinges!',
        foldType: 'mechanism',
        tip: 'For a snappy pop-up toy, use 100–120 gsm cardstock and limit the initial crease angle to 60–75°.',
        troubleSpot: 'Over-flattening the creases in heavy paper softens the spring rebound over time.',
        polygons: [
          { points: [[64, 40], [136, 40], [148, 62], [52, 62]], side: 'front', shade: 0.1 },
          { points: [[52, 62], [148, 62], [136, 86], [64, 86]], side: 'back' },
          { points: [[64, 86], [136, 86], [148, 112], [52, 112]], side: 'front', shade: -0.05 },
          { points: [[52, 112], [148, 112], [136, 138], [64, 138]], side: 'back', shade: -0.08 },
          { points: [[64, 138], [136, 138], [148, 162], [52, 162]], side: 'front', shade: -0.14 },
        ],
        creases: [
          { x1: 52, y1: 62, x2: 148, y2: 62, type: 'existing' },
          { x1: 64, y1: 86, x2: 136, y2: 86, type: 'existing' },
          { x1: 52, y1: 112, x2: 148, y2: 112, type: 'existing' },
          { x1: 64, y1: 138, x2: 136, y2: 138, type: 'existing' },
        ],
        arrows: [
          { from: [100, 18], to: [100, 36], style: 'push', bidirectional: true },
          { from: [100, 182], to: [100, 164], style: 'push', bidirectional: true },
        ],
        annotations: [{ x: 100, y: 188, text: 'Axial Compression / Expansion' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square',
      gridDivisions: 8,
      lines: [
        { x1: 15, y1: 36.25, x2: 185, y2: 36.25, type: 'valley' },
        { x1: 15, y1: 57.5, x2: 185, y2: 57.5, type: 'mountain' },
        { x1: 15, y1: 78.75, x2: 185, y2: 78.75, type: 'valley' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'mountain' },
        { x1: 15, y1: 121.25, x2: 185, y2: 121.25, type: 'valley' },
        { x1: 15, y1: 142.5, x2: 185, y2: 142.5, type: 'mountain' },
        { x1: 15, y1: 163.75, x2: 185, y2: 163.75, type: 'valley' },
        { x1: 57.5, y1: 15, x2: 57.5, y2: 185, type: 'mountain' },
        { x1: 142.5, y1: 15, x2: 142.5, y2: 185, type: 'mountain' },
      ],
      annotations: [{ x: 100, y: 24, text: 'Flexural Hinges' }],
      notes:
        'Alternating valley and mountain rows act as parallel springs; vertical mountain creases wrap the sheet into a load-bearing hollow column.',
    },
  },
];
