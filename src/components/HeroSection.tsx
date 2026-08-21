import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Gift,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { OCCASIONS, SAMPLE_CARDS } from '../data/constants';
import { OccasionId, CardData } from '../types';
import { playChimeSound } from '../utils/audio';

interface HeroSectionProps {
  onStartCreate: (occasionId?: OccasionId) => void;
  onSelectSample: (sample: CardData) => void;
  onOpenHowItWorks: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartCreate,
  onSelectSample,
  onOpenHowItWorks,
}) => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const handleOpenDemo = () => {
    setIsDemoOpen(true);
    playChimeSound('open');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ea580c', '#fbbf24', '#ffffff'],
    });
  };

  const handleResetDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDemoOpen(false);
  };

  return (
    <div className="relative overflow-hidden pt-8 pb-20 sm:pt-14 sm:pb-28">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-amber-500/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Main Hero grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#E0E0E0] backdrop-blur-md mb-6 hover:border-amber-500/40 transition-colors">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Studio de création interactive & IA en Wolof & Français</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.12]">
              Transformez vos mots en une{' '}
              <span className="font-normal bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                expérience inoubliable.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Créez une carte interactive et émotionnelle pour quelqu’un qui compte pour vous, sublimée par notre IA et partageable en 1 clic sur WhatsApp.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-create-btn"
                onClick={() => onStartCreate()}
                className="group w-full sm:w-auto flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3.5 text-base font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
              >
                <span>Créer ma carte</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-sample-btn"
                onClick={() => onSelectSample(SAMPLE_CARDS[0])}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-base font-medium text-white hover:bg-white/10 hover:border-white/30 transition-all"
              >
                <Gift className="h-4 w-4 text-amber-400" />
                <span>Tester un exemple</span>
              </button>
            </div>

            {/* Trust points */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-white/50">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-500" />
                <span>Sans inscription requise</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-500" />
                <span>Prêt en 2 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-500" />
                <span>100% optimisé WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Right: Live Interactive Demo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm">
              <div className="relative rounded-3xl border border-white/10 bg-[#1A1A1A] p-6 shadow-2xl shadow-black relative overflow-hidden">
                {/* Decorative header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-xs">
                  <span className="text-white/40 uppercase tracking-[0.15em] text-[10px]">
                    Aperçu en direct
                  </span>
                  <span className="text-amber-400 font-medium text-xs flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Interactif
                  </span>
                </div>

                {/* Envelope simulation card */}
                <div
                  id="hero-envelope-demo"
                  onClick={!isDemoOpen ? handleOpenDemo : undefined}
                  className={`relative min-h-[310px] rounded-2xl transition-all duration-700 cursor-pointer overflow-hidden flex flex-col items-center justify-center p-6 ${
                    isDemoOpen
                      ? 'bg-[#080808] border border-amber-500/30 text-white shadow-2xl'
                      : 'bg-[#080808] border border-white/10 hover:border-amber-500/40 hover:shadow-xl'
                  }`}
                >
                  {!isDemoOpen ? (
                    <div className="text-center flex flex-col items-center space-y-4">
                      {/* Envelope illustration */}
                      <div className="relative h-24 w-32 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 border border-amber-400/40 shadow-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
                        <div className="absolute -top-3 h-8 w-20 bg-amber-700 rounded-b-xl border-b border-amber-400/40 shadow" />
                        <div className="z-10 h-10 w-10 rounded-full bg-rose-600 border-2 border-rose-300 shadow-md flex items-center justify-center text-white text-xs font-bold font-serif">
                          N
                        </div>
                      </div>

                      <div>
                        <p className="font-display font-medium text-white text-base">
                          Une surprise t’attend...
                        </p>
                        <p className="text-xs text-white/40 mt-1">
                          Pour Aminata, de la part de Cheikh
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold text-black shadow-md shadow-amber-500/20 animate-bounce">
                        <Sparkles className="h-3.5 w-3.5" />
                        Ouvrir la surprise
                      </span>
                    </div>
                  ) : (
                    <div className="w-full text-center space-y-3 animate-in fade-in zoom-in duration-500">
                      <div className="flex justify-center">
                        <span className="rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                          🎂 Anniversaire
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-medium text-amber-200">
                        Joyeux Anniversaire !
                      </h3>

                      <p className="text-xs text-white/80 leading-relaxed font-sans italic bg-[#1A1A1A] p-4 rounded-xl border border-white/10">
                        « Que cette nouvelle année t’apporte santé, bonheur et d’infinies bénédictions. Yàlla na nga dund lu yàgg te andak wér ! 🎉 »
                      </p>

                      <p className="text-xs font-handwriting text-amber-400 text-right text-lg">
                        — Cheikh ❤️
                      </p>

                      <div className="pt-3 flex items-center justify-between border-t border-white/10">
                        <button
                          onClick={handleResetDemo}
                          className="text-[11px] text-white/40 hover:text-white transition-colors"
                        >
                          Refermer
                        </button>
                        <button
                          onClick={() => onStartCreate('birthday')}
                          className="text-xs font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1"
                        >
                          Créer la mienne <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Subtle bottom aura */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/10 blur-[60px] rounded-full pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Occasion Quick-start grid */}
        <div className="mt-24 sm:mt-32">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
              Collections
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
              Pour quelle occasion souhaitez-vous écrire ?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {OCCASIONS.slice(0, 10).map((occ) => (
              <button
                key={occ.id}
                id={`quick-occasion-${occ.id}`}
                onClick={() => onStartCreate(occ.id)}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 text-center transition-all hover:border-amber-500/40 hover:bg-[#222222] hover:-translate-y-0.5 active:scale-95"
              >
                <span className="text-3xl sm:text-4xl mb-3 transition-transform group-hover:scale-110">
                  {occ.emoji}
                </span>
                <span className="font-display text-sm font-medium text-white group-hover:text-amber-400 transition-colors">
                  {occ.label}
                </span>
                <span className="text-[11px] text-white/40 mt-1 line-clamp-1">
                  {occ.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3 Simple Steps */}
        <div className="mt-28 rounded-3xl border border-white/10 bg-[#141414] p-8 sm:p-14 relative overflow-hidden">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">
              Processus
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-white mt-1">
              Comment fonctionne Nuyoo ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative rounded-2xl bg-[#1A1A1A] border border-white/5 p-6 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 mb-4 font-display font-bold text-base">
                1
              </div>
              <h3 className="font-display text-base font-medium text-white mb-2">
                Personnalisez
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Choisissez une occasion, une ambiance visuelle, et rédigez votre message. Vous pouvez l’enrichir d'expressions chaleureuses ou demander à l’IA de le sublimer.
              </p>
            </div>

            <div className="relative rounded-2xl bg-[#1A1A1A] border border-white/5 p-6 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-4 font-display font-bold text-base">
                2
              </div>
              <h3 className="font-display text-base font-medium text-white mb-2">
                Créez & Animez
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Ajoutez une belle photo souvenir si vous le souhaitez et choisissez l’animation d’ouverture (enveloppe scellée, boîte cadeau, parchemin...).
              </p>
            </div>

            <div className="relative rounded-2xl bg-[#1A1A1A] border border-white/5 p-6 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 font-display font-bold text-base">
                3
              </div>
              <h3 className="font-display text-base font-medium text-white mb-2">
                Partagez en 1 Clic
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Générez votre lien unique et envoyez-le par WhatsApp ou SMS. Le destinataire clique et vit instantanément une expérience magique et émouvante.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              id="steps-start-btn"
              onClick={() => onStartCreate()}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-8 py-3.5 text-sm font-bold hover:bg-amber-400 transition-all shadow-xl shadow-white/5"
            >
              <Zap className="h-4 w-4" />
              <span>Créer ma carte maintenant</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

