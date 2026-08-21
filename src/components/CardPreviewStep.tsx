import React, { useState } from 'react';
import { CardData } from '../types';
import { InteractiveCardStage } from './InteractiveCardStage';
import { Sparkles, ArrowLeft, Loader2, Share2, CheckCircle2 } from 'lucide-react';

interface CardPreviewStepProps {
  card: Partial<CardData>;
  onBack: () => void;
  onCreateCard: () => Promise<void>;
  isCreating: boolean;
}

export const CardPreviewStep: React.FC<CardPreviewStepProps> = ({
  card,
  onBack,
  onCreateCard,
  isCreating,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Aperçu interactif
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Voici ce que découvrira ton destinataire
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Clique sur l’animation ci-dessous pour tester l’expérience avant de finaliser et partager.
        </p>
      </div>

      {/* Simulator stage */}
      <div className="rounded-3xl border border-white/10 bg-[#1A1A1A] p-4 sm:p-8 backdrop-blur-xl shadow-2xl">
        <InteractiveCardStage card={card} />
      </div>

      {/* Action Footer */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          id="preview-back-btn"
          type="button"
          onClick={onBack}
          disabled={isCreating}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Modifier les informations</span>
        </button>

        <button
          id="preview-publish-btn"
          type="button"
          disabled={isCreating}
          onClick={onCreateCard}
          className="w-full sm:w-auto flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-9 py-4 text-sm font-semibold text-black shadow-xl shadow-orange-500/25 hover:from-amber-400 hover:to-orange-500 active:scale-95 disabled:opacity-50 transition-all"
        >
          {isCreating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-black" />
              <span>Génération de votre carte magique...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-black" />
              <span>Créer ma carte & Obtenir le lien</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

};
