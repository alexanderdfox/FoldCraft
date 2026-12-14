export interface SymbolGlossaryItem {
  id: string;
  name: string;
  lineStyle: 'valley' | 'mountain' | 'unfold' | 'flip' | 'rotate' | 'reverse' | 'inflate' | 'interlock';
  summary: string;
  howToRead: string;
}

export interface BaseGlossaryItem {
  id: string;
  name: string;
  usedIn: string;
  description: string;
  keyCreases: string;
}

export interface PaperGuideItem {
  name: string;
  size: string;
  weight: string;
  bestFor: string;
  notes: string;
}

export const SYMBOL_GLOSSARY: SymbolGlossaryItem[] = [
  {
    id: 'valley',
    name: 'Valley Fold',
    lineStyle: 'valley',
    summary: 'Fold the paper forward toward you so the crease forms a V-shaped trough.',
    howToRead: 'Solid cobalt line with a curved arrow pointing toward the destination edge.'
  },
  {
    id: 'mountain',
    name: 'Mountain Fold',
    lineStyle: 'mountain',
    summary: 'Fold the paper behind/away from you so the crease forms a peaked ridge.',
    howToRead: 'Dashed terracotta line with an arrow wrapping behind the paper.'
  },
  {
    id: 'unfold',
    name: 'Fold & Unfold (Pre-crease)',
    lineStyle: 'unfold',
    summary: 'Make a sharp crease along the line, then open the paper flat to leave a guide.',
    howToRead: 'Dotted teal line with a double-headed arrow.'
  },
  {
    id: 'flip',
    name: 'Flip Paper Over',
    lineStyle: 'flip',
    summary: 'Turn the entire model over horizontally or vertically to work on the reverse side.',
    howToRead: 'Looped turnover arrow; canvas flips between front color and white/craft back.'
  },
  {
    id: 'reverse',
    name: 'Inside / Outside Reverse Fold',
    lineStyle: 'reverse',
    summary: 'Open a folded corner slightly and invert the tip inward (or wrap outward) along existing creases.',
    howToRead: 'Common for crane necks, beaks, tails, and fox heads.'
  },
  {
    id: 'inflate',
    name: 'Inflate / Open 3D Form',
    lineStyle: 'inflate',
    summary: 'Blow gently into a small opening or gently spread layers to pop a flat form into 3D.',
    howToRead: 'Radiating teal/blue arrows near the inflation aperture.'
  },
  {
    id: 'interlock',
    name: 'Tab-into-Pocket Interlock',
    lineStyle: 'interlock',
    summary: 'Slide a triangular locking tab deep into an adjacent unit’s pocket so friction holds the joint.',
    howToRead: 'Straight insertion arrow pointing into a shaded pocket flap.'
  }
];

export const BASE_GLOSSARY: BaseGlossaryItem[] = [
  {
    id: 'preliminary',
    name: 'Preliminary Base (Square Base)',
    usedIn: 'Classic Crane, Jumping Frog variants, Flowers',
    description:
      'A compact 4-flap square formed by folding both orthogonals as mountain folds and both diagonals as valley folds (or vice versa) and collapsing inward.',
    keyCreases: '2 orthogonal + 2 diagonal creases meeting at center.'
  },
  {
    id: 'waterbomb',
    name: 'Waterbomb Base (Balloon Base)',
    usedIn: 'Inflatable Waterbomb Cube, Sitting Penguin, Action Stars',
    description:
      'The inverse of the Preliminary Base: a triangular 4-flap pyramid formed when diagonals are mountain folds and orthogonals are valley folds.',
    keyCreases: '2 diagonal mountain + 2 orthogonal valley creases.'
  },
  {
    id: 'bird',
    name: 'Bird Base',
    usedIn: 'Classic Crane, Flapping Bird, Dragons',
    description:
      'Built from a Preliminary Base plus two petal folds (front and back), producing four long slender points for wings, neck, and tail.',
    keyCreases: 'Preliminary Base + kite pre-creases + petal folds.'
  },
  {
    id: 'blintz',
    name: 'Blintz Base',
    usedIn: 'Fortune Teller / Chatterbox, Picture Frames, Modular Envelopes',
    description:
      'All four corners of a square are valley-folded directly to the exact center point, creating a smaller rotated square with four central flaps.',
    keyCreases: '4 corner-to-center valley folds.'
  }
];

export const PAPER_GUIDE: PaperGuideItem[] = [
  {
    name: 'Standard Kami',
    size: '15 cm × 15 cm (6 in)',
    weight: '60–75 gsm',
    bestFor: 'Cranes, Frogs, Chatterbox, Waterbomb, Beginner–Intermediate models',
    notes: 'Color on one side, crisp white on the back—ideal for learning front/back orientation.'
  },
  {
    name: 'Duo-Color Kami / Tant',
    size: '7.5 cm – 15 cm square',
    weight: '75–85 gsm',
    bestFor: 'Sonobe Kusudama, Fox, Penguin, Geometric Modulars',
    notes: 'Slightly toothier fiber locks modular tabs tightly without slipping.'
  },
  {
    name: 'Light Cardstock / Bristol',
    size: '15 cm – 21 cm (or A4 strips)',
    weight: '120–160 gsm',
    bestFor: 'Sliding Piston, Telescoping Accordion, Kinetic Linkages',
    notes: 'Score creases lightly with a bone folder or blunt ruler edge before folding so hinges stay straight and rigid.'
  },
  {
    name: 'Woven Paper Strips',
    size: '2 cm × 30 cm strips (×2–4)',
    weight: '80–110 gsm',
    bestFor: 'Chinese Finger Trap, Woven Stars',
    notes: 'Cut clean, uniform strips; slight paper grain flexibility lets helices expand and tighten smoothly.'
  }
];
