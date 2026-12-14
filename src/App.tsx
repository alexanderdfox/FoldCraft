import React, { useEffect, useMemo, useState } from 'react';
import { STARTER_MODELS } from './data/models';
import { OrigamiModel, PracticeProgress } from './types/origami';
import { LibraryView } from './components/LibraryView';
import { StudioView } from './components/StudioView';
import { GlossaryModal } from './components/GlossaryModal';
import { CustomModelModal } from './components/CustomModelModal';

const STORAGE_CUSTOM_MODELS_KEY = 'foldcraft.customModels.v1';
const STORAGE_PROGRESS_KEY = 'foldcraft.progress.v1';

const EMPTY_PROGRESS: PracticeProgress = {
  completedSteps: {},
  masteredModels: [],
};

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [customModels, setCustomModels] = useState<OrigamiModel[]>(() =>
    loadJsonStorage<OrigamiModel[]>(STORAGE_CUSTOM_MODELS_KEY, [])
  );
  const [progress, setProgress] = useState<PracticeProgress>(() =>
    loadJsonStorage<PracticeProgress>(STORAGE_PROGRESS_KEY, EMPTY_PROGRESS)
  );

  const allModels = useMemo(() => [...STARTER_MODELS, ...customModels], [customModels]);

  const [activeView, setActiveView] = useState<'library' | 'studio'>('library');
  const [selectedModelId, setSelectedModelId] = useState<string>(STARTER_MODELS[0].id);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [exportTargetModel, setExportTargetModel] = useState<OrigamiModel | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_MODELS_KEY, JSON.stringify(customModels));
    } catch {
      // Ignore storage quota errors
    }
  }, [customModels]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const activeModel = useMemo(
    () => allModels.find((m) => m.id === selectedModelId) ?? allModels[0],
    [allModels, selectedModelId]
  );

  const handleOpenStudio = (modelId: string) => {
    setSelectedModelId(modelId);
    setActiveView('studio');
    window.scrollTo(0, 0);
  };

  const handleToggleStepComplete = (modelId: string, stepId: string, totalSteps: number) => {
    setProgress((prev) => {
      const existing = prev.completedSteps[modelId] ?? [];
      const nextSteps = existing.includes(stepId)
        ? existing.filter((id) => id !== stepId)
        : [...existing, stepId];

      const isNowComplete = nextSteps.length >= totalSteps && totalSteps > 0;
      const nextMastered = isNowComplete
        ? Array.from(new Set([...prev.masteredModels, modelId]))
        : prev.masteredModels;

      return {
        completedSteps: {
          ...prev.completedSteps,
          [modelId]: nextSteps,
        },
        masteredModels: nextMastered,
      };
    });
  };

  const handleToggleMastered = (modelId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredModels.includes(modelId);
      return {
        ...prev,
        masteredModels: exists
          ? prev.masteredModels.filter((id) => id !== modelId)
          : [...prev.masteredModels, modelId],
      };
    });
  };

  const handleSaveCustomModel = (newModel: OrigamiModel) => {
    setCustomModels((prev) => [...prev, newModel]);
    setSelectedModelId(newModel.id);
    setActiveView('studio');
  };

  const handleDeleteCustomModel = (modelId: string) => {
    setCustomModels((prev) => prev.filter((m) => m.id !== modelId));
    if (selectedModelId === modelId) {
      setSelectedModelId(STARTER_MODELS[0].id);
      setActiveView('library');
    }
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <button
            type="button"
            className="brand"
            onClick={() => setActiveView('library')}
            aria-label="FoldCraft Home"
          >
            <div className="brand-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <polygon
                  points="12,2 21,11 12,22 3,11"
                  fill="rgba(255,255,255,0.22)"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <polyline
                  points="3,11 12,13 21,11"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <line x1="12" y1="2" x2="12" y2="22" stroke="#fff" strokeWidth="1.4" />
              </svg>
            </div>
            <div>
              <div className="brand-title">FoldCraft</div>
              <div className="brand-sub">Origami Teaching Studio</div>
            </div>
          </button>

          <nav className="nav-actions" aria-label="Main navigation">
            <span className="mastery-chip" title="Models mastered in Practice Mode">
              ✓ {progress.masteredModels.length} / {allModels.length} Mastered
            </span>
            <button
              type="button"
              className={`nav-pill ${activeView === 'library' ? 'active' : ''}`}
              onClick={() => setActiveView('library')}
            >
              Model Library
            </button>
            <button
              type="button"
              className={`nav-pill ${activeView === 'studio' ? 'active' : ''}`}
              onClick={() => setActiveView('studio')}
            >
              Folding Studio
            </button>
            <button
              type="button"
              className="nav-pill"
              onClick={() => setGlossaryOpen(true)}
            >
              Legend &amp; Glossary
            </button>
            <button
              type="button"
              className="nav-pill primary"
              onClick={() => {
                setExportTargetModel(null);
                setBuilderOpen(true);
              }}
            >
              + Create / Import
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeView === 'library' ? (
          <LibraryView
            models={allModels}
            progress={progress}
            onSelectModel={handleOpenStudio}
            onOpenGlossary={() => setGlossaryOpen(true)}
            onOpenBuilder={() => {
              setExportTargetModel(null);
              setBuilderOpen(true);
            }}
            onDeleteCustomModel={handleDeleteCustomModel}
          />
        ) : (
          <StudioView
            model={activeModel}
            allModels={allModels}
            progress={progress}
            onBackToLibrary={() => setActiveView('library')}
            onSwitchModel={(id) => setSelectedModelId(id)}
            onToggleStepComplete={handleToggleStepComplete}
            onToggleMastered={handleToggleMastered}
            onOpenGlossary={() => setGlossaryOpen(true)}
            onOpenExportModal={(model) => {
              setExportTargetModel(model);
              setBuilderOpen(true);
            }}
          />
        )}
      </main>

      <GlossaryModal isOpen={glossaryOpen} onClose={() => setGlossaryOpen(false)} />

      <CustomModelModal
        key={exportTargetModel?.id ?? (builderOpen ? 'new' : 'closed')}
        isOpen={builderOpen}
        onClose={() => setBuilderOpen(false)}
        onSaveModel={handleSaveCustomModel}
        existingModelToExport={exportTargetModel}
      />
    </div>
  );
};

export default App;
