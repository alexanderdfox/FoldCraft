import React, { useState } from 'react';
import { BASE_GLOSSARY, PAPER_GUIDE, SYMBOL_GLOSSARY, SymbolGlossaryItem } from '../data/glossary';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SymbolMiniDiagram: React.FC<{ styleType: SymbolGlossaryItem['lineStyle'] }> = ({
  styleType,
}) => {
  return (
    <svg width="76" height="54" viewBox="0 0 76 54" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect x="6" y="6" width="64" height="42" rx="4" fill="#fffdf9" stroke="#c9c0b2" strokeWidth="1.2" />
      {styleType === 'valley' && (
        <>
          <line x1="12" y1="27" x2="64" y2="27" stroke="#1d4ed8" strokeWidth="2.5" />
          <path d="M 38 42 Q 48 28 38 14" fill="none" stroke="#1d4ed8" strokeWidth="1.8" />
          <polygon points="38,11 34,18 42,18" fill="#1d4ed8" />
        </>
      )}
      {styleType === 'mountain' && (
        <>
          <line x1="12" y1="27" x2="64" y2="27" stroke="#c2410c" strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M 38 14 Q 50 27 38 40" fill="none" stroke="#c2410c" strokeWidth="1.8" />
          <polygon points="38,43 34,36 42,36" fill="#c2410c" />
        </>
      )}
      {styleType === 'unfold' && (
        <>
          <line x1="12" y1="27" x2="64" y2="27" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="2.5 4" />
          <line x1="38" y1="14" x2="38" y2="40" stroke="#0f766e" strokeWidth="1.8" />
          <polygon points="38,10 34,16 42,16" fill="#0f766e" />
          <polygon points="38,44 34,38 42,38" fill="#0f766e" />
        </>
      )}
      {styleType === 'flip' && (
        <>
          <path d="M 20 32 C 20 14, 56 14, 56 32" fill="none" stroke="#6d28d9" strokeWidth="2" />
          <polygon points="56,35 51,28 60,28" fill="#6d28d9" />
          <ellipse cx="38" cy="36" rx="12" ry="4" fill="none" stroke="#7d776e" strokeWidth="1.2" strokeDasharray="3 2" />
        </>
      )}
      {styleType === 'reverse' && (
        <>
          <polygon points="18,40 38,14 58,40" fill="#eee9de" stroke="#2c2924" strokeWidth="1.3" />
          <line x1="38" y1="14" x2="38" y2="40" stroke="#c2410c" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M 46 22 L 32 32" stroke="#1d4ed8" strokeWidth="2" />
          <polygon points="29,34 36,33 32,27" fill="#1d4ed8" />
        </>
      )}
      {styleType === 'inflate' && (
        <>
          <circle cx="38" cy="24" r="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="38" y1="45" x2="38" y2="30" stroke="#0284c7" strokeWidth="2" />
          <polygon points="38,27 34,33 42,33" fill="#0284c7" />
        </>
      )}
      {styleType === 'interlock' && (
        <>
          <rect x="14" y="16" width="20" height="22" fill="#dcfce7" stroke="#15803d" strokeWidth="1.3" />
          <polygon points="62,27 42,18 42,36" fill="#bbf7d0" stroke="#15803d" strokeWidth="1.3" />
          <line x1="50" y1="27" x2="26" y2="27" stroke="#15803d" strokeWidth="2" />
          <polygon points="22,27 29,23 29,31" fill="#15803d" />
        </>
      )}
    </svg>
  );
};

const BaseMiniDiagram: React.FC<{ baseId: string }> = ({ baseId }) => {
  return (
    <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
      <rect x="8" y="8" width="70" height="70" fill="#fffdf9" stroke="#2c2924" strokeWidth="1.5" />
      {baseId === 'preliminary' && (
        <>
          <line x1="8" y1="8" x2="78" y2="78" stroke="#1d4ed8" strokeWidth="1.8" />
          <line x1="78" y1="8" x2="8" y2="78" stroke="#1d4ed8" strokeWidth="1.8" />
          <line x1="43" y1="8" x2="43" y2="78" stroke="#c2410c" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="8" y1="43" x2="78" y2="43" stroke="#c2410c" strokeWidth="1.8" strokeDasharray="4 3" />
        </>
      )}
      {baseId === 'waterbomb' && (
        <>
          <line x1="8" y1="8" x2="78" y2="78" stroke="#c2410c" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="78" y1="8" x2="8" y2="78" stroke="#c2410c" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="43" y1="8" x2="43" y2="78" stroke="#1d4ed8" strokeWidth="1.8" />
          <line x1="8" y1="43" x2="78" y2="43" stroke="#1d4ed8" strokeWidth="1.8" />
        </>
      )}
      {baseId === 'bird' && (
        <>
          <line x1="8" y1="8" x2="78" y2="78" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="78" y1="8" x2="8" y2="78" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="8" y1="8" x2="43" y2="25" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="8" y1="8" x2="25" y2="43" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="78" y1="78" x2="43" y2="61" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="78" y1="78" x2="61" y2="43" stroke="#1d4ed8" strokeWidth="1.5" />
          <line x1="43" y1="25" x2="25" y2="43" stroke="#c2410c" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="61" y1="43" x2="43" y2="61" stroke="#c2410c" strokeWidth="1.5" strokeDasharray="3 2" />
        </>
      )}
      {baseId === 'blintz' && (
        <>
          <polygon points="43,8 78,43 43,78 8,43" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.8" />
          <line x1="43" y1="8" x2="43" y2="78" stroke="#948d82" strokeWidth="1" />
          <line x1="8" y1="43" x2="78" y2="43" stroke="#948d82" strokeWidth="1" />
        </>
      )}
    </svg>
  );
};

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'symbols' | 'bases' | 'paper'>('symbols');

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="glossary-title">
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="glossary-title" className="modal-title">
              Beginner Legend &amp; Origami Glossary
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Essential symbols, foundational bases, and paper recommendations for crisp folds.
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Close glossary">
            ✕ Close
          </button>
        </div>

        <div className="modal-body">
          <div className="filter-pills" style={{ marginBottom: 18 }}>
            <button
              type="button"
              className={`filter-pill ${tab === 'symbols' ? 'active' : ''}`}
              onClick={() => setTab('symbols')}
            >
              Standard Symbols
            </button>
            <button
              type="button"
              className={`filter-pill ${tab === 'bases' ? 'active' : ''}`}
              onClick={() => setTab('bases')}
            >
              Classic Bases
            </button>
            <button
              type="button"
              className={`filter-pill ${tab === 'paper' ? 'active' : ''}`}
              onClick={() => setTab('paper')}
            >
              Paper Types &amp; Sizes
            </button>
          </div>

          {tab === 'symbols' && (
            <div className="glossary-grid">
              {SYMBOL_GLOSSARY.map((item) => (
                <div key={item.id} className="glossary-card">
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                    <SymbolMiniDiagram styleType={item.lineStyle} />
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{item.name}</h3>
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: '0.85rem' }}>{item.summary}</p>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    <strong>Visual cue:</strong> {item.howToRead}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'bases' && (
            <div className="glossary-grid">
              {BASE_GLOSSARY.map((base) => (
                <div key={base.id} className="glossary-card">
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 8 }}>
                    <BaseMiniDiagram baseId={base.id} />
                    <div>
                      <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{base.name}</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-indigo)', fontWeight: 600 }}>
                        Used in: {base.usedIn}
                      </span>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: '0.84rem' }}>{base.description}</p>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    <strong>Key creases:</strong> {base.keyCreases}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'paper' && (
            <div className="glossary-grid">
              {PAPER_GUIDE.map((paper) => (
                <div key={paper.name} className="glossary-card">
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>{paper.name}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-indigo)', fontWeight: 600, marginBottom: 8 }}>
                    {paper.size} · {paper.weight}
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: '0.84rem' }}>
                    <strong>Best for:</strong> {paper.bestFor}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {paper.notes}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
