import React, { useMemo, useState } from 'react';
import { DifficultyLevel, ModelCategory, OrigamiModel, PracticeProgress } from '../types/origami';
import { ModelPreviewThumb } from './ModelPreviewThumb';

interface LibraryViewProps {
  models: OrigamiModel[];
  progress: PracticeProgress;
  onSelectModel: (modelId: string) => void;
  onOpenGlossary: () => void;
  onOpenBuilder: () => void;
  onDeleteCustomModel: (modelId: string) => void;
}

const CATEGORIES: Array<'All' | ModelCategory> = [
  'All',
  'Kinetic & Mechanisms',
  'Animals',
  'Puzzles, Toys & Novelties',
  'Modular & Geometric',
];

export const LibraryView: React.FC<LibraryViewProps> = ({
  models,
  progress,
  onSelectModel,
  onOpenGlossary,
  onOpenBuilder,
  onDeleteCustomModel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ModelCategory>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'mastered' | 'unmastered'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return models.filter((m) => {
      if (selectedCategory !== 'All' && m.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'All' && m.difficulty !== selectedDifficulty) return false;
      const isMastered = progress.masteredModels.includes(m.id);
      if (masteryFilter === 'mastered' && !isMastered) return false;
      if (masteryFilter === 'unmastered' && isMastered) return false;
      if (q) {
        const haystack = `${m.title} ${m.subtitle} ${m.category} ${m.description} ${m.baseUsed ?? ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [models, selectedCategory, selectedDifficulty, masteryFilter, searchQuery, progress.masteredModels]);

  return (
    <div>
      {/* Calm Craft-Inspired Hero & Quick Legend */}
      <section className="library-hero">
        <div>
          <div className="hero-eyebrow">Interactive Paper Craft Studio</div>
          <h1 className="hero-title">Learn every crease with clarity, rhythm, and depth.</h1>
          <p className="hero-desc">
            Explore step-by-step folding diagrams, interactive 3D flap previews, crease patterns, and
            mechanical linkages—from beginner animals to kinetic pistons and modular kusudama.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => onSelectModel(models[0]?.id)}>
              Start Folding Now
            </button>
            <button type="button" className="btn" onClick={onOpenGlossary}>
              Symbols, Bases &amp; Paper Guide
            </button>
            <button type="button" className="btn" onClick={onOpenBuilder}>
              + Create / Import Fold
            </button>
          </div>
        </div>

        <aside className="hero-legend-card" aria-label="Quick crease symbol guide">
          <h2 className="hero-legend-title">Quick Crease Key</h2>
          <div className="legend-mini-list">
            <div className="legend-mini-row">
              <svg width="34" height="10" aria-hidden="true">
                <line x1="0" y1="5" x2="34" y2="5" stroke="#1d4ed8" strokeWidth="2.8" />
              </svg>
              <span>
                <strong>Valley Fold</strong> — fold forward toward you
              </span>
            </div>
            <div className="legend-mini-row">
              <svg width="34" height="10" aria-hidden="true">
                <line
                  x1="0"
                  y1="5"
                  x2="34"
                  y2="5"
                  stroke="#c2410c"
                  strokeWidth="2.8"
                  strokeDasharray="7 4"
                />
              </svg>
              <span>
                <strong>Mountain Fold</strong> — fold behind away from you
              </span>
            </div>
            <div className="legend-mini-row">
              <svg width="34" height="10" aria-hidden="true">
                <line
                  x1="0"
                  y1="5"
                  x2="34"
                  y2="5"
                  stroke="#0f766e"
                  strokeWidth="2.8"
                  strokeDasharray="2.5 4.5"
                />
              </svg>
              <span>
                <strong>Fold &amp; Unfold</strong> — pre-crease guide line
              </span>
            </div>
          </div>
        </aside>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-pills" role="tablist" aria-label="Model categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search models, bases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search origami models"
          />
          <select
            className="select-input"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as 'All' | DifficultyLevel)}
            aria-label="Filter by difficulty"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            className="select-input"
            value={masteryFilter}
            onChange={(e) => setMasteryFilter(e.target.value as 'all' | 'mastered' | 'unmastered')}
            aria-label="Filter by mastery status"
          >
            <option value="all">All Progress</option>
            <option value="mastered">Mastered Only</option>
            <option value="unmastered">Still Practicing</option>
          </select>
        </div>
      </div>

      {/* Model Grid */}
      {filteredModels.length === 0 ? (
        <div
          style={{
            background: 'var(--bg-paper)',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-md)',
            padding: 36,
            textAlign: 'center',
            color: 'var(--ink-secondary)',
          }}
        >
          <p style={{ margin: '0 0 12px', fontWeight: 600 }}>No models match your current filters.</p>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDifficulty('All');
              setMasteryFilter('all');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="model-grid">
          {filteredModels.map((model) => {
            const isMastered = progress.masteredModels.includes(model.id);
            const checkedCount = (progress.completedSteps[model.id] ?? []).length;
            const difficultyClass =
              model.difficulty === 'Beginner'
                ? 'badge-beginner'
                : model.difficulty === 'Intermediate'
                  ? 'badge-intermediate'
                  : 'badge-advanced';

            return (
              <article key={model.id} className="model-card">
                <div className="model-card-preview">
                  <ModelPreviewThumb model={model} />
                  <div className="model-card-badges">
                    <span className={`badge ${difficultyClass}`}>{model.difficulty}</span>
                    <span className="badge badge-category">{model.category}</span>
                    {isMastered && <span className="badge badge-mastered">✓ Mastered</span>}
                    {model.isCustom && <span className="badge badge-custom">Custom</span>}
                  </div>
                </div>

                <div className="model-card-body">
                  <h3 className="model-card-title">{model.title}</h3>
                  <p className="model-card-subtitle">{model.subtitle}</p>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                    {model.description}
                  </p>

                  <div className="model-meta-row">
                    <span>⏱ ~{model.estimatedMinutes} min</span>
                    <span>📄 {model.paper.size}</span>
                    <span>⚖️ {model.paper.weight}</span>
                  </div>
                </div>

                <div className="model-card-footer">
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                    {model.steps.length} steps
                    {checkedCount > 0 && !isMastered
                      ? ` · ${checkedCount}/${model.steps.length} done`
                      : ''}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {model.isCustom && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => onDeleteCustomModel(model.id)}
                        title="Delete custom model"
                      >
                        Delete
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onSelectModel(model.id)}
                    >
                      Open Studio →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
