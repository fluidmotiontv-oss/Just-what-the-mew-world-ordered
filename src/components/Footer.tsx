import React from 'react';
import { Shield, Compass, BookOpen, Bot, Lock } from 'lucide-react';
import { ebookMetadata } from '../data/ebookContent';

interface FooterProps {
  onOpenReader: () => void;
  onOpenStorefront: () => void;
  onOpenSecretaryBot: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenReader,
  onOpenStorefront,
  onOpenSecretaryBot,
}) => {
  return (
    <footer className="border-t border-neutral-800/80 bg-[#06080e] py-14 px-4 sm:px-8 text-neutral-400 font-sans text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-md">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-sm text-neutral-200">
              {ebookMetadata.title}
            </span>
          </div>
          <p className="text-[11px] text-neutral-500 leading-relaxed">
            {ebookMetadata.geographyNotice}. All proprietary mathematical models and Level-4 operational blueprints remain protected under sovereign embargo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px]">
          <button
            onClick={onOpenReader}
            className="hover:text-amber-300 transition-colors"
          >
            Read Manuscript
          </button>
          <button
            onClick={onOpenSecretaryBot}
            className="hover:text-amber-300 transition-colors"
          >
            SecretaryBot Station
          </button>
          <a
            href="#vault-secrets"
            className="hover:text-amber-300 transition-colors"
          >
            Classified Vault
          </a>
          <button
            onClick={onOpenStorefront}
            className="hover:text-amber-300 transition-colors text-amber-400"
          >
            Acquire ($29)
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-neutral-600">
        <div>
          © {ebookMetadata.releaseYear} Sovereign Archive. West Coast, New Zealand. All Rights Reserved.
        </div>
        <div className="flex items-center gap-4">
          <span>ISBN {ebookMetadata.isbn}</span>
          <span aria-hidden="true">·</span>
          <span>54-Minute Invariant Standard</span>
          <span aria-hidden="true">·</span>
          <span>Zero Surveillance Custody</span>
        </div>
      </div>
    </footer>
  );
};
