import React, { useMemo, useRef, useState } from 'react';
import {
  CreaseLine,
  FoldAnimation,
  FoldArrow,
  OrigamiModel,
  OrigamiStep,
  Point2D,
} from '../types/origami';
import { adjustShade, polygonCentroid } from '../utils/color';

interface FoldingCanvasProps {
  model: OrigamiModel;
  step: OrigamiStep;
  stepIndex: number;
  viewMode: '2d' | '3d';
  showCreasePattern: boolean;
  isFlipped: boolean;
  foldProgress: number; // 0 to 1
  onFoldProgressChange: (val: number) => void;
  onReplayAnimation: () => void;
  isAnimating: boolean;
  foldSpeed: number;
  onFoldSpeedChange: (speed: number) => void;
  onToggleViewMode: (mode: '2d' | '3d') => void;
  onToggleFlipped: () => void;
  onToggleCreasePattern: () => void;
}

const CREASE_STYLE: Record<
  CreaseLine['type'],
  { stroke: string; dash?: string; width: number }
> = {
  valley: { stroke: '#1d4ed8', width: 2.5 }, // Solid cobalt
  mountain: { stroke: '#c2410c', dash: '8 5', width: 2.5 }, // Dashed terracotta
  unfold: { stroke: '#0f766e', dash: '2.5 4.5', width: 2.5 }, // Dotted teal
  existing: { stroke: '#948d82', width: 1.1 }, // Subtle existing crease
  cut: { stroke: '#be123c', dash: '10 3 2 3', width: 2 },
};

const ARROW_COLOR: Record<FoldArrow['style'], string> = {
  valley: '#1d4ed8',
  mountain: '#c2410c',
  unfold: '#0f766e',
  push: '#4338ca',
  inflate: '#0284c7',
  rotate: '#6d28d9',
  interlock: '#15803d',
};

/**
 * Projects a rotating flap around an arbitrary 2D crease axis in 3D space
 * so learners see real spatial folding depth as foldProgress goes 0 -> 1.
 */
function projectAnimatedFlap(
  anim: FoldAnimation,
  progress: number,
  perspectiveStrength: number
): { points: Point2D[]; flippedOver: boolean; shadeDelta: number } {
  const [x1, y1, x2, y2] = anim.axis;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;

  const theta = ((anim.angleDeg * progress) * Math.PI) / 180;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const focal = 480;
  let avgZ = 0;

  const projected: Point2D[] = anim.flapPoints.map(([px, py]) => {
    const rx = px - x1;
    const ry = py - y1;
    const dot = rx * ux + ry * uy;
    const parX = dot * ux;
    const parY = dot * uy;
    const perpX = rx - parX;
    const perpY = ry - parY;

    // Cross product z-component gives signed distance from axis
    const crossZ = ux * perpY - uy * perpX;

    const rotX = x1 + parX + perpX * cosT;
    const rotY = y1 + parY + perpY * cosT;
    const z = crossZ * sinT;
    avgZ += z;

    const scale =
      perspectiveStrength > 0 ? focal / Math.max(120, focal - z * perspectiveStrength) : 1;
    const cx = 100 + (rotX - 100) * scale;
    const cy = 100 + (rotY - 100) * scale;
    return [cx, cy];
  });

  avgZ /= Math.max(1, anim.flapPoints.length);
  const flippedOver = Math.abs(theta) > Math.PI / 2;
  const shadeDelta = Math.max(-0.18, Math.min(0.16, (avgZ / 140) * 0.14));

  return { points: projected, flippedOver, shadeDelta };
}

function buildArrowPath(arrow: FoldArrow): string {
  const [fx, fy] = arrow.from;
  const [tx, ty] = arrow.to;
  if (arrow.curve) {
    return `M ${fx} ${fy} Q ${arrow.curve[0]} ${arrow.curve[1]} ${tx} ${ty}`;
  }
  // Default subtle arc for fold arrows
  const mx = (fx + tx) / 2;
  const my = (fy + ty) / 2;
  const dx = tx - fx;
  const dy = ty - fy;
  const dist = Math.hypot(dx, dy) || 1;
  const offset = arrow.style === 'push' || arrow.style === 'interlock' ? 0 : Math.min(18, dist * 0.18);
  const cx = mx - (dy / dist) * offset;
  const cy = my + (dx / dist) * offset;
  return `M ${fx} ${fy} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${tx} ${ty}`;
}

export const FoldingCanvas: React.FC<FoldingCanvasProps> = ({
  model,
  step,
  stepIndex,
  viewMode,
  showCreasePattern,
  isFlipped,
  foldProgress,
  onFoldProgressChange,
  onReplayAnimation,
  isAnimating,
  foldSpeed,
  onFoldSpeedChange,
  onToggleViewMode,
  onToggleFlipped,
  onToggleCreasePattern,
}) => {
  // Interactive 3D tilt angle when in 3D Spatial View
  const [tilt, setTilt] = useState({ rx: 22, ry: -16 });
  const dragRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);

  const animatedFlap = useMemo(() => {
    if (!step.animation || foldProgress <= 0.005) return null;
    return projectAnimatedFlap(step.animation, foldProgress, viewMode === '3d' ? 1.0 : 0.45);
  }, [step.animation, foldProgress, viewMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== '3d' || showCreasePattern) return;
    dragRef.current = { x: e.clientX, y: e.clientY, rx: tilt.rx, ry: tilt.ry };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setTilt({
      rx: Math.max(-45, Math.min(55, dragRef.current.rx - dy * 0.35)),
      ry: Math.max(-55, Math.min(55, dragRef.current.ry + dx * 0.35)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const resolveFaceColor = (side: 'front' | 'back', shade = 0) => {
    const effectiveSide = isFlipped ? (side === 'front' ? 'back' : 'front') : side;
    const base = effectiveSide === 'front' ? model.frontColor : model.backColor;
    return adjustShade(base, shade);
  };

  const stageTransform =
    viewMode === '3d' && !showCreasePattern
      ? `perspective(820px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      : 'none';

  const paperRotation = step.rotationDeg ?? 0;

  return (
    <section className="canvas-panel" aria-label="Interactive Folding Studio Canvas">
      {/* Top Toolbar */}
      <div className="canvas-toolbar">
        <div className="toolbar-group">
          <button
            type="button"
            className={`toggle-chip ${viewMode === '2d' && !showCreasePattern ? 'active' : ''}`}
            onClick={() => {
              if (showCreasePattern) onToggleCreasePattern();
              onToggleViewMode('2d');
            }}
          >
            2D Diagram
          </button>
          <button
            type="button"
            className={`toggle-chip ${viewMode === '3d' && !showCreasePattern ? 'active' : ''}`}
            onClick={() => {
              if (showCreasePattern) onToggleCreasePattern();
              onToggleViewMode('3d');
            }}
          >
            3D Spatial View
          </button>
          <button
            type="button"
            className={`toggle-chip ${showCreasePattern ? 'active' : ''}`}
            onClick={onToggleCreasePattern}
            title="Inspect full unfolded crease pattern"
          >
            Crease Pattern (CP)
          </button>
        </div>

        <div className="toolbar-group">
          <button
            type="button"
            className={`toggle-chip ${isFlipped ? 'active' : ''}`}
            onClick={onToggleFlipped}
            disabled={showCreasePattern}
            title="Flip paper to inspect the opposite face"
          >
            ↻ Flip Paper {isFlipped ? '(Back)' : '(Front)'}
          </button>
          {viewMode === '3d' && !showCreasePattern && (
            <button
              type="button"
              className="toggle-chip"
              onClick={() => setTilt({ rx: 22, ry: -16 })}
              title="Reset 3D angle"
            >
              Reset Angle
            </button>
          )}
        </div>
      </div>

      {/* Main Visual Stage */}
      <div
        className="folding-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ cursor: viewMode === '3d' && !showCreasePattern ? 'grab' : 'default' }}
      >
        <div className="stage-badge-row">
          <span className="stage-pill">
            {showCreasePattern
              ? `Crease Pattern · ${model.creasePattern.format}`
              : `Step ${stepIndex + 1} of ${model.steps.length} · ${
                  isFlipped ? 'Reverse Side View' : 'Primary View'
                }`}
          </span>
          {viewMode === '3d' && !showCreasePattern && (
            <span className="stage-pill">Drag canvas to orbit 3D angle</span>
          )}
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 420,
            transition: dragRef.current ? 'none' : 'transform 0.35s ease',
            transform: stageTransform,
            transformStyle: 'preserve-3d',
          }}
        >
          {showCreasePattern ? (
            <svg
              viewBox="-16 -16 232 232"
              width="100%"
              role="img"
              aria-label={`Crease pattern for ${model.title}`}
              style={{
                filter: 'drop-shadow(0 8px 18px rgba(28, 27, 24, 0.12))',
              }}
            >
              {/* CP Base Paper */}
              <polygon
                points={
                  model.creasePattern.boundary
                    ? model.creasePattern.boundary.map((p) => p.join(',')).join(' ')
                    : '15,15 185,15 185,185 15,185'
                }
                fill="#fffdf8"
                stroke="#2c2924"
                strokeWidth={2}
              />

              {/* Optional Grid */}
              {model.creasePattern.gridDivisions &&
                Array.from({ length: model.creasePattern.gridDivisions - 1 }).map((_, idx) => {
                  const pos =
                    15 + ((idx + 1) * 170) / (model.creasePattern.gridDivisions || 4);
                  return (
                    <g key={`grid-${idx}`} opacity={0.22}>
                      <line x1={pos} y1={15} x2={pos} y2={185} stroke="#7d776e" strokeWidth={0.8} />
                      <line x1={15} y1={pos} x2={185} y2={pos} stroke="#7d776e" strokeWidth={0.8} />
                    </g>
                  );
                })}

              {/* CP Lines */}
              {model.creasePattern.lines.map((line, i) => {
                const style = CREASE_STYLE[line.type];
                return (
                  <line
                    key={`cp-line-${i}`}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke={style.stroke}
                    strokeWidth={style.width}
                    strokeDasharray={style.dash}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* CP Annotations */}
              {model.creasePattern.annotations?.map((note, idx) => (
                <g key={`cp-note-${idx}`} transform={`translate(${note.x}, ${note.y})`}>
                  <rect
                    x={-26}
                    y={-10}
                    width={52}
                    height={18}
                    rx={9}
                    fill="rgba(255,253,249,0.92)"
                    stroke="#c9c0b2"
                    strokeWidth={1}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={8.5}
                    fontWeight={700}
                    fill="#1c1b18"
                  >
                    {note.text}
                  </text>
                </g>
              ))}
            </svg>
          ) : (
            <svg
              viewBox="-15 -15 230 230"
              width="100%"
              role="img"
              aria-label={`Diagram for step ${stepIndex + 1}: ${step.title}`}
              style={{
                filter: 'drop-shadow(0 10px 22px rgba(28, 27, 24, 0.14))',
              }}
            >
              <defs>
                {Object.entries(ARROW_COLOR).map(([key, color]) => (
                  <marker
                    key={key}
                    id={`arrow-${key}`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={color} />
                  </marker>
                ))}
              </defs>

              <g
                transform={`translate(100,100) scale(${isFlipped ? -1 : 1}, 1) rotate(${paperRotation}) translate(-100,-100)`}
              >
                {/* Base Paper Facets */}
                {step.polygons.map((poly, idx) => {
                  const pts = poly.points.map((p) => p.join(',')).join(' ');
                  const [cx, cy] = polygonCentroid(poly.points);
                  return (
                    <g key={`poly-${idx}`}>
                      <polygon
                        points={pts}
                        fill={resolveFaceColor(poly.side, poly.shade ?? 0)}
                        stroke="#2c2924"
                        strokeWidth={1.6}
                        strokeLinejoin="round"
                      />
                      {poly.label && (
                        <text
                          x={cx}
                          y={cy}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={8.5}
                          fontWeight={700}
                          fill="#1c1b18"
                          transform={isFlipped ? `translate(${cx * 2},0) scale(-1,1)` : undefined}
                        >
                          {poly.label}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Active & Reference Creases */}
                {step.creases.map((crease, idx) => {
                  const style = CREASE_STYLE[crease.type];
                  return (
                    <line
                      key={`crease-${idx}`}
                      x1={crease.x1}
                      y1={crease.y1}
                      x2={crease.x2}
                      y2={crease.y2}
                      stroke={style.stroke}
                      strokeWidth={style.width}
                      strokeDasharray={style.dash}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Live 3D Animated Moving Flap */}
                {animatedFlap && step.animation && (
                  <polygon
                    points={animatedFlap.points.map((p) => p.join(',')).join(' ')}
                    fill={resolveFaceColor(
                      animatedFlap.flippedOver
                        ? step.animation.underside ?? 'back'
                        : step.animation.underside === 'back'
                          ? 'front'
                          : 'back',
                      animatedFlap.shadeDelta
                    )}
                    fillOpacity={0.94}
                    stroke="#1c1b18"
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                )}

                {/* Directional Movement Arrows */}
                {step.arrows.map((arrow, idx) => {
                  const color = ARROW_COLOR[arrow.style];
                  const d = buildArrowPath(arrow);
                  return (
                    <path
                      key={`arrow-${idx}`}
                      d={d}
                      fill="none"
                      stroke={color}
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      markerEnd={`url(#arrow-${arrow.style})`}
                      markerStart={arrow.bidirectional ? `url(#arrow-${arrow.style})` : undefined}
                      opacity={foldProgress > 0.85 && step.animation ? 0.35 : 0.95}
                    />
                  );
                })}

                {/* Step Callout Annotations */}
                {step.annotations?.map((note, idx) => (
                  <g
                    key={`note-${idx}`}
                    transform={`translate(${note.x}, ${note.y}) scale(${isFlipped ? -1 : 1}, 1)`}
                  >
                    <rect
                      x={-note.text.length * 3.1 - 6}
                      y={-9}
                      width={note.text.length * 6.2 + 12}
                      height={18}
                      rx={9}
                      fill="rgba(255, 253, 249, 0.94)"
                      stroke="#2c4a6e"
                      strokeWidth={1}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={8.5}
                      fontWeight={700}
                      fill="#1c1b18"
                    >
                      {note.text}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          )}
        </div>

        {showCreasePattern && (
          <p
            style={{
              margin: '10px 0 0',
              fontSize: '0.82rem',
              color: 'var(--ink-secondary)',
              textAlign: 'center',
              maxWidth: '58ch',
            }}
          >
            {model.creasePattern.notes}
          </p>
        )}
      </div>

      {/* Animation Replay + Fold Scrubber + Speed Controls */}
      {!showCreasePattern && (
        <div className="stage-controls-bar">
          <div className="toolbar-group">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onReplayAnimation}
              disabled={!step.animation}
              title={
                step.animation
                  ? 'Replay animated 3D fold motion'
                  : 'Static diagram step — use Flip or 3D angle to inspect'
              }
            >
              {isAnimating ? 'Folding…' : '▶ Replay Fold'}
            </button>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>Speed:</span>
              <select
                className="select-input"
                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                value={foldSpeed}
                onChange={(e) => onFoldSpeedChange(Number(e.target.value))}
                aria-label="Fold animation speed"
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={1.5}>1.5×</option>
                <option value={2}>2×</option>
              </select>
            </label>
          </div>

          <div className="fold-scrubber">
            <label
              htmlFor="fold-progress-range"
              style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-secondary)' }}
            >
              Fold Depth
            </label>
            <input
              id="fold-progress-range"
              type="range"
              min={0}
              max={100}
              value={Math.round(foldProgress * 100)}
              disabled={!step.animation}
              onChange={(e) => onFoldProgressChange(Number(e.target.value) / 100)}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                minWidth: 54,
                textAlign: 'right',
                color: step.animation ? 'var(--ink-primary)' : 'var(--ink-muted)',
              }}
            >
              {step.animation ? `${Math.round(foldProgress * 100)}%` : 'Static'}
            </span>
          </div>
        </div>
      )}

      {/* Compact Always-Visible Crease Legend */}
      <div className="stage-legend-bar" aria-label="Crease line legend">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg width="26" height="8" aria-hidden="true">
            <line x1="0" y1="4" x2="26" y2="4" stroke="#1d4ed8" strokeWidth="2.5" />
          </svg>
          <strong>Valley</strong> (solid)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg width="26" height="8" aria-hidden="true">
            <line
              x1="0"
              y1="4"
              x2="26"
              y2="4"
              stroke="#c2410c"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          </svg>
          <strong>Mountain</strong> (dashed)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg width="26" height="8" aria-hidden="true">
            <line
              x1="0"
              y1="4"
              x2="26"
              y2="4"
              stroke="#0f766e"
              strokeWidth="2.5"
              strokeDasharray="2 4"
            />
          </svg>
          <strong>Fold &amp; Unfold</strong> (dotted)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              background: model.frontColor,
              border: '1px solid #2c2924',
              display: 'inline-block',
            }}
          />
          Front
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              background: model.backColor,
              border: '1px solid #2c2924',
              display: 'inline-block',
            }}
          />
          Back
        </span>
      </div>
    </section>
  );
};
