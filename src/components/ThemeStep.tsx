import React from 'react';
import { THEMES } from '../data/constants';
import { ThemeId } from '../types';
import { Check, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface ThemeStepProps {
  selectedTheme: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  onBack: () => void;
  onNext: () => void;
}

export const ThemeStep: React.FC<ThemeStepProps> = ({
  selectedTheme,
  onSelectTheme,
  onBack,
  onNext,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Ambiance
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Quelle ambiance donner à ta carte ?
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Chaque thème modifie l’arrière-plan, les contrastes et les textures de la surprise.
        </p>
      </div>

      {/* Grid of Themes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {THEMES.map((th) => {
          const isSelected = selectedTheme === th.id;
          return (
            <button
              key={th.id}
              id={`theme-btn-${th.id}`}
              onClick={() => onSelectTheme(th.id)}
              className={`group relative overflow-hidden rounded-2xl p-4 text-left transition-all active:scale-95 ${
                isSelected
                  ? 'border border-amber-500 bg-amber-500/10 shadow-xl shadow-amber-500/10'
                  : 'border border-white/10 hover:border-white/20 bg-[#1A1A1A] hover:bg-[#222222]'
              }`}
            >
              {/* Preview card visual block */}
              <div
                className={`relative h-28 w-full rounded-xl ${th.previewBg} p-3 border border-white/10 flex flex-col justify-between overflow-hidden shadow-inner`}
              >
                {/* Decorative mini elements */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${th.tagColor}`}>
                    {th.label}
                  </span>
                  {th.isPremium && (
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                      <Sparkles className="h-3 w-3 text-amber-400" />
                      PREMIUM
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="h-2 w-3/4 bg-white/30 rounded" />
                  <div className="h-1.5 w-1/2 bg-white/20 rounded" />
                </div>
              </div>

              {/* Theme title and description */}
              <div className="mt-3 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-sm font-medium text-white group-hover:text-amber-400 transition-colors">
                    {th.label}
                  </h3>
                  <p className="text-xs text-white/40 mt-0.5 font-light">
                    {th.description}
                  </p>
                </div>

                {isSelected && (
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-black">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation actions */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <button
          id="theme-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour</span>
        </button>

        <button
          id="theme-continue-btn"
          onClick={onNext}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3.5 text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
        >
          <span>Continuer</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

