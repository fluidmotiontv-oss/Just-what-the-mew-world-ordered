import React, { useState } from 'react';
import { Lock, ShieldCheck, KeyRound, Eye, EyeOff, Hash, AlertTriangle, FileCode } from 'lucide-react';
import { redactedSecretsVault } from '../data/ebookContent';
import { RedactedSecret } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface RedactedVaultSectionProps {
  onOpenStorefront: () => void;
  onOpenSecretaryBot: () => void;
}

export const RedactedVaultSection: React.FC<RedactedVaultSectionProps> = ({
  onOpenStorefront,
  onOpenSecretaryBot,
}) => {
  const [selectedSecret, setSelectedSecret] = useState<RedactedSecret>(redactedSecretsVault[0]);
  const [clearanceAttempted, setClearanceAttempted] = useState<boolean>(false);

  const handleInspectSecret = (sec: RedactedSecret) => {
    ambientAudio.playSound('seal');
    setSelectedSecret(sec);
    setClearanceAttempted(false);
  };

  const handleRequestClearance = () => {
    ambientAudio.playSound('seal');
    setClearanceAttempted(true);
  };

  return (
    <section id="vault-secrets" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-12">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-2">
          <Lock className="w-3.5 h-3.5" />
          <span>WEST COAST NZ SOVEREIGN ARCHIVE</span>
          <span aria-hidden="true">·</span>
          <span>EMBARGO CLEARANCE PROTOCOL</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
          Classified Invariants & Proprietary Secrets
        </h2>
        <p className="text-neutral-400 font-sans text-sm sm:text-base mt-2 leading-relaxed">
          Certain mathematical invariants, non-custodial liquidity vectors, and alpine hardware schematics are deliberately withheld from open public broadcast to prevent front-running and platform enclosement. Here is what is protected.
        </p>
      </div>

      {/* Main Grid: Secrets List + Deep Clearance Visualizer */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Secret Register Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-mono uppercase text-neutral-500 tracking-wider block mb-2">
            Registered Embargo Dossiers
          </span>

          {redactedSecretsVault.map(sec => {
            const isSelected = selectedSecret.id === sec.id;
            return (
              <div
                key={sec.id}
                onClick={() => handleInspectSecret(sec)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-[#121826] border-amber-500/60 shadow-[0_0_25px_rgba(245,158,11,0.15)]'
                    : 'bg-[#0a0e16] border-neutral-800/80 hover:border-neutral-700 hover:bg-[#0e131f]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className="text-amber-400/90 font-bold">{sec.codename}</span>
                  <span className="text-neutral-500">{sec.chapterRef}</span>
                </div>
                <h4 className="text-sm font-sans font-bold text-neutral-100">
                  {sec.title}
                </h4>
                <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-neutral-400">
                  <span className="text-rose-400/90">{sec.clearanceLevel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate max-w-[140px]">SHA: {sec.sha256Hash.substring(0, 12)}...</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Confidential Dossier Viewer (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0c111c] border border-amber-500/30 overflow-hidden shadow-2xl">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#080b12] border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block font-bold">
                  Dossier Inspection / West Coast NZ
                </span>
                <span className="text-xs font-mono text-neutral-300">
                  REF: {selectedSecret.codename}
                </span>
              </div>
            </div>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950/60 border border-rose-500/30 text-rose-300">
              {selectedSecret.clearanceLevel}
            </span>
          </div>

          {/* Dossier Image & Details */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Visual Header */}
            <div className="relative rounded-xl overflow-hidden border border-neutral-800 h-44 sm:h-52">
              <img
                src="/src/assets/images/classified_vault_secrets_1790639587292.jpg"
                alt="Classified Vault"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c111c] via-black/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
                <span className="text-amber-300 font-bold">{selectedSecret.title}</span>
                <span className="text-neutral-400">{selectedSecret.chapterRef}</span>
              </div>
            </div>

            {/* Cryptographic Hash */}
            <div className="p-3.5 rounded-xl bg-[#070910] border border-neutral-800 space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                <Hash className="w-3 h-3 text-amber-400" />
                <span>SHA-256 Invariant Checksum</span>
              </div>
              <code className="text-xs font-mono text-amber-300/90 break-all block">
                {selectedSecret.sha256Hash}
              </code>
            </div>

            {/* Public Redacted Excerpt */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider block">
                Authorized Public Excerpt
              </span>
              <div className="p-4 rounded-xl bg-[#090d15] border border-neutral-800 text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed">
                "{selectedSecret.publicExcerpt}"
              </div>
            </div>

            {/* Embargo Rationale */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider block">
                Security Embargo Rationale
              </span>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                {selectedSecret.rationale}
              </p>
            </div>

            {/* Interactive Clearance Check Simulator */}
            <div className="pt-2 border-t border-neutral-800/80 space-y-3">
              {clearanceAttempted ? (
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 space-y-2 animate-fade-in">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Clearance Status: Confidential Observer</span>
                  </div>
                  <p className="text-xs font-sans text-neutral-300 leading-relaxed">
                    SecretaryBot confirms this proprietary invariant remains encrypted under West Coast New Zealand sovereign seal. To unlock the complete, unredacted mathematical blueprints and source scripts, claim the physical sealed release or master archival package.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={onOpenStorefront}
                      className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-mono font-bold transition-all shadow-md"
                    >
                      Unlock in Master Vault
                    </button>
                    <button
                      onClick={() => setClearanceAttempted(false)}
                      className="text-xs font-mono text-neutral-400 hover:text-white"
                    >
                      Reset Query
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs font-mono text-neutral-400">
                    Status: <span className="text-amber-400">{selectedSecret.embargoStatus}</span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={handleRequestClearance}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-amber-400/40 text-neutral-200 text-xs font-mono transition-colors"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                      <span>Test Decryption Clearance</span>
                    </button>
                    <button
                      onClick={onOpenSecretaryBot}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-mono transition-colors"
                    >
                      <span>Ask SecretaryBot</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
