/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { NavigationHeader } from './components/NavigationHeader';
import { HeroSection } from './components/HeroSection';
import { ChapterBreakdownSection } from './components/ChapterBreakdownSection';
import { RedactedVaultSection } from './components/RedactedVaultSection';
import { OriginArchitectureSection } from './components/OriginArchitectureSection';
import { EditionsSection } from './components/EditionsSection';
import { Footer } from './components/Footer';
import { EbookReaderModal } from './components/EbookReaderModal';
import { SecretaryBotPanel } from './components/SecretaryBotPanel';
import { StorefrontVaultModal } from './components/StorefrontVaultModal';
import { FlyerDemonstrationModal } from './components/FlyerDemonstrationModal';
import { SoftwareReleaseSignup } from './components/SoftwareReleaseSignup';
import { SpatialGalleryViewport } from './three/SpatialGalleryViewport';
import { CyberInfinityHologram } from './three/CyberInfinityHologram';
import { DocumentIngestionModal } from './components/DocumentIngestionModal';
import { DocumentDossierModal } from './components/DocumentDossierModal';
import { BroadcastStudioModal } from './components/BroadcastStudioModal';
import { initialIngestedDocuments } from './data/ingestedDocumentsData';
import { IngestedDocument } from './types';
import { ambientAudio } from './audio/ambientAudio';
import { Upload, Sparkles, Layers, Compass, Plus, Eye } from 'lucide-react';

const STORAGE_DOCS_KEY = 'wcnz_ingested_documents_v1';

export default function App() {
  const [isReaderOpen, setIsReaderOpen] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>('prologue');
  const [isSecretaryBotOpen, setIsSecretaryBotOpen] = useState<boolean>(false);
  const [isStorefrontOpen, setIsStorefrontOpen] = useState<boolean>(false);
  const [isFlyerDemoOpen, setIsFlyerDemoOpen] = useState<boolean>(false);
  const [isSoftwareSignupOpen, setIsSoftwareSignupOpen] = useState<boolean>(false);
  const [isIngestionModalOpen, setIsIngestionModalOpen] = useState<boolean>(false);
  const [selectedDossierDoc, setSelectedDossierDoc] = useState<IngestedDocument | null>(null);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true);
  const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState<boolean>(false);

  // Ingested Documents state with localStorage caching
  const [ingestedDocuments, setIngestedDocuments] = useState<IngestedDocument[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_DOCS_KEY);
        if (saved) return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return initialIngestedDocuments;
  });

  const handleAddDocument = useCallback((newDoc: IngestedDocument) => {
    setIngestedDocuments(prev => {
      const next = [newDoc, ...prev];
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(next));
        } catch {}
      }
      return next;
    });
  }, []);

  const handleRemoveDocument = useCallback((docId: string) => {
    setIngestedDocuments(prev => {
      const next = prev.filter(d => d.id !== docId);
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(next));
        } catch {}
      }
      return next;
    });
  }, []);

  const handleToggleAudio = useCallback(() => {
    const muted = ambientAudio.toggleMute();
    setIsAudioMuted(muted);
  }, []);

  const handleOpenReader = useCallback((chapterId?: string) => {
    ambientAudio.playSound('page');
    if (chapterId) {
      setActiveChapterId(chapterId);
    }
    setIsReaderOpen(true);
  }, []);

  const handleOpenStorefront = useCallback(() => {
    ambientAudio.playSound('click');
    setIsStorefrontOpen(true);
  }, []);

  const handleOpenSecretaryBot = useCallback(() => {
    ambientAudio.playSound('click');
    setIsSecretaryBotOpen(true);
  }, []);

  const handleOpenFlyerDemo = useCallback(() => {
    ambientAudio.playSound('page');
    setIsFlyerDemoOpen(true);
  }, []);

  const handleOpenSoftwareSignup = useCallback(() => {
    ambientAudio.playSound('click');
    setIsSoftwareSignupOpen(true);
  }, []);

  const handleScrollToSpatialGallery = useCallback(() => {
    const el = document.getElementById('spatial-gallery');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#080b11] text-neutral-100 flex flex-col font-sans selection:bg-amber-500/25 selection:text-amber-200">
      {/* 3-Zone Navigation Header */}
      <NavigationHeader
        isMuted={isAudioMuted}
        onToggleMute={handleToggleAudio}
        onOpenReader={() => handleOpenReader()}
        onOpenStorefront={handleOpenStorefront}
        onOpenSecretaryBot={handleOpenSecretaryBot}
        onOpenClassifiedVault={() => {
          const el = document.getElementById('vault-secrets');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenFlyerDemo={handleOpenFlyerDemo}
        onOpenSoftwareSignup={handleOpenSoftwareSignup}
        onOpenIngestionModal={() => setIsIngestionModalOpen(true)}
        onScrollToSpatialGallery={handleScrollToSpatialGallery}
        onOpenBroadcastStudio={() => setIsBroadcastModalOpen(true)}
      />

      {/* Main Content Stream */}
      <main className="flex-1">
        {/* Cinematic Hero & Interactive 3D WebGL Flyer / Tome */}
        <HeroSection
          onOpenReader={() => handleOpenReader()}
          onOpenStorefront={handleOpenStorefront}
          onOpenSecretaryBot={handleOpenSecretaryBot}
          onOpenFlyerDemo={handleOpenFlyerDemo}
          onOpenSoftwareSignup={handleOpenSoftwareSignup}
        />

        {/* 3D SPATIAL PRESENTATION GALLERY & INGESTED DOCUMENTS EXPOSITIONS */}
        <section id="spatial-gallery" className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto border-t border-neutral-800/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>3D SPATIAL PRESENTATION & WEBGL CHAMBERS</span>
                <span aria-hidden="true">·</span>
                <span>{ingestedDocuments.length} INGESTED EXHIBITS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
                Interactive 3D Spatial Knowledge Presentation
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsIngestionModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-xs font-mono shadow-lg transition-transform hover:scale-105"
              >
                <Upload className="w-4 h-4" />
                <span>Ingest Documents to 3D</span>
              </button>

              <button
                onClick={handleOpenFlyerDemo}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-cyan-300 transition-colors"
              >
                <span>Launch $9 Demo</span>
              </button>
            </div>
          </div>

          {/* 3D WebGL Multi-Chamber Viewport */}
          <SpatialGalleryViewport
            documents={ingestedDocuments}
            onSelectDocument={(doc) => setSelectedDossierDoc(doc)}
            onOpenIngestionModal={() => setIsIngestionModalOpen(true)}
            onOpenReader={() => handleOpenReader()}
            onOpenStorefront={handleOpenStorefront}
          />
        </section>

        {/* CYBER INFINITY FLOW & AUDIO-REACTIVE HOLOGRAPHIC MATRIX (RAW POWER) */}
        <section id="cyber-holograms" className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto border-t border-neutral-800/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>CYBER INFINITY FLOW GRAPHIC & AUDIO-REACTIVE 3D HOLOGRAPHY</span>
                <span aria-hidden="true">·</span>
                <span>RAW POWER OVERDRIVE ENGINE</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
                Cybernetic Holograms & Kinetic Infinity Emitter
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 font-sans max-w-md leading-relaxed">
              Real-time 3D parametric lemniscate curves and audio-reactive frequency matrices driven directly by our 432Hz procedural soundscape engine.
            </p>
          </div>

          <CyberInfinityHologram
            onOpenStorefront={handleOpenStorefront}
            onOpenFlyerDemo={handleOpenFlyerDemo}
          />
        </section>

        {/* Master Manuscript Chapters Breakdown */}
        <ChapterBreakdownSection
          onSelectChapter={(chapId) => handleOpenReader(chapId)}
          onOpenVault={handleOpenStorefront}
        />

        {/* Classified Vault & Redacted Secrets ("Keep valuable secrets secret") */}
        <RedactedVaultSection
          onOpenStorefront={handleOpenStorefront}
          onOpenSecretaryBot={handleOpenSecretaryBot}
        />

        {/* Geographic Origin: West Coast New Zealand */}
        <OriginArchitectureSection />

        {/* Storefront Editions & Pricing (Featuring $9 Flyer & $29 Master Book) */}
        <EditionsSection
          onOpenStorefront={handleOpenStorefront}
          onOpenFlyerDemo={handleOpenFlyerDemo}
          onOpenSoftwareSignup={handleOpenSoftwareSignup}
        />
      </main>

      {/* Editorial Footer */}
      <Footer
        onOpenReader={() => handleOpenReader()}
        onOpenStorefront={handleOpenStorefront}
        onOpenSecretaryBot={handleOpenSecretaryBot}
      />

      {/* Document Ingestion Pipeline Modal */}
      <DocumentIngestionModal
        isOpen={isIngestionModalOpen}
        onClose={() => setIsIngestionModalOpen(false)}
        ingestedDocuments={ingestedDocuments}
        onAddDocument={handleAddDocument}
        onRemoveDocument={handleRemoveDocument}
        onSelectDocument={(doc: IngestedDocument) => setSelectedDossierDoc(doc)}
      />

      {/* Ingested Document Dossier Inspector Modal */}
      <DocumentDossierModal
        document={selectedDossierDoc}
        onClose={() => setSelectedDossierDoc(null)}
        onOpenStorefront={handleOpenStorefront}
        onOpenBroadcastStudio={() => setIsBroadcastModalOpen(true)}
      />

      {/* Dragon9 54-Minute Hour Media Voiceover & Broadcast Studio */}
      <BroadcastStudioModal
        isOpen={isBroadcastModalOpen}
        onClose={() => setIsBroadcastModalOpen(false)}
        onOpenStorefront={handleOpenStorefront}
      />

      {/* $9 Shortened Book & Demonstration Modal (Raw Power WebGL Flyer) */}
      <FlyerDemonstrationModal
        isOpen={isFlyerDemoOpen}
        onClose={() => setIsFlyerDemoOpen(false)}
        onUpgradeToFullBook={() => {
          setIsFlyerDemoOpen(false);
          setIsStorefrontOpen(true);
        }}
        onOpenSoftwareSignup={() => {
          setIsFlyerDemoOpen(false);
          setIsSoftwareSignupOpen(true);
        }}
      />

      {/* Software Release Beta Registration Modal */}
      <SoftwareReleaseSignup
        isOpen={isSoftwareSignupOpen}
        onClose={() => setIsSoftwareSignupOpen(false)}
      />

      {/* Interactive E-Reader Modal */}
      <EbookReaderModal
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        initialChapterId={activeChapterId}
        onOpenVaultCheckout={() => {
          setIsReaderOpen(false);
          setIsStorefrontOpen(true);
        }}
        onInspectSecret={(secId) => {
          setIsReaderOpen(false);
          const el = document.getElementById('vault-secrets');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SecretaryBot Editorial Compiler Workstation */}
      <SecretaryBotPanel
        isOpen={isSecretaryBotOpen}
        onClose={() => setIsSecretaryBotOpen(false)}
        onOpenReaderChapter={(chapId) => {
          setIsSecretaryBotOpen(false);
          handleOpenReader(chapId);
        }}
        onOpenVaultCheckout={() => {
          setIsSecretaryBotOpen(false);
          setIsStorefrontOpen(true);
        }}
      />

      {/* Storefront Vault & Checkout Modal */}
      <StorefrontVaultModal
        isOpen={isStorefrontOpen}
        onClose={() => setIsStorefrontOpen(false)}
      />
    </div>
  );
}

