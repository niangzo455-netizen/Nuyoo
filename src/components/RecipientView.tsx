import React, { useEffect, useState } from 'react';
import { CardData, ThemeOption } from '../types';
import { THEMES, OCCASIONS } from '../data/constants';
import { InteractiveCardStage } from './InteractiveCardStage';
import {
  Sparkles,
  Heart,
  PlusCircle,
  Share2,
  Gift,
  ArrowRight,
  Loader2,
  AlertCircle,
  Home,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RecipientViewProps {
  cardId: string;
  initialCard?: CardData | null;
  onGoHome: () => void;
  onCreateNew: () => void;
}

export const RecipientView: React.FC<RecipientViewProps> = ({
  cardId,
  initialCard,
  onGoHome,
  onCreateNew,
}) => {
  const [card, setCard] = useState<CardData | null>(initialCard || null);
  const [loading, setLoading] = useState(!initialCard);
  const [error, setError] = useState<string | null>(null);
  const [reactions, setReactions] = useState<Record<string, number>>({});

  useEffect(() => {
    if (initialCard) {
      setCard(initialCard);
      setReactions(initialCard.reactions || {});
      return;
    }

    const fetchCard = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/cards/${cardId}`);
        if (!res.ok) {
          throw new Error('Carte introuvable');
        }
        const data: CardData = await res.json();
        setCard(data);
        setReactions(data.reactions || {});
      } catch (err: any) {
        console.error('Fetch card error:', err);
        setError('Cette carte de vœux n’existe pas ou a expiré.');
      } finally {
        setLoading(false);
      }
    };

    fetchCard();
  }, [cardId, initialCard]);

  const handleReact = async (reactionType: string) => {
    // Optimistic update
    setReactions((prev) => ({
      ...prev,
      [reactionType]: (prev[reactionType] || 0) + 1,
    }));

    try {
      await fetch(`/api/cards/${cardId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reactionType }),
      });
    } catch (err) {
      console.error('Error recording reaction:', err);
    }
  };

  const theme: ThemeOption =
    THEMES.find((t) => t.id === card?.theme) || THEMES[0];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#0F0F0F] text-[#E0E0E0]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-4">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
        <h2 className="font-display text-xl font-light text-white">
          Ouverture de la surprise en cours...
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">Préparation de vos vœux...</p>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#0F0F0F] text-[#E0E0E0]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 mb-4">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h2 className="font-display text-2xl font-light text-white">Oups ! Carte introuvable</h2>
        <p className="text-xs text-white/50 mt-2 max-w-sm font-light">
          {error || 'Le lien semble incorrect ou la carte n’est plus disponible.'}
        </p>
        <button
          onClick={onGoHome}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-xs sm:text-sm font-semibold text-black hover:from-amber-400 hover:to-orange-500 transition-colors"
        >
          <Home className="h-4 w-4" />
          <span>Aller sur l'accueil Nuyoo</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen relative flex flex-col items-center justify-between p-4 sm:p-8 bg-gradient-to-b ${theme.bgGradient} text-[#E0E0E0] overflow-x-hidden`}
    >
      {/* Background ambient elements */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-black/40" />

      {/* Header Bar */}
      <header className="relative z-10 w-full max-w-xl flex items-center justify-between py-4">
        <button
          onClick={onGoHome}
          className="flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white transition-colors"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-black font-serif italic text-xs font-bold shadow-md shadow-orange-500/20">
            N
          </div>
          <span className="font-display text-sm tracking-tight text-white font-medium">Nuyoo</span>
        </button>

        <span className="text-[11px] font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          Surprise personnalisée ✨
        </span>
      </header>

      {/* Main Interactive Surprise Stage */}
      <main className="relative z-10 w-full max-w-xl my-auto py-6">
        <InteractiveCardStage
          card={card}
          isRecipientView={true}
          onReact={handleReact}
          reactions={reactions}
        />
      </main>

      {/* Viral Footer CTA: Create your own surprise */}
      <footer className="relative z-10 w-full max-w-xl mt-10 mb-4 pt-6 border-t border-white/10 text-center space-y-4">
        <div className="rounded-3xl border border-white/10 bg-[#141414]/90 p-6 backdrop-blur-md">
          <h3 className="font-display text-base sm:text-lg font-light text-white mb-1">
            Tu veux envoyer une surprise à quelqu’un ?
          </h3>
          <p className="text-xs text-white/50 max-w-sm mx-auto mb-4 leading-relaxed font-light">
            Crée toi aussi une carte de vœux animée avec notre IA et envoie-la sur WhatsApp en 2 minutes.
          </p>
          <button
            id="recipient-create-own-btn"
            onClick={onCreateNew}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-7 py-3 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Créer ma propre carte</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[11px] text-white/40 font-light">
          Nuyoo • Cartes de vœux numériques interactives
        </p>
      </footer>
    </div>
  );

};
