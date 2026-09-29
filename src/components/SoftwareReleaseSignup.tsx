import React, { useState } from 'react';
import {
  X,
  Bell,
  Check,
  Cpu,
  Terminal,
  Layers,
  Sparkles,
  ShieldCheck,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { upcomingSoftwareReleases } from '../data/ebookContent';
import { SoftwareSubscriber } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface SoftwareReleaseSignupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SoftwareReleaseSignup: React.FC<SoftwareReleaseSignupProps> = ({
  isOpen,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>(
    upcomingSoftwareReleases.map(r => r.id)
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleTool = (id: string) => {
    setSelectedTools(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setIsSubmitting(true);
    ambientAudio.playSound('click');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      ambientAudio.playSound('success');

      // Save to localStorage
      try {
        const existing = JSON.parse(
          localStorage.getItem('sovereign_software_subscribers') || '[]'
        );
        const sub: SoftwareSubscriber = {
          email: email.trim(),
          interests: selectedTools,
          registeredAt: new Date().toISOString(),
        };
        existing.push(sub);
        localStorage.setItem(
          'sovereign_software_subscribers',
          JSON.stringify(existing)
        );

        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#00f0ff', '#f59e0b', '#3b82f6'],
        });
      } catch {
        // Fallback
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0c101a] border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#080b12]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Bell className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block font-bold">
                Sovereign Software Dispatch / West Coast NZ
              </span>
              <h3 className="text-sm font-semibold text-neutral-200">
                Software & Toolchain Beta Releases
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {isSuccess ? (
            <div className="p-8 rounded-2xl bg-cyan-950/30 border border-cyan-500/40 text-center space-y-4 animate-fade-in">
              <div className="inline-flex p-3 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold font-serif text-white">
                VIP Software Beta Access Registered
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 font-sans max-w-md mx-auto leading-relaxed">
                Your dispatch node <strong className="text-cyan-400">{email}</strong> has been logged to the West Coast New Zealand notification queue. You will receive private alpha download keys and build drops before public availability.
              </p>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs font-sans transition-all shadow-md"
                >
                  Return to Codex
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                  Join the sovereign software pipeline. Subscribers receive direct download access to autonomous desktop chronometers, local AI compiler agents, and WebGL spatial repositories authored on the West Coast of New Zealand.
                </p>
              </div>

              {/* Tool Selection Checkboxes */}
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                  Select Toolchain Releases to Receive:
                </span>
                <div className="grid gap-2.5">
                  {upcomingSoftwareReleases.map(tool => {
                    const isChecked = selectedTools.includes(tool.id);
                    return (
                      <div
                        key={tool.id}
                        onClick={() => toggleTool(tool.id)}
                        className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer border transition-all ${
                          isChecked
                            ? 'bg-[#101726] border-cyan-500/50 shadow-sm'
                            : 'bg-[#090d16] border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-cyan-500 border-cyan-400 text-neutral-950'
                              : 'border-neutral-700 bg-neutral-900'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div className="flex-1 space-y-0.5">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="font-bold text-white">{tool.name}</span>
                            <span className="text-cyan-400 text-[10px]">{tool.status}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-neutral-300 block">
                  Sovereign Notification Handle (Email):
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="operator@sovereign-node.net"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs sm:text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400 font-mono"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-xs font-sans tracking-wide shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Registering...' : 'Register'}</span>
                  </button>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 block">
                  Zero spam. Decentralized transmission. Unsubscribe anytime.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
