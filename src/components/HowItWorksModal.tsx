import React from 'react';
import { X, Sparkles, Send, Share2, Smartphone, ShieldCheck, Heart } from 'lucide-react';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartCreate: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({
  isOpen,
  onClose,
  onStartCreate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-[#141414] shadow-2xl p-6 sm:p-8 my-8 text-white/80 space-y-6">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-white/40 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center sm:text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            Guide d’utilisation
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-light text-white mt-1">
            Comment fonctionne Nuyoo ?
          </h2>
          <p className="text-xs text-white/50 mt-1 font-light">
            Une expérience émotionnelle conçue pour rapprocher les cœurs, en toute simplicité.
          </p>
        </div>

        <div className="space-y-3.5">
          <div className="flex gap-4 p-4 rounded-2xl border border-white/10 bg-[#1A1A1A]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 font-medium">
              1
            </div>
            <div>
              <h3 className="font-display text-sm font-medium text-white">
                Rédigez ou laissez l’IA vous guider
              </h3>
              <p className="text-xs text-white/50 mt-1 leading-relaxed font-light">
                Exprimez vos sentiments librement. Vous pouvez choisir d’ajouter une touche Wolof authentique ou cliquer sur « ✨ Améliorer avec l'IA » pour obtenir un texte vibrant d'émotion.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 rounded-2xl border border-white/10 bg-[#1A1A1A]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 font-medium">
              2
            </div>
            <div>
              <h3 className="font-display text-sm font-medium text-white">
                Ajoutez photo & animation
              </h3>
              <p className="text-xs text-white/50 mt-1 leading-relaxed font-light">
                Choisissez une enveloppe scellée, une boîte cadeau ou un parchemin, et personnalisez avec une belle photo souvenir si vous le souhaitez.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 rounded-2xl border border-white/10 bg-[#1A1A1A]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium">
              3
            </div>
            <div>
              <h3 className="font-display text-sm font-medium text-white">
                Partagez le lien en 1 clic
              </h3>
              <p className="text-xs text-white/50 mt-1 leading-relaxed font-light">
                Envoyez le lien directement sur WhatsApp ou par message. Votre destinataire clique et ouvre sa surprise instantanément, sans aucune inscription !
              </p>
            </div>
          </div>
        </div>

        {/* Highlight points */}
        <div className="grid grid-cols-2 gap-3 text-xs text-white/60">
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#0F0F0F] border border-white/10">
            <Smartphone className="h-4 w-4 text-amber-500 shrink-0" />
            <span className="font-light">100% optimisé Mobile & WhatsApp</span>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#0F0F0F] border border-white/10">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="font-light">Confidentialité garantie</span>
          </div>
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            onClick={() => {
              onClose();
              onStartCreate();
            }}
            className="w-full sm:w-auto rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-7 py-3.5 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-500 active:scale-95 transition-all"
          >
            Créer ma carte maintenant
          </button>
        </div>
      </div>
    </div>
  );

};
