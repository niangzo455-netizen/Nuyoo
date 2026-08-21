import React, { useState } from 'react';
import { CardData, ThemeOption } from '../types';
import { THEMES, OCCASIONS } from '../data/constants';
import { Sparkles, Heart, RefreshCw, Send, Check, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playChimeSound } from '../utils/audio';

interface InteractiveCardStageProps {
  card: Partial<CardData>;
  isRecipientView?: boolean;
  onReact?: (reaction: string) => void;
  reactions?: Record<string, number>;
}

export const InteractiveCardStage: React.FC<InteractiveCardStageProps> = ({
  card,
  isRecipientView = false,
  onReact,
  reactions,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSound, setHasSound] = useState(true);

  const theme: ThemeOption =
    THEMES.find((t) => t.id === card.theme) || THEMES[0];
  const occasion = OCCASIONS.find((o) => o.id === card.occasion);

  const triggerOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    if (hasSound) {
      playChimeSound('open');
    }

    // Trigger celebratory confetti burst
    if (card.theme === 'festive' || card.occasion === 'birthday') {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981'],
      });
    } else if (card.theme === 'romantic' || card.occasion === 'love') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fcd34d'],
      });
    } else {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#d97706', '#fbbf24', '#ffffff'],
      });
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto flex flex-col items-center">
      {/* Sound toggle & Replay controls in preview mode */}
      <div className="w-full flex items-center justify-between mb-4 px-2">
        <span className="text-xs text-stone-400 font-medium flex items-center gap-1.5">
          <span
            className={`h-2 w-2 rounded-full ${
              isOpen ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'
            }`}
          />
          {isOpen ? 'Surprise ouverte ✨' : 'En attente d’ouverture...'}
        </span>

        <div className="flex items-center gap-2">
          {isOpen && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-stone-300 hover:text-white bg-stone-800/80 hover:bg-stone-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Rejouer</span>
            </button>
          )}

          <button
            onClick={() => setHasSound(!hasSound)}
            className={`p-1.5 rounded-lg border transition-colors ${
              hasSound
                ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                : 'border-stone-800 bg-stone-900 text-stone-500'
            }`}
            title="Effets sonores"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* STAGE CONTAINER */}
      <div className="relative w-full min-h-[460px] flex items-center justify-center">
        {/* CLOSED STATE: Interactive triggers */}
        {!isOpen ? (
          <div
            id="card-opening-trigger"
            onClick={triggerOpen}
            className="group relative cursor-pointer flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:scale-[1.02] active:scale-98"
          >
            {/* Pulsing ambient aura */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-orange-500/20 blur-xl group-hover:opacity-100 opacity-60 transition-opacity" />

            {/* Animation variant 1: Envelope */}
            {card.animation === 'envelope' && (
              <div className="relative w-72 sm:w-80 h-52 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 rounded-2xl shadow-2xl border-2 border-amber-400/60 flex items-center justify-center overflow-hidden">
                {/* Envelope fold shadows */}
                <div className="absolute top-0 left-0 right-0 h-28 bg-amber-600/90 border-b-2 border-amber-400/40 rounded-b-3xl shadow-md" />
                <div className="absolute bottom-0 left-0 w-36 h-28 bg-amber-800/60 rounded-tr-3xl" />
                <div className="absolute bottom-0 right-0 w-36 h-28 bg-amber-800/60 rounded-tl-3xl" />

                {/* Wax seal */}
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-700 via-rose-600 to-red-500 border-2 border-rose-300 shadow-xl text-white font-serif font-bold text-2xl group-hover:scale-110 transition-transform">
                  {card.recipientName ? card.recipientName.charAt(0).toUpperCase() : 'N'}
                </div>

                {/* Tag label */}
                <div className="absolute bottom-3 text-center w-full z-10">
                  <span className="text-[11px] font-sans font-medium text-amber-200/90 bg-amber-950/70 px-3 py-0.5 rounded-full border border-amber-500/30">
                    {card.recipientName ? `Pour ${card.recipientName}` : 'Une surprise t\'attend'}
                  </span>
                </div>
              </div>
            )}

            {/* Animation variant 2: Gift Box */}
            {card.animation === 'gift' && (
              <div className="relative w-64 h-64 bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-700 rounded-3xl shadow-2xl border-2 border-pink-400/50 flex flex-col items-center justify-center overflow-hidden">
                {/* Ribbons */}
                <div className="absolute top-0 bottom-0 w-10 bg-amber-400/90 shadow-md" />
                <div className="absolute left-0 right-0 h-10 bg-amber-400/90 shadow-md" />

                {/* Bow */}
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-amber-300 border-2 border-amber-100 shadow-2xl text-stone-950 font-bold text-2xl animate-bounce">
                  🎁
                </div>

                <div className="z-10 mt-3 bg-stone-950/80 px-3 py-1 rounded-full border border-white/20">
                  <span className="text-xs font-bold text-white">
                    {card.recipientName ? `Pour ${card.recipientName}` : 'Cadeau spécial'}
                  </span>
                </div>
              </div>
            )}

            {/* Animation variant 3: Parchment Scroll */}
            {card.animation === 'letter' && (
              <div className="relative w-72 h-56 bg-[#f7f0df] rounded-xl shadow-2xl border-4 border-[#c59b27] flex flex-col items-center justify-center p-4">
                <div className="absolute -top-3 left-6 right-6 h-5 bg-[#d4af37] rounded-full shadow" />
                <div className="absolute -bottom-3 left-6 right-6 h-5 bg-[#d4af37] rounded-full shadow" />

                <div className="h-12 w-12 rounded-full bg-[#8b263e] border-2 border-amber-300 shadow-md flex items-center justify-center text-white text-xl font-bold font-serif">
                  📜
                </div>

                <p className="font-handwriting text-2xl text-[#3b281f] mt-2 font-bold">
                  {card.recipientName ? `Très cher(e) ${card.recipientName}` : 'Message scellé'}
                </p>
              </div>
            )}

            {/* Animation variant 4: 3D Pop Card */}
            {card.animation === 'card_3d' && (
              <div className="relative w-64 h-80 bg-gradient-to-br from-rose-700 to-rose-950 rounded-2xl shadow-2xl border-2 border-rose-400/60 p-6 flex flex-col items-center justify-between">
                <div className="w-full flex justify-end">
                  <Heart className="h-6 w-6 text-rose-300 fill-rose-300 animate-pulse" />
                </div>

                <div className="text-center">
                  <span className="text-4xl block mb-2">{occasion?.emoji || '✨'}</span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {card.recipientName ? `Pour ${card.recipientName}` : 'Pour toi'}
                  </h3>
                  <p className="text-xs text-rose-200 mt-1">
                    Un message venu du cœur
                  </p>
                </div>

                <div className="w-full text-center">
                  <span className="text-[10px] uppercase font-bold text-rose-300 tracking-wider">
                    Toucher pour ouvrir
                  </span>
                </div>
              </div>
            )}

            {/* Animation variant 5: Magic Box */}
            {card.animation === 'magic_box' && (
              <div className="relative w-64 h-64 bg-gradient-to-tr from-amber-600 via-orange-600 to-yellow-500 rounded-3xl shadow-2xl border-2 border-yellow-200 flex flex-col items-center justify-center">
                <div className="h-20 w-20 rounded-2xl bg-stone-950/40 border border-yellow-300/50 flex items-center justify-center text-4xl shadow-inner animate-pulse">
                  ✨
                </div>
                <p className="font-display text-sm font-bold text-stone-950 mt-3 bg-yellow-300/90 px-3 py-1 rounded-full">
                  Boîte à merveilles
                </p>
              </div>
            )}

            {/* Subtext CTA */}
            <div className="mt-6 flex flex-col items-center space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-extrabold text-stone-950 shadow-lg shadow-amber-500/25 animate-bounce">
                <Sparkles className="h-4 w-4" />
                <span>Ouvrir la surprise</span>
              </span>
              <p className="text-xs text-stone-400">
                {card.senderName
                  ? `Envoyé avec attention par ${card.senderName}`
                  : 'Quelqu’un a pensé à toi...'}
              </p>
            </div>
          </div>
        ) : (
          /* OPENED STATE: Full Revealed Card */
          <div
            id="card-revealed-content"
            className={`w-full rounded-3xl p-6 sm:p-8 shadow-2xl transition-all duration-700 animate-in fade-in zoom-in-95 ${theme.cardBg}`}
          >
            {/* Occasion & Theme Badge */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{occasion?.emoji || '✨'}</span>
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${theme.textColor}`}>
                    {occasion?.label || 'Message'}
                  </span>
                  {card.recipientName && (
                    <p className="font-serif text-lg font-bold text-white leading-tight">
                      Pour {card.recipientName}
                    </p>
                  )}
                </div>
              </div>

              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.tagColor}`}>
                {theme.label}
              </span>
            </div>

            {/* Optional Photo Display */}
            {card.photoUrl && (
              <div className="mb-6 flex justify-center">
                {card.photoLayout === 'polaroid' && (
                  <div className="bg-white p-3 pb-5 rounded-lg shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform max-w-[240px]">
                    <img
                      src={card.photoUrl}
                      alt="Souvenir"
                      className="w-full h-48 object-cover rounded shadow-inner"
                    />
                    <p className="text-center font-handwriting text-[#2c221e] text-base mt-2">
                      Moment inoubliable ❤️
                    </p>
                  </div>
                )}

                {card.photoLayout === 'header' && (
                  <div className="w-full h-48 rounded-2xl overflow-hidden shadow-xl border border-white/20">
                    <img
                      src={card.photoUrl}
                      alt="Souvenir"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {card.photoLayout === 'circle' && (
                  <div className="h-36 w-36 rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl">
                    <img
                      src={card.photoUrl}
                      alt="Souvenir"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Message Body */}
            <div className="my-5 rounded-2xl bg-black/20 p-5 border border-white/10 backdrop-blur-sm">
              <p
                className={`text-base sm:text-lg leading-relaxed whitespace-pre-line font-sans ${
                  theme.id === 'letter' ? 'font-handwriting text-2xl text-[#2c221e]' : 'text-stone-100'
                }`}
              >
                {card.message || 'Que ta journée soit remplie de joie et de bénédictions !'}
              </p>
            </div>

            {/* Sender Signature */}
            <div className="mt-6 flex items-center justify-end border-t border-white/15 pt-4">
              <div className="text-right">
                <span className="text-xs text-stone-400 block">De la part de</span>
                <span className="font-handwriting text-2xl font-bold text-amber-400">
                  {card.senderName || 'Un ami cher'}
                </span>
              </div>
            </div>

            {/* Interactive Reactions toolbar (especially in Recipient view) */}
            {isRecipientView && (
              <div className="mt-8 pt-5 border-t border-white/15">
                <p className="text-center text-xs font-semibold text-stone-300 mb-3">
                  Envoyer une douce réaction à l’expéditeur :
                </p>
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  {[
                    { id: 'heart', emoji: '❤️', label: 'J’adore' },
                    { id: 'applause', emoji: '👏', label: 'Bravo' },
                    { id: 'happy', emoji: '🥰', label: 'Touché(e)' },
                    { id: 'sparkle', emoji: '✨', label: 'Magique' },
                  ].map((r) => {
                    const count = reactions?.[r.id] || 0;
                    return (
                      <button
                        key={r.id}
                        id={`react-btn-${r.id}`}
                        onClick={() => {
                          if (onReact) onReact(r.id);
                          confetti({ particleCount: 25, spread: 40, origin: { y: 0.8 } });
                        }}
                        className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm hover:bg-white/25 active:scale-95 transition-all shadow"
                      >
                        <span className="text-lg">{r.emoji}</span>
                        {count > 0 && (
                          <span className="text-xs font-bold text-white">{count}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Subtle Nuyoo footer tag */}
            <div className="mt-6 text-center">
              <span className="text-[10px] text-stone-400/80 font-medium">
                Créé avec ✨ Nuyoo
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
