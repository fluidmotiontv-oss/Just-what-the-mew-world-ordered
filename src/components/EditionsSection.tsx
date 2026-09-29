import React from 'react';
import { Check, Shield, Sparkles, Download, ExternalLink } from 'lucide-react';
import { pricingEditions } from '../data/ebookContent';
import { ambientAudio } from '../audio/ambientAudio';

interface EditionsSectionProps {
  onOpenStorefront: () => void;
  onOpenFlyerDemo?: () => void;
  onOpenSoftwareSignup?: () => void;
}

export const EditionsSection: React.FC<EditionsSectionProps> = ({
  onOpenStorefront,
  onOpenFlyerDemo,
  onOpenSoftwareSignup,
}) => {
  return (
    <section id="editions" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-neutral-800/80">
      <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400">
          <Shield className="w-3.5 h-3.5" />
          <span>WEST COAST NZ VAULT PACKAGES</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
          Claim Your Sovereign Codex
        </h2>
        <p className="text-neutral-400 text-xs sm:text-sm font-sans leading-relaxed">
          Start with the accessible $9 Tactical Field Flyer demonstration, or unlock the complete 284-page Master Codex ($29) with Level-4 classified secrets and VIP software beta access.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
        {pricingEditions.map(ed => (
          <div
            key={ed.id}
            className={`relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[#0c101a] border transition-all ${
              ed.isPopular
                ? 'border-amber-500 shadow-[0_0_40px_rgba(245,158,11,0.18)] scale-[1.02] z-10'
                : ed.id === 'flyer-demonstration'
                ? 'border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.12)]'
                : 'border-neutral-800 hover:border-neutral-700'
            }`}
          >
            {ed.badge && (
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase shadow-md ${
                  ed.id === 'flyer-demonstration'
                    ? 'bg-cyan-500 text-neutral-950'
                    : 'bg-amber-500 text-neutral-950'
                }`}
              >
                {ed.badge}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                  {ed.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed font-sans line-clamp-2">
                  {ed.description}
                </p>
              </div>

              <div className="flex items-baseline gap-2 py-1">
                <span className="text-3xl sm:text-4xl font-bold font-sans text-white tabular-nums">
                  ${ed.price}
                </span>
                {ed.originalPrice && (
                  <span className="text-sm font-sans line-through text-neutral-500 tabular-nums">
                    ${ed.originalPrice}
                  </span>
                )}
                <span className="text-xs font-mono text-neutral-400">USD</span>
              </div>

              <div className="space-y-2 border-t border-neutral-800/80 pt-3">
                {ed.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        ed.id === 'flyer-demonstration' ? 'text-cyan-400' : 'text-amber-400'
                      }`}
                    />
                    <span className="leading-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-neutral-800/80 space-y-2">
              <button
                onClick={() => {
                  ambientAudio.playSound('click');
                  if (ed.id === 'flyer-demonstration' && onOpenFlyerDemo) {
                    onOpenFlyerDemo();
                  } else {
                    onOpenStorefront();
                  }
                }}
                className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide transition-all shadow-md ${
                  ed.isPopular
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 hover:scale-105'
                    : ed.id === 'flyer-demonstration'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 hover:scale-105'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 hover:border-amber-400/40'
                }`}
              >
                {ed.ctaText}
              </button>

              <div className="flex flex-wrap gap-1 justify-center">
                {ed.formatIncludes.map((fmt, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-950 text-neutral-500 border border-neutral-800/80"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Software Beta Callout Banner */}
      {onOpenSoftwareSignup && (
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0a0e18] to-amber-950/20 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Autonomous Software Release Queue
            </span>
            <p className="text-xs sm:text-sm text-neutral-300 font-sans">
              Waiting for Dragon9 Chronometer OS or SecretaryBot Desktop? Register your sovereign node handle.
            </p>
          </div>
          <button
            onClick={onOpenSoftwareSignup}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-mono transition-all shrink-0"
          >
            <span>Register for Software Beta</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
};
