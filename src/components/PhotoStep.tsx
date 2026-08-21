import React, { useRef, useState } from 'react';
import { PhotoLayout } from '../types';
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Check,
  Camera,
  Sparkles,
  ArrowRight,
} from 'lucide-react';


interface PhotoStepProps {
  photoUrl?: string;
  onPhotoChange: (url?: string) => void;
  photoLayout: PhotoLayout;
  onLayoutChange: (layout: PhotoLayout) => void;
  onBack: () => void;
  onNext: () => void;
}

export const PhotoStep: React.FC<PhotoStepProps> = ({
  photoUrl,
  onPhotoChange,
  photoLayout,
  onLayoutChange,
  onBack,
  onNext,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  // Client-side image resizing and compression using Canvas
  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;

    setIsCompressing(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
          onPhotoChange(compressedDataUrl);
        }
        setIsCompressing(false);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const layouts: { id: PhotoLayout; label: string; icon: string; desc: string }[] = [
    {
      id: 'polaroid',
      label: 'Polaroïd',
      icon: '📸',
      desc: 'Style photo instantanée rétro',
    },
    {
      id: 'header',
      label: 'En-tête',
      icon: '🖼️',
      desc: 'Bannière élégante au sommet',
    },
    {
      id: 'circle',
      label: 'Médaillon',
      icon: '⭕',
      desc: 'Portrait circulaire raffiné',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center sm:text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
          Personnalisation visuelle
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
          Veux-tu ajouter une photo ?
        </h2>
        <p className="text-xs text-white/50 mt-1 font-light">
          Une photo de vous deux, un souvenir ou un portrait ajoute une dimension émotionnelle unique.
        </p>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {!photoUrl ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Option 1: Add photo */}
          <div
            id="photo-upload-dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="group flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#1A1A1A] p-8 text-center cursor-pointer hover:border-amber-500 hover:bg-[#222222] transition-all active:scale-98"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-3 group-hover:scale-110 transition-transform">
              <Camera className="h-7 w-7" />
            </div>
            <h3 className="font-display text-sm font-medium text-white">
              Oui, ajouter une photo
            </h3>
            <p className="text-xs text-white/40 mt-1 max-w-xs font-light">
              Clique pour choisir une image ou glisse-la ici depuis ton téléphone ou ordinateur.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white group-hover:bg-amber-500 group-hover:text-black transition-colors">
              <Upload className="h-3.5 w-3.5" />
              Parcourir mes photos
            </span>
          </div>

          {/* Option 2: Continue without photo */}
          <div
            id="photo-skip-box"
            onClick={onNext}
            className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#141414] p-8 text-center cursor-pointer hover:border-white/20 hover:bg-[#1A1A1A] transition-all active:scale-98"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-white/40 mb-3">
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="font-display text-sm font-medium text-white/70">
              Non, continuer sans photo
            </h3>
            <p className="text-xs text-white/40 mt-1 max-w-xs font-light">
              La carte sera magnifique uniquement avec le message et les animations.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-xs font-medium text-white/60">
              Passer cette étape
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Photo Preview Card */}
          <div className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 flex flex-col items-center">
            <div className="relative max-w-xs w-full flex justify-center">
              {photoLayout === 'polaroid' && (
                <div className="bg-white p-3.5 pb-6 rounded-lg shadow-2xl rotate-1 transform transition-transform hover:rotate-0">
                  <img
                    src={photoUrl}
                    alt="Photo souvenir"
                    className="w-56 h-56 object-cover rounded shadow-inner"
                  />
                  <p className="text-center font-handwriting text-[#2c221e] text-lg mt-2">
                    Pour toujours ❤️
                  </p>
                </div>
              )}

              {photoLayout === 'header' && (
                <div className="w-full h-44 rounded-xl overflow-hidden shadow-xl border border-white/20">
                  <img
                    src={photoUrl}
                    alt="Photo souvenir"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {photoLayout === 'circle' && (
                <div className="h-44 w-44 rounded-full overflow-hidden border-4 border-amber-500 shadow-2xl">
                  <img
                    src={photoUrl}
                    alt="Photo souvenir"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Actions: Change / Delete */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              >
                <Camera className="h-3.5 w-3.5 text-amber-500" />
                Changer la photo
              </button>

              <button
                type="button"
                onClick={() => onPhotoChange(undefined)}
                className="flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-300 hover:bg-red-500/20 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Supprimer
              </button>
            </div>
          </div>

          {/* Photo Layout Selector */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              Disposition de la photo
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {layouts.map((l) => {
                const isSelected = photoLayout === l.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onLayoutChange(l.id)}
                    className={`flex items-center justify-between rounded-2xl p-4 text-left transition-all active:scale-95 ${
                      isSelected
                        ? 'border border-amber-500 bg-amber-500/10 text-white'
                        : 'border border-white/10 bg-[#1A1A1A] text-white/80 hover:border-white/20 hover:bg-[#222222]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{l.icon}</span>
                      <div>
                        <p className="font-display text-sm font-medium">{l.label}</p>
                        <p className="text-xs text-white/40 font-light">{l.desc}</p>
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
        </div>
      )}

      {/* Navigation actions */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <button
          id="photo-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs sm:text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          Retour
        </button>

        <button
          id="photo-continue-btn"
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
