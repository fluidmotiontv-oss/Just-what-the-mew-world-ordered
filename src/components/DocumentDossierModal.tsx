import React, { useState } from 'react';
import {
  X,
  FileText,
  Volume2,
  VolumeX,
  Lock,
  Download,
  Copy,
  Check,
  Tag,
  Compass,
} from 'lucide-react';
import { IngestedDocument } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface DocumentDossierModalProps {
  document: IngestedDocument | null;
  onClose: () => void;
  onOpenStorefront: () => void;
  onOpenBroadcastStudio?: () => void;
}

export const DocumentDossierModal: React.FC<DocumentDossierModalProps> = ({
  document: doc,
  onClose,
  onOpenStorefront,
  onOpenBroadcastStudio,
}) => {
  const [isNarrating, setIsNarrating] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!doc) return null;

  const handleToggleNarration = () => {
    ambientAudio.playSound('click');
    if (isNarrating) {
      ambientAudio.stopSpeaking();
      setIsNarrating(false);
    } else {
      setIsNarrating(true);
      ambientAudio.speak(`${doc.title}. ${doc.content}`, () => setIsNarrating(false));
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(doc.content);
      setCopied(true);
      ambientAudio.playSound('click');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownloadDossier = () => {
    ambientAudio.playSound('click');
    const blob = new Blob([doc.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.filename}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isClassified = doc.clearance === 'Classified Level-4';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c101a] border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#080b12]">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl border ${
                isClassified
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
              }`}
            >
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                    isClassified
                      ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                      : 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                  }`}
                >
                  {doc.clearance}
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  {doc.category}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-neutral-200 truncate max-w-sm sm:max-w-md">
                {doc.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleNarration}
              title={isNarrating ? 'Pause Audio' : 'Listen with SecretaryBot Voice'}
              className={`p-2 rounded-lg border text-xs font-mono transition-colors ${
                isNarrating
                  ? 'bg-cyan-500 text-neutral-950 border-cyan-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white'
              }`}
            >
              {isNarrating ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                ambientAudio.stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-2.5 bg-[#090d16] border-b border-neutral-800/80 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-3">
            <span>Filename: <strong className="text-neutral-200">{doc.filename}</strong></span>
            <span>·</span>
            <span>Word Count: <strong className="text-neutral-200">{doc.wordCount}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            {onOpenBroadcastStudio && doc.id === 'doc-dragon9-broadcast-script' && (
              <button
                onClick={() => {
                  onClose();
                  onOpenBroadcastStudio();
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:text-amber-200 text-[11px] font-bold transition-all"
              >
                <span>Launch Teleprompter Studio</span>
              </button>
            )}
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <span>·</span>
            <button
              onClick={handleDownloadDossier}
              className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-neutral-200 font-mono text-xs sm:text-sm leading-relaxed">
          <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 whitespace-pre-wrap">
            {doc.content}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Tag className="w-3.5 h-3.5 text-neutral-500" />
            {doc.tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          {isClassified && (
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 text-xs text-amber-300 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Level-4 Embargo Notice: Full Unredacted Source Protected</span>
              </div>
              <p className="text-[11px] opacity-80 font-sans">
                Full unredacted mathematical proofs and production code are included in the Master Archival Package ($119) and physical sealed codex.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenStorefront();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs font-sans transition-all"
              >
                Inspect Master Vault
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
