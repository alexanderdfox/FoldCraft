import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FoldType, OrigamiModel, PracticeProgress } from '../types/origami';
import { FoldingCanvas } from './FoldingCanvas';

interface StudioViewProps {
  model: OrigamiModel;
  allModels: OrigamiModel[];
  progress: PracticeProgress;
  onBackToLibrary: () => void;
  onSwitchModel: (modelId: string) => void;
  onToggleStepComplete: (modelId: string, stepId: string, totalSteps: number) => void;
  onToggleMastered: (modelId: string) => void;
  onOpenGlossary: () => void;
  onOpenExportModal: (model: OrigamiModel) => void;
}

const FOLD_TYPE_LABEL: Record<FoldType, { label: string; className: string }> = {
  valley: { label: 'Valley Fold', className: 'fold-type-valley' },
  mountain: { label: 'Mountain Fold', className: 'fold-type-mountain' },
  unfold: { label: 'Pre-Crease (Fold & Unfold)', className: 'fold-type-unfold' },
  reverse: { label: 'Reverse Fold', className: 'fold-type-other' },
  squash: { label: 'Squash / Collapse', className: 'fold-type-other' },
  petal: { label: 'Petal Fold', className: 'fold-type-other' },
  inflate: { label: 'Inflate 3D', className: 'fold-type-valley' },
  interlock: { label: 'Tab-Pocket Interlock', className: 'fold-type-unfold' },
  flip: { label: 'Flip & Shape', className: 'fold-type-other' },
  mechanism: { label: 'Action / Mechanism Test', className: 'fold-type-valley' },
};

export const StudioView: React.FC<StudioViewProps> = ({
  model,
  allModels,
  progress,
  onBackToLibrary,
  onSwitchModel,
  onToggleStepComplete,
  onToggleMastered,
  onOpenGlossary,
  onOpenExportModal,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [showCreasePattern, setShowCreasePattern] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [foldProgress, setFoldProgress] = useState(0.25);
  const [foldSpeed, setFoldSpeed] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [practiceMode, setPracticeMode] = useState(true);

  const animFrameRef = useRef<number | null>(null);

  const currentStep = model.steps[stepIndex] ?? model.steps[0];
  const completedStepIds = progress.completedSteps[model.id] ?? [];
  const isMastered = progress.masteredModels.includes(model.id);

  // Reset step index and stage toggles cleanly when switching models
  useEffect(() => {
    setStepIndex(0);
    setIsFlipped(false);
    setShowCreasePattern(false);
    setFoldProgress(0.2);
    setIsAnimating(false);
  }, [model.id]);

  // Cancel any active animation frame on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const runAnimation = useCallback(() => {
    if (!currentStep?.animation) return;
    if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);

    setIsAnimating(true);
    const startTime = performance.now();
    const durationMs = 1150 / foldSpeed;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      // Smooth ease-in-out cubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setFoldProgress(eased);
      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        setIsAnimating(false);
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, [currentStep, foldSpeed]);

  const goToStep = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(model.steps.length - 1, nextIdx));
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      setIsAnimating(false);
      setStepIndex(clamped);
      setFoldProgress(0.2);
    },
    [model.steps.length]
  );

  // Left / Right keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('.modal-backdrop')) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToStep(stepIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToStep(stepIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepIndex, goToStep]);

  const foldMeta = FOLD_TYPE_LABEL[currentStep.foldType] ?? FOLD_TYPE_LABEL.valley;
  const isCurrentChecked = completedStepIds.includes(currentStep.id);

  return (
    <div>
      {/* Top Bar */}
      <div className="studio-topbar">
        <div className="studio-title-group">
          <button type="button" className="btn btn-sm" onClick={onBackToLibrary}>
            ← Library
          </button>
          <div>
            <h1 className="studio-heading">{model.title}</h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {model.category} · {model.difficulty} · ~{model.estimatedMinutes} min
              {model.baseUsed ? ` · ${model.baseUsed}` : ''}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <select
            className="select-input"
            value={model.id}
            onChange={(e) => onSwitchModel(e.target.value)}
            aria-label="Quick switch model"
          >
            {allModels.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title} ({m.difficulty})
              </option>
            ))}
          </select>
          <button type="button" className="btn btn-sm" onClick={onOpenGlossary}>
            Legend &amp; Glossary
          </button>
          <button type="button" className="btn btn-sm" onClick={() => onOpenExportModal(model)}>
            Export / Remix JSON
          </button>
        </div>
      </div>

      {/* Paper Preparation Banner */}
      <div
        style={{
          background: 'var(--bg-paper)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 16px',
          marginBottom: 18,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px 22px',
          fontSize: '0.84rem',
          alignItems: 'center',
        }}
      >
        <span>
          <strong>Recommended Paper:</strong> {model.paper.size} · {model.paper.weight} ({model.paper.type})
        </span>
        {model.paper.colorTip && (
          <span style={{ color: 'var(--ink-secondary)' }}>💡 {model.paper.colorTip}</span>
        )}
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="studio-layout">
        {/* Left: Interactive Folding Canvas + Clickable Progress Bar */}
        <div>
          <FoldingCanvas
            model={model}
            step={currentStep}
            stepIndex={stepIndex}
            viewMode={viewMode}
            showCreasePattern={showCreasePattern}
            isFlipped={isFlipped}
            foldProgress={foldProgress}
            onFoldProgressChange={(v) => {
              if (animFrameRef.current !== null) {
                cancelAnimationFrame(animFrameRef.current);
                animFrameRef.current = null;
                setIsAnimating(false);
              }
              setFoldProgress(v);
            }}
            onReplayAnimation={runAnimation}
            isAnimating={isAnimating}
            foldSpeed={foldSpeed}
            onFoldSpeedChange={setFoldSpeed}
            onToggleViewMode={setViewMode}
            onToggleFlipped={() => setIsFlipped((prev) => !prev)}
            onToggleCreasePattern={() => setShowCreasePattern((prev) => !prev)}
          />

          {/* Clickable Step Progress Bar */}
          <div className="canvas-panel step-progress-wrap">
            <div className="step-progress-header">
              <span>
                Step {stepIndex + 1} of {model.steps.length}
              </span>
              <span>
                {completedStepIds.length}/{model.steps.length} practiced
              </span>
            </div>
            <div
              className="step-progress-track"
              style={{ gridTemplateColumns: `repeat(${model.steps.length}, 1fr)` }}
              role="group"
              aria-label="Clickable step progress"
            >
              {model.steps.map((st, idx) => {
                const isDone = completedStepIds.includes(st.id);
                const isCurrent = idx === stepIndex;
                return (
                  <button
                    key={st.id}
                    type="button"
                    className={`step-dot-btn ${isCurrent ? 'current' : isDone ? 'done' : ''}`}
                    onClick={() => goToStep(idx)}
                    title={`Jump to Step ${idx + 1}: ${st.title}`}
                    aria-label={`Step ${idx + 1}: ${st.title}`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Step Instructions, Tips, Mechanism Notes & Practice Mode */}
        <div className="instruction-panel">
          <article className="step-card">
            <div className="step-kicker">
              <span className={`fold-type-pill ${foldMeta.className}`}>{foldMeta.label}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                Step {stepIndex + 1} / {model.steps.length}
              </span>
            </div>

            <h2 className="step-title">{currentStep.title}</h2>
            <p className="step-instruction">{currentStep.instruction}</p>

            <div className="callout-box callout-tip">
              <span className="callout-label" style={{ color: 'var(--unfold-color)' }}>
                Alignment &amp; Creasing Tip
              </span>
              {currentStep.tip}
            </div>

            <div className="callout-box callout-trouble">
              <span className="callout-label" style={{ color: 'var(--warn-color)' }}>
                Trouble Spot to Watch
              </span>
              {currentStep.troubleSpot}
            </div>

            {model.mechanismNote && (stepIndex === 0 || stepIndex === model.steps.length - 1) && (
              <div className="callout-box callout-mechanism">
                <span className="callout-label" style={{ color: 'var(--valley-color)' }}>
                  How the Mechanism Works
                </span>
                {model.mechanismNote}
              </div>
            )}

            {practiceMode && (
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: isCurrentChecked ? 'var(--mastered-soft)' : 'var(--bg-mat)',
                  border: `1px solid ${isCurrentChecked ? '#bbf7d0' : 'var(--border-soft)'}`,
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  marginTop: 8,
                }}
              >
                <input
                  type="checkbox"
                  checked={isCurrentChecked}
                  onChange={() =>
                    onToggleStepComplete(model.id, currentStep.id, model.steps.length)
                  }
                />
                <span>
                  {isCurrentChecked
                    ? 'Step completed on my desk!'
                    : 'Mark this step completed'}
                </span>
              </label>
            )}

            <div className="step-nav-row">
              <button
                type="button"
                className="btn"
                onClick={() => goToStep(stepIndex - 1)}
                disabled={stepIndex === 0}
              >
                ← Previous
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => goToStep(stepIndex + 1)}
                disabled={stepIndex === model.steps.length - 1}
              >
                Next Step →
              </button>
            </div>
            <div className="keyboard-hint">Tip: Use ← and → arrow keys to step through folds</div>
          </article>

          {/* Practice Mode Checklist & Mastery Card */}
          <section className="practice-card" aria-label="Practice Mode Checklist">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>Practice Mode Checklist</h3>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  {completedStepIds.length} of {model.steps.length} steps checked
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button
                  type="button"
                  className={`toggle-chip ${practiceMode ? 'active' : ''}`}
                  onClick={() => setPracticeMode((p) => !p)}
                >
                  {practiceMode ? 'Checklist On' : 'Checklist Off'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${isMastered ? '' : 'btn-primary'}`}
                  onClick={() => onToggleMastered(model.id)}
                >
                  {isMastered ? '✓ Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </div>

            {practiceMode && (
              <ul className="practice-list">
                {model.steps.map((st, idx) => {
                  const checked = completedStepIds.includes(st.id);
                  const active = idx === stepIndex;
                  return (
                    <li
                      key={st.id}
                      className={`practice-item ${active ? 'active-step' : ''} ${
                        checked ? 'checked' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        aria-label={`Complete step ${idx + 1}: ${st.title}`}
                        onChange={() =>
                          onToggleStepComplete(model.id, st.id, model.steps.length)
                        }
                      />
                      <button
                        type="button"
                        className="practice-step-link"
                        onClick={() => goToStep(idx)}
                      >
                        <span style={{ color: 'var(--ink-muted)', marginRight: 6 }}>
                          {idx + 1}.
                        </span>
                        {st.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
