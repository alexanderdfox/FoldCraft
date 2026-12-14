export type ModelCategory =
  | 'Kinetic & Mechanisms'
  | 'Animals'
  | 'Puzzles, Toys & Novelties'
  | 'Modular & Geometric';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type FoldType =
  | 'valley'
  | 'mountain'
  | 'unfold'
  | 'reverse'
  | 'squash'
  | 'petal'
  | 'inflate'
  | 'interlock'
  | 'flip'
  | 'mechanism';

export type Point2D = [number, number];

export interface PaperPolygon {
  /** Polygon vertices in normalized 0..200 canvas coordinates */
  points: Point2D[];
  /** Which face of the paper is visible in this facet */
  side: 'front' | 'back';
  /** Subtle shading adjustment (-0.25 to 0.25) for depth layering */
  shade?: number;
  /** Optional label drawn near polygon centroid */
  label?: string;
}

export interface CreaseLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  type: 'valley' | 'mountain' | 'unfold' | 'existing' | 'cut';
}

export interface FoldArrow {
  from: Point2D;
  to: Point2D;
  /** Optional quadratic bezier control point */
  curve?: Point2D;
  style: 'valley' | 'mountain' | 'unfold' | 'push' | 'inflate' | 'rotate' | 'interlock';
  /** Bidirectional arrow for pre-creasing or reciprocating motion */
  bidirectional?: boolean;
}

export interface StepAnnotation {
  x: number;
  y: number;
  text: string;
}

export interface FoldAnimation {
  /** Crease axis endpoints [x1, y1, x2, y2] */
  axis: [number, number, number, number];
  /** Polygon representing the moving flap before folding */
  flapPoints: Point2D[];
  /** Target fold angle in degrees (positive = valley toward viewer, negative = mountain away) */
  angleDeg: number;
  /** Face shown on the underside of the moving flap */
  underside?: 'front' | 'back';
}

export interface OrigamiStep {
  id: string;
  title: string;
  instruction: string;
  foldType: FoldType;
  /** Guidance on alignment and crisp creasing */
  tip: string;
  /** Common mistake to watch out for */
  troubleSpot: string;
  /** Paper state polygons at the start of / during this step */
  polygons: PaperPolygon[];
  /** Active and reference crease lines shown on this step */
  creases: CreaseLine[];
  /** Movement arrows */
  arrows: FoldArrow[];
  /** Optional callout labels */
  annotations?: StepAnnotation[];
  /** Optional 3D animated flap fold preview */
  animation?: FoldAnimation;
  /** Optional paper rotation in degrees for display */
  rotationDeg?: number;
  /** Whether the paper was flipped compared to previous step */
  isFlippedView?: boolean;
}

export interface CreasePattern {
  /** Aspect ratio / dimensions note (e.g. '1:1 Square', '1:2 Strip') */
  format: string;
  /** Optional grid divisions (e.g. 4, 8) */
  gridDivisions?: number;
  /** Boundary polygon if non-square */
  boundary?: Point2D[];
  lines: CreaseLine[];
  annotations?: StepAnnotation[];
  notes: string;
}

export interface PaperRecommendation {
  size: string;
  weight: string;
  type: string;
  colorTip?: string;
}

export interface OrigamiModel {
  id: string;
  title: string;
  subtitle: string;
  category: ModelCategory;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  paper: PaperRecommendation;
  /** Primary color of front side of paper */
  frontColor: string;
  /** Back/reverse color of paper */
  backColor: string;
  description: string;
  mechanismNote?: string;
  baseUsed?: string;
  steps: OrigamiStep[];
  creasePattern: CreasePattern;
  isCustom?: boolean;
}

export interface PracticeProgress {
  /** Map of modelId -> array of completed step IDs */
  completedSteps: Record<string, string[]>;
  /** Set/list of mastered model IDs */
  masteredModels: string[];
}
