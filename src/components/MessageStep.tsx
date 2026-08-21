import React, { useState } from 'react';
import {
  Sparkles,
  Wand2,
  Check,
  RotateCcw,
  Minimize2,
  Heart,
  Smile,
  Globe,
  Loader2,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { OccasionId, LanguageCode, ToneId, AIImproveResponse } from '../types';
import { OCCASIONS } from '../data/constants';

interface MessageStepProps {
  message: string;
  onChangeMessage: (val: string) => void;
  occasion: OccasionId;
  language: LanguageCode;
  tone: ToneId;
  recipientName: string;
  senderName: string;
  onBack: () => void;
  onNext: () => void;
}

export const MessageStep: React.FC<MessageStepProps> = ({
  message,
  onChangeMessage,
  occasion,
  language,
  tone,
  recipientName,
  senderName,
  onBack,
  onNext,
}) => {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AIImproveResponse | null>(null);
  const [selectedAiVariation, setSelectedAiVariation] = useState<
    'improvedMessage' | 'shortVersion' | 'emotionalVersion' | 'funnyVersion' | 'wolofTouch'
  >('improvedMessage');
  const [originalDraft, setOriginalDraft] = useState<string>(message);

  const currentOccasion = OCCASIONS.find((o) => o.id === occasion);

  // Call server-side Gemini API
  const handleImproveWithGemini = async (modifier?: string) => {
    if (!message.trim()) {
      // Pick a default placeholder if empty
      const defaultText = currentOccasion?.defaultPlaceholders[0] || 'Je te souhaite tout le meilleur du monde !';
      onChangeMessage(defaultText);
      setOriginalDraft(defaultText);
      return;
    }

    setOriginalDraft(message);
    setIsAiLoading(true);
    setAiError(null);

    try {
      const res = await fetch('/api/gemini/improve-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          occasion: currentOccasion?.label || occasion,
          language,
          tone,
          recipientName,
          senderName,
          modifier,
        }),
      });

      if (!res.ok) {
        throw new Error('Erreur lors de la génération avec l’IA');
      }

      const data: AIImproveResponse = await res.json();
      setAiResult(data);
      setSelectedAiVariation('improvedMessage');
    } catch (err: any) {
      console.error('AI error:', err);
      setAiError('Impossible d\'améliorer le message pour le moment. Veuillez réessayer.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const applyAiSuggestion = () => {
    if (aiResult && aiResult[selectedAiVariation]) {
      onChangeMessage(aiResult[selectedAiVariation]!);
      setAiResult(null);
    }
  };

  const discardAiSuggestion = () => {
    setAiResult(null);
  };

  const handleUsePreset = (presetText: string) => {
    onChangeMessage(presetText);
    setOriginalDraft(presetText);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Rédaction
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Écris ton message
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Écris ce que tu as sur le cœur. Notre IA bienveillante peut t’aider à trouver les mots parfaits.
        </p>
      </div>

      {/* Main Textarea */}
      <div className="relative rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 focus-within:border-amber-500/80 focus-within:ring-1 focus-within:ring-amber-500/30 shadow-2xl">
        <textarea
          id="message-textarea"
          rows={5}
          value={message}
          onChange={(e) => onChangeMessage(e.target.value)}
          placeholder={
            recipientName
              ? `Écris ce que tu aimerais dire à ${recipientName}...`
              : 'Écris ce que tu aimerais lui dire...'
          }
          className="w-full resize-none bg-transparent text-base text-white placeholder-white/30 focus:outline-none leading-relaxed font-sans font-light"
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-xs text-white/40 font-light">
            {message.length} caractères • {message.trim() ? `${message.trim().split(/\s+/).length} mots` : '0 mot'}
          </span>

          {/* Main AI button */}
          <button
            id="btn-improve-ai"
            type="button"
            disabled={isAiLoading}
            onClick={() => handleImproveWithGemini()}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 disabled:opacity-50 transition-all"
          >
            {isAiLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-black" />
                <span>Nuyoo AI réfléchit...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-black" />
                <span>✨ Améliorer avec l'IA</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick AI Modifiers Toolbar */}
      {message.trim().length > 0 && !aiResult && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-white/40 font-medium mr-1">
            Actions rapides :
          </span>

          <button
            type="button"
            onClick={() => handleImproveWithGemini('Rendre plus court et percutant')}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-amber-500/50 hover:bg-white/10 transition-colors"
          >
            <Minimize2 className="h-3 w-3 text-amber-500" />
            <span>Rendre plus court</span>
          </button>

          <button
            type="button"
            onClick={() => handleImproveWithGemini('Rendre plus émouvant et touchant')}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-rose-500/50 hover:bg-white/10 transition-colors"
          >
            <Heart className="h-3 w-3 text-rose-400" />
            <span>Rendre plus émouvant</span>
          </button>

          <button
            type="button"
            onClick={() => handleImproveWithGemini('Rendre plus drôle et amusant')}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-amber-400/50 hover:bg-white/10 transition-colors"
          >
            <Smile className="h-3 w-3 text-amber-300" />
            <span>Rendre plus drôle</span>
          </button>

          <button
            type="button"
            onClick={() => handleImproveWithGemini('Reformuler élégamment')}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-teal-400/50 hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="h-3 w-3 text-teal-400" />
            <span>Reformuler</span>
          </button>

          <button
            type="button"
            onClick={() => handleImproveWithGemini('Incorpore de douces expressions wolof chaleureuses et naturelles')}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-emerald-400/50 hover:bg-white/10 transition-colors"
          >
            <Globe className="h-3 w-3 text-emerald-400" />
            <span>Touche Wolof 🇸🇳</span>
          </button>
        </div>
      )}

      {/* AI Error Alert */}
      {aiError && (
        <div className="flex items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{aiError}</span>
        </div>
      )}

      {/* AI Result Comparison Box */}
      {aiResult && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
              <span className="font-display text-sm font-medium text-white">
                Suggestions Nuyoo AI
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              Gemini 3.7
            </span>
          </div>

          {/* AI Variations Switcher */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedAiVariation('improvedMessage')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                selectedAiVariation === 'improvedMessage'
                  ? 'bg-amber-500 text-black font-semibold shadow-md'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              Recommandé ✨
            </button>

            {aiResult.shortVersion && (
              <button
                type="button"
                onClick={() => setSelectedAiVariation('shortVersion')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedAiVariation === 'shortVersion'
                    ? 'bg-amber-500 text-black font-semibold shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Court ⚡
              </button>
            )}

            {aiResult.emotionalVersion && (
              <button
                type="button"
                onClick={() => setSelectedAiVariation('emotionalVersion')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedAiVariation === 'emotionalVersion'
                    ? 'bg-amber-500 text-black font-semibold shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Émouvant ❤️
              </button>
            )}

            {aiResult.funnyVersion && (
              <button
                type="button"
                onClick={() => setSelectedAiVariation('funnyVersion')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedAiVariation === 'funnyVersion'
                    ? 'bg-amber-500 text-black font-semibold shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Drôle 😂
              </button>
            )}

            {aiResult.wolofTouch && (
              <button
                type="button"
                onClick={() => setSelectedAiVariation('wolofTouch')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedAiVariation === 'wolofTouch'
                    ? 'bg-amber-500 text-black font-semibold shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Wolof 🇸🇳
              </button>
            )}
          </div>

          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">
                Version originale
              </span>
              <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
                {originalDraft || '(Message vide)'}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1.5 flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Suggestion sélectionnée
              </span>
              <p className="text-xs text-white leading-relaxed font-sans font-normal">
                {aiResult[selectedAiVariation]}
              </p>
            </div>
          </div>

          {/* Confirm or Discard Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={discardAiSuggestion}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Garder mon message
            </button>

            <button
              type="button"
              onClick={applyAiSuggestion}
              className="flex items-center gap-2 rounded-full bg-amber-500 px-6 py-2 text-xs font-semibold text-black shadow-md hover:bg-amber-400 active:scale-95 transition-all"
            >
              <Check className="h-3.5 w-3.5 stroke-[3]" />
              <span>Utiliser cette version</span>
            </button>
          </div>
        </div>
      )}

      {/* Inspiration Quick presets if empty */}
      {!message.trim() && currentOccasion && currentOccasion.defaultPlaceholders.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Besoin d'inspiration ? Cliquez pour insérer un modèle :</span>
          </div>
          <div className="space-y-2">
            {currentOccasion.defaultPlaceholders.map((text, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleUsePreset(text)}
                className="w-full text-left rounded-xl border border-white/5 bg-[#0F0F0F] p-3 text-xs text-white/70 hover:border-amber-500/40 hover:text-white transition-colors font-light"
              >
                « {text} »
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation actions */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <button
          id="message-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Retour</span>
        </button>

        <button
          id="message-continue-btn"
          onClick={onNext}
          disabled={!message.trim()}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3.5 text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 disabled:opacity-40 transition-all"
        >
          <span>Continuer</span>
          <Sparkles className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

};
