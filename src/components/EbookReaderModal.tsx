import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Volume2,
  VolumeX,
  Sliders,
  Type,
  Lock,
  Bookmark,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { chaptersData, ebookMetadata } from '../data/ebookContent';
import { ReaderTheme, ReaderFont, ReaderFontSize } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface EbookReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialChapterId?: string;
  onOpenVaultCheckout: () => void;
  onInspectSecret?: (secretId: string) => void;
}

export const EbookReaderModal: React.FC<EbookReaderModalProps> = ({
  isOpen,
  onClose,
  initialChapterId,
  onOpenVaultCheckout,
  onInspectSecret,
}) => {
  const [selectedChapterIdx, setSelectedChapterIdx] = useState<number>(() => {
    if (initialChapterId) {
      const found = chaptersData.findIndex(c => c.id === initialChapterId);
      return found !== -1 ? found : 0;
    }
    return 0;
  });

  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('obsidian');
  const [readerFont, setReaderFont] = useState<ReaderFont>('sans');
  const [readerFontSize, setReaderFontSize] = useState<ReaderFontSize>('normal');
  const [isNarrating, setIsNarrating] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentChapter = chaptersData[selectedChapterIdx] || chaptersData[0];

  const handleNextChapter = () => {
    if (selectedChapterIdx < chaptersData.length - 1) {
      ambientAudio.playSound('page');
      setSelectedChapterIdx(selectedChapterIdx + 1);
      setIsNarrating(false);
      ambientAudio.stopSpeaking();
    }
  };

  const handlePrevChapter = () => {
    if (selectedChapterIdx > 0) {
      ambientAudio.playSound('page');
      setSelectedChapterIdx(selectedChapterIdx - 1);
      setIsNarrating(false);
      ambientAudio.stopSpeaking();
    }
  };

  const handleToggleNarration = () => {
    ambientAudio.playSound('click');
    if (isNarrating) {
      ambientAudio.stopSpeaking();
      setIsNarrating(false);
    } else {
      setIsNarrating(true);
      const textToSpeak = `${currentChapter.title}. ${currentChapter.subtitle}. ${currentChapter.sections
        .map(s => s.paragraphs.join(' '))
        .join(' ')}`;
      ambientAudio.speak(textToSpeak, () => setIsNarrating(false));
    }
  };

  // Theme styling definitions
  const themeClasses: Record<ReaderTheme, string> = {
    obsidian: 'bg-[#080b12] text-neutral-200 border-neutral-800',
    sepia: 'bg-[#181410] text-[#ded3be] border-[#382f25]',
    oceanic: 'bg-[#061219] text-[#b8e2f2] border-[#133242]',
  };

  const fontClasses: Record<ReaderFont, string> = {
    serif: 'font-serif',
    sans: 'font-sans',
    mono: 'font-mono text-sm leading-relaxed',
  };

  const fontSizeClasses: Record<ReaderFontSize, string> = {
    normal: 'text-base sm:text-lg leading-relaxed',
    large: 'text-lg sm:text-xl leading-relaxed',
    xlarge: 'text-xl sm:text-2xl leading-loose',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[94vh] flex flex-col rounded-2xl bg-[#0a0e17] border border-amber-500/30 shadow-[0_0_60px_rgba(245,158,11,0.15)] overflow-hidden">
        {/* Top Reader Bar */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 border-b border-neutral-800 bg-[#070a10]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-wider uppercase text-amber-400 block">
                Manuscript Reader / {ebookMetadata.origin}
              </span>
              <h2 className="text-xs sm:text-sm font-semibold text-neutral-200 truncate max-w-[240px] sm:max-w-md">
                {ebookMetadata.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                ambientAudio.playSound('click');
                setIsBookmarked(!isBookmarked);
              }}
              title={isBookmarked ? 'Bookmarked' : 'Add bookmark'}
              className={`p-2 rounded-lg border text-xs transition-colors ${
                isBookmarked
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleToggleNarration}
              title={isNarrating ? 'Pause Voice' : 'Read Chapter with SecretaryBot Voice'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
                isNarrating
                  ? 'bg-amber-500 text-neutral-950 border-amber-400 font-bold'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white'
              }`}
            >
              {isNarrating ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isNarrating ? 'Pause Voice' : 'Narrate'}</span>
            </button>

            <button
              onClick={() => {
                ambientAudio.stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chapter Selection Bar */}
        <div className="flex items-center gap-2 px-5 sm:px-8 py-2.5 bg-[#080b12] border-b border-neutral-800/80 overflow-x-auto scrollbar-none">
          {chaptersData.map((chap, idx) => (
            <button
              key={chap.id}
              onClick={() => {
                ambientAudio.playSound('click');
                setSelectedChapterIdx(idx);
                setIsNarrating(false);
                ambientAudio.stopSpeaking();
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                selectedChapterIdx === idx
                  ? 'bg-amber-500/15 border border-amber-500/50 text-amber-300 font-bold shadow-sm'
                  : 'bg-neutral-900/60 border border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <span className="opacity-60">{chap.number}</span>
              <span className="truncate max-w-[140px] sm:max-w-none">{chap.title}</span>
            </button>
          ))}
        </div>

        {/* Reading Settings Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-2 bg-[#06080e] border-b border-neutral-800/60 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="text-neutral-500 flex items-center gap-1">
              <Sliders className="w-3 h-3" /> Theme:
            </span>
            <button
              onClick={() => setReaderTheme('obsidian')}
              className={`px-2 py-0.5 rounded ${readerTheme === 'obsidian' ? 'bg-neutral-800 text-neutral-100 font-bold' : 'hover:text-neutral-200'}`}
            >
              Obsidian
            </button>
            <button
              onClick={() => setReaderTheme('sepia')}
              className={`px-2 py-0.5 rounded ${readerTheme === 'sepia' ? 'bg-[#33281d] text-amber-200 font-bold' : 'hover:text-neutral-200'}`}
            >
              Sepia
            </button>
            <button
              onClick={() => setReaderTheme('oceanic')}
              className={`px-2 py-0.5 rounded ${readerTheme === 'oceanic' ? 'bg-[#0f2a38] text-cyan-200 font-bold' : 'hover:text-neutral-200'}`}
            >
              Oceanic
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-neutral-500 flex items-center gap-1">
              <Type className="w-3 h-3" /> Typeface:
            </span>
            <button
              onClick={() => setReaderFont('sans')}
              className={`px-2 py-0.5 rounded ${readerFont === 'sans' ? 'bg-neutral-800 text-neutral-100 font-bold' : 'hover:text-neutral-200'}`}
            >
              Sans
            </button>
            <button
              onClick={() => setReaderFont('serif')}
              className={`px-2 py-0.5 rounded font-serif ${readerFont === 'serif' ? 'bg-neutral-800 text-neutral-100 font-bold' : 'hover:text-neutral-200'}`}
            >
              Serif
            </button>
            <button
              onClick={() => setReaderFont('mono')}
              className={`px-2 py-0.5 rounded font-mono ${readerFont === 'mono' ? 'bg-neutral-800 text-neutral-100 font-bold' : 'hover:text-neutral-200'}`}
            >
              Mono
            </button>

            <span className="border-l border-neutral-800 pl-3 text-neutral-500">Scale:</span>
            <button
              onClick={() => setReaderFontSize('normal')}
              className={`px-1.5 py-0.5 rounded ${readerFontSize === 'normal' ? 'bg-neutral-800 text-white' : ''}`}
            >
              A
            </button>
            <button
              onClick={() => setReaderFontSize('large')}
              className={`px-1.5 py-0.5 rounded text-sm ${readerFontSize === 'large' ? 'bg-neutral-800 text-white' : ''}`}
            >
              A+
            </button>
            <button
              onClick={() => setReaderFontSize('xlarge')}
              className={`px-1.5 py-0.5 rounded text-base font-bold ${readerFontSize === 'xlarge' ? 'bg-neutral-800 text-white' : ''}`}
            >
              A++
            </button>
          </div>
        </div>

        {/* Ebook Chapter Text Scroll Canvas */}
        <div className={`flex-1 overflow-y-auto p-6 sm:p-12 transition-colors ${themeClasses[readerTheme]}`}>
          <div className="max-w-2xl mx-auto space-y-8">
            {/* Header info */}
            <div className="border-b border-current/15 pb-6">
              <div className="flex items-center gap-2 text-xs font-mono opacity-70 mb-2">
                <span>{currentChapter.number}</span>
                <span aria-hidden="true">·</span>
                <span>{currentChapter.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>Clearance: {currentChapter.clearance}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight">
                {currentChapter.title}
              </h1>
              <p className="text-base sm:text-lg opacity-80 mt-2 font-sans">
                {currentChapter.subtitle}
              </p>
            </div>

            {/* Audio direction banner if present */}
            {currentChapter.audioVoiceoverCue && (
              <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800/80 text-xs font-mono text-amber-400/90 flex items-center justify-between">
                <span>{currentChapter.audioVoiceoverCue}</span>
                <button
                  onClick={handleToggleNarration}
                  className="px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 transition-colors text-[11px]"
                >
                  {isNarrating ? 'Pause Audio' : 'Play Narration'}
                </button>
              </div>
            )}

            {/* Sections */}
            <div className={`space-y-8 ${fontClasses[readerFont]} ${fontSizeClasses[readerFontSize]}`}>
              {currentChapter.sections.map(section => (
                <div key={section.id} className="space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold font-serif opacity-90">
                    {section.title}
                  </h3>

                  {section.isRedacted && (
                    <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 text-xs font-mono text-amber-300 space-y-2">
                      <div className="flex items-center gap-2 font-bold">
                        <Lock className="w-4 h-4 text-amber-400" />
                        <span>{section.redactionNotice}</span>
                      </div>
                      <p className="opacity-80 text-[11px] font-sans">
                        Valuable secrets in this section are retained under West Coast New Zealand sovereign embargo. Full unredacted schematics and mathematical models are sealed within the master codex release.
                      </p>
                    </div>
                  )}

                  {section.paragraphs.map((p, pIdx) => {
                    const hasClassifiedNotice = p.includes('[CLASSIFIED:');
                    return (
                      <p
                        key={pIdx}
                        className={`leading-relaxed text-justify ${
                          hasClassifiedNotice
                            ? 'bg-amber-500/5 p-3 rounded-lg border-l-2 border-amber-500/60'
                            : ''
                        }`}
                      >
                        {p}
                      </p>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reader Footer Navigation */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-t border-neutral-800 bg-[#070a10]">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevChapter}
              disabled={selectedChapterIdx === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:pointer-events-none text-neutral-300 text-xs font-mono transition-colors border border-neutral-800"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous Chapter</span>
            </button>
            <span className="text-xs font-mono text-neutral-500">
              {selectedChapterIdx + 1} / {chaptersData.length}
            </span>
            <button
              onClick={handleNextChapter}
              disabled={selectedChapterIdx === chaptersData.length - 1}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:pointer-events-none text-neutral-300 text-xs font-mono transition-colors border border-neutral-800"
            >
              <span className="hidden sm:inline">Next Chapter</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenVaultCheckout();
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 text-xs sm:text-sm font-sans font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Unlock Full 284-Page Codex ($29)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
