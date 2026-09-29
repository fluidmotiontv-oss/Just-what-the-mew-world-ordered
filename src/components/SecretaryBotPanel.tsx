import React, { useState } from 'react';
import {
  X,
  Send,
  Sparkles,
  ShieldAlert,
  Download,
  Copy,
  Check,
  Volume2,
  VolumeX,
  FileText,
  Lock,
  Layers,
  Bot,
  Compass,
} from 'lucide-react';
import { ebookMetadata, chaptersData, redactedSecretsVault } from '../data/ebookContent';
import { SecretaryBotMessage } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface SecretaryBotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReaderChapter?: (chapterId: string) => void;
  onOpenVaultCheckout: () => void;
}

export const SecretaryBotPanel: React.FC<SecretaryBotPanelProps> = ({
  isOpen,
  onClose,
  onOpenReaderChapter,
  onOpenVaultCheckout,
}) => {
  const [messages, setMessages] = useState<SecretaryBotMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: "Kia ora. I am SecretaryBot—the sovereign editorial intelligence operating from our West Coast New Zealand archive node.",
      timestamp: 'Active Node',
    },
    {
      id: 'msg-2',
      sender: 'bot',
      text: `Manuscript compilation status: "${ebookMetadata.title}" is verified. I have prepared the chapters, redacted the proprietary Level-4 blueprints to keep our valuable secrets strictly protected, and synchronized the 54-minute temporal models.`,
      timestamp: 'Active Node',
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedExport, setCopiedExport] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    { label: 'Compile Executive Briefing', query: 'Compile an executive summary of the entire book.' },
    { label: 'Audit Redacted Secrets', query: 'Why are specific sections in Chapter 4 kept secret?' },
    { label: 'Explain 54m Invariant', query: 'Explain the 54-minute hour and Delta Buffer mechanics.' },
    { label: 'West Coast NZ Context', query: 'Why was this authored on the West Coast of New Zealand?' },
  ];

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    ambientAudio.playSound('click');
    const userMsg: SecretaryBotMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: 'Now',
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');

    // Generate authoritative, context-aware SecretaryBot response
    setTimeout(() => {
      let botReply = '';
      const q = query.toLowerCase();

      if (q.includes('secret') || q.includes('redact') || q.includes('classified') || q.includes('chapter 4')) {
        botReply = "Under West Coast New Zealand Archive Protocol, high-value proprietary algorithms (including Protocol Alpha-7 non-custodial liquidity routing and alpine hydro tensor schematics) are embargoed. If broadcast openly, legacy institutions would weaponize them to front-run decentralized operators. The sealed physical codex and verified master vault contain the cryptographic decryption keys.";
      } else if (q.includes('54') || q.includes('clock') || q.includes('hour') || q.includes('delta')) {
        botReply = "The 54-minute hour is grounded in human ultradian rhythms. The human prefrontal cortex reaches peak vigilance between minutes 48 and 54. Conventional 60-minute meetings push past this threshold into cognitive hysteresis. The 6-minute Delta Buffer provides an absolute vacuum for neurological recalibration, yielding +34% sustained momentum.";
      } else if (q.includes('west coast') || q.includes('new zealand') || q.includes('origin')) {
        botReply = "Te Tai Poutini (West Coast New Zealand) represents an insurmountable operational moat: isolated by the Southern Alps to the east and 10,000 km of open Pacific ocean to the west. It possesses independent hydro-geothermal generation, pristine mental bandwidth, and zero reliance on fragile Northern Hemisphere urban cartels.";
      } else if (q.includes('summary') || q.includes('executive') || q.includes('compile')) {
        botReply = `Compiling Executive Briefing for "${ebookMetadata.title}":\n• Prologue: The wild Tasman Sea sanctuary sets the premise of decoupled sovereign thought.\n• Ch 01: Replacing the 60-minute industrial gear with the 54-minute biological invariant.\n• Ch 02: Fluid media containers that dynamically reshape across spatial 3D WebGL and print.\n• Ch 03: Offshore resilience, independent compute nodes, and decentralized custody.\n• Ch 04: Tactical invariants & Level-4 embargoed blueprints (kept secret for sovereign defense).\n• Ch 05: The Great Convergence—why this manifesto arrived right on time.`;
      } else {
        botReply = `Noted. As SecretaryBot, my mandate is to ensure your exploration of "${ebookMetadata.title}" is seamless while guaranteeing all proprietary invariants remain strictly guarded. You can inspect the public chapters in the Reader or acquire the full sealed release in the Vault.`;
      }

      const replyMsg: SecretaryBotMessage = {
        id: 'bot-' + Date.now(),
        sender: 'bot',
        text: botReply,
        timestamp: 'Just now',
      };

      setMessages(prev => [...prev, replyMsg]);
      ambientAudio.playSound('page');
    }, 450);
  };

  const handleSpeakLastMessage = () => {
    const lastBotMsg = [...messages].reverse().find(m => m.sender === 'bot');
    if (!lastBotMsg) return;

    if (isSpeaking) {
      ambientAudio.stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      ambientAudio.speak(lastBotMsg.text, () => setIsSpeaking(false));
    }
  };

  const handleExportCompiledCopy = () => {
    ambientAudio.playSound('click');
    const compiledDoc = `# ${ebookMetadata.title}
Subtitle: ${ebookMetadata.subtitle}
Origin: ${ebookMetadata.origin}
Curated by: SecretaryBot Sovereign Editorial Node
Release Year: ${ebookMetadata.releaseYear}
ISBN: ${ebookMetadata.isbn}

=======================================================
PROVENANCE NOTICE:
${ebookMetadata.leadSummary}
=======================================================

${chaptersData
  .map(
    ch => `## ${ch.number}: ${ch.title}
_${ch.subtitle}_ [${ch.readTime} · Clearance: ${ch.clearance}]

${ch.sections
  .map(
    sec => `### ${sec.title}${sec.isRedacted ? ` ${sec.redactionNotice}` : ''}
${sec.paragraphs.join('\n\n')}`
  )
  .join('\n\n')}`
  )
  .join('\n\n---\n\n')}

=======================================================
REDACTED SECRETS REGISTER (WEST COAST NZ ARCHIVE):
${redactedSecretsVault
  .map(
    s => `• [${s.clearanceLevel}] ${s.title}
  SHA-256: ${s.sha256Hash}
  Rationale: ${s.rationale}`
  )
  .join('\n\n')}
=======================================================
`;

    const blob = new Blob([compiledDoc], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Just_What_The_New_World_Ordered_Master_Copy.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c101a] border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)] overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#080b12] border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/secretarybot_curator_avatar_1790639599027.jpg"
              alt="SecretaryBot Avatar"
              className="w-9 h-9 rounded-xl object-cover border border-amber-500/40 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  SecretaryBot Editorial Station
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-400">
                  Node: West Coast NZ
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-sans">
                Compiling manuscript copy & protecting valuable sovereign secrets
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeakLastMessage}
              title={isSpeaking ? 'Mute SecretaryBot' : 'Listen to SecretaryBot Voice'}
              className={`p-2 rounded-lg border text-xs font-mono transition-colors ${
                isSpeaking
                  ? 'bg-amber-500 text-neutral-950 border-amber-400'
                  : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:text-white'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Compilation Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 bg-[#0a0e16] border-b border-neutral-800/80 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="text-neutral-500">Quick Directives:</span>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.query)}
                className="px-2.5 py-1 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-400/40 text-neutral-300 hover:text-amber-300 transition-colors whitespace-nowrap text-[11px]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCompiledCopy}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-900 hover:bg-amber-950/40 border border-amber-500/30 hover:border-amber-400 text-amber-300 text-xs transition-colors shrink-0"
          >
            {copiedExport ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
            <span>Export Manuscript (.md)</span>
          </button>
        </div>

        {/* Dialogue Stream */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 font-sans text-sm">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-amber-400" />
                </div>
              )}
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-neutral-950 font-medium ml-auto rounded-tr-sm'
                    : 'bg-[#101624] text-neutral-200 border border-neutral-800/80 rounded-tl-sm'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1.5 opacity-60">
                  <span>{msg.sender === 'bot' ? 'SECRETARYBOT // WEST COAST NZ' : 'NAVIGATOR'}</span>
                  <span>{msg.timestamp}</span>
                </div>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Input Bar */}
        <div className="p-4 bg-[#080b12] border-t border-neutral-800 flex items-center gap-3">
          <input
            type="text"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask SecretaryBot to compile, analyze, or audit classified secrets..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700/80 focus:border-amber-400 text-xs sm:text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none font-mono"
          />
          <button
            onClick={() => handleSendMessage()}
            className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs font-mono transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
