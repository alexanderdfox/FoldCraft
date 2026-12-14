import { OrigamiModel } from '../../types/origami';

export const ANIMAL_MODELS: OrigamiModel[] = [
  {
    id: 'classic-crane',
    title: 'Classic Origami Crane',
    subtitle: 'Traditional Orizuru folded from a Bird Base',
    category: 'Animals',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '60–75 gsm standard kami',
      type: 'Traditional Japanese kami',
      colorTip: 'Start colored-side down so the finished crane displays the colored paper.',
    },
    frontColor: '#d95d47',
    backColor: '#fbf8f1',
    description:
      'The iconic traditional paper crane, teaching the Preliminary Base, Petal Fold into a Bird Base, and clean inside reverse folds for the neck, tail, and beak.',
    baseUsed: 'Preliminary Base → Bird Base',
    steps: [
      {
        id: 'crane-1',
        title: 'Pre-Crease Diagonals & Orthogonals',
        instruction:
          'Colored-side down, valley-fold along both diagonals and unfold. Flip over and valley-fold horizontally and vertically, then unfold.',
        foldType: 'unfold',
        tip: 'Align opposite corners carefully before sliding your finger from center outward.',
        troubleSpot: 'Skipping the flip makes the Preliminary Base fight against its own crease memory.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' }],
        creases: [
          { x1: 25, y1: 25, x2: 175, y2: 175, type: 'unfold' },
          { x1: 175, y1: 25, x2: 25, y2: 175, type: 'unfold' },
          { x1: 100, y1: 25, x2: 100, y2: 175, type: 'mountain' },
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'mountain' },
        ],
        arrows: [
          { from: [36, 36], to: [164, 164], style: 'unfold', bidirectional: true },
        ],
        animation: {
          axis: [25, 175, 175, 25],
          flapPoints: [[25, 25], [175, 25], [25, 175]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'crane-2',
        title: 'Collapse into the Preliminary Base',
        instruction:
          'Bring the left, right, and top corners down to meet the bottom corner along the existing creases, flattening into a compact diamond.',
        foldType: 'squash',
        tip: 'Make sure the open split edges point toward the bottom; the closed point sits at the top.',
        troubleSpot: 'Forcing layers flat instead of letting the side wings tuck inward.',
        polygons: [
          { points: [[100, 32], [168, 100], [100, 168], [32, 100]], side: 'front' },
        ],
        creases: [
          { x1: 100, y1: 32, x2: 100, y2: 168, type: 'existing' },
          { x1: 32, y1: 100, x2: 168, y2: 100, type: 'existing' },
        ],
        arrows: [
          { from: [36, 100], to: [92, 152], style: 'valley' },
          { from: [164, 100], to: [108, 152], style: 'valley' },
        ],
        annotations: [{ x: 100, y: 184, text: 'Open Flaps Here' }],
      },
      {
        id: 'crane-3',
        title: 'Kite-Fold Sides to Center & Unfold',
        instruction:
          'Valley-fold the top-layer left and right lower edges to meet the vertical centerline, fold the top triangle down, then unfold all three to leave sharp guides.',
        foldType: 'unfold',
        tip: 'Leave a hairline (0.5 mm) gap at the center spine so layers don’t crowd during the petal fold.',
        troubleSpot: 'Overlapping the left and right edges across the centerline causes paper tearing later.',
        polygons: [
          { points: [[100, 32], [168, 100], [100, 168], [32, 100]], side: 'front' },
        ],
        creases: [
          { x1: 100, y1: 168, x2: 66, y2: 74, type: 'valley' },
          { x1: 100, y1: 168, x2: 134, y2: 74, type: 'valley' },
          { x1: 66, y1: 74, x2: 134, y2: 74, type: 'unfold' },
          { x1: 100, y1: 32, x2: 100, y2: 168, type: 'existing' },
        ],
        arrows: [
          { from: [54, 122], to: [94, 118], style: 'valley' },
          { from: [146, 122], to: [106, 118], style: 'valley' },
        ],
        animation: {
          axis: [100, 168, 66, 74],
          flapPoints: [[32, 100], [66, 74], [100, 168]],
          angleDeg: 175,
          underside: 'back',
        },
      },
      {
        id: 'crane-4',
        title: 'Petal Fold (Front & Back) into Bird Base',
        instruction:
          'Lift the bottom front flap upward along the horizontal hinge while collapsing the sides inward along the kite creases. Flip over and repeat on the back.',
        foldType: 'petal',
        tip: 'Pinch the top tip gently as you lay the diamond flat so it tapers to a needle-sharp point.',
        troubleSpot: 'Tearing at the horizontal hinge—pull upward gently rather than yanking from the tip.',
        polygons: [
          { points: [[100, 22], [126, 95], [100, 168], [74, 95]], side: 'front', shade: 0.06 },
          { points: [[100, 95], [126, 95], [100, 168]], side: 'front', shade: -0.08 },
          { points: [[100, 95], [74, 95], [100, 168]], side: 'front', shade: -0.04 },
        ],
        creases: [
          { x1: 74, y1: 95, x2: 126, y2: 95, type: 'existing' },
          { x1: 100, y1: 22, x2: 100, y2: 168, type: 'existing' },
        ],
        arrows: [
          { from: [100, 162], to: [100, 34], style: 'valley' },
        ],
        annotations: [{ x: 100, y: 184, text: 'Bird Base Achieved' }],
      },
      {
        id: 'crane-5',
        title: 'Narrow the Lower Legs (Front & Back)',
        instruction:
          'With the split legs pointing down, valley-fold the lower left and right outer edges inward to the center spine. Flip and repeat on the back.',
        foldType: 'valley',
        tip: 'These narrowed lower points will become the slender neck and tail.',
        troubleSpot: 'Folding the top wing triangle by mistake—only fold the lower split legs.',
        polygons: [
          { points: [[100, 24], [126, 94], [100, 166], [74, 94]], side: 'front' },
          { points: [[100, 166], [87, 102], [100, 102]], side: 'back', shade: -0.04 },
          { points: [[100, 166], [113, 102], [100, 102]], side: 'back', shade: -0.08 },
        ],
        creases: [
          { x1: 100, y1: 166, x2: 86, y2: 96, type: 'valley' },
          { x1: 100, y1: 166, x2: 114, y2: 96, type: 'valley' },
          { x1: 100, y1: 24, x2: 100, y2: 166, type: 'existing' },
        ],
        arrows: [
          { from: [78, 128], to: [96, 128], style: 'valley' },
          { from: [122, 128], to: [104, 128], style: 'valley' },
        ],
        animation: {
          axis: [100, 166, 86, 96],
          flapPoints: [[74, 94], [86, 96], [100, 166]],
          angleDeg: 175,
          underside: 'back',
        },
      },
      {
        id: 'crane-6',
        title: 'Inside Reverse Fold Neck & Tail',
        instruction:
          'Part the side layers slightly and fold both narrowed lower points upward diagonally into the body pocket, pressing flat to form the neck and tail.',
        foldType: 'reverse',
        tip: 'Angle the neck slightly steeper than the tail for an elegant silhouette.',
        troubleSpot: 'Folding outside the pocket instead of inverting inside the central crease.',
        polygons: [
          { points: [[100, 26], [120, 96], [100, 146], [80, 96]], side: 'front' },
          { points: [[86, 126], [46, 56], [56, 52], [96, 112]], side: 'front', shade: 0.08, label: 'Neck' },
          { points: [[114, 126], [156, 62], [146, 58], [104, 112]], side: 'front', shade: -0.06, label: 'Tail' },
        ],
        creases: [
          { x1: 88, y1: 124, x2: 98, y2: 112, type: 'mountain' },
          { x1: 112, y1: 124, x2: 102, y2: 112, type: 'mountain' },
        ],
        arrows: [
          { from: [88, 148], to: [54, 66], style: 'valley' },
          { from: [112, 148], to: [148, 70], style: 'valley' },
        ],
      },
      {
        id: 'crane-7',
        title: 'Inside Reverse Fold the Beak',
        instruction:
          'At the tip of the neck, pinch a tiny downward inside reverse fold to sculpt the crane’s head and beak.',
        foldType: 'reverse',
        tip: 'Use your thumbnail to open the top edge of the neck tip just enough to tuck the beak inward.',
        troubleSpot: 'Making the head fold too long makes the neck look stubby.',
        polygons: [
          { points: [[100, 28], [120, 96], [100, 144], [80, 96]], side: 'front' },
          { points: [[86, 126], [48, 56], [56, 52], [95, 110]], side: 'front', shade: 0.08 },
          { points: [[52, 54], [32, 64], [49, 63]], side: 'front', shade: -0.1 },
          { points: [[114, 126], [156, 62], [146, 58], [105, 110]], side: 'front', shade: -0.06 },
        ],
        creases: [
          { x1: 48, y1: 56, x2: 54, y2: 61, type: 'mountain' },
        ],
        arrows: [
          { from: [46, 44], to: [34, 60], style: 'valley' },
        ],
      },
      {
        id: 'crane-8',
        title: 'Fold Down Wings & Gently Inflate Body',
        instruction:
          'Fold both large triangular wings downward, then gently pull the wings apart slightly so the central chest puffs out into a 3D form.',
        foldType: 'inflate',
        tip: 'Curve each wing slightly with a pencil or finger for lifelike grace.',
        troubleSpot: 'Pulling too hard on the wings can split the central back crease.',
        polygons: [
          { points: [[78, 98], [122, 98], [100, 142]], side: 'front', shade: 0.1 },
          { points: [[80, 98], [28, 122], [100, 134]], side: 'front', shade: -0.08 },
          { points: [[120, 98], [172, 122], [100, 134]], side: 'front', shade: -0.14 },
          { points: [[86, 124], [48, 56], [56, 54], [94, 108]], side: 'front', shade: 0.04 },
          { points: [[52, 55], [32, 65], [50, 64]], side: 'front', shade: -0.08 },
          { points: [[114, 124], [154, 62], [146, 58], [106, 108]], side: 'front', shade: -0.04 },
        ],
        creases: [
          { x1: 80, y1: 98, x2: 120, y2: 98, type: 'valley' },
        ],
        arrows: [
          { from: [100, 40], to: [100, 118], style: 'inflate' },
        ],
        annotations: [{ x: 100, y: 164, text: 'Completed Orizuru' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square (Bird Base + Reverses)',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 15, x2: 185, y2: 185, type: 'valley' },
        { x1: 185, y1: 15, x2: 15, y2: 185, type: 'valley' },
        { x1: 100, y1: 15, x2: 100, y2: 185, type: 'mountain' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'mountain' },
        { x1: 15, y1: 15, x2: 100, y2: 57.5, type: 'valley' },
        { x1: 15, y1: 15, x2: 57.5, y2: 100, type: 'valley' },
        { x1: 185, y1: 185, x2: 100, y2: 142.5, type: 'valley' },
        { x1: 185, y1: 185, x2: 142.5, y2: 100, type: 'valley' },
        { x1: 100, y1: 57.5, x2: 57.5, y2: 100, type: 'mountain' },
        { x1: 142.5, y1: 100, x2: 100, y2: 142.5, type: 'mountain' },
      ],
      annotations: [
        { x: 40, y: 40, text: 'Wing' },
        { x: 160, y: 160, text: 'Wing' },
      ],
      notes:
        'A classic Bird Base square CP: opposing corners become wings, while the remaining two corners narrow into the neck and tail.',
    },
  },
  {
    id: 'jumping-frog',
    title: 'Jumping Frog',
    subtitle: 'Accordion-pleated spring legs launch this model across a desk',
    category: 'Animals',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    paper: {
      size: '15 cm × 15 cm (or 15 × 7.5 cm)',
      weight: '75–100 gsm kami or stiff bond',
      type: 'Medium-stiff paper for stronger jumps',
      colorTip: 'Slightly heavier paper stores more spring energy in the hind pleat.',
    },
    frontColor: '#4c8c5a',
    backColor: '#f6f3ea',
    description:
      'A classic action model combining a Waterbomb-style head with a zig-zag hind-leg spring. Pressing the back edge and sliding your finger off makes it leap.',
    mechanismNote:
      'The final Z-pleat acts as a loaded cantilever spring. When compressed downward on a desk and released, stored crease elasticity snaps the rear legs straight, launching the frog forward.',
    baseUsed: 'Waterbomb Head + Pleat Spring',
    steps: [
      {
        id: 'frog-1',
        title: 'Pre-Crease Upper Square Diagonals',
        instruction:
          'Starting colored-side down, fold the top right corner down to the left edge and unfold; fold the top left corner down to the right edge and unfold.',
        foldType: 'unfold',
        tip: 'Line up the top edge cleanly with each vertical side to form crisp 45° creases.',
        troubleSpot: 'Crooked upper diagonals twist the frog’s nose off-center.',
        polygons: [{ points: [[35, 25], [165, 25], [165, 175], [35, 175]], side: 'back' }],
        creases: [
          { x1: 35, y1: 25, x2: 165, y2: 155, type: 'unfold' },
          { x1: 165, y1: 25, x2: 35, y2: 155, type: 'unfold' },
          { x1: 35, y1: 90, x2: 165, y2: 90, type: 'mountain' },
        ],
        arrows: [
          { from: [160, 30], to: [42, 148], style: 'unfold', bidirectional: true },
        ],
        animation: {
          axis: [35, 25, 165, 155],
          flapPoints: [[35, 25], [165, 25], [165, 155]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'frog-2',
        title: 'Collapse Top into Waterbomb Triangle',
        instruction:
          'Push the left and right edges inward at the upper cross-point so the top collapses into a layered colored triangle.',
        foldType: 'squash',
        tip: 'Let the upper horizontal line fold behind as a mountain crease.',
        troubleSpot: 'Leave the bottom half flat while collapsing only the upper X-creases.',
        polygons: [
          { points: [[35, 90], [165, 90], [165, 175], [35, 175]], side: 'back' },
          { points: [[100, 28], [165, 90], [35, 90]], side: 'front' },
        ],
        creases: [
          { x1: 35, y1: 90, x2: 165, y2: 90, type: 'existing' },
          { x1: 100, y1: 28, x2: 100, y2: 90, type: 'existing' },
        ],
        arrows: [
          { from: [42, 60], to: [92, 86], style: 'valley' },
          { from: [158, 60], to: [108, 86], style: 'valley' },
        ],
      },
      {
        id: 'frog-3',
        title: 'Fold Front Legs Upward',
        instruction:
          'Valley-fold the two front triangle points diagonally upward and outward to form the frog’s front legs.',
        foldType: 'valley',
        tip: 'Stop each fold just short of the nose apex so the legs splay outward naturally.',
        troubleSpot: 'Grabbing both layers of the triangle instead of just the top flap.',
        polygons: [
          { points: [[35, 90], [165, 90], [165, 175], [35, 175]], side: 'back' },
          { points: [[100, 28], [165, 90], [35, 90]], side: 'front', shade: -0.06 },
          { points: [[100, 28], [62, 58], [46, 36]], side: 'front', shade: 0.08 },
          { points: [[100, 28], [138, 58], [154, 36]], side: 'front', shade: 0.08 },
        ],
        creases: [
          { x1: 100, y1: 28, x2: 62, y2: 58, type: 'valley' },
          { x1: 100, y1: 28, x2: 138, y2: 58, type: 'valley' },
        ],
        arrows: [
          { from: [40, 86], to: [48, 42], style: 'valley' },
          { from: [160, 86], to: [152, 42], style: 'valley' },
        ],
      },
      {
        id: 'frog-4',
        title: 'Narrow the Lower Body',
        instruction:
          'Valley-fold both outer vertical edges of the lower rectangle inward to meet at the centerline.',
        foldType: 'valley',
        tip: 'Keep the front triangle tucked neatly out of the way above.',
        troubleSpot: 'Folding past the centerline causes overlapping edges in the next step.',
        polygons: [
          { points: [[68, 90], [132, 90], [132, 175], [68, 175]], side: 'front' },
          { points: [[100, 28], [165, 90], [35, 90]], side: 'front', shade: -0.05 },
          { points: [[100, 28], [62, 58], [46, 36]], side: 'front', shade: 0.08 },
          { points: [[100, 28], [138, 58], [154, 36]], side: 'front', shade: 0.08 },
        ],
        creases: [
          { x1: 68, y1: 90, x2: 68, y2: 175, type: 'valley' },
          { x1: 132, y1: 90, x2: 132, y2: 175, type: 'valley' },
          { x1: 100, y1: 90, x2: 100, y2: 175, type: 'existing' },
        ],
        arrows: [
          { from: [40, 134], to: [94, 134], style: 'valley' },
          { from: [160, 134], to: [106, 134], style: 'valley' },
        ],
        animation: {
          axis: [68, 90, 68, 175],
          flapPoints: [[35, 90], [68, 90], [68, 175], [35, 175]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'frog-5',
        title: 'Fold Hind Body Up & Create Zig-Zag Spring',
        instruction:
          'Valley-fold the bottom half upward to meet the shoulder line, then mountain-fold the lower edge halfway back down to create the Z-shaped spring.',
        foldType: 'mountain',
        tip: 'Make the Z-pleat sharp! That crisp bend is what gives your frog explosive jump height.',
        troubleSpot: 'Making the spring fold too narrow reduces leverage.',
        polygons: [
          { points: [[68, 90], [132, 90], [132, 132], [68, 132]], side: 'front' },
          { points: [[64, 132], [136, 132], [136, 154], [64, 154]], side: 'front', shade: -0.14 },
          { points: [[100, 28], [138, 88], [62, 88]], side: 'front', shade: 0.04 },
          { points: [[100, 28], [62, 58], [46, 36]], side: 'front', shade: 0.1 },
          { points: [[100, 28], [138, 58], [154, 36]], side: 'front', shade: 0.1 },
        ],
        creases: [
          { x1: 68, y1: 132, x2: 132, y2: 132, type: 'valley' },
          { x1: 64, y1: 154, x2: 136, y2: 154, type: 'mountain' },
        ],
        arrows: [
          { from: [100, 170], to: [100, 112], style: 'valley' },
          { from: [100, 120], to: [100, 152], style: 'mountain' },
        ],
      },
      {
        id: 'frog-6',
        title: 'Press the Spring & Launch!',
        instruction:
          'Place the frog upright on a table. Press down gently on the rear pleated ridge with one fingertip and slide your finger backward off the edge to make it jump.',
        foldType: 'mechanism',
        tip: 'Adjust the angle of the Z-pleat for higher hops vs. longer forward leaps!',
        troubleSpot: 'Pressing right in the middle of the head pushes the frog flat instead of loading the rear spring.',
        polygons: [
          { points: [[72, 92], [128, 92], [136, 136], [64, 136]], side: 'front' },
          { points: [[64, 136], [136, 136], [142, 156], [58, 156]], side: 'front', shade: -0.16, label: 'Spring' },
          { points: [[100, 32], [136, 92], [64, 92]], side: 'front', shade: 0.06 },
          { points: [[100, 32], [62, 58], [46, 38]], side: 'front', shade: 0.1 },
          { points: [[100, 32], [138, 58], [154, 38]], side: 'front', shade: 0.1 },
        ],
        creases: [
          { x1: 64, y1: 136, x2: 136, y2: 136, type: 'existing' },
        ],
        arrows: [
          { from: [100, 150], to: [100, 178], style: 'push' },
        ],
        annotations: [{ x: 100, y: 184, text: 'Press & Slide Off Edge' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 15, x2: 185, y2: 100, type: 'valley' },
        { x1: 185, y1: 15, x2: 15, y2: 100, type: 'valley' },
        { x1: 15, y1: 57.5, x2: 185, y2: 57.5, type: 'mountain' },
        { x1: 57.5, y1: 100, x2: 57.5, y2: 185, type: 'valley' },
        { x1: 142.5, y1: 100, x2: 142.5, y2: 185, type: 'valley' },
        { x1: 15, y1: 142.5, x2: 185, y2: 142.5, type: 'valley' },
        { x1: 15, y1: 164, x2: 185, y2: 164, type: 'mountain' },
      ],
      annotations: [
        { x: 100, y: 40, text: 'Head' },
        { x: 100, y: 154, text: 'Spring Z-Pleat' },
      ],
      notes:
        'Upper X-creases collapse into the Waterbomb head; lower parallel creases create the narrowed body and spring-loaded hind legs.',
    },
  },
  {
    id: 'origami-fox',
    title: 'Origami Fox',
    subtitle: 'Expressive standing fox with upright ears and curled tail',
    category: 'Animals',
    difficulty: 'Beginner',
    estimatedMinutes: 6,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '60–75 gsm kami',
      type: 'Orange/white single-sided kami',
      colorTip: 'Starts colored-side down so the white underside forms the fox’s inner cheek markings.',
    },
    frontColor: '#e06d35',
    backColor: '#fffdf8',
    description:
      'A charming beginner-friendly fox folded in just six clear steps, teaching symmetry, squash-opening a central face flap, and shaping a freestanding tail.',
    baseUsed: 'Diagonal Triangle Base',
    steps: [
      {
        id: 'fox-1',
        title: 'Fold Square in Half Diagonally',
        instruction:
          'Place the paper colored-side down as a diamond. Valley-fold the bottom corner up to meet the top corner, forming a large triangle.',
        foldType: 'valley',
        tip: 'Press the base edge flat with your fingernail for a crisp spine.',
        troubleSpot: 'Starting colored-side up will invert the colors on the finished fox.',
        polygons: [{ points: [[100, 22], [178, 100], [100, 178], [22, 100]], side: 'back' }],
        creases: [{ x1: 22, y1: 100, x2: 178, y2: 100, type: 'valley' }],
        arrows: [{ from: [100, 170], to: [100, 34], style: 'valley' }],
        animation: {
          axis: [22, 100, 178, 100],
          flapPoints: [[22, 100], [178, 100], [100, 178]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'fox-2',
        title: 'Fold Left & Right Corners to Top Apex',
        instruction:
          'Valley-fold both the left and right bottom corners upward so they meet cleanly at the top peak, creating a smaller diamond.',
        foldType: 'valley',
        tip: 'Keep a tiny 0.5 mm gap between the inner edges so the next fold bends cleanly.',
        troubleSpot: 'Letting the bottom corner drift upward out of line.',
        polygons: [{ points: [[100, 26], [176, 128], [24, 128]], side: 'front' }],
        creases: [
          { x1: 100, y1: 128, x2: 62, y2: 77, type: 'valley' },
          { x1: 100, y1: 128, x2: 138, y2: 77, type: 'valley' },
        ],
        arrows: [
          { from: [36, 120], to: [92, 42], style: 'valley' },
          { from: [164, 120], to: [108, 42], style: 'valley' },
        ],
        animation: {
          axis: [100, 128, 62, 77],
          flapPoints: [[24, 128], [62, 77], [100, 128]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'fox-3',
        title: 'Fold Diamond in Half Backward',
        instruction:
          'Valley-fold (or mountain-fold behind) along the vertical centerline so the two ear-flaps meet on the outside, then rotate 45° so the long straight edge is upright.',
        foldType: 'mountain',
        tip: 'Keep all loose triangular points facing toward the upper-left.',
        troubleSpot: 'Folding the flaps inward hides the ear layers needed for the face.',
        polygons: [
          { points: [[100, 28], [154, 82], [100, 136], [46, 82]], side: 'front' },
        ],
        creases: [{ x1: 100, y1: 28, x2: 100, y2: 136, type: 'mountain' }],
        arrows: [{ from: [144, 82], to: [56, 82], style: 'mountain' }],
      },
      {
        id: 'fox-4',
        title: 'Fold Diagonal Neck Crease',
        instruction:
          'With the 3 layered points at the top-left, valley-fold the upper section diagonally downward at roughly 35° to define the head angle.',
        foldType: 'valley',
        tip: 'Leave the bottom right triangle sticking out—it becomes the bushy tail!',
        troubleSpot: 'Folding too steeply makes the fox’s head collide with its paws.',
        polygons: [
          { points: [[46, 154], [74, 42], [136, 98], [116, 154]], side: 'front' },
        ],
        creases: [{ x1: 58, y1: 106, x2: 120, y2: 96, type: 'valley' }],
        arrows: [{ from: [82, 48], to: [110, 126], style: 'valley' }],
      },
      {
        id: 'fox-5',
        title: 'Open & Squash the Fox’s Face',
        instruction:
          'Reach between the three upper flaps: keep the outer two standing as pointed ears and gently squash-fold the center flap downward to form the muzzle.',
        foldType: 'squash',
        tip: 'Hold the two outer ears steady with one hand while pressing the center nose flat with your other thumb.',
        troubleSpot: 'Pulling all three flaps together leaves no separate ears.',
        polygons: [
          { points: [[56, 154], [128, 154], [116, 98], [64, 98]], side: 'front' },
          { points: [[64, 98], [58, 48], [84, 82]], side: 'front', shade: 0.1 },
          { points: [[116, 98], [122, 48], [96, 82]], side: 'front', shade: 0.1 },
          { points: [[78, 82], [102, 82], [90, 120]], side: 'front', shade: -0.06, label: 'Snout' },
        ],
        creases: [{ x1: 78, y1: 82, x2: 102, y2: 82, type: 'existing' }],
        arrows: [{ from: [90, 62], to: [90, 114], style: 'valley' }],
      },
      {
        id: 'fox-6',
        title: 'Curl the Tail Forward to Stand',
        instruction:
          'Valley-fold the lower tail tip forward across the front so its tip curls gently around the body, allowing the fox to stand upright.',
        foldType: 'valley',
        tip: 'Curve the tail forward at the same angle as the bottom edge so the fox balances steadily.',
        troubleSpot: 'Creasing the tail straight up prevents the model from standing.',
        polygons: [
          { points: [[62, 154], [126, 154], [114, 98], [68, 98]], side: 'front' },
          { points: [[68, 98], [60, 48], [84, 82]], side: 'front', shade: 0.1 },
          { points: [[114, 98], [122, 48], [96, 82]], side: 'front', shade: 0.1 },
          { points: [[78, 82], [102, 82], [90, 118]], side: 'front', shade: -0.06 },
          { points: [[126, 154], [164, 122], [136, 124]], side: 'back', shade: -0.04, label: 'Tail' },
        ],
        creases: [{ x1: 126, y1: 154, x2: 122, y2: 124, type: 'valley' }],
        arrows: [{ from: [158, 148], to: [132, 134], style: 'valley' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square',
      gridDivisions: 2,
      lines: [
        { x1: 15, y1: 185, x2: 185, y2: 15, type: 'valley' },
        { x1: 15, y1: 15, x2: 100, y2: 100, type: 'mountain' },
        { x1: 15, y1: 100, x2: 100, y2: 15, type: 'valley' },
        { x1: 100, y1: 185, x2: 185, y2: 100, type: 'valley' },
        { x1: 142, y1: 142, x2: 185, y2: 142, type: 'valley' },
      ],
      annotations: [
        { x: 56, y: 56, text: 'Ears & Snout' },
        { x: 152, y: 152, text: 'Tail' },
      ],
      notes:
        'A simple symmetric diagonal grid where three corner layers become the ears and snout, and the fourth corner stays free as the tail.',
    },
  },
  {
    id: 'sitting-penguin',
    title: 'Sitting Penguin',
    subtitle: 'Duo-color penguin showing white belly & folded wings',
    category: 'Animals',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '65–80 gsm duo-color kami',
      type: 'Black/navy front, white reverse',
      colorTip: 'Start white-side up so the chest naturally reveals the white reverse paper.',
    },
    frontColor: '#293241',
    backColor: '#fdfbf7',
    description:
      'Uses clever color-change folds from a single square of dark/white paper so the penguin’s tuxedo belly, dark flippers, and peaked beak emerge cleanly.',
    baseUsed: 'Kite Base',
    steps: [
      {
        id: 'penguin-1',
        title: 'Kite-Fold Sides Toward Center',
        instruction:
          'Starting white-side up in diamond orientation, pre-crease the vertical diagonal, then valley-fold the upper-left and upper-right edges to meet at the center.',
        foldType: 'valley',
        tip: 'Keep the left and right kite edges symmetric at the top point.',
        troubleSpot: 'Folding the lower edges instead of the upper edges puts the belly upside down.',
        polygons: [{ points: [[100, 22], [178, 100], [100, 178], [22, 100]], side: 'back' }],
        creases: [
          { x1: 100, y1: 22, x2: 100, y2: 178, type: 'existing' },
          { x1: 100, y1: 178, x2: 52, y2: 70, type: 'valley' },
          { x1: 100, y1: 178, x2: 148, y2: 70, type: 'valley' },
        ],
        arrows: [
          { from: [36, 94], to: [92, 108], style: 'valley' },
          { from: [164, 94], to: [108, 108], style: 'valley' },
        ],
        animation: {
          axis: [100, 178, 52, 70],
          flapPoints: [[22, 100], [52, 70], [100, 178]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'penguin-2',
        title: 'Fold Bottom Tip & Flip Over',
        instruction:
          'Mountain-fold the sharp bottom point slightly behind to form a flat tail stand, then flip the whole kite over.',
        foldType: 'flip',
        tip: 'Use the Flip Paper button above to preview the reverse side transformation!',
        troubleSpot: 'Folding the tail tip too high makes the penguin lean backward.',
        polygons: [
          { points: [[100, 22], [148, 70], [100, 178], [52, 70]], side: 'front' },
          { points: [[100, 178], [84, 152], [116, 152]], side: 'back', shade: -0.05 },
        ],
        creases: [{ x1: 84, y1: 152, x2: 116, y2: 152, type: 'mountain' }],
        arrows: [{ from: [100, 174], to: [100, 146], style: 'mountain' }],
      },
      {
        id: 'penguin-3',
        title: 'Wrap Outer Flippers Inward',
        instruction:
          'On the white side, valley-fold the outer left and right edges slightly inward to shape sleek dark flipper wings.',
        foldType: 'valley',
        tip: 'Angle the folds slightly outward at the bottom so the penguin looks sturdy.',
        troubleSpot: 'Folding all the way to the centerline hides the white belly completely.',
        polygons: [
          { points: [[100, 24], [148, 72], [116, 156], [84, 156], [52, 72]], side: 'back' },
          { points: [[52, 72], [74, 88], [84, 156]], side: 'front', shade: 0.08 },
          { points: [[148, 72], [126, 88], [116, 156]], side: 'front', shade: 0.08 },
        ],
        creases: [
          { x1: 52, y1: 72, x2: 84, y2: 156, type: 'valley' },
          { x1: 148, y1: 72, x2: 116, y2: 156, type: 'valley' },
        ],
        arrows: [
          { from: [58, 108], to: [78, 114], style: 'valley' },
          { from: [142, 108], to: [122, 114], style: 'valley' },
        ],
      },
      {
        id: 'penguin-4',
        title: 'Fold Head Down & Reverse Beak',
        instruction:
          'Mountain-fold the top tip down inside the neck, then pull the tip slightly forward at a slight angle to form the penguin’s beak.',
        foldType: 'reverse',
        tip: 'Pinch the sides of the head gently so the white chest tapers up to the throat.',
        troubleSpot: 'Making the head fold straight flat leaves no protruding beak.',
        polygons: [
          { points: [[76, 70], [124, 70], [118, 156], [82, 156]], side: 'back' },
          { points: [[76, 70], [100, 42], [124, 70]], side: 'front' },
          { points: [[100, 42], [134, 56], [116, 66]], side: 'front', shade: 0.14, label: 'Beak' },
          { points: [[76, 70], [64, 126], [82, 156]], side: 'front', shade: 0.06 },
          { points: [[124, 70], [136, 126], [118, 156]], side: 'front', shade: 0.06 },
        ],
        creases: [
          { x1: 76, y1: 70, x2: 124, y2: 70, type: 'mountain' },
          { x1: 100, y1: 42, x2: 116, y2: 66, type: 'valley' },
        ],
        arrows: [{ from: [100, 28], to: [130, 56], style: 'valley' }],
      },
      {
        id: 'penguin-5',
        title: 'Stand Penguin Upright',
        instruction:
          'Slightly curve the bottom tail flap and spread the two side flippers gently backward so the penguin sits balanced on your desk.',
        foldType: 'flip',
        tip: 'Crease the bottom belly gently outward to create a tripod stance with the tail.',
        troubleSpot: 'Flattening the sides completely makes the penguin tip forward.',
        polygons: [
          { points: [[80, 72], [120, 72], [118, 156], [82, 156]], side: 'back' },
          { points: [[80, 72], [100, 44], [120, 72]], side: 'front' },
          { points: [[100, 44], [136, 56], [116, 66]], side: 'front', shade: 0.14 },
          { points: [[80, 72], [60, 126], [82, 154]], side: 'front', shade: 0.08 },
          { points: [[120, 72], [140, 126], [118, 154]], side: 'front', shade: 0.08 },
        ],
        creases: [{ x1: 82, y1: 156, x2: 118, y2: 156, type: 'existing' }],
        arrows: [],
        annotations: [{ x: 100, y: 176, text: 'Balanced Sitting Stance' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square',
      gridDivisions: 2,
      lines: [
        { x1: 15, y1: 185, x2: 185, y2: 15, type: 'mountain' },
        { x1: 15, y1: 185, x2: 100, y2: 15, type: 'valley' },
        { x1: 185, y1: 15, x2: 100, y2: 185, type: 'valley' },
        { x1: 42, y1: 158, x2: 88, y2: 185, type: 'mountain' },
      ],
      annotations: [{ x: 100, y: 100, text: 'White Belly' }],
      notes: 'Kite folds frame the contrasting reverse-side belly while keeping the outer wings dark.',
    },
  },
];
