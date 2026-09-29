import React from 'react';
import { Compass, Mountain, Waves, Zap, Shield, Globe } from 'lucide-react';
import { ebookMetadata } from '../data/ebookContent';

export const OriginArchitectureSection: React.FC = () => {
  return (
    <section id="architecture" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-neutral-800/80">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Visual Asset (5 cols) */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl group">
          <img
            src="/src/assets/images/hero_west_coast_nz_1790639576087.jpg"
            alt="West Coast New Zealand coastline and Southern Alps"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-neutral-200 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block font-bold">
              Provenance Archive
            </span>
            <h4 className="text-base font-serif font-bold text-white">
              Te Tai Poutini · West Coast New Zealand
            </h4>
            <p className="text-xs text-neutral-400 font-sans">
              42°S Latitude · Where the Roaring Forties meet the Southern Alps.
            </p>
          </div>
        </div>

        {/* Right Column: Strategic Narrative (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <Compass className="w-3.5 h-3.5" />
            <span>PACIFIC SANCTUARY ARCHITECTURE</span>
            <span aria-hidden="true">·</span>
            <span>WEST COAST NEW ZEALAND</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white leading-tight">
            Why the West Coast of New Zealand?
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed">
            True intellectual sovereignty cannot be forged inside the nervous system of an empire. When an operator lives within the constant electromagnetic, regulatory, and cognitive feedback loops of a metropolis, their thinking invariably converges on the consensus assumptions of that system.
          </p>

          <p className="text-sm sm:text-base text-neutral-400 font-sans leading-relaxed">
            The West Coast of New Zealand offers what no global financial capital can buy: an impenetrable physical moat. Ten thousand kilometers of uninterrupted ocean to the west, an alpine wall reaching 3,700 meters to the east, and pristine, unmetered glacial hydro-energy.
          </p>

          {/* 3 Pillars */}
          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#0c101a] border border-neutral-800 space-y-2">
              <Mountain className="w-4 h-4 text-amber-400" />
              <h5 className="text-xs font-mono font-bold text-white uppercase">
                Alpine Fortress
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                Physical terrain that naturally filters bureaucratic overreach and preserves pristine bandwidth.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0c101a] border border-neutral-800 space-y-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <h5 className="text-xs font-mono font-bold text-white uppercase">
                Off-Grid Hydro
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                High-gradient alpine runoff powering sovereign compute arrays with zero reliance on legacy power grids.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0c101a] border border-neutral-800 space-y-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              <h5 className="text-xs font-mono font-bold text-white uppercase">
                Temporal Anchor
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                Positioned in the first timezone to greet the sun each day—setting the temporal standard rather than reacting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
