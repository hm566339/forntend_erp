import React, { useState } from 'react';
import { Check, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ERP_MODULES } from './landingData';
import Tilt3DCard from './Tilt3DCard';

export default function LandingModules() {
  const [activeId, setActiveId] = useState(ERP_MODULES[0]?.id || 'crm');
  const activeModule = ERP_MODULES.find((m) => m.id === activeId) || ERP_MODULES[0];
  const ActiveIcon = activeModule.icon;

  return (
    <section
      id="modules"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#0B0D14] border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Layers size={13} />
            <span>Interactive 3D Module Showcase</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            All 9 Enterprise Modules, Zero Silos
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            Every pillar connects to the same real-time general ledger, warehouse inventory, and CRM pipeline.
            Select any module below to inspect its live workflows.
          </p>
        </div>

        {/* Interactive Tabbed 3D Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-stretch">
          {/* Left Module Selector List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {ERP_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#D4AF37]/15 via-indigo-500/10 to-[#11131A] border-[#D4AF37]/60 shadow-[0_0_25px_rgba(212,175,55,0.16)]'
                      : 'bg-[#11131A]/80 border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37]/50 text-[#F59E0B]'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-white truncate">{mod.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono truncate">{mod.highlightMetric}</div>
                    </div>
                  </div>
                  <ArrowRight
                    size={14}
                    className={`shrink-0 transition-transform ${
                      isSelected ? 'text-[#F59E0B] translate-x-0.5' : 'text-slate-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 3D-Tilted Live Module Preview Card */}
          <div className="lg:col-span-7 flex">
            <Tilt3DCard
              className="w-full rounded-3xl border border-white/15 bg-gradient-to-br from-[#151824] via-[#11131A] to-[#090A0F] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75)] flex flex-col justify-between"
              glowColor="rgba(212, 175, 55, 0.24)"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37]/25 to-indigo-500/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F59E0B]">
                      <ActiveIcon size={24} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 block">
                        {activeModule.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white">{activeModule.name}</h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F59E0B] text-[11px] font-mono font-bold">
                    {activeModule.highlightMetric}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">{activeModule.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {activeModule.features.map((feat) => (
                    <div
                      key={feat}
                      className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5 text-xs text-slate-200"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="stroke-[3]" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-400">
                  Included in 30-Day Free Trial • Multi-Tenant Isolated
                </span>
                <Link
                  to="/try-free?plan=TRIAL"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] text-xs font-extrabold hover:brightness-105 transition-all"
                >
                  <span>Try {activeModule.shortName} Free</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Bottom Module Inclusions Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#141724] via-[#11131A] to-[#141724] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl">
          <div>
            <h4 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <Sparkles size={16} className="text-[#F59E0B]" />
              <span>All 9 Core Modules Are Included in Your 30-Day Free Trial</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              No credit card required, no hidden add-on fees. Provision your dedicated workspace in under 60 seconds.
            </p>
          </div>
          <Link
            to="/try-free?plan=TRIAL"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#090A0F] text-xs font-extrabold hover:bg-slate-100 transition-colors shrink-0 group"
          >
            <span>Start Free Trial</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
