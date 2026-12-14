import React, { useState } from 'react';
import {
  CreaseLine,
  DifficultyLevel,
  FoldArrow,
  FoldType,
  ModelCategory,
  OrigamiModel,
  OrigamiStep,
  PaperPolygon,
} from '../types/origami';

interface CustomModelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveModel: (model: OrigamiModel) => void;
  existingModelToExport?: OrigamiModel | null;
}

type ShapePreset = 'square' | 'diamond' | 'triangle' | 'half-rect' | 'kite';
type CreasePreset = 'horizontal-valley' | 'vertical-valley' | 'diagonal-valley' | 'mountain-center' | 'unfold-cross' | 'none';

const SHAPE_PRESETS: Record<ShapePreset, { label: string; polygons: PaperPolygon[] }> = {
  square: {
    label: 'Full Square (Front)',
    polygons: [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' }],
  },
  diamond: {
    label: 'Diamond Square (Back)',
    polygons: [{ points: [[100, 22], [178, 100], [100, 178], [22, 100]], side: 'back' }],
  },
  triangle: {
    label: 'Folded Triangle',
    polygons: [{ points: [[100, 32], [175, 152], [25, 152]], side: 'front' }],
  },
  'half-rect': {
    label: 'Half Rectangle',
    polygons: [{ points: [[25, 62], [175, 62], [175, 138], [25, 138]], side: 'front' }],
  },
  kite: {
    label: 'Kite Form',
    polygons: [{ points: [[100, 22], [150, 74], [100, 178], [50, 74]], side: 'front' }],
  },
};

const CREASE_PRESETS: Record<
  CreasePreset,
  { label: string; creases: CreaseLine[]; arrows: FoldArrow[] }
> = {
  'horizontal-valley': {
    label: 'Horizontal Valley Fold',
    creases: [{ x1: 25, y1: 100, x2: 175, y2: 100, type: 'valley' }],
    arrows: [{ from: [100, 165], to: [100, 35], style: 'valley' }],
  },
  'vertical-valley': {
    label: 'Vertical Valley Fold',
    creases: [{ x1: 100, y1: 25, x2: 100, y2: 175, type: 'valley' }],
    arrows: [{ from: [35, 100], to: [165, 100], style: 'valley' }],
  },
  'diagonal-valley': {
    label: 'Diagonal Valley Fold',
    creases: [{ x1: 25, y1: 175, x2: 175, y2: 25, type: 'valley' }],
    arrows: [{ from: [38, 38], to: [162, 162], style: 'valley' }],
  },
  'mountain-center': {
    label: 'Center Mountain Fold',
    creases: [{ x1: 100, y1: 25, x2: 100, y2: 175, type: 'mountain' }],
    arrows: [{ from: [155, 100], to: [45, 100], style: 'mountain' }],
  },
  'unfold-cross': {
    label: 'Pre-Crease Cross (Fold & Unfold)',
    creases: [
      { x1: 100, y1: 25, x2: 100, y2: 175, type: 'unfold' },
      { x1: 25, y1: 100, x2: 175, y2: 100, type: 'unfold' },
    ],
    arrows: [{ from: [35, 100], to: [165, 100], style: 'unfold', bidirectional: true }],
  },
  none: {
    label: 'No Crease Line (Final Pose)',
    creases: [],
    arrows: [],
  },
};

interface DraftStep {
  title: string;
  instruction: string;
  foldType: FoldType;
  tip: string;
  troubleSpot: string;
  shapePreset: ShapePreset;
  creasePreset: CreasePreset;
}

const DEFAULT_DRAFT_STEPS: DraftStep[] = [
  {
    title: 'Pre-Crease Center Lines',
    instruction: 'Start colored-side down and valley-fold in half both ways, then unfold.',
    foldType: 'unfold',
    tip: 'Align corners carefully before pressing the crease.',
    troubleSpot: 'Crooked pre-creases shift the whole boat symmetry.',
    shapePreset: 'diamond',
    creasePreset: 'unfold-cross',
  },
  {
    title: 'Fold in Half into Rectangle',
    instruction: 'Valley-fold the bottom edge up to meet the top edge cleanly.',
    foldType: 'valley',
    tip: 'Run your thumb from center outward to keep edges straight.',
    troubleSpot: 'Letting the paper slide while creasing.',
    shapePreset: 'square',
    creasePreset: 'horizontal-valley',
  },
  {
    title: 'Shape Final Form',
    instruction: 'Open the center pocket gently and press flat into your completed model.',
    foldType: 'squash',
    tip: 'Pinch outer points crisp so the model holds its silhouette.',
    troubleSpot: 'Pulling too sharply on the center seam.',
    shapePreset: 'triangle',
    creasePreset: 'none',
  },
];

const JSON_TEMPLATE: OrigamiModel = {
  id: 'custom-paper-boat',
  title: 'Classic Paper Boat',
  subtitle: 'Custom instructor-imported traditional sailboat',
  category: 'Puzzles, Toys & Novelties',
  difficulty: 'Beginner',
  estimatedMinutes: 5,
  paper: {
    size: '15 cm × 21 cm (A5 rectangle)',
    weight: '75 gsm kami or printer paper',
    type: 'Rectangular sheet',
  },
  frontColor: '#3b6ea5',
  backColor: '#faf7f0',
  description: 'A traditional floating paper boat folded from a 2:3 or A5 rectangular sheet.',
  baseUsed: 'Hat / Boat Squash Base',
  steps: [
    {
      id: 'boat-1',
      title: 'Fold Sheet in Half Top-to-Bottom',
      instruction: 'Place paper vertically and valley-fold the top edge down to the bottom edge.',
      foldType: 'valley',
      tip: 'Line up both bottom corners before pressing the top spine.',
      troubleSpot: 'Starting with a square makes the hull too shallow.',
      polygons: [{ points: [[35, 25], [165, 25], [165, 175], [35, 175]], side: 'front' }],
      creases: [{ x1: 35, y1: 100, x2: 165, y2: 100, type: 'valley' }],
      arrows: [{ from: [100, 32], to: [100, 165], style: 'valley' }],
      animation: {
        axis: [35, 100, 165, 100],
        flapPoints: [[35, 25], [165, 25], [165, 100], [35, 100]],
        angleDeg: 175,
        underside: 'back',
      },
    },
    {
      id: 'boat-2',
      title: 'Fold Top Corners to Centerline',
      instruction: 'Fold the upper-left and upper-right corners down to meet along the center vertical line, then fold up the bottom rim strips.',
      foldType: 'valley',
      tip: 'Tuck the corner overhangs neatly around the brim so the hat locks.',
      troubleSpot: 'Folding the closed edge instead of the open top edge.',
      polygons: [
        { points: [[100, 36], [165, 118], [35, 118]], side: 'front' },
        { points: [[35, 118], [165, 118], [165, 138], [35, 138]], side: 'back', shade: -0.04 },
      ],
      creases: [
        { x1: 35, y1: 118, x2: 165, y2: 118, type: 'valley' },
      ],
      arrows: [
        { from: [54, 52], to: [94, 88], style: 'valley' },
        { from: [146, 52], to: [106, 88], style: 'valley' },
      ],
    },
    {
      id: 'boat-3',
      title: 'Open, Squash & Pull Out Hull',
      instruction: 'Open the center hat pocket into a diamond, fold bottom tips up, open once more, and gently pull the two outer tips apart to reveal the boat!',
      foldType: 'squash',
      tip: 'Flatten the bottom crease slightly so the boat sits upright on water or a desk.',
      troubleSpot: 'Pulling too hard tears the central mast tip.',
      polygons: [
        { points: [[30, 118], [170, 118], [146, 154], [54, 154]], side: 'front' },
        { points: [[74, 118], [100, 58], [126, 118]], side: 'back', label: 'Sail' },
      ],
      creases: [{ x1: 74, y1: 118, x2: 126, y2: 118, type: 'existing' }],
      arrows: [
        { from: [74, 92], to: [38, 112], style: 'push' },
        { from: [126, 92], to: [162, 112], style: 'push' },
      ],
    },
  ],
  creasePattern: {
    format: 'A5 Rectangle',
    gridDivisions: 4,
    lines: [
      { x1: 15, y1: 100, x2: 185, y2: 100, type: 'valley' },
      { x1: 100, y1: 100, x2: 45, y2: 155, type: 'valley' },
      { x1: 100, y1: 100, x2: 155, y2: 155, type: 'valley' },
    ],
    notes: 'Classic hat-to-boat squash sequence.',
  },
};

export const CustomModelModal: React.FC<CustomModelModalProps> = ({
  isOpen,
  onClose,
  onSaveModel,
  existingModelToExport,
}) => {
  const [mode, setMode] = useState<'editor' | 'json'>('editor');

  // Visual Editor state
  const [title, setTitle] = useState('Custom Origami Model');
  const [subtitle, setSubtitle] = useState('Step-by-step practice sequence');
  const [category, setCategory] = useState<ModelCategory>('Animals');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Beginner');
  const [estimatedMinutes, setEstimatedMinutes] = useState(8);
  const [paperSize, setPaperSize] = useState('15 cm × 15 cm square');
  const [paperWeight, setPaperWeight] = useState('70 gsm kami');
  const [frontColor, setFrontColor] = useState('#3b7a8c');
  const [backColor, setBackColor] = useState('#faf6ee');
  const [description, setDescription] = useState(
    'Custom folding lesson created in FoldCraft Studio.'
  );
  const [steps, setSteps] = useState<DraftStep[]>(DEFAULT_DRAFT_STEPS);

  // JSON Editor state
  const [jsonText, setJsonText] = useState(() =>
    JSON.stringify(existingModelToExport ?? JSON_TEMPLATE, null, 2)
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddStep = () => {
    setSteps((prev) => [
      ...prev,
      {
        title: `Fold Step ${prev.length + 1}`,
        instruction: 'Describe the fold alignment and crease direction.',
        foldType: 'valley',
        tip: 'Keep edges aligned before sharpening the crease.',
        troubleSpot: 'Check paper orientation before folding.',
        shapePreset: 'square',
        creasePreset: 'diagonal-valley',
      },
    ]);
  };

  const handleUpdateStep = (idx: number, patch: Partial<DraftStep>) => {
    setSteps((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const handleRemoveStep = (idx: number) => {
    if (steps.length <= 1) return;
    setSteps((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveVisualEditor = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!title.trim()) {
      setErrorMsg('Please enter a model title.');
      return;
    }

    const id = `custom-${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString(36)}`;

    const builtSteps: OrigamiStep[] = steps.map((s, idx) => {
      const shape = SHAPE_PRESETS[s.shapePreset];
      const crease = CREASE_PRESETS[s.creasePreset];
      return {
        id: `${id}-step-${idx + 1}`,
        title: s.title.trim() || `Step ${idx + 1}`,
        instruction: s.instruction.trim() || 'Follow the crease indicator.',
        foldType: s.foldType,
        tip: s.tip.trim() || 'Crease crisply with a fingernail.',
        troubleSpot: s.troubleSpot.trim() || 'Double-check corner alignment.',
        polygons: shape.polygons,
        creases: crease.creases,
        arrows: crease.arrows,
      };
    });

    const newModel: OrigamiModel = {
      id,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Custom origami guide',
      category,
      difficulty,
      estimatedMinutes: Math.max(1, Number(estimatedMinutes) || 5),
      paper: {
        size: paperSize.trim() || '15 cm × 15 cm',
        weight: paperWeight.trim() || '70 gsm kami',
        type: 'Custom paper specification',
      },
      frontColor,
      backColor,
      description: description.trim() || 'Custom origami model.',
      steps: builtSteps,
      creasePattern: {
        format: paperSize,
        gridDivisions: 4,
        lines: builtSteps.flatMap((st) => st.creases).slice(0, 12),
        notes: 'Auto-generated crease pattern from custom step sequence.',
      },
      isCustom: true,
    };

    onSaveModel(newModel);
    onClose();
  };

  const handleImportJson = () => {
    setErrorMsg(null);
    try {
      const parsed = JSON.parse(jsonText) as Partial<OrigamiModel>;
      if (!parsed.title || !Array.isArray(parsed.steps) || parsed.steps.length === 0) {
        setErrorMsg('JSON must include a "title" and a non-empty "steps" array.');
        return;
      }

      const safeModel: OrigamiModel = {
        id: `custom-${Date.now().toString(36)}`,
        title: String(parsed.title),
        subtitle: String(parsed.subtitle ?? 'Imported origami model'),
        category: parsed.category ?? 'Puzzles, Toys & Novelties',
        difficulty: parsed.difficulty ?? 'Beginner',
        estimatedMinutes: Number(parsed.estimatedMinutes ?? 10),
        paper: parsed.paper ?? {
          size: '15 cm × 15 cm',
          weight: '70 gsm kami',
          type: 'Standard square kami',
        },
        frontColor: parsed.frontColor ?? '#3b6ea5',
        backColor: parsed.backColor ?? '#faf7f0',
        description: String(parsed.description ?? 'Imported from JSON.'),
        mechanismNote: parsed.mechanismNote,
        baseUsed: parsed.baseUsed,
        steps: parsed.steps.map((st, idx) => ({
          id: st.id ?? `imp-step-${idx + 1}`,
          title: st.title ?? `Step ${idx + 1}`,
          instruction: st.instruction ?? '',
          foldType: st.foldType ?? 'valley',
          tip: st.tip ?? 'Align edges before creasing.',
          troubleSpot: st.troubleSpot ?? 'Check paper orientation.',
          polygons:
            Array.isArray(st.polygons) && st.polygons.length > 0
              ? st.polygons
              : [{ points: [[25, 25], [175, 25], [175, 175], [25, 175]], side: 'front' }],
          creases: Array.isArray(st.creases) ? st.creases : [],
          arrows: Array.isArray(st.arrows) ? st.arrows : [],
          annotations: st.annotations,
          animation: st.animation,
        })),
        creasePattern: parsed.creasePattern ?? {
          format: '1:1 Square',
          gridDivisions: 4,
          lines: [],
          notes: 'Imported crease pattern.',
        },
        isCustom: true,
      };

      onSaveModel(safeModel);
      onClose();
    } catch (err) {
      setErrorMsg(`Invalid JSON: ${(err as Error).message}`);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="builder-title">
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="builder-title" className="modal-title">
              Create / Import a Fold
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
              Build a custom lesson visually or import a JSON model to test immediately in the Studio.
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <div className="modal-body">
          <div className="filter-pills" style={{ marginBottom: 16 }}>
            <button
              type="button"
              className={`filter-pill ${mode === 'editor' ? 'active' : ''}`}
              onClick={() => {
                setErrorMsg(null);
                setMode('editor');
              }}
            >
              Visual Step Editor
            </button>
            <button
              type="button"
              className={`filter-pill ${mode === 'json' ? 'active' : ''}`}
              onClick={() => {
                setErrorMsg(null);
                setMode('json');
              }}
            >
              JSON Import / Export
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              style={{
                background: '#fee2e2',
                color: '#991b1b',
                padding: '10px 14px',
                borderRadius: 8,
                marginBottom: 14,
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              {errorMsg}
            </div>
          )}

          {mode === 'editor' ? (
            <form id="custom-model-form" onSubmit={handleSaveVisualEditor}>
              <div className="form-grid" style={{ marginBottom: 18 }}>
                <div className="field-group">
                  <label className="field-label">Model Title</label>
                  <input
                    className="field-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Subtitle</label>
                  <input
                    className="field-input"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Category</label>
                  <select
                    className="field-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ModelCategory)}
                  >
                    <option value="Kinetic & Mechanisms">Kinetic &amp; Mechanisms</option>
                    <option value="Animals">Animals</option>
                    <option value="Puzzles, Toys & Novelties">Puzzles, Toys &amp; Novelties</option>
                    <option value="Modular & Geometric">Modular &amp; Geometric</option>
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label">Difficulty</label>
                  <select
                    className="field-select"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label">Paper Size</label>
                  <input
                    className="field-input"
                    value={paperSize}
                    onChange={(e) => setPaperSize(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Fold Time (minutes) &amp; Weight</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="number"
                      min={1}
                      max={120}
                      className="field-input"
                      style={{ width: 80 }}
                      value={estimatedMinutes}
                      onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                    />
                    <input
                      className="field-input"
                      style={{ flex: 1 }}
                      value={paperWeight}
                      onChange={(e) => setPaperWeight(e.target.value)}
                    />
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">Front / Back Paper Colors</label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input
                      type="color"
                      value={frontColor}
                      onChange={(e) => setFrontColor(e.target.value)}
                      aria-label="Front paper color"
                    />
                    <span style={{ fontSize: '0.8rem' }}>Front</span>
                    <input
                      type="color"
                      value={backColor}
                      onChange={(e) => setBackColor(e.target.value)}
                      aria-label="Back paper color"
                    />
                    <span style={{ fontSize: '0.8rem' }}>Back</span>
                  </div>
                </div>
                <div className="field-group full">
                  <label className="field-label">Description</label>
                  <textarea
                    className="field-textarea"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Steps ({steps.length})</h3>
                <button type="button" className="btn btn-sm" onClick={handleAddStep}>
                  + Add Step
                </button>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'var(--bg-mat)',
                      border: '1px solid var(--border-soft)',
                      borderRadius: 10,
                      padding: 14,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 10,
                      }}
                    >
                      <strong style={{ fontSize: '0.9rem' }}>Step {idx + 1}</strong>
                      <button
                        type="button"
                        className="btn btn-sm"
                        disabled={steps.length <= 1}
                        onClick={() => handleRemoveStep(idx)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="form-grid">
                      <div className="field-group">
                        <label className="field-label">Step Title</label>
                        <input
                          className="field-input"
                          value={step.title}
                          onChange={(e) => handleUpdateStep(idx, { title: e.target.value })}
                        />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Fold Type</label>
                        <select
                          className="field-select"
                          value={step.foldType}
                          onChange={(e) =>
                            handleUpdateStep(idx, { foldType: e.target.value as FoldType })
                          }
                        >
                          <option value="valley">Valley Fold</option>
                          <option value="mountain">Mountain Fold</option>
                          <option value="unfold">Fold &amp; Unfold</option>
                          <option value="squash">Squash Fold</option>
                          <option value="reverse">Reverse Fold</option>
                          <option value="interlock">Interlock</option>
                          <option value="inflate">Inflate</option>
                          <option value="mechanism">Mechanism</option>
                        </select>
                      </div>
                      <div className="field-group">
                        <label className="field-label">Diagram Paper Shape</label>
                        <select
                          className="field-select"
                          value={step.shapePreset}
                          onChange={(e) =>
                            handleUpdateStep(idx, {
                              shapePreset: e.target.value as ShapePreset,
                            })
                          }
                        >
                          {Object.entries(SHAPE_PRESETS).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field-group">
                        <label className="field-label">Crease &amp; Arrow Overlay</label>
                        <select
                          className="field-select"
                          value={step.creasePreset}
                          onChange={(e) =>
                            handleUpdateStep(idx, {
                              creasePreset: e.target.value as CreasePreset,
                            })
                          }
                        >
                          {Object.entries(CREASE_PRESETS).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field-group full">
                        <label className="field-label">Instruction</label>
                        <textarea
                          className="field-textarea"
                          value={step.instruction}
                          onChange={(e) => handleUpdateStep(idx, { instruction: e.target.value })}
                        />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Folding Tip</label>
                        <input
                          className="field-input"
                          value={step.tip}
                          onChange={(e) => handleUpdateStep(idx, { tip: e.target.value })}
                        />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Trouble Spot</label>
                        <input
                          className="field-input"
                          value={step.troubleSpot}
                          onChange={(e) => handleUpdateStep(idx, { troubleSpot: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </form>
          ) : (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setJsonText(JSON.stringify(JSON_TEMPLATE, null, 2))}
                >
                  Load Paper Boat Template
                </button>
                {existingModelToExport && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setJsonText(JSON.stringify(existingModelToExport, null, 2))}
                  >
                    Load Current Model ({existingModelToExport.title})
                  </button>
                )}
              </div>
              <textarea
                className="field-textarea mono-textarea"
                style={{ width: '100%' }}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                aria-label="Model JSON editor"
              />
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          {mode === 'editor' ? (
            <button type="submit" form="custom-model-form" className="btn btn-primary">
              Save &amp; Open in Studio
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleImportJson}>
              Import JSON &amp; Open in Studio
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
