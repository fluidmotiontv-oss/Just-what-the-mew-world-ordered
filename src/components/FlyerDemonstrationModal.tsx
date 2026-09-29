import React, { useState, useEffect } from 'react';
import {
  X,
  Zap,
  ArrowRight,
  Shield,
  Clock,
  Check,
  Download,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Bell,
  Lock,
  Compass,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { flyerDemonstrationContent, upcomingSoftwareReleases, ebookMetadata } from '../data/ebookContent';
import { ambientAudio } from '../audio/ambientAudio';

interface FlyerDemonstrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeToFullBook: () => void;
  onOpenSoftwareSignup: () => void;
}

export const FlyerDemonstrationModal: React.FC<FlyerDemonstrationModalProps> = ({
  isOpen,
  onClose,
  onUpgradeToFullBook,
  onOpenSoftwareSignup,
}) => {
  const [activeTab, setActiveTab] = useState<'guide' | 'simulator' | 'upgrade'>('guide');
  const [isProcessingBuy, setIsProcessingBuy] = useState<boolean>(false);
  const [purchasedFlyer, setPurchasedFlyer] = useState<boolean>(false);
  const [flyerLicense, setFlyerLicense] = useState<string>('');

  // 54-Minute Micro-Flow Simulator state
  const [timerSeconds, setTimerSeconds] = useState<number>(54 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [currentMicroFlow, setCurrentMicroFlow] = useState<number>(1);
  const [isDeltaBufferActive, setIsDeltaBufferActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            ambientAudio.playSound('chime');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  if (!isOpen) return null;

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSimulateDeltaBuffer = () => {
    ambientAudio.playSound('chime');
    setIsDeltaBufferActive(true);
    setTimerSeconds(6 * 60); // 6-minute Delta Buffer
    setIsTimerRunning(true);
  };

  const handleBuyFlyer = () => {
    setIsProcessingBuy(true);
    ambientAudio.playSound('click');

    setTimeout(() => {
      setIsProcessingBuy(false);
      setPurchasedFlyer(true);
      const key = `NZ-FLYER-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      setFlyerLicense(key);
      ambientAudio.playSound('success');

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f0ff', '#f59e0b', '#10b981'],
        });
      } catch {
        // Fallback
      }
    }, 900);
  };

  const handleDownloadFlyerText = () => {
    ambientAudio.playSound('click');
    const text = `=====================================================
${flyerDemonstrationContent.title.toUpperCase()}
${flyerDemonstrationContent.subtitle}
Origin: ${flyerDemonstrationContent.origin}
Standard: 54-Minute Invariant · 6-Minute Delta Buffer
=====================================================

${flyerDemonstrationContent.sections
  .map(s => `${s.heading}\n\n${s.body}`)
  .join('\n\n-----------------------------------------------------\n\n')}

=====================================================
UPGRADE TO THE FULL 284-PAGE MASTER CODEX:
"Just What the New World Ordered right on time....!"
Your $9 flyer purchase is 100% credited toward the $29 edition.
Available from the West Coast New Zealand sovereign archive.
=====================================================`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tactical_Field_Flyer_54m_Invariant.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c101a] border border-cyan-500/40 shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#080b12]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  $9 Shortened Book & Demonstration
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                  Raw Power WebGL Flyer
                </span>
              </div>
              <h2 className="text-sm font-semibold text-neutral-200">
                {flyerDemonstrationContent.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center justify-between px-6 py-2.5 bg-[#0a0e16] border-b border-neutral-800/80 text-xs font-mono">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('guide')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'guide'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              48-Page Tactical Guide
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'simulator'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              54m Flow Simulator
            </button>
            <button
              onClick={() => setActiveTab('upgrade')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'upgrade'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'text-neutral-400 hover:text-amber-300'
              }`}
            >
              Upgrade to $29 Full Book
            </button>
          </div>

          <button
            onClick={onOpenSoftwareSignup}
            className="hidden sm:flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-mono transition-colors"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Software Beta Signup</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-neutral-200">
          {purchasedFlyer ? (
            /* Purchase Success State */
            <div className="p-8 rounded-2xl bg-cyan-950/30 border border-cyan-500/50 text-center space-y-6 animate-fade-in">
              <div className="inline-flex p-4 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Sparkles className="w-10 h-10 animate-bounce" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-serif text-white">
                  Tactical Field Flyer Access Unlocked!
                </h3>
                <p className="text-neutral-300 font-sans mt-2 max-w-md mx-auto text-sm">
                  You now hold the condensed operational demonstration. Your $9 purchase is automatically credited toward the $29 Full Book.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 max-w-sm mx-auto">
                <span className="text-xs font-mono text-neutral-500 block mb-1">
                  Flyer License Checksum:
                </span>
                <code className="text-base font-mono font-bold text-cyan-400">
                  {flyerLicense}
                </code>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadFlyerText}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs font-sans shadow-lg transition-transform hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Field Guide (.txt)</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onUpgradeToFullBook();
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs font-sans shadow-lg transition-transform hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Upgrade to $29 Full Book (Apply $9 Credit)</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'guide' && (
                <div className="space-y-6">
                  {/* Hero Intro Banner */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-[#0e1422] to-amber-950/20 border border-neutral-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                      <span>WEST COAST NZ TACTICAL ARCHIVE</span>
                      <span className="text-amber-400 font-bold">$9 ENTRY POINT</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                      The High-Velocity Primer for Those Who Value Time
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                      A shortened, uncompromising demonstration designed to be read and executed in 12 minutes. Delivers immediate biological relief from 60-minute calendar burnout.
                    </p>
                  </div>

                  {/* Sections */}
                  <div className="space-y-6 font-sans">
                    {flyerDemonstrationContent.sections.map((sec, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-[#090d16] border border-neutral-800/80 space-y-3"
                      >
                        <h4 className="text-base font-serif font-bold text-amber-300">
                          {sec.heading}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed whitespace-pre-line">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Immediate $9 Acquisition & $29 Upgrade Banner */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-amber-950/30 border border-cyan-500/40 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="space-y-1 text-center md:text-left">
                      <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
                        Instant Digital Entry: $9 USD
                      </span>
                      <p className="text-xs text-neutral-300 font-sans">
                        Acquire the 48-page Field Guide + WebGL 3D Flyer + Software Beta Pass.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleBuyFlyer}
                        disabled={isProcessingBuy}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-xs font-sans shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
                      >
                        <Zap className="w-4 h-4 fill-current" />
                        <span>{isProcessingBuy ? 'Processing...' : 'Get $9 Tactical Flyer'}</span>
                      </button>

                      <button
                        onClick={() => {
                          onClose();
                          onUpgradeToFullBook();
                        }}
                        className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs font-sans transition-transform hover:scale-105"
                      >
                        <span>Claim $29 Full Book</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'simulator' && (
                <div className="space-y-6">
                  <div className="text-center max-w-lg mx-auto space-y-2">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                      The 54-Minute Invariant Flow Simulator
                    </h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                      Experience how nine 6-minute micro-flows and the 6-minute Delta Buffer recalibrate prefrontal dopamine levels in real-time.
                    </p>
                  </div>

                  {/* Circular Dial Display */}
                  <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-[#090d16] border border-cyan-500/30 max-w-md mx-auto space-y-6">
                    <div className="relative flex items-center justify-center w-52 h-52 rounded-full border-4 border-neutral-800 bg-[#06080e]">
                      <div className="absolute inset-2 rounded-full border border-cyan-500/30 animate-pulse" />
                      <div className="text-center space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                          {isDeltaBufferActive ? 'DELTA BUFFER' : `MICRO-FLOW 0${currentMicroFlow} OF 09`}
                        </span>
                        <div className="text-4xl font-mono font-bold text-white tabular-nums">
                          {formatTimer(timerSeconds)}
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {isDeltaBufferActive ? 'Total Biological Reset' : 'Deep Cognitive Velocity'}
                        </span>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setIsTimerRunning(!isTimerRunning)}
                        className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                          isTimerRunning
                            ? 'bg-rose-500 text-white hover:bg-rose-400'
                            : 'bg-cyan-500 text-neutral-950 hover:bg-cyan-400'
                        }`}
                      >
                        {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                        <span>{isTimerRunning ? 'Pause Cycle' : 'Start Micro-Flow'}</span>
                      </button>

                      <button
                        onClick={handleSimulateDeltaBuffer}
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-mono text-xs transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Trigger 6m Delta Buffer</span>
                      </button>
                    </div>
                  </div>

                  {/* 9 Micro-Flows Matrix */}
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-w-2xl mx-auto pt-2">
                    {[
                      '01. Scope Ignition',
                      '02. Logic Base',
                      '03. Architecture',
                      '04. Core Code',
                      '05. Synthesis',
                      '06. Iteration',
                      '07. Velocity',
                      '08. Precision',
                      '09. Convergence',
                      'DELTA. Buffer (6m)',
                    ].map((step, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg text-center font-mono text-[10px] border ${
                          idx === 9
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 font-bold'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                        }`}
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'upgrade' && (
                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-[#101524] to-[#0c101a] border border-amber-500/40 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                      <Sparkles className="w-4 h-4" />
                      <span>THE MASTER CODEX BRIDGE</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                      Why the $29 Full Book is Mandatory for the Serious Builder
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                      The $9 Tactical Field Flyer establishes the temporal premise. But when you need to construct complete autonomous architectures, deploy non-custodial liquidity channels, and access the unredacted Chapter 04 mathematical blueprints, the full 284-page Master Codex is irreplaceable.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800 space-y-1">
                        <span className="text-xs font-mono font-bold text-amber-400 block">
                          Included in the $9 Flyer
                        </span>
                        <ul className="text-xs text-neutral-400 space-y-1">
                          <li>✓ 48-Page Distilled Tactical Guide</li>
                          <li>✓ 54m Invariant Quick-Start Card</li>
                          <li>✓ Raw Power WebGL 3D Flyer</li>
                          <li>✓ Upcoming Software Beta Pass</li>
                        </ul>
                      </div>

                      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-1">
                        <span className="text-xs font-mono font-bold text-white block">
                          Unlocked in the $29 Full Book
                        </span>
                        <ul className="text-xs text-neutral-200 space-y-1">
                          <li>★ All 5 Master Chapters (284 Pages)</li>
                          <li>★ Chapter 04 Classified Invariants</li>
                          <li>★ Protocol Alpha-7 Liquidity Blueprint</li>
                          <li>★ Stand-Up Comedy Localization Engine</li>
                          <li>★ Full Audio Snippets & Schematics</li>
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-800/80">
                      <div className="text-xs font-mono text-neutral-400">
                        Price: <strong className="text-white text-base font-sans">$29 USD</strong> (DRM-Free EPUB, PDF, Kindle)
                      </div>

                      <button
                        onClick={() => {
                          onClose();
                          onUpgradeToFullBook();
                        }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs font-sans tracking-wide shadow-lg transition-transform hover:scale-105 active:scale-95"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Acquire Full 284-Page Book ($29)</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
