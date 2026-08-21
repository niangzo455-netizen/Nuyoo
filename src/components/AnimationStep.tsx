import React from 'react';
import { ANIMATIONS } from '../data/constants';
import { AnimationType } from '../types';
import { Check, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface AnimationStepProps {
  selectedAnimation: AnimationType;
  onSelectAnimation: (anim: AnimationType) => void;
  onBack: () => void;
  onNext: () => void;
}

export const AnimationStep: React.FC<AnimationStepProps> = ({
  selectedAnimation,
  onSelectAnimation,
  onBack,
  onNext,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Animation d'ouverture
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Comment doit commencer la surprise ?
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          C’est la première chose que verra le destinataire avant de découvrir tes mots.
        </p>
      </div>

      {/* Animation grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ANIMATIONS.map((anim) => {
          const isSelected = selectedAnimation === anim.id;
          return (
            <button
              key={anim.id}
              id={`anim-btn-${anim.id}`}
              onClick={() => onSelectAnimation(anim.id)}
              className={`group relative flex flex-col items-center justify-between rounded-2xl p-5 text-center transition-all active:scale-95 ${
                isSelected
                  ? 'border border-amber-500 bg-amber-500/10 shadow-xl shadow-amber-500/10'
                  : 'border border-white/10 bg-[#1A1A1A] hover:border-white/20 hover:bg-[#222222]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-black">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
              )}

              {/* Animated visual representation icon */}
              <div className="my-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0F0F0F] border border-white/10 shadow-inner group-hover:scale-110 transition-transform">
                <span className="text-4xl filter drop-shadow-md animate-pulse">
                  {anim.emoji}
                </span>
              </div>

              <div>
                <h3 className="font-display text-sm font-medium text-white group-hover:text-amber-400 transition-colors">
                  {anim.label}
                </h3>
                <p className="text-xs text-white/40 mt-1 leading-relaxed font-light">
                  {anim.description}
                </p>
              </div>

              <div className="mt-4 w-full pt-3 border-t border-white/10">
                <span
                  className={`text-[11px] font-medium ${
                    isSelected ? 'text-amber-400 font-semibold' : 'text-white/40'
                  }`}
                >
                  {isSelected ? 'Animation sélectionnée ✨' : 'Choisir cette animation'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation actions */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <button
          id="anim-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour</span>
        </button>

        <button
          id="anim-continue-btn"
          onClick={onNext}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3.5 text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
        >
          <span>Voir l’aperçu final</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

