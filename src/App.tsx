/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CardCreatorWizard } from './components/CardCreatorWizard';
import { RecipientView } from './components/RecipientView';
import { CardSuccessModal } from './components/CardSuccessModal';
import { ExamplesModal } from './components/ExamplesModal';
import { HowItWorksModal } from './components/HowItWorksModal';
import { CardData, OccasionId } from './types';
import { SAMPLE_CARDS } from './data/constants';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'create' | 'recipient'>('home');
  const [recipientCardId, setRecipientCardId] = useState<string | null>(null);
  const [recipientCardData, setRecipientCardData] = useState<CardData | null>(null);

  // Creator state
  const [initialOccasion, setInitialOccasion] = useState<OccasionId>('birthday');
  const [templateCard, setTemplateCard] = useState<CardData | null>(null);

  // Success modal state
  const [createdCard, setCreatedCard] = useState<CardData | null>(null);
  const [createdCardUrl, setCreatedCardUrl] = useState<string>('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Other modals
  const [isExamplesOpen, setIsExamplesOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  // Parse URL hash for recipient view (e.g. #c=xyz or path /c/xyz)
  useEffect(() => {
    const parseRoute = () => {
      const hash = window.location.hash;
      const pathname = window.location.pathname;

      if (hash.startsWith('#c=')) {
        const id = hash.replace('#c=', '');
        if (id) {
          // Check if it's one of our preloaded samples
          const sample = SAMPLE_CARDS.find((s) => s.id === id);
          if (sample) {
            setRecipientCardData(sample);
          } else {
            setRecipientCardData(null);
          }
          setRecipientCardId(id);
          setCurrentView('recipient');
          return;
        }
      }

      if (pathname.startsWith('/c/')) {
        const id = pathname.replace('/c/', '');
        if (id) {
          const sample = SAMPLE_CARDS.find((s) => s.id === id);
          if (sample) {
            setRecipientCardData(sample);
          } else {
            setRecipientCardData(null);
          }
          setRecipientCardId(id);
          setCurrentView('recipient');
          return;
        }
      }

      // Default back to home if not in creator mode
      if (currentView === 'recipient') {
        setCurrentView('home');
      }
    };

    parseRoute();
    window.addEventListener('hashchange', parseRoute);
    return () => window.removeEventListener('hashchange', parseRoute);
  }, []);

  const handleStartCreate = (occId?: OccasionId) => {
    setInitialOccasion(occId || 'birthday');
    setTemplateCard(null);
    setCurrentView('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUseTemplate = (card: CardData) => {
    setTemplateCard(card);
    setInitialOccasion(card.occasion);
    setCurrentView('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSample = (sample: CardData) => {
    window.location.hash = `#c=${sample.id}`;
  };

  const handleCardCreated = (card: CardData, url: string) => {
    setCreatedCard(card);
    setCreatedCardUrl(url);
    setIsSuccessModalOpen(true);
  };

  const handleViewRecipientCardFromSuccess = () => {
    setIsSuccessModalOpen(false);
    if (createdCard) {
      setRecipientCardId(createdCard.id);
      setRecipientCardData(createdCard);
      window.location.hash = `#c=${createdCard.id}`;
      setCurrentView('recipient');
    }
  };

  const handleCreateAnother = () => {
    setIsSuccessModalOpen(false);
    setTemplateCard(null);
    setCurrentView('create');
  };

  const handleGoHome = () => {
    window.location.hash = '';
    setCurrentView('home');
    setRecipientCardId(null);
    setRecipientCardData(null);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#E0E0E0] flex flex-col justify-between selection:bg-amber-500 selection:text-black font-sans">
      {/* Recipient View: Dedicated Full-Screen Immersive Surprise Mode */}
      {currentView === 'recipient' && recipientCardId ? (
        <RecipientView
          cardId={recipientCardId}
          initialCard={recipientCardData}
          onGoHome={handleGoHome}
          onCreateNew={() => handleStartCreate()}
        />
      ) : (
        <>
          {/* Main Top Navigation */}
          <Navbar
            currentView={currentView}
            onStartCreate={() => handleStartCreate()}
            onOpenExamples={() => setIsExamplesOpen(true)}
            onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
          />

          {/* Main Content Area */}
          <main className="flex-1">
            {currentView === 'home' && (
              <HeroSection
                onStartCreate={handleStartCreate}
                onSelectSample={handleSelectSample}
                onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
              />
            )}

            {currentView === 'create' && (
              <CardCreatorWizard
                initialOccasion={initialOccasion}
                templateCard={templateCard}
                onCancel={handleGoHome}
                onCardCreated={handleCardCreated}
              />
            )}
          </main>

          {/* Clean App Footer */}
          {currentView === 'home' && (
            <footer className="border-t border-white/10 bg-[#0F0F0F] py-10 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/50 font-light">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-black font-serif italic text-xs font-bold shadow-md shadow-orange-500/20">
                    N
                  </div>
                  <span className="font-display font-medium text-sm text-white">
                    Nuyoo
                  </span>
                  <span>• Cartes de vœux numériques interactives</span>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    onClick={() => setIsHowItWorksOpen(true)}
                    className="hover:text-amber-400 transition-colors"
                  >
                    Comment ça marche
                  </button>
                  <button
                    onClick={() => setIsExamplesOpen(true)}
                    className="hover:text-amber-400 transition-colors"
                  >
                    Galerie d’exemples
                  </button>
                  <button
                    onClick={() => handleStartCreate()}
                    className="hover:text-amber-400 font-medium text-white/80 transition-colors"
                  >
                    Créer une carte
                  </button>
                </div>

                <p className="text-white/40">
                  Fait avec amour pour le monde entier ❤️
                </p>
              </div>
            </footer>
          )}
        </>
      )}


      {/* Card Created Success Share Modal */}
      {isSuccessModalOpen && createdCard && (
        <CardSuccessModal
          card={createdCard}
          cardUrl={createdCardUrl}
          onClose={() => setIsSuccessModalOpen(false)}
          onViewCard={handleViewRecipientCardFromSuccess}
          onCreateAnother={handleCreateAnother}
        />
      )}

      {/* Examples Inspiration Gallery Modal */}
      <ExamplesModal
        isOpen={isExamplesOpen}
        onClose={() => setIsExamplesOpen(false)}
        onUseTemplate={handleUseTemplate}
      />

      {/* How It Works Explanatory Modal */}
      <HowItWorksModal
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
        onStartCreate={() => handleStartCreate()}
      />
    </div>
  );
}
