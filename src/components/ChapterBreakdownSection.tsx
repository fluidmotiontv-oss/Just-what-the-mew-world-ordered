import React from 'react';
import { BookOpen, Clock, Lock, Volume2, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { chaptersData } from '../data/ebookContent';
import { ambientAudio } from '../audio/ambientAudio';

interface ChapterBreakdownSectionProps {
  onSelectChapter: (chapterId: string) => void;
  onOpenVault: () => void;
}

export const ChapterBreakdownSection: React.FC<ChapterBreakdownSectionProps> = ({
  onSelectChapter,
  onOpenVault,
}) => {
  return (
    <section id="manuscript" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-neutral-800/80">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-2">
            <span>MASTER MANUSCRIPT STRUCTURE</span>
            <span aria-hidden="true">·</span>
            <span>284 PAGES</span>
            <span aria-hidden="true">·</span>
            <span>WEST COAST NZ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
            Table of Contents & Core Invariants
          </h2>
        </div>
        <p className="text-neutral-400 text-xs sm:text-sm max-w-md font-sans leading-relaxed">
          Each chapter operates as a self-contained theoretical node. Select any chapter to read the verified excerpt in the reader.
        </p>
      </div>

      {/* Chapters Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chaptersData.map((chap, idx) => {
          const hasRedactions = chap.sections.some(s => s.isRedacted);
          return (
            <div
              key={chap.id}
              onClick={() => {
                ambientAudio.playSound('page');
                onSelectChapter(chap.id);
              }}
              className="group cursor-pointer p-6 rounded-2xl bg-[#0c101a] border border-neutral-800 hover:border-amber-500/50 hover:bg-[#101524] transition-all flex flex-col justify-between space-y-4 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] hover:-translate-y-1"
            >
              <div className="space-y-3">
                {/* Chapter Index & Metadata */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-400 font-bold">{chap.number}</span>
                  <div className="flex items-center gap-1.5 text-neutral-400">
                    <Clock className="w-3 h-3 text-neutral-500" />
                    <span>{chap.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-amber-300 transition-colors flex items-center justify-between">
                    <span>{chap.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100" />
                  </h3>
                  <p className="text-xs font-sans text-neutral-400 mt-1">
                    {chap.subtitle}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-xs text-neutral-400 font-sans leading-relaxed line-clamp-3">
                  {chap.summary}
                </p>
              </div>

              {/* Footer clearance info */}
              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-500">
                  {chap.clearance}
                </span>

                {hasRedactions ? (
                  <span className="flex items-center gap-1 text-rose-400 font-semibold">
                    <Lock className="w-3 h-3" />
                    <span>Redacted Sections</span>
                  </span>
                ) : (
                  <span className="text-amber-400 group-hover:underline">
                    Read Chapter →
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
