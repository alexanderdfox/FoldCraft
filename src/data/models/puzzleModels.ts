import { OrigamiModel } from '../../types/origami';

export const PUZZLE_MODELS: OrigamiModel[] = [
  {
    id: 'chinese-finger-trap',
    title: 'Chinese Finger Trap',
    subtitle: 'Woven helical paper strip puzzle demonstrating biaxial tension',
    category: 'Puzzles, Toys & Novelties',
    difficulty: 'Intermediate',
    estimatedMinutes: 14,
    paper: {
      size: '4 strips × (2 cm × 30 cm)',
      weight: '80–110 gsm sturdy craft paper',
      type: 'Cut paper strips in 2 contrasting colors',
      colorTip: 'Two colors make the over-under helical weave crystal clear to track.',
    },
    frontColor: '#2e7d6b',
    backColor: '#f3d27a',
    description:
      'A classic woven cylindrical puzzle where alternating helical strips trap your fingers when pulled apart and release smoothly when pushed inward.',
    mechanismNote:
      'Biaxial Tension Mechanics: Each strip wraps at a ±45° helix angle. Pulling the ends elongates the cylinder along its axis, forcing the helical fibers steeper and shrinking the tube diameter tightly around your finger. Pushing inward reverses the geometry and widens the bore.',
    baseUsed: '2-Color Helical Strip Weave',
    steps: [
      {
        id: 'trap-1',
        title: 'Fold Four Strips into Half-Width Ribbons',
        instruction:
          'Cut four strips (2 cm × 30 cm) in two contrasting colors. Crease each strip lengthwise or gently curl them so they hold a flexible ribbon profile.',
        foldType: 'valley',
        tip: 'Use strips with paper grain running along the length so they curve smoothly without kinking.',
        troubleSpot: 'Thick brittle paper cracks when bent around tight helical turns.',
        polygons: [
          { points: [[22, 54], [178, 54], [178, 72], [22, 72]], side: 'front', label: 'Strip A1' },
          { points: [[22, 82], [178, 82], [178, 100], [22, 100]], side: 'front', shade: -0.1, label: 'Strip A2' },
          { points: [[22, 110], [178, 110], [178, 128], [22, 128]], side: 'back', label: 'Strip B1' },
          { points: [[22, 138], [178, 138], [178, 156], [22, 156]], side: 'back', shade: -0.1, label: 'Strip B2' },
        ],
        creases: [],
        arrows: [{ from: [32, 42], to: [168, 42], style: 'push' }],
      },
      {
        id: 'trap-2',
        title: 'Form the 4-Strip Pinwheel Lock Collar',
        instruction:
          'Interlock the four strip ends at 90° around a 1.5 cm square opening (over-under-over-under), forming a woven square collar around a finger or marker.',
        foldType: 'interlock',
        tip: 'Wrap temporarily around a highlighter or wooden dowel while weaving the first two rounds.',
        troubleSpot: 'If all strips cross over instead of alternating over/under, the weave unravels immediately.',
        polygons: [
          { points: [[76, 30], [98, 30], [98, 170], [76, 170]], side: 'front' },
          { points: [[30, 76], [170, 76], [170, 98], [30, 98]], side: 'back' },
          { points: [[102, 30], [124, 30], [124, 170], [102, 170]], side: 'front', shade: -0.1 },
          { points: [[30, 102], [170, 102], [170, 124], [30, 124]], side: 'back', shade: -0.08 },
          { points: [[88, 88], [112, 88], [112, 112], [88, 112]], side: 'front', shade: -0.3, label: 'Bore' },
        ],
        creases: [
          { x1: 76, y1: 76, x2: 124, y2: 76, type: 'valley' },
          { x1: 76, y1: 124, x2: 124, y2: 124, type: 'valley' },
        ],
        arrows: [{ from: [148, 88], to: [116, 88], style: 'interlock' }],
      },
      {
        id: 'trap-3',
        title: 'Angle Strips at ±45° Helical Pitch',
        instruction:
          'Fold each strip diagonally at 45° outward from the collar edge: Color A spirals clockwise upward, while Color B spirals counter-clockwise upward.',
        foldType: 'valley',
        tip: 'Keep the 45° fold creases gentle rather than razor-sharp so the sleeve remains elastic.',
        troubleSpot: 'Folding steeper than 55° locks the tube too tight to insert a finger.',
        polygons: [
          { points: [[58, 146], [90, 56], [110, 62], [78, 152]], side: 'front' },
          { points: [[142, 146], [110, 56], [90, 62], [122, 152]], side: 'back' },
          { points: [[76, 122], [124, 122], [124, 144], [76, 144]], side: 'front', shade: -0.1 },
        ],
        creases: [
          { x1: 76, y1: 122, x2: 96, y2: 142, type: 'valley' },
          { x1: 124, y1: 122, x2: 104, y2: 142, type: 'valley' },
        ],
        arrows: [
          { from: [64, 120], to: [132, 68], style: 'interlock' },
          { from: [136, 120], to: [68, 68], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 38, text: '±45° Helical Cross' }],
      },
      {
        id: 'trap-4',
        title: 'Weave Alternating Over-Under Rounds',
        instruction:
          'Continue braiding upward around the cylinder: every time a Color A strip meets a Color B strip, weave strictly over one and under the next.',
        foldType: 'interlock',
        tip: 'Slide the weave slightly compressed as you go so diamonds stay tight and uniform.',
        troubleSpot: 'Skipping an under-pass leaves a loose loop that fails to grip when pulled.',
        polygons: [
          { points: [[68, 44], [132, 44], [132, 162], [68, 162]], side: 'front', shade: -0.18 },
          { points: [[68, 56], [100, 82], [68, 108]], side: 'back' },
          { points: [[132, 56], [100, 82], [132, 108]], side: 'front', shade: 0.1 },
          { points: [[68, 108], [100, 134], [68, 160]], side: 'front', shade: 0.1 },
          { points: [[132, 108], [100, 134], [132, 160]], side: 'back' },
          { points: [[100, 82], [126, 108], [100, 134], [74, 108]], side: 'back', shade: -0.06 },
        ],
        creases: [],
        arrows: [
          { from: [60, 82], to: [140, 82], style: 'interlock' },
        ],
        annotations: [{ x: 100, y: 28, text: 'Diamond Lattice Tube' }],
      },
      {
        id: 'trap-5',
        title: 'Lock Both Ends with Folded Rim Cuffs',
        instruction:
          'Once you reach 10–12 cm in woven length, fold the protruding strip tails backward over the top diamond rim and tuck each tail 2 cm back down inside the weave.',
        foldType: 'mountain',
        tip: 'Tucking ends into opposing pockets locks the braid cleanly without glue or tape.',
        troubleSpot: 'Trimming tails flush with the edge lets the whole tube unravel on the first pull.',
        polygons: [
          { points: [[68, 46], [132, 46], [132, 158], [68, 158]], side: 'front', shade: -0.14 },
          { points: [[68, 46], [132, 46], [132, 62], [68, 62]], side: 'back', label: 'Rim Lock' },
          { points: [[68, 142], [132, 142], [132, 158], [68, 158]], side: 'back', label: 'Rim Lock' },
          { points: [[74, 72], [100, 96], [74, 120]], side: 'back' },
          { points: [[126, 72], [100, 96], [126, 120]], side: 'front', shade: 0.08 },
        ],
        creases: [
          { x1: 68, y1: 62, x2: 132, y2: 62, type: 'mountain' },
          { x1: 68, y1: 142, x2: 132, y2: 142, type: 'mountain' },
        ],
        arrows: [
          { from: [100, 32], to: [100, 56], style: 'mountain' },
        ],
      },
      {
        id: 'trap-6',
        title: 'Test Tension Lock vs. Compression Release',
        instruction:
          'Slide one index finger into each end. Pull outward—the diamond lattice stretches thin and locks onto your fingers! Push both fingers inward toward each other to widen the tube and slide free.',
        foldType: 'mechanism',
        tip: 'Try explaining the ±45° Poisson-like contraction to learners as they test it!',
        troubleSpot: 'Panicking and pulling harder only shrinks the braided diameter further.',
        polygons: [
          { points: [[40, 74], [160, 74], [160, 126], [40, 126]], side: 'front', shade: -0.12 },
          { points: [[56, 74], [84, 100], [56, 126]], side: 'back' },
          { points: [[84, 100], [116, 74], [144, 100], [116, 126]], side: 'back' },
        ],
        creases: [],
        arrows: [
          { from: [46, 100], to: [18, 100], style: 'push' },
          { from: [154, 100], to: [182, 100], style: 'push' },
        ],
        annotations: [{ x: 100, y: 150, text: 'Pull = Tightens | Push = Releases' }],
      },
    ],
    creasePattern: {
      format: '4 Strips (2 cm × 30 cm each)',
      boundary: [[20, 45], [180, 45], [180, 155], [20, 155]],
      lines: [
        { x1: 20, y1: 72, x2: 180, y2: 72, type: 'cut' },
        { x1: 20, y1: 100, x2: 180, y2: 100, type: 'cut' },
        { x1: 20, y1: 128, x2: 180, y2: 128, type: 'cut' },
        { x1: 42, y1: 45, x2: 68, y2: 72, type: 'valley' },
        { x1: 158, y1: 45, x2: 132, y2: 72, type: 'valley' },
      ],
      annotations: [{ x: 100, y: 30, text: '4 Woven Strips (±45° Pitch)' }],
      notes:
        'Instead of a single sheet, four equal strips cross at ±45° helical turns; red dash-dot lines indicate strip cuts.',
    },
  },
  {
    id: 'fortune-teller',
    title: 'Fortune Teller / Chatterbox',
    subtitle: 'Double-blintz hinged 4-pocket hand puppet & game',
    category: 'Puzzles, Toys & Novelties',
    difficulty: 'Beginner',
    estimatedMinutes: 7,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '60–80 gsm kami or printer paper',
      type: 'Square paper with writable inner flaps',
      colorTip: 'Light-colored reverse makes writing fortunes or math prompts super readable.',
    },
    frontColor: '#487ea1',
    backColor: '#fffdf8',
    description:
      'A nostalgic hinged 4-cup mechanism built from two consecutive Blintz Bases—opening smoothly along two perpendicular axes.',
    mechanismNote:
      'Two orthogonal center hinges cross at 90°, turning four double-layered corner pockets into a 2-state mechanical linkage controlled by thumb and index fingers.',
    baseUsed: 'Double Blintz Base',
    steps: [
      {
        id: 'chatter-1',
        title: 'Pre-Crease Center Cross & Diagonals',
        instruction:
          'Colored-side down, fold in half vertically and horizontally and unfold so you have a clear center target point.',
        foldType: 'unfold',
        tip: 'Sharp center crosshairs make the Blintz Base folds effortless.',
        troubleSpot: 'Crooked center lines make the final pockets pinch unevenly.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' }],
        creases: [
          { x1: 100, y1: 25, x2: 100, y2: 175, type: 'unfold' },
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'unfold' },
        ],
        arrows: [{ from: [32, 100], to: [168, 100], style: 'unfold', bidirectional: true }],
      },
      {
        id: 'chatter-2',
        title: 'First Blintz: Fold All 4 Corners to Center',
        instruction:
          'Valley-fold every outer corner cleanly into the center intersection point.',
        foldType: 'valley',
        tip: 'Leave a tiny 1 mm gap around the center point so layers don’t buckle when flipped.',
        troubleSpot: 'Overlapping corners at the center prevents smooth opening later.',
        polygons: [
          { points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'back' },
        ],
        creases: [
          { x1: 25, y1: 100, x2: 100, y2: 25, type: 'valley' },
          { x1: 100, y1: 25, x2: 175, y2: 100, type: 'valley' },
          { x1: 175, y1: 100, x2: 100, y2: 175, type: 'valley' },
          { x1: 100, y1: 175, x2: 25, y2: 100, type: 'valley' },
        ],
        arrows: [
          { from: [32, 32], to: [90, 90], style: 'valley' },
          { from: [168, 32], to: [110, 90], style: 'valley' },
          { from: [168, 168], to: [110, 110], style: 'valley' },
          { from: [32, 168], to: [90, 110], style: 'valley' },
        ],
        animation: {
          axis: [25, 100, 100, 25],
          flapPoints: [[25, 25], [100, 25], [25, 100]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'chatter-3',
        title: 'Flip Over & Fold Second Blintz',
        instruction:
          'Flip the smaller square over completely. Valley-fold all four new corners into the center point once more.',
        foldType: 'flip',
        tip: 'Press all four triangles crisp; the outer colored squares on the back become your finger pockets.',
        troubleSpot: 'Forgetting to flip before the second blintz traps the pockets inside.',
        polygons: [
          { points: [[46, 46], [154, 46], [154, 154], [46, 154]], side: 'front' },
          { points: [[46, 46], [100, 46], [100, 100], [46, 100]], side: 'back', shade: -0.02 },
          { points: [[100, 46], [154, 46], [154, 100], [100, 100]], side: 'back', shade: -0.04 },
          { points: [[46, 100], [100, 100], [100, 154], [46, 154]], side: 'back', shade: -0.04 },
          { points: [[100, 100], [154, 100], [154, 154], [100, 154]], side: 'back', shade: -0.06 },
        ],
        creases: [
          { x1: 46, y1: 100, x2: 100, y2: 46, type: 'valley' },
          { x1: 100, y1: 46, x2: 154, y2: 100, type: 'valley' },
          { x1: 154, y1: 100, x2: 100, y2: 154, type: 'valley' },
          { x1: 100, y1: 154, x2: 46, y2: 100, type: 'valley' },
        ],
        arrows: [
          { from: [54, 54], to: [94, 94], style: 'valley' },
          { from: [146, 54], to: [106, 94], style: 'valley' },
        ],
      },
      {
        id: 'chatter-4',
        title: 'Crease Hinges Both Ways',
        instruction:
          'Fold the square in half horizontally, unfold, then fold in half vertically and unfold so the central hinge moves freely in both axes.',
        foldType: 'unfold',
        tip: 'Flexing the hinges in both directions breaks in the chatterbox action smoothly.',
        troubleSpot: 'Only creasing one direction makes the chatterbox jam halfway.',
        polygons: [
          { points: [[62, 62], [138, 62], [138, 138], [62, 138]], side: 'front' },
        ],
        creases: [
          { x1: 62, y1: 100, x2: 138, y2: 100, type: 'unfold' },
          { x1: 100, y1: 62, x2: 100, y2: 138, type: 'unfold' },
        ],
        arrows: [
          { from: [100, 68], to: [100, 132], style: 'unfold', bidirectional: true },
        ],
      },
      {
        id: 'chatter-5',
        title: 'Pop Open the 4 Finger Pockets',
        instruction:
          'Slip your thumbs and index fingers under the four outer square flaps on the underside and gently push the center upward into a 4-cup chatterbox.',
        foldType: 'mechanism',
        tip: 'Label outer squares with colors, inner flaps with numbers, and inner triangles with fortunes!',
        troubleSpot: 'Pushing too fast can tear the thin central corner tip—open gently.',
        polygons: [
          { points: [[46, 46], [100, 96], [46, 154]], side: 'front', shade: 0.08, label: 'Cup' },
          { points: [[154, 46], [100, 96], [154, 154]], side: 'front', shade: -0.06, label: 'Cup' },
          { points: [[46, 46], [154, 46], [100, 96]], side: 'back', shade: -0.03 },
          { points: [[46, 154], [154, 154], [100, 104]], side: 'back', shade: -0.07 },
        ],
        creases: [
          { x1: 46, y1: 46, x2: 154, y2: 154, type: 'existing' },
          { x1: 154, y1: 46, x2: 46, y2: 154, type: 'existing' },
        ],
        arrows: [
          { from: [54, 100], to: [88, 100], style: 'push', bidirectional: true },
          { from: [146, 100], to: [112, 100], style: 'push', bidirectional: true },
        ],
        annotations: [{ x: 100, y: 174, text: '2-Axis Finger Linkage' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square (Double Blintz)',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 100, x2: 100, y2: 15, type: 'valley' },
        { x1: 100, y1: 15, x2: 185, y2: 100, type: 'valley' },
        { x1: 185, y1: 100, x2: 100, y2: 185, type: 'valley' },
        { x1: 100, y1: 185, x2: 15, y2: 100, type: 'valley' },
        { x1: 57.5, y1: 57.5, x2: 142.5, y2: 57.5, type: 'mountain' },
        { x1: 142.5, y1: 57.5, x2: 142.5, y2: 142.5, type: 'mountain' },
        { x1: 142.5, y1: 142.5, x2: 57.5, y2: 142.5, type: 'mountain' },
        { x1: 57.5, y1: 142.5, x2: 57.5, y2: 57.5, type: 'mountain' },
        { x1: 100, y1: 15, x2: 100, y2: 185, type: 'valley' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'valley' },
      ],
      annotations: [{ x: 100, y: 100, text: 'Center Hinge' }],
      notes: 'Concentric nested blintz diamonds lock four corner pockets around a central 2-axis hinge.',
    },
  },
  {
    id: 'inflatable-waterbomb',
    title: 'Inflatable Waterbomb / Cube',
    subtitle: 'Air-inflated 3D geometric vessel from a Waterbomb Base',
    category: 'Puzzles, Toys & Novelties',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    paper: {
      size: '15 cm × 15 cm square',
      weight: '65–75 gsm kami',
      type: 'Flexible crisp kami (not thick cardstock)',
      colorTip: 'Thinner kami inflates effortlessly with one gentle puff of air.',
    },
    frontColor: '#3b82a6',
    backColor: '#faf7f0',
    description:
      'A classic inflatable origami cube. Locking four side tips deep into internal pockets seals the seams so blowing into the tiny bottom hole inflates a 3D balloon.',
    baseUsed: 'Waterbomb Base',
    steps: [
      {
        id: 'bomb-1',
        title: 'Pre-Crease Waterbomb Grid',
        instruction:
          'Colored-side down, valley-fold both diagonals and unfold. Flip over and valley-fold horizontally and vertically, then unfold.',
        foldType: 'unfold',
        tip: 'Opposite crease polarity from the Preliminary Base: diagonals mountain, orthogonals valley (when viewed colored-side up).',
        troubleSpot: 'Making all four creases in the same direction prevents a clean triangular collapse.',
        polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' }],
        creases: [
          { x1: 25, y1: 25, x2: 175, y2: 175, type: 'mountain' },
          { x1: 175, y1: 25, x2: 25, y2: 175, type: 'mountain' },
          { x1: 25, y1: 100, x2: 175, y2: 100, type: 'valley' },
          { x1: 100, y1: 25, x2: 100, y2: 175, type: 'valley' },
        ],
        arrows: [{ from: [32, 100], to: [168, 100], style: 'unfold', bidirectional: true }],
      },
      {
        id: 'bomb-2',
        title: 'Collapse into the Waterbomb Base',
        instruction:
          'Push the left and right midpoints inward toward the center so the square collapses into a 4-flapped equilateral-looking triangle.',
        foldType: 'squash',
        tip: 'Check that two triangular flaps sit on the left and two on the right.',
        troubleSpot: 'Collapsing into a square instead of a triangle means you made a Preliminary Base—just reverse the diagonal/orthogonal creases.',
        polygons: [
          { points: [[100, 42], [175, 148], [25, 148]], side: 'front' },
        ],
        creases: [{ x1: 100, y1: 42, x2: 100, y2: 148, type: 'existing' }],
        arrows: [
          { from: [32, 100], to: [92, 118], style: 'valley' },
          { from: [168, 100], to: [108, 118], style: 'valley' },
        ],
      },
      {
        id: 'bomb-3',
        title: 'Fold Lower Corners Up to Top Peak',
        instruction:
          'Valley-fold the front left and right bottom corners upward to meet the top apex. Flip over and repeat on the back two flaps.',
        foldType: 'valley',
        tip: 'Press firmly so the resulting diamond sits neat and symmetrical.',
        troubleSpot: 'Folding all layers at once instead of only the top front pair.',
        polygons: [
          { points: [[100, 42], [175, 148], [25, 148]], side: 'front', shade: -0.06 },
          { points: [[100, 42], [138, 95], [100, 148], [62, 95]], side: 'front', shade: 0.06 },
        ],
        creases: [
          { x1: 100, y1: 42, x2: 100, y2: 148, type: 'existing' },
          { x1: 62, y1: 95, x2: 100, y2: 148, type: 'valley' },
          { x1: 138, y1: 95, x2: 100, y2: 148, type: 'valley' },
        ],
        arrows: [
          { from: [34, 142], to: [94, 52], style: 'valley' },
          { from: [166, 142], to: [106, 52], style: 'valley' },
        ],
        animation: {
          axis: [62, 95, 100, 148],
          flapPoints: [[25, 148], [62, 95], [100, 148]],
          angleDeg: 175,
          underside: 'front',
        },
      },
      {
        id: 'bomb-4',
        title: 'Fold Side Points to Centerline',
        instruction:
          'Valley-fold the left and right outer corners of the diamond inward to meet at the vertical centerline. Flip and repeat on the back.',
        foldType: 'valley',
        tip: 'Now you have two small triangular pockets facing the open top points.',
        troubleSpot: 'Letting the back flaps shift out of alignment when flipping.',
        polygons: [
          { points: [[100, 42], [138, 95], [100, 148], [62, 95]], side: 'front' },
          { points: [[80, 68], [100, 95], [80, 122]], side: 'front', shade: 0.1 },
          { points: [[120, 68], [100, 95], [120, 122]], side: 'front', shade: 0.1 },
        ],
        creases: [
          { x1: 80, y1: 68, x2: 80, y2: 122, type: 'valley' },
          { x1: 120, y1: 68, x2: 120, y2: 122, type: 'valley' },
        ],
        arrows: [
          { from: [64, 95], to: [96, 95], style: 'valley' },
          { from: [136, 95], to: [104, 95], style: 'valley' },
        ],
      },
      {
        id: 'bomb-5',
        title: 'Tuck Top Flaps Deep into Pockets',
        instruction:
          'Fold the two loose top flaps downward and slide each triangular tip cleanly inside the small pocket right below it. Flip and lock the back two flaps too.',
        foldType: 'interlock',
        tip: 'Pre-crease the flap over the top edge of the pocket first so it slides in straight without crumpling.',
        troubleSpot: 'Shallow tucks pop open as soon as you blow air in—seat every tip all the way inside!',
        polygons: [
          { points: [[80, 68], [120, 68], [120, 122], [100, 148], [80, 122]], side: 'front' },
          { points: [[80, 68], [100, 95], [80, 122]], side: 'front', shade: 0.08, label: 'Pocket' },
          { points: [[120, 68], [100, 95], [120, 122]], side: 'front', shade: 0.08, label: 'Pocket' },
        ],
        creases: [
          { x1: 80, y1: 68, x2: 100, y2: 68, type: 'valley' },
          { x1: 100, y1: 68, x2: 120, y2: 68, type: 'valley' },
        ],
        arrows: [
          { from: [94, 46], to: [90, 92], style: 'interlock' },
          { from: [106, 46], to: [110, 92], style: 'interlock' },
        ],
      },
      {
        id: 'bomb-6',
        title: 'Blow Gently into Hole to Inflate',
        instruction:
          'Slightly separate the four side wings into a cross, locate the tiny open hole at the bottom tip, and blow one crisp puff of air inside to inflate the cube!',
        foldType: 'inflate',
        tip: 'Pinch the corners lightly afterward to sharpen the 3D cube edges.',
        troubleSpot: 'Blowing into the closed apex instead of the open hole at the opposite end.',
        polygons: [
          { points: [[64, 52], [136, 52], [148, 134], [52, 134]], side: 'front' },
          { points: [[64, 52], [136, 52], [100, 34]], side: 'front', shade: 0.14 },
          { points: [[52, 134], [100, 152], [148, 134]], side: 'front', shade: -0.14 },
        ],
        creases: [
          { x1: 100, y1: 34, x2: 100, y2: 152, type: 'existing' },
          { x1: 58, y1: 94, x2: 142, y2: 94, type: 'existing' },
        ],
        arrows: [
          { from: [100, 178], to: [100, 146], style: 'inflate' },
        ],
        annotations: [{ x: 100, y: 184, text: 'Blow Gently Here' }],
      },
    ],
    creasePattern: {
      format: '1:1 Square',
      gridDivisions: 4,
      lines: [
        { x1: 15, y1: 15, x2: 185, y2: 185, type: 'mountain' },
        { x1: 185, y1: 15, x2: 15, y2: 185, type: 'mountain' },
        { x1: 100, y1: 15, x2: 100, y2: 185, type: 'valley' },
        { x1: 15, y1: 100, x2: 185, y2: 100, type: 'valley' },
        { x1: 15, y1: 57.5, x2: 57.5, y2: 15, type: 'valley' },
        { x1: 142.5, y1: 15, x2: 185, y2: 57.5, type: 'valley' },
        { x1: 15, y1: 142.5, x2: 57.5, y2: 185, type: 'valley' },
        { x1: 185, y1: 142.5, x2: 142.5, y2: 185, type: 'valley' },
      ],
      annotations: [{ x: 100, y: 100, text: 'Inflation Port' }],
      notes: 'Waterbomb Base diagonals plus corner tuck folds lock all four faces into a sealed inflatable chamber.',
    },
  },
];
