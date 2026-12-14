import { OrigamiModel } from '../../types/origami';

export const MODULAR_MODELS: OrigamiModel[] = [
  {
    id: 'sonobe-kusudama',
    title: 'Modular Kusudama (Sonobe Unit)',
    subtitle: 'Glue-free interlocking polyhedral unit & 3-unit corner assembly',
    category: 'Modular & Geometric',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    paper: {
      size: '7.5 cm × 7.5 cm (6, 12, or 30 sheets)',
      weight: '75–85 gsm kami or tant',
      type: 'Crisp square sheets (3 contrasting colors recommended)',
      colorTip: '6 units = Cube · 12 units = Octahedral Kusudama · 30 units = Icosahedral Star!',
    },
    frontColor: '#6b5b95',
    backColor: '#faf7f0',
    description:
      'Mitsunobu Sonobe’s legendary modular unit. Each identical square folds into a parallelogram with two internal pockets and two triangular locking tabs—interlocking purely by friction.',
    mechanismNote:
      'Every Sonobe unit exposes 2 triangular tabs and 2 diagonal pockets. At every 3-way vertex, Unit A’s tab slides into Unit B’s pocket, B into C, and C into A, forming a self-locking triangular pyramid.',
    baseUsed: 'Sonobe Parallelogram Module',
    steps: [
      {
        id: 'sonobe-1',
        title: 'Cupboard Fold into Quarters',
        instruction:
          'Starting colored-side down, valley-fold in half horizontally and unfold. Then valley-fold the top and bottom edges to meet the center line (a cupboard fold).',
        foldType: 'valley',
        tip: 'Keep the top and bottom panels flush at the center without overlapping.',
        troubleSpot: 'Overlapping edges throw off the exact 45° diagonal alignment later.',
        polygons: [
          { points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' },
          { points: [[25, 62.5], [175, 62.5], [175, 137.5], [25, 137.5]], side: 'front', shade: 0.04 },
        ],
        creases: [
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'existing' },
          { x1: 25, y1: 62.5, x2: 175, y2: 62.5, type: 'valley' },
          { x1: 25, y1: 137.5, x2: 175, y2: 137.5, type: 'valley' },
        ],
        arrows: [
          { from: [100, 30], to: [100, 96], style: 'valley' },
          { from: [100, 170], to: [100, 104], style: 'valley' },
        ],
        animation: {
          axis: [25, 62.5, 175, 62.5],
          flapPoints: [[25, 25], [175, 25], [175, 62.5], [25, 62.5]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'sonobe-2',
        title: 'Fold Opposite Corners into Right Triangles',
        instruction:
          'Unfold the top flap briefly? Even simpler: keep the cupboard closed, valley-fold the top-left corner down to the bottom edge and the bottom-right corner up to the top edge.',
        foldType: 'valley',
        tip: 'Check the handedness! Fold Top-Left down AND Bottom-Right up on every single unit so all units match chirality.',
        troubleSpot: 'Folding one unit mirror-reversed makes it impossible to interlock with the rest!',
        polygons: [
          { points: [[25, 62.5], [175, 62.5], [175, 137.5], [25, 137.5]], side: 'front' },
        ],
        creases: [
          { x1: 25, y1: 137.5, x2: 100, y2: 62.5, type: 'valley' },
          { x1: 175, y1: 62.5, x2: 100, y2: 137.5, type: 'valley' },
        ],
        arrows: [
          { from: [32, 70], to: [94, 130], style: 'valley' },
          { from: [168, 130], to: [106, 70], style: 'valley' },
        ],
        animation: {
          axis: [25, 137.5, 100, 62.5],
          flapPoints: [[25, 62.5], [100, 62.5], [25, 137.5]],
          angleDeg: 175,
          underside: 'back',
        },
      },
      {
        id: 'sonobe-3',
        title: 'Tuck Corner Triangles Under Cupboard Flaps',
        instruction:
          'Open the top and bottom cupboard flaps slightly, tuck the folded corner triangles neatly underneath each horizontal flap, and press flat into a smooth parallelogram.',
        foldType: 'interlock',
        tip: 'Tucking locks the unit’s internal layers so they never splay apart during assembly.',
        troubleSpot: 'Leaving the small triangles on top instead of tucked inside blocks the pockets.',
        polygons: [
          { points: [[100, 62.5], [175, 62.5], [100, 137.5], [25, 137.5]], side: 'front' },
        ],
        creases: [
          { x1: 62.5, y1: 100, x2: 137.5, y2: 100, type: 'existing' },
        ],
        arrows: [
          { from: [74, 88], to: [90, 72], style: 'interlock' },
          { from: [126, 112], to: [110, 128], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 154, text: 'Locked Parallelogram' }],
      },
      {
        id: 'sonobe-4',
        title: 'Flip & Valley-Fold Both Tabs to Form Central Square',
        instruction:
          'Flip the parallelogram over. Valley-fold the sharp left and right triangular tabs inward toward the center square so both crease lines form a 1:1 square.',
        foldType: 'valley',
        tip: 'Each folded triangle tab aligns cleanly along the outer edges of the central square.',
        troubleSpot: 'Folding the tabs the wrong direction creates an off-square trapezoid.',
        polygons: [
          { points: [[100, 62.5], [175, 62.5], [100, 137.5], [25, 137.5]], side: 'back' },
          { points: [[62.5, 62.5], [137.5, 62.5], [137.5, 137.5], [62.5, 137.5]], side: 'back', shade: -0.04 },
        ],
        creases: [
          { x1: 62.5, y1: 62.5, x2: 62.5, y2: 137.5, type: 'valley' },
          { x1: 137.5, y1: 62.5, x2: 137.5, y2: 137.5, type: 'valley' },
        ],
        arrows: [
          { from: [32, 130], to: [72, 92], style: 'valley' },
          { from: [168, 70], to: [128, 108], style: 'valley' },
        ],
      },
      {
        id: 'sonobe-5',
        title: 'Crease Center Diagonal & Identify Pockets + Tabs',
        instruction:
          'Relax the two folded tabs at 90° and valley-fold the central square diagonally across its face to create the peaked Kusudama pyramid crease. You now have 1 finished Sonobe unit!',
        foldType: 'valley',
        tip: 'Notice the two triangular pockets on the central square face and the two protruding locking tabs.',
        troubleSpot: 'Creasing the wrong diagonal of the central square stops the 3-unit corner from closing.',
        polygons: [
          { points: [[62.5, 62.5], [137.5, 62.5], [137.5, 137.5], [62.5, 137.5]], side: 'front', label: 'Pockets' },
          { points: [[62.5, 62.5], [30, 96], [62.5, 130]], side: 'front', shade: 0.1, label: 'Tab' },
          { points: [[137.5, 62.5], [170, 96], [137.5, 130]], side: 'front', shade: 0.1, label: 'Tab' },
        ],
        creases: [
          { x1: 62.5, y1: 62.5, x2: 137.5, y2: 137.5, type: 'valley' },
        ],
        arrows: [{ from: [74, 126], to: [126, 74], style: 'unfold', bidirectional: true }],
      },
      {
        id: 'sonobe-6',
        title: 'Interlock 3 Units into a Self-Locking Vertex',
        instruction:
          'Fold 6 (cube) or 12–30 units. Slide Unit A’s tab into Unit B’s pocket, Unit B’s tab into Unit C’s pocket, and Unit C’s tab back into Unit A’s pocket to lock a 3-sided pyramid corner without glue!',
        foldType: 'interlock',
        tip: 'Hold two units together gently with your thumb while sliding the third unit into the closed ring.',
        troubleSpot: 'Inserting a tab between loose paper layers instead of inside the diagonal central pocket.',
        polygons: [
          { points: [[100, 42], [148, 114], [52, 114]], side: 'front', shade: 0.12, label: 'Unit A' },
          { points: [[52, 114], [100, 42], [44, 152], [100, 156]], side: 'front', shade: -0.06, label: 'Unit B' },
          { points: [[148, 114], [100, 42], [156, 152], [100, 156]], side: 'front', shade: -0.14, label: 'Unit C' },
        ],
        creases: [
          { x1: 100, y1: 42, x2: 100, y2: 156, type: 'existing' },
          { x1: 52, y1: 114, x2: 100, y2: 42, type: 'existing' },
          { x1: 148, y1: 114, x2: 100, y2: 42, type: 'existing' },
        ],
        arrows: [
          { from: [68, 76], to: [92, 76], style: 'interlock' },
          { from: [132, 76], to: [108, 76], style: 'interlock' },
          { from: [100, 146], to: [100, 120], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 176, text: '3-Way Glue-Free Lock' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square (1 Sonobe Unit)',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 57.5, x2: 185, y2: 57.5, type: 'valley' },
        { x1: 15, y1: 142.5, x2: 185, y2: 142.5, type: 'valley' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'unfold' },
        { x1: 15, y1: 142.5, x2: 100, y2: 57.5, type: 'valley' },
        { x1: 185, y1: 57.5, x2: 100, y2: 142.5, type: 'valley' },
        { x1: 57.5, y1: 57.5, x2: 57.5, y2: 142.5, type: 'mountain' },
        { x1: 142.5, y1: 57.5, x2: 142.5, y2: 142.5, type: 'mountain' },
        { x1: 57.5, y1: 57.5, x2: 142.5, y2: 142.5, type: 'mountain' },
      ],
      annotations: [
        { x: 100, y: 100, text: 'Central Pyramid' },
        { x: 36, y: 120, text: 'Tab' },
      ],
      notes:
        'A remarkably clean 4×4 diagonal crease pattern: chiral diagonal folds generate two pockets and two tabs from one square.',
    },
  },
  {
    id: 'hex-twist-tessellation',
    title: 'Hexagonal Twist Tessellation',
    subtitle: 'Rotational flat-foldable geometric swirl with central lock',
    category: 'Modular & Geometric',
    difficulty: 'Advanced',
    estimatedMinutes: 25,
    paper: {
      size: '20 cm × 20 cm square (or pre-cut hexagon)',
      weight: '70–90 gsm crisp tant or elephant hide',
      type: 'Strong, tear-resistant translucent or tant paper',
      colorTip: 'Backlighting a finished tessellation reveals the crisp overlapping twist layers.',
    },
    frontColor: '#2c6e78',
    backColor: '#f6f2e9',
    description:
      'An intermediate-to-advanced geometric tessellation teaching rotational twist collapses—six radiating pleats fold simultaneously around a central rotating hexagon.',
    mechanismNote:
      'Rotational Twist Mechanism: Six parallel double-pleat arms meet at 60° offsets around a central polygon. Compressing all six arms inward causes the central hexagon to rotate 30° and lock flat in a bistable spiral.',
    baseUsed: '60° Triangle Grid & Hex Twist',
    steps: [
      {
        id: 'hex-1',
        title: 'Establish a 60° Triangular Pre-Crease Grid',
        instruction:
          'Starting colored-side down, fold in half horizontally, then divide into 60° diagonal bands across the sheet to form an even triangular grid (minimum 8 divisions).',
        foldType: 'unfold',
        tip: 'Use a 30-60-90 triangle or align edges carefully to fold exact 60° angles before extending the grid.',
        troubleSpot: 'An inaccurate 60° angle causes cumulative drift so the central hexagon won’t close cleanly.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' }],
        creases: [
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'unfold' },
          { x1: 40, y1: 25, x2: 140, y2: 175, type: 'unfold' },
          { x1: 160, y1: 25, x2: 60, y2: 175, type: 'unfold' },
        ],
        arrows: [{ from: [35, 100], to: [165, 100], style: 'unfold', bidirectional: true }],
      },
      {
        id: 'hex-2',
        title: 'Pinch the Central Hexagon Boundary',
        instruction:
          'Locate a symmetric 6-sided hexagon of grid triangles at the center of the sheet. Reinforce all 6 hexagon perimeter edges as crisp mountain creases.',
        foldType: 'mountain',
        tip: 'Pinch each hexagon edge between thumb and forefinger without creasing outside the 6 corners.',
        troubleSpot: 'Extending the central hexagon creases past the vertices interferes with the twist pleats.',
        polygons: [
          { points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' },
          { points: [[100, 62], [133, 81], [133, 119], [100, 138], [67, 119], [67, 81]], side: 'front', shade: 0.12, label: 'Hex' },
        ],
        creases: [
          { x1: 100, y1: 62, x2: 133, y2: 81, type: 'mountain' },
          { x1: 133, y1: 81, x2: 133, y2: 119, type: 'mountain' },
          { x1: 133, y1: 119, x2: 100, y2: 138, type: 'mountain' },
          { x1: 100, y1: 138, x2: 67, y2: 119, type: 'mountain' },
          { x1: 67, y1: 119, x2: 67, y2: 81, type: 'mountain' },
          { x1: 67, y1: 81, x2: 100, y2: 62, type: 'mountain' },
        ],
        arrows: [{ from: [100, 42], to: [100, 60], style: 'mountain' }],
      },
      {
        id: 'hex-3',
        title: 'Pre-Crease Six Chiral Pleat Arms',
        instruction:
          'From each vertex of the central hexagon, crease a pair of parallel radiating pleats (one mountain, one valley) all spiraling clockwise.',
        foldType: 'valley',
        tip: 'Double-check that every arm pairs Mountain-left / Valley-right consistently around the circle.',
        troubleSpot: 'Reversing even one arm’s chirality stalls the entire rotational collapse.',
        polygons: [
          { points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' },
          { points: [[100, 62], [133, 81], [133, 119], [100, 138], [67, 119], [67, 81]], side: 'front', shade: 0.12 },
        ],
        creases: [
          { x1: 100, y1: 62, x2: 100, y2: 25, type: 'mountain' },
          { x1: 116, y1: 71, x2: 116, y2: 25, type: 'valley' },
          { x1: 133, y1: 81, x2: 172, y2: 58, type: 'mountain' },
          { x1: 133, y1: 119, x2: 172, y2: 142, type: 'mountain' },
          { x1: 100, y1: 138, x2: 100, y2: 175, type: 'mountain' },
          { x1: 67, y1: 119, x2: 28, y2: 142, type: 'mountain' },
          { x1: 67, y1: 81, x2: 28, y2: 58, type: 'mountain' },
        ],
        arrows: [
          { from: [118, 42], to: [102, 42], style: 'valley' },
          { from: [158, 86], to: [152, 72], style: 'valley' },
        ],
      },
      {
        id: 'hex-4',
        title: 'Gather & Collapse the 3D Twist',
        instruction:
          'Pinch all six pleat arms gently upward into a 3D crown while encouraging the central hexagon to twist smoothly clockwise as the walls fold together.',
        foldType: 'squash',
        tip: 'Don’t flatten right away—let the paper find its natural spiral equilibrium first!',
        troubleSpot: 'Crushing one side flat before the remaining arms gather.',
        polygons: [
          { points: [[100, 44], [148, 72], [148, 128], [100, 156], [52, 128], [52, 72]], side: 'front', shade: -0.06 },
          { points: [[100, 66], [129, 83], [129, 117], [100, 134], [71, 117], [71, 83]], side: 'front', shade: 0.14, label: 'Twist' },
        ],
        creases: [
          { x1: 100, y1: 66, x2: 118, y2: 50, type: 'mountain' },
          { x1: 129, y1: 83, x2: 152, y2: 88, type: 'mountain' },
          { x1: 129, y1: 117, x2: 138, y2: 140, type: 'mountain' },
          { x1: 100, y1: 134, x2: 82, y2: 150, type: 'mountain' },
          { x1: 71, y1: 117, x2: 48, y2: 112, type: 'mountain' },
          { x1: 71, y1: 83, x2: 62, y2: 60, type: 'mountain' },
        ],
        arrows: [
          { from: [82, 76], to: [118, 76], style: 'rotate' },
          { from: [118, 124], to: [82, 124], style: 'rotate' },
        ],
      },
      {
        id: 'hex-5',
        title: 'Flatten Spiral Lock & Inspect Backlight',
        instruction:
          'Gently press the rotated hexagon flat against the desk so all six pleats lie crisp and shingled in a pinwheel spiral. Hold up to light to see the layered geometry!',
        foldType: 'mechanism',
        tip: 'Inspect the Crease Pattern (CP) toggle to see how the 6-fold rotational symmetry maps back to the unfolded square.',
        troubleSpot: 'Creasing new unintended lines across the central hexagon face.',
        polygons: [
          { points: [[38, 38], [162, 38], [162, 162], [38, 162]], side: 'front', shade: -0.08 },
          { points: [[100, 68], [128, 84], [128, 116], [100, 132], [72, 116], [72, 84]], side: 'front', shade: 0.16, label: 'Lock' },
        ],
        creases: [
          { x1: 100, y1: 68, x2: 120, y2: 38, type: 'existing' },
          { x1: 128, y1: 84, x2: 162, y2: 96, type: 'existing' },
          { x1: 128, y1: 116, x2: 136, y2: 162, type: 'existing' },
          { x1: 100, y1: 132, x2: 80, y2: 162, type: 'existing' },
          { x1: 72, y1: 116, x2: 38, y2: 104, type: 'existing' },
          { x1: 72, y1: 84, x2: 64, y2: 38, type: 'existing' },
        ],
        arrows: [],
        annotations: [{ x: 100, y: 178, text: 'Flat-Folded Hexagonal Twist' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square (60° Twist Matrix)',
      gridDivisions: 6,
      lines: [
        { x1: 100, y1: 64, x2: 131, y2: 82, type: 'mountain' },
        { x1: 131, y1: 82, x2: 131, y2: 118, type: 'mountain' },
        { x1: 131, y1: 118, x2: 100, y2: 136, type: 'mountain' },
        { x1: 100, y1: 136, x2: 69, y2: 118, type: 'mountain' },
        { x1: 69, y1: 118, x2: 69, y2: 82, type: 'mountain' },
        { x1: 69, y1: 82, x2: 100, y2: 64, type: 'mountain' },
        { x1: 100, y1: 64, x2: 100, y2: 15, type: 'mountain' },
        { x1: 118, y1: 74, x2: 118, y2: 15, type: 'valley' },
        { x1: 131, y1: 82, x2: 185, y2: 52, type: 'mountain' },
        { x1: 131, y1: 102, x2: 185, y2: 72, type: 'valley' },
        { x1: 131, y1: 118, x2: 185, y2: 148, type: 'mountain' },
        { x1: 114, y1: 128, x2: 168, y2: 158, type: 'valley' },
        { x1: 100, y1: 136, x2: 100, y2: 185, type: 'mountain' },
        { x1: 82, y1: 126, x2: 82, y2: 185, type: 'valley' },
        { x1: 69, y1: 118, x2: 15, y2: 148, type: 'mountain' },
        { x1: 69, y1: 98, x2: 15, y2: 128, type: 'valley' },
        { x1: 69, y1: 82, x2: 15, y2: 52, type: 'mountain' },
        { x1: 86, y1: 72, x2: 32, y2: 42, type: 'valley' },
      ],
      annotations: [{ x: 100, y: 100, text: 'Rotating Hub' }],
      notes:
        'Six chiral mountain-valley pleat pairs satisfy Kawasaki’s flat-foldability theorem at every vertex around the central hexagon.',
    },
  },
];

