import React, { useState } from 'react';
import {
  OccasionId,
  ThemeId,
  LanguageCode,
  ToneId,
  AnimationType,
  PhotoLayout,
  CardData,
} from '../types';
import { OCCASIONS } from '../data/constants';
import { OccasionStep } from './OccasionStep';
import { ThemeStep } from './ThemeStep';
import { LanguageToneStep } from './LanguageToneStep';
import { MessageStep } from './MessageStep';
import { PhotoStep } from './PhotoStep';
import { AnimationStep } from './AnimationStep';
import { CardPreviewStep } from './CardPreviewStep';
import {
  Check,
  ChevronLeft,
  X,
  Sparkles,
  Layers,
  FileText,
  Camera,
  Play,
  Eye,
} from 'lucide-react';

interface CardCreatorWizardProps {
  initialOccasion?: OccasionId;
  templateCard?: CardData | null;
  onCancel: () => void;
  onCardCreated: (card: CardData, url: string) => void;
}

export const CardCreatorWizard: React.FC<CardCreatorWizardProps> = ({
  initialOccasion = 'birthday',
  templateCard,
  onCancel,
  onCardCreated,
}) => {
  const [step, setStep] = useState<number>(templateCard ? 4 : 1);
  const [occasion, setOccasion] = useState<OccasionId>(
    templateCard?.occasion || initialOccasion
  );
  const [theme, setTheme] = useState<ThemeId>(templateCard?.theme || 'elegant');
  const [language, setLanguage] = useState<LanguageCode>(
    templateCard?.language || 'fr'
  );
  const [tone, setTone] = useState<ToneId>(templateCard?.tone || 'emotional');
  const [recipientName, setRecipientName] = useState<string>(
    templateCard?.recipientName || ''
  );
  const [senderName, setSenderName] = useState<string>(
    templateCard?.senderName || ''
  );
  const [message, setMessage] = useState<string>(
    templateCard?.message || OCCASIONS.find((o) => o.id === initialOccasion)?.defaultPlaceholders[0] || ''
  );
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(
    templateCard?.photoUrl
  );
  const [photoLayout, setPhotoLayout] = useState<PhotoLayout>(
    templateCard?.photoLayout || 'polaroid'
  );
  const [animation, setAnimation] = useState<AnimationType>(
    templateCard?.animation || 'envelope'
  );
  const [isCreating, setIsCreating] = useState(false);

  const stepsConfig = [
    { id: 1, label: 'Occasion', icon: Sparkles },
    { id: 2, label: 'Thème', icon: Layers },
    { id: 3, label: 'Ton', icon: Sparkles },
    { id: 4, label: 'Message', icon: FileText },
    { id: 5, label: 'Photo', icon: Camera },
    { id: 6, label: 'Animation', icon: Play },
    { id: 7, label: 'Aperçu', icon: Eye },
  ];

  const handleOccasionChange = (occId: OccasionId) => {
    setOccasion(occId);
    // If message is still empty, populate with default
    if (!message || message.trim() === '') {
      const occ = OCCASIONS.find((o) => o.id === occId);
      if (occ && occ.defaultPlaceholders[0]) {
        setMessage(occ.defaultPlaceholders[0]);
      }
    }
  };

  const handleCreateCard = async () => {
    setIsCreating(true);
    try {
      const cardPayload: Partial<CardData> = {
        occasion,
        theme,
        language,
        tone,
        recipientName: recipientName.trim(),
        senderName: senderName.trim(),
        message: message.trim(),
        photoUrl,
        photoLayout,
        animation,
        createdAt: Date.now(),
      };

      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cardPayload),
      });

      if (!res.ok) {
        throw new Error('Erreur lors de la création de la carte');
      }

      const data = await res.json();
      const origin = window.location.origin;
      const fullCardUrl = `${origin}/#c=${data.cardId}`;

      onCardCreated(data.card, fullCardUrl);
    } catch (err: any) {
      console.error('Create card error:', err);
      alert('Impossible d\'enregistrer la carte. Veuillez réessayer.');
    } finally {
      setIsCreating(false);
    }
  };

  const currentCardDraft: Partial<CardData> = {
    occasion,
    theme,
    language,
    tone,
    recipientName,
    senderName,
    message,
    photoUrl,
    photoLayout,
    animation,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Wizard Header Bar */}
      <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Quitter l'éditeur</span>
        </button>

        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-500">
          Étape {step} / {stepsConfig.length}
        </span>
      </div>

      {/* Stepper Progress Bar */}
      <div className="mb-10 overflow-x-auto pb-2">
        <div className="flex items-center justify-between min-w-[560px]">
          {stepsConfig.map((s, idx) => {
            const isDone = step > s.id;
            const isCurrent = step === s.id;
            return (
              <React.Fragment key={s.id}>
                <button
                  onClick={() => {
                    if (s.id <= step) setStep(s.id);
                  }}
                  className={`flex flex-col items-center gap-2 transition-all ${
                    s.id <= step ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25 ring-4 ring-amber-500/20'
                        : isDone
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-[#1A1A1A] text-white/40 border border-white/10'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : s.id}
                  </div>
                  <span
                    className={`text-[10px] font-medium uppercase tracking-wider whitespace-nowrap ${
                      isCurrent
                        ? 'text-amber-400 font-semibold'
                        : isDone
                        ? 'text-white/70'
                        : 'text-white/30'
                    }`}
                  >
                    {s.label}
                  </span>
                </button>

                {idx < stepsConfig.length - 1 && (
                  <div
                    className={`h-[1px] flex-1 mx-3 transition-all ${
                      step > s.id ? 'bg-amber-500/40' : 'bg-white/10'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step Components Container */}
      <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-10 shadow-2xl relative">

        {step === 1 && (
          <OccasionStep
            selectedOccasion={occasion}
            onSelectOccasion={handleOccasionChange}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <ThemeStep
            selectedTheme={theme}
            onSelectTheme={setTheme}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <LanguageToneStep
            selectedLanguage={language}
            onSelectLanguage={setLanguage}
            selectedTone={tone}
            onSelectTone={setTone}
            recipientName={recipientName}
            onChangeRecipientName={setRecipientName}
            senderName={senderName}
            onChangeSenderName={setSenderName}
            onBack={() => setStep(2)}
            onNext={() => setStep(4)}
          />
        )}

        {step === 4 && (
          <MessageStep
            message={message}
            onChangeMessage={setMessage}
            occasion={occasion}
            language={language}
            tone={tone}
            recipientName={recipientName}
            senderName={senderName}
            onBack={() => setStep(3)}
            onNext={() => setStep(5)}
          />
        )}

        {step === 5 && (
          <PhotoStep
            photoUrl={photoUrl}
            onPhotoChange={setPhotoUrl}
            photoLayout={photoLayout}
            onLayoutChange={setPhotoLayout}
            onBack={() => setStep(4)}
            onNext={() => setStep(6)}
          />
        )}

        {step === 6 && (
          <AnimationStep
            selectedAnimation={animation}
            onSelectAnimation={setAnimation}
            onBack={() => setStep(5)}
            onNext={() => setStep(7)}
          />
        )}

        {step === 7 && (
          <CardPreviewStep
            card={currentCardDraft}
            onBack={() => setStep(6)}
            onCreateCard={handleCreateCard}
            isCreating={isCreating}
          />
        )}
      </div>
    </div>
  );
};
