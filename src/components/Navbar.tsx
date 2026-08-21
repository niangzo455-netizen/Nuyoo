import React from 'react';
import { Sparkles, Compass, HelpCircle, PlusCircle } from 'lucide-react';

interface NavbarProps {
  onStartCreate: () => void;
  onOpenExamples: () => void;
  onOpenHowItWorks: () => void;
  currentView: 'home' | 'create' | 'recipient';
}

export const Navbar: React.FC<NavbarProps> = ({
  onStartCreate,
  onOpenExamples,
  onOpenHowItWorks,
  currentView,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0F0F0F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        {/* Brand Logo */}
        <button
          id="nav-brand-btn"
          onClick={() => (window.location.hash = '')}
          className="group flex items-center gap-3 text-left transition-transform active:scale-95"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 shadow-lg shadow-orange-900/20 transition-all group-hover:scale-105">
            <span className="font-display text-xl font-bold text-white">N</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-semibold tracking-tight text-white">
                Nuyoo
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                Studio
              </span>
            </div>
            <p className="text-[11px] text-white/50 hidden sm:block">
              Cartes de vœux numériques & IA
            </p>
          </div>
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            id="nav-examples-btn"
            onClick={onOpenExamples}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Compass className="h-4 w-4 text-amber-500" />
            <span className="hidden sm:inline">Exemples</span>
          </button>

          <button
            id="nav-how-it-works-btn"
            onClick={onOpenHowItWorks}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <HelpCircle className="h-4 w-4 text-white/40" />
            <span className="hidden sm:inline">Comment ça marche</span>
          </button>

          {currentView !== 'create' ? (
            <button
              id="nav-create-btn"
              onClick={onStartCreate}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
            >
              <PlusCircle className="h-4 w-4 stroke-[2.5]" />
              <span>Créer une carte</span>
            </button>
          ) : (
            <button
              id="nav-quit-btn"
              onClick={() => (window.location.hash = '')}
              className="rounded-full border border-white/20 px-4 py-2 text-xs sm:text-sm text-white/70 hover:bg-white/5 hover:text-white transition-all"
            >
              Quitter
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

