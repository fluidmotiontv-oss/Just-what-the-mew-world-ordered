import React, { useState } from 'react';
import {
  X,
  Check,
  ShieldCheck,
  Download,
  ExternalLink,
  Sparkles,
  HelpCircle,
  ShoppingBag,
  FileText,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { pricingEditions, ebookMetadata, chaptersData } from '../data/ebookContent';
import { PricingEdition } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface StorefrontVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StorefrontVaultModal: React.FC<StorefrontVaultModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    pricingEditions.find(e => e.isPopular)?.id || pricingEditions[0].id
  );
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState<boolean>(false);
  const [generatedKey, setGeneratedKey] = useState<string>('');

  if (!isOpen) return null;

  const selectedEdition =
    pricingEditions.find(e => e.id === selectedEditionId) || pricingEditions[0];

  const handleSimulatedCheckout = () => {
    setIsProcessing(true);
    ambientAudio.playSound('click');

    setTimeout(() => {
      setIsProcessing(false);
      setPurchaseSuccess(true);
      const mockKey = `NZ-WST-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      setGeneratedKey(mockKey);
      ambientAudio.playSound('success');

      try {
        confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#00f0ff', '#10b981', '#ffffff'],
        });
      } catch {
        // Fallback
      }
    }, 1100);
  };

  const handleDownloadSample = () => {
    ambientAudio.playSound('click');
    const sampleText = `=====================================================
${ebookMetadata.title.toUpperCase()}
Subtitle: ${ebookMetadata.subtitle}
Origin: ${ebookMetadata.origin}
Curated with: SecretaryBot
ISBN: ${ebookMetadata.isbn} | Released: ${ebookMetadata.releaseYear}
=====================================================
${ebookMetadata.leadSummary}

-----------------------------------------------------
PROLOGUE: THE UNTAMED EDGE OF THE TASMAN SEA
-----------------------------------------------------
${chaptersData[0].sections.map(s => s.title + '\n' + s.paragraphs.join('\n\n')).join('\n\n')}

-----------------------------------------------------
CHAPTER 01: BREAKING THE ESCAPEMENT WHEEL
-----------------------------------------------------
${chaptersData[1].sections.map(s => s.title + '\n' + s.paragraphs.join('\n\n')).join('\n\n')}

=====================================================
Full 284-page Master Codex & Unredacted Schematics
Available from the West Coast New Zealand Archive.
=====================================================`;

    const blob = new Blob([sampleText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Just_What_The_New_World_Ordered_Sample_Excerpts.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c101a] border border-amber-500/40 shadow-[0_0_60px_rgba(245,158,11,0.2)] overflow-hidden">
        {/* Top Vault Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#080b12]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  The Sovereign Vault Storefront
                </span>
                <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                  West Coast New Zealand
                </span>
              </div>
              <h2 className="text-xs sm:text-sm font-semibold text-neutral-200">
                {ebookMetadata.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-neutral-200">
          {purchaseSuccess ? (
            /* Purchase Success State */
            <div className="p-8 rounded-2xl bg-amber-950/30 border border-amber-500/50 text-center space-y-6 animate-fade-in">
              <div className="inline-flex p-4 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <Sparkles className="w-10 h-10 animate-bounce" />
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                  Clearance Granted & Codex Reserved
                </h3>
                <p className="text-neutral-300 font-sans mt-2 max-w-lg mx-auto text-sm sm:text-base">
                  Your acquisition of the <strong className="text-amber-400">{selectedEdition.name}</strong> is registered on the West Coast New Zealand sovereign ledger.
                </p>
              </div>

              {/* License Box */}
              <div className="p-4 rounded-xl bg-neutral-950/90 border border-neutral-800 max-w-md mx-auto">
                <span className="text-xs font-mono text-neutral-400 block mb-1">
                  Cryptographic Sovereign License:
                </span>
                <code className="text-lg font-mono font-bold text-amber-400 tracking-wider">
                  {generatedKey}
                </code>
              </div>

              {/* Instant Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadSample}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold font-sans shadow-lg transition-transform hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Complete Package Excerpts</span>
                </button>
                <button
                  onClick={() => setPurchaseSuccess(false)}
                  className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-xs transition-colors"
                >
                  View Other Editions
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Product Hero Banner */}
              <div className="grid md:grid-cols-3 gap-6 items-center p-6 rounded-2xl bg-gradient-to-br from-[#0c101a] via-[#101625] to-amber-950/20 border border-neutral-800">
                <div className="md:col-span-2 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                    <span>West Coast New Zealand Archive</span>
                    <span aria-hidden="true">·</span>
                    <span>Direct Release 2026</span>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                    {ebookMetadata.title}
                  </h1>

                  <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                    {ebookMetadata.leadSummary}
                  </p>

                  <div className="flex flex-wrap gap-2 text-xs font-mono text-neutral-400 pt-2">
                    <span>{ebookMetadata.pages} Pages</span>
                    <span aria-hidden="true">·</span>
                    <span>{ebookMetadata.wordCount}</span>
                    <span aria-hidden="true">·</span>
                    <span>ISBN {ebookMetadata.isbn}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-400">{ebookMetadata.classifiedRatio}</span>
                  </div>
                </div>

                {/* Free Sample Download Card */}
                <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex flex-col justify-between h-full space-y-3">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-400 block font-bold">
                      Risk-Free Excerpt
                    </span>
                    <p className="text-xs text-neutral-400 mt-1 font-sans">
                      Inspect the Prologue and Chapter 01 including the 54-minute invariant formula sheets.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadSample}
                    className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-mono transition-colors border border-neutral-700"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    <span>Download Excerpt (.txt)</span>
                  </button>
                </div>
              </div>

              {/* Pricing Editions Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="uppercase tracking-widest text-neutral-400">
                    Select Your Release Package
                  </span>
                  <span className="text-amber-400">
                    Includes 30-Day Sovereign Guarantee
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pricingEditions.map(edition => {
                    const isSelected = selectedEditionId === edition.id;
                    const isFlyer = edition.id === 'flyer-demonstration';
                    return (
                      <div
                        key={edition.id}
                        onClick={() => {
                          ambientAudio.playSound('click');
                          setSelectedEditionId(edition.id);
                        }}
                        className={`relative cursor-pointer flex flex-col justify-between p-4 sm:p-5 rounded-2xl transition-all border ${
                          isSelected
                            ? isFlyer
                              ? 'bg-[#0f1726] border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.25)] scale-[1.02]'
                              : 'bg-[#111728] border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.25)] scale-[1.02]'
                            : 'bg-[#0a0e16] border-neutral-800 hover:border-neutral-700 hover:bg-[#0f1422]'
                        }`}
                      >
                        {edition.badge && (
                          <div
                            className={`absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase shadow-md ${
                              isFlyer
                                ? 'bg-cyan-500 text-neutral-950'
                                : 'bg-amber-500 text-neutral-950'
                            }`}
                          >
                            {edition.badge}
                          </div>
                        )}

                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm sm:text-base font-bold font-sans text-white">
                              {edition.name}
                            </h4>
                            <p className="text-[11px] text-neutral-400 mt-1 line-clamp-2">
                              {edition.description}
                            </p>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-bold font-sans text-white tabular-nums">
                              ${edition.price}
                            </span>
                            {edition.originalPrice && (
                              <span className="text-xs font-sans line-through text-neutral-500 tabular-nums">
                                ${edition.originalPrice}
                              </span>
                            )}
                            <span className="text-[10px] font-mono text-neutral-400">USD</span>
                          </div>

                          <div className="space-y-1.5 border-t border-neutral-800/80 pt-3">
                            {edition.features.map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-neutral-300">
                                <Check
                                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                    isFlyer ? 'text-cyan-400' : 'text-amber-400'
                                  }`}
                                />
                                <span className="leading-tight">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-neutral-800/80 space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {edition.formatIncludes.map((fmt, i) => (
                              <span
                                key={i}
                                className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-950 text-neutral-400 border border-neutral-800"
                              >
                                {fmt}
                              </span>
                            ))}
                          </div>

                          <div
                            className={`w-full py-2 rounded-xl text-center text-xs font-bold font-sans transition-colors ${
                              isSelected
                                ? isFlyer
                                  ? 'bg-cyan-500 text-neutral-950 shadow-md'
                                  : 'bg-amber-500 text-neutral-950 shadow-md'
                                : 'bg-neutral-800 text-neutral-300'
                            }`}
                          >
                            {isSelected ? '✓ Selected' : 'Select Plan'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct Checkout Action Box */}
              <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/40 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center md:text-left">
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                    Ready for Instant Acquisition: {selectedEdition.name}
                  </span>
                  <div className="text-2xl font-bold text-white font-sans">
                    ${selectedEdition.price} USD{' '}
                    <span className="text-sm font-normal text-neutral-400 font-mono">
                      · Instant Digital Delivery
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <button
                    onClick={handleSimulatedCheckout}
                    disabled={isProcessing}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold font-sans text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {isProcessing
                        ? 'Registering License...'
                        : `Acquire Edition — $${selectedEdition.price}`}
                    </span>
                  </button>

                  <a
                    href="https://payhip.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-mono transition-colors border border-neutral-800"
                  >
                    <span>Payhip / Direct Pay</span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block">
                  Frequently Asked Questions
                </span>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
                    <span className="text-xs font-bold text-neutral-200 font-sans">
                      How are the classified secrets delivered?
                    </span>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      Public editions feature documented redactions with full context. The Master Archival Repository and physical sealed codex provide the unredacted mathematical proofs and code scripts under cryptographic verification.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
                    <span className="text-xs font-bold text-neutral-200 font-sans">
                      Can I read this on Kindle or Apple Books?
                    </span>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      Yes. The download package contains universal DRM-free EPUB (optimized for Apple Books & Kobo) and Send-to-Kindle files, plus an interactive PDF formatted with hyperlinked cross-references.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
