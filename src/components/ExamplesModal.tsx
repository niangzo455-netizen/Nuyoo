import React, { useState } from 'react';
import { SAMPLE_CARDS, THEMES, OCCASIONS } from '../data/constants';
import { CardData } from '../types';
import { InteractiveCardStage } from './InteractiveCardStage';
import {
  X,
  Compass,
  ArrowRight,
  Sparkles,
  Gift,
  Heart,
  User,
} from 'lucide-react';

interface ExamplesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (card: CardData) => void;
}

export const ExamplesModal: React.FC<ExamplesModalProps> = ({
  isOpen,
  onClose,
  onUseTemplate,
}) => {
  const [activeSample, setActiveSample] = useState<CardData>(SAMPLE_CARDS[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-[#141414] shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-white/40 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center sm:text-left mb-6">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Compass className="h-4 w-4" />
            <span>Galerie d'inspiration</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
            Exemples de cartes Nuyoo
          </h2>
          <p className="text-xs text-white/50 mt-1 font-light">
            Cliquez sur un exemple pour le tester en direct ou l’utiliser comme point de départ.
          </p>
        </div>

        {/* Example tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {SAMPLE_CARDS.map((sample) => {
            const occ = OCCASIONS.find((o) => o.id === sample.occasion);
            const isSelected = activeSample.id === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => setActiveSample(sample)}
                className={`flex flex-col items-center sm:items-start p-3 rounded-2xl border text-left transition-all active:scale-95 ${
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 text-white shadow-md'
                    : 'border-white/10 bg-[#1A1A1A] text-white/60 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{occ?.emoji}</span>
                  <span className="font-display text-xs font-medium text-white">
                    {occ?.label}
                  </span>
                </div>
                <span className="text-[11px] text-white/40 truncate font-light">
                  Pour {sample.recipientName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Sample Interactive Showcase */}
        <div className="rounded-3xl border border-white/10 bg-[#0F0F0F] p-4 sm:p-8 backdrop-blur-xl shadow-inner mb-6">
          <InteractiveCardStage card={activeSample} />
        </div>

        {/* Bottom CTA to copy/use template */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="text-center sm:text-left">
            <span className="text-[11px] uppercase tracking-wider text-white/40 block">Modèle sélectionné</span>
            <span className="font-display text-sm font-medium text-white">
              {activeSample.recipientName} • {OCCASIONS.find((o) => o.id === activeSample.occasion)?.label}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={() => {
                onUseTemplate(activeSample);
                onClose();
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>Personnaliser ce modèle</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

};
