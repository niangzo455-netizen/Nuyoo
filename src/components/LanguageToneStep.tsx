import React from 'react';
import { LANGUAGES, TONES } from '../data/constants';
import { LanguageCode, ToneId } from '../types';
import { Check, User, HeartHandshake, ArrowLeft, ArrowRight } from 'lucide-react';

interface LanguageToneStepProps {
  selectedLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  selectedTone: ToneId;
  onSelectTone: (tone: ToneId) => void;
  recipientName: string;
  onChangeRecipientName: (val: string) => void;
  senderName: string;
  onChangeSenderName: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export const LanguageToneStep: React.FC<LanguageToneStepProps> = ({
  selectedLanguage,
  onSelectLanguage,
  selectedTone,
  onSelectTone,
  recipientName,
  onChangeRecipientName,
  senderName,
  onChangeSenderName,
  onBack,
  onNext,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Personnalisation
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Comment veux-tu lui parler ?
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Définissez la langue, le ton et les prénoms pour une expérience authentique.
        </p>
      </div>

      {/* Recipient & Sender Names */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#1A1A1A] p-6">
        <div>
          <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/70 mb-2">
            <User className="h-3.5 w-3.5 text-amber-500" />
            Pour qui est cette carte ?
          </label>
          <input
            id="input-recipient-name"
            type="text"
            value={recipientName}
            onChange={(e) => onChangeRecipientName(e.target.value)}
            placeholder="Ex: Aminata, Maman chérie, Moussa..."
            className="w-full rounded-xl border border-white/10 bg-[#0F0F0F] px-4 py-3 text-sm text-white placeholder-white/30 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all font-light"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/70 mb-2">
            <HeartHandshake className="h-3.5 w-3.5 text-rose-400" />
            De la part de qui ?
          </label>
          <input
            id="input-sender-name"
            type="text"
            value={senderName}
            onChange={(e) => onChangeSenderName(e.target.value)}
            placeholder="Ex: Cheikh, Ton fils, Ton admirateur..."
            className="w-full rounded-xl border border-white/10 bg-[#0F0F0F] px-4 py-3 text-sm text-white placeholder-white/30 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all font-light"
          />
        </div>
      </div>

      {/* Language Section */}
      <div className="space-y-3">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          Langue du message
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LANGUAGES.map((lang) => {
            const isSelected = selectedLanguage === lang.id;
            return (
              <button
                key={lang.id}
                id={`lang-btn-${lang.id}`}
                onClick={() => onSelectLanguage(lang.id)}
                className={`flex items-center justify-between rounded-2xl p-4 text-left transition-all active:scale-95 ${
                  isSelected
                    ? 'border border-amber-500 bg-amber-500/10 text-white'
                    : 'border border-white/10 bg-[#1A1A1A] text-white/80 hover:border-white/20 hover:bg-[#222222]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <p className="font-display text-sm font-medium">{lang.label}</p>
                    <p className="text-xs text-white/40 font-light">{lang.sublabel}</p>
                  </div>
                </div>
                {isSelected && (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-black">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tone Section */}
      <div className="space-y-3">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          Ton du message
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TONES.map((t) => {
            const isSelected = selectedTone === t.id;
            return (
              <button
                key={t.id}
                id={`tone-btn-${t.id}`}
                onClick={() => onSelectTone(t.id)}
                className={`flex flex-col items-center justify-center rounded-2xl p-4 text-center transition-all active:scale-95 ${
                  isSelected
                    ? 'border border-amber-500 bg-amber-500/10 text-white'
                    : 'border border-white/10 bg-[#1A1A1A] text-white/80 hover:border-white/20 hover:bg-[#222222]'
                }`}
              >
                <span className="text-2xl mb-1">{t.emoji}</span>
                <span className="font-display text-xs font-medium">{t.label}</span>
                <span className="text-[10px] text-white/40 mt-0.5 line-clamp-1 font-light">
                  {t.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation actions */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <button
          id="lang-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour</span>
        </button>

        <button
          id="lang-continue-btn"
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

