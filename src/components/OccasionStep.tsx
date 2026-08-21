import React from 'react';
import { OCCASIONS } from '../data/constants';
import { OccasionId } from '../types';
import { Check, ArrowRight } from 'lucide-react';

interface OccasionStepProps {
  selectedOccasion: OccasionId;
  onSelectOccasion: (id: OccasionId) => void;
  onNext: () => void;
}

export const OccasionStep: React.FC<OccasionStepProps> = ({
  selectedOccasion,
  onSelectOccasion,
  onNext,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Sélection
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Pour quelle occasion ?
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Choisissez l’événement pour adapter automatiquement les suggestions et l'atmosphère.
        </p>
      </div>

      {/* Grid of Occasions */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
        {OCCASIONS.map((occ) => {
          const isSelected = selectedOccasion === occ.id;
          return (
            <button
              key={occ.id}
              id={`occasion-btn-${occ.id}`}
              onClick={() => onSelectOccasion(occ.id)}
              className={`group relative flex flex-col items-center justify-center rounded-2xl p-4 sm:p-5 text-center transition-all active:scale-95 ${
                isSelected
                  ? 'border border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10 text-white'
                  : 'border border-white/10 bg-[#1A1A1A] text-white/80 hover:border-white/20 hover:bg-[#222222]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-black">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
              )}
              <span className="text-3xl sm:text-4xl mb-2 transition-transform group-hover:scale-110">
                {occ.emoji}
              </span>
              <span className="font-display text-sm font-medium leading-tight">
                {occ.label}
              </span>
              <span className="text-[11px] text-white/40 mt-1 line-clamp-2 font-light">
                {occ.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer action */}
      <div className="pt-4 flex justify-end">
        <button
          id="occasion-continue-btn"
          onClick={onNext}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3.5 text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
        >
          <span>Continuer</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

