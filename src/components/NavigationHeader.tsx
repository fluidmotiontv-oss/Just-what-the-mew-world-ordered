import React from 'react';
import { Volume2, VolumeX, Shield, BookOpen, Compass, KeyRound } from 'lucide-react';
import { ambientAudio } from '../audio/ambientAudio';

interface NavigationHeaderProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenReader: () => void;
  onOpenStorefront: () => void;
  onOpenSecretaryBot: () => void;
  onOpenClassifiedVault: () => void;
  onOpenFlyerDemo: () => void;
  onOpenSoftwareSignup: () => void;
  onOpenIngestionModal: () => void;
  onScrollToSpatialGallery: () => void;
  onOpenBroadcastStudio?: () => void;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  isMuted,
  onToggleMute,
  onOpenReader,
  onOpenStorefront,
  onOpenSecretaryBot,
  onOpenClassifiedVault,
  onOpenFlyerDemo,
  onOpenSoftwareSignup,
  onOpenIngestionModal,
  onScrollToSpatialGallery,
  onOpenBroadcastStudio,
}) => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-[#080b11]/90 backdrop-blur-md border-b border-neutral-800/80">
      {/* Zone 1: Single-element Brand Title Wordmark */}
      <a
        href="#top"
        className="group flex items-center gap-2.5 text-neutral-100 hover:text-amber-300 transition-colors"
      >
        <span className="font-serif text-sm sm:text-base font-bold tracking-tight text-neutral-100 group-hover:text-amber-300 transition-colors whitespace-nowrap">
          Just What the New World Ordered
        </span>
        <span className="hidden lg:inline text-xs font-mono text-neutral-500">
          / West Coast New Zealand
        </span>
      </a>

      {/* Zone 2: 4-6 Clean text navigation links */}
      <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-xs font-mono tracking-wider text-neutral-400">
        <button
          onClick={onScrollToSpatialGallery}
          className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors whitespace-nowrap text-left flex items-center gap-1"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>3D Spatial Gallery</span>
        </button>
        <button
          onClick={onOpenIngestionModal}
          className="hover:text-amber-300 transition-colors whitespace-nowrap text-left"
        >
          Ingest Docs
        </button>
        <button
          onClick={onOpenFlyerDemo}
          className="text-neutral-300 hover:text-cyan-300 transition-colors whitespace-nowrap text-left"
        >
          $9 Flyer
        </button>
        {onOpenBroadcastStudio && (
          <button
            onClick={onOpenBroadcastStudio}
            className="text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap text-left flex items-center gap-1 font-bold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Dragon9 Script</span>
          </button>
        )}
        <a
          href="#manuscript"
          className="hover:text-amber-300 transition-colors whitespace-nowrap"
        >
          Manuscript
        </a>
        <button
          onClick={onOpenSecretaryBot}
          className="hover:text-amber-300 transition-colors whitespace-nowrap text-left"
        >
          SecretaryBot
        </button>
        <button
          onClick={onOpenClassifiedVault}
          className="hover:text-amber-300 transition-colors whitespace-nowrap text-left"
        >
          Classified Vault
        </button>
        <a
          href="#editions"
          className="hover:text-amber-300 transition-colors whitespace-nowrap"
        >
          Editions
        </a>
      </nav>

      {/* Zone 3: 1-2 Primary actions */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Ingest Documents Button */}
        <button
          onClick={onOpenIngestionModal}
          title="Ingest documents into 3D Spatial Gallery"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-cyan-400 text-xs font-mono text-cyan-300 hover:text-white transition-all whitespace-nowrap"
        >
          <span>+ Ingest Docs</span>
        </button>

        {/* Ocean & 432Hz Soundscape Toggle */}
        <button
          onClick={onToggleMute}
          title={isMuted ? 'Turn on West Coast ocean & 432Hz soundscape' : 'Mute soundscape'}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          )}
          <span className="hidden xl:inline">
            {isMuted ? 'Sound Off' : '432Hz Wave'}
          </span>
        </button>

        {/* Quick Launch $9 Flyer Demo CTA */}
        <button
          onClick={onOpenFlyerDemo}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold transition-all hover:scale-105 whitespace-nowrap"
        >
          <span>$9 Flyer Demo</span>
        </button>

        {/* Primary Buy / Vault CTA */}
        <button
          onClick={onOpenStorefront}
          className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs tracking-wide shadow-[0_0_15px_rgba(245,158,11,0.25)] transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Full Book ($29)</span>
        </button>
      </div>
    </header>
  );
};
