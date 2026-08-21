import React, { useState } from 'react';
import { CardData } from '../types';
import {
  Check,
  Copy,
  Share2,
  ExternalLink,
  Sparkles,
  QrCode,
  Heart,
  PlusCircle,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CardSuccessModalProps {
  card: CardData;
  cardUrl: string;
  onClose: () => void;
  onViewCard: () => void;
  onCreateAnother: () => void;
}

export const CardSuccessModal: React.FC<CardSuccessModalProps> = ({
  card,
  cardUrl,
  onClose,
  onViewCard,
  onCreateAnother,
}) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(cardUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getWhatsAppShareUrl = () => {
    const greeting = card.recipientName ? `Coucou ${card.recipientName} ✨` : 'Coucou ✨';
    const text = `${greeting} J’ai préparé une jolie surprise spécialement pour toi sur Nuyoo ! Clique ici pour l’ouvrir : ${cardUrl}`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 text-center shadow-2xl space-y-6">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Celebration Header */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 shadow-xl shadow-amber-500/20">
          <Sparkles className="h-8 w-8 text-black" />
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
            Création réussie
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
            🎉 Ta carte est prête !
          </h2>
          <p className="text-xs text-white/60 mt-2 font-light">
            Il ne te reste plus qu’à envoyer le lien à{' '}
            <strong className="text-amber-400 font-medium">
              {card.recipientName || 'ton destinataire'}
            </strong>
            . Il n’aura pas besoin de créer de compte pour la lire.
          </p>
        </div>

        {/* Link box */}
        <div className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-3 flex items-center justify-between gap-3">
          <span className="text-xs text-white/70 truncate text-left font-mono font-light pl-2">
            {cardUrl}
          </span>
          <button
            id="copy-card-link-btn"
            onClick={handleCopy}
            className={`shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-95 ${
              copied
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                <span>Copié !</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copier</span>
              </>
            )}
          </button>
        </div>

        {/* Main Sharing Buttons */}
        <div className="space-y-3">
          {/* WhatsApp Direct Share */}
          <a
            id="whatsapp-share-btn"
            href={getWhatsAppShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-sm sm:text-base font-semibold text-black shadow-xl shadow-[#25D366]/20 hover:bg-[#20bd5a] active:scale-95 transition-all"
          >
            <Share2 className="h-5 w-5" />
            <span>Partager sur WhatsApp</span>
          </a>

          {/* View recipient experience */}
          <button
            id="view-created-card-btn"
            onClick={onViewCard}
            className="w-full flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-xs sm:text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all"
          >
            <ExternalLink className="h-4 w-4 text-amber-500" />
            <span>Voir l’expérience du destinataire</span>
          </button>
        </div>

        {/* Secondary options: QR code toggle & Create another */}
        <div className="pt-2 flex items-center justify-center gap-4 text-xs font-light">
          <button
            onClick={() => setShowQr(!showQr)}
            className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors"
          >
            <QrCode className="h-4 w-4 text-amber-500" />
            <span>{showQr ? 'Masquer le QR Code' : 'Afficher le QR Code'}</span>
          </button>

          <span className="text-white/20">•</span>

          <button
            onClick={onCreateAnother}
            className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-medium transition-colors"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Créer une autre carte</span>
          </button>
        </div>

        {/* QR Code expansion */}
        {showQr && (
          <div className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-5 flex flex-col items-center animate-in fade-in duration-200">
            <div className="p-3 bg-white rounded-xl shadow-lg">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  cardUrl
                )}`}
                alt="QR Code de la carte"
                className="w-36 h-36"
              />
            </div>
            <p className="text-[11px] text-white/40 mt-2 font-light">
              Fais scanner ce code avec l'appareil photo d'un smartphone
            </p>
          </div>
        )}
      </div>
    </div>
  );

};
