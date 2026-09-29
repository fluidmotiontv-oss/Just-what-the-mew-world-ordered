import React from 'react';
import { BookOpen, Sparkles, Shield, Bot, Compass, ArrowRight, Lock, Zap } from 'lucide-react';
import { ebookMetadata } from '../data/ebookContent';
import { ThreeHardcoverViewer } from './ThreeHardcoverViewer';
import { ambientAudio } from '../audio/ambientAudio';

interface HeroSectionProps {
  onOpenReader: () => void;
  onOpenStorefront: () => void;
  onOpenSecretaryBot: () => void;
  onOpenFlyerDemo: () => void;
  onOpenSoftwareSignup: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenReader,
  onOpenStorefront,
  onOpenSecretaryBot,
  onOpenFlyerDemo,
  onOpenSoftwareSignup,
}) => {
  return (
    <section className="relative pt-8 pb-16 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Subtle Scenic Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Split Grid: Editorial Pitch on Left, 3D Tome on Right */}
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Title & Strategic Manifesto (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Geographic Origin Kicker (Zero-Pill clean typography) */}
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>ORIGIN: WEST COAST NEW ZEALAND</span>
            <span aria-hidden="true">·</span>
            <span>$9 ENTRY FLYER AVAILABLE</span>
            <span aria-hidden="true">·</span>
            <span>SOVEREIGN ARCHIVE 2026</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-white leading-[1.08] text-balance">
            {ebookMetadata.title}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl font-sans text-neutral-300 font-medium leading-snug">
            {ebookMetadata.subtitle}
          </p>

          {/* Editorial Lead Paragraph */}
          <p className="text-sm sm:text-base text-neutral-400 font-sans leading-relaxed max-w-2xl">
            {ebookMetadata.leadSummary} Experience the raw power WebGL 3D flyer below or dive into the $9 shortened operational demonstration.
          </p>

          {/* Metadata String (Zero-pill discipline) */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400 pt-1">
            <span className="text-cyan-400 font-bold">$9 Distilled Flyer Demo</span>
            <span aria-hidden="true">·</span>
            <span>$29 Master Codex (284 Pages)</span>
            <span aria-hidden="true">·</span>
            <span>54-Minute Invariant</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-400">Level-4 Embargo Active</span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
            {/* $9 Flyer Demo - Primary Entry Attraction */}
            <button
              onClick={() => {
                ambientAudio.playSound('page');
                onOpenFlyerDemo();
              }}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Launch $9 Demonstration</span>
            </button>

            {/* Read Full Manuscript Preview */}
            <button
              onClick={() => {
                ambientAudio.playSound('page');
                onOpenReader();
              }}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 hover:border-amber-400/50 text-sm font-mono transition-all"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Full Manuscript</span>
            </button>

            {/* Acquire Full Codex $29 */}
            <button
              onClick={() => {
                ambientAudio.playSound('click');
                onOpenStorefront();
              }}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:border-amber-500/60 text-sm font-mono transition-all"
            >
              <Shield className="w-4 h-4" />
              <span>Full Codex ($29)</span>
            </button>
          </div>
        </div>

        {/* Right Column: Raw Power WebGL 3D Flyer & Tome (5 cols) */}
        <div className="lg:col-span-5 flex justify-center">
          <ThreeHardcoverViewer
            onOpenReader={onOpenReader}
            onOpenFlyerDemo={onOpenFlyerDemo}
          />
        </div>
      </div>
    </section>
  );
};
