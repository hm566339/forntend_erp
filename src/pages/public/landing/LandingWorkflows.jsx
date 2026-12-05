import React, { useState } from 'react';
import { ArrowRight, GitBranch, Sparkles, Factory, Target, FileCheck2, Boxes, Receipt, BookOpen } from 'lucide-react';
import { BUSINESS_PIPELINES } from './landingData';
import Tilt3DCard from './Tilt3DCard';

const FACTORY_TO_OFFICE_FLOW = [
  { step: '01', title: 'Lead Capture', subtitle: 'Meta Ads, IndiaMART, Webhooks', icon: Target, accent: 'text-[#F59E0B] border-[#D4AF37]/40 bg-[#D4AF37]/10' },
  { step: '02', title: 'Quotation & PI', subtitle: 'Approval Rules & Acceptance', icon: FileCheck2, accent: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10' },
  { step: '03', title: 'Sales Order', subtitle: 'Stock Reservation & Credit Check', icon: GitBranch, accent: 'text-[#F59E0B] border-[#D4AF37]/40 bg-[#D4AF37]/10' },
  { step: '04', title: 'Manufacturing / Stock', subtitle: 'BOM, Work Orders & GRN Sync', icon: Factory, accent: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10' },
  { step: '05', title: 'GST Invoice', subtitle: 'Challan, E-Invoice & Tax Slabs', icon: Receipt, accent: 'text-[#F59E0B] border-[#D4AF37]/40 bg-[#D4AF37]/10' },
  { step: '06', title: 'Auto Accounting', subtitle: 'GL Journals, Bank & GSTR Reports', icon: BookOpen, accent: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
];

export default function LandingWorkflows() {
  const [activePipeIdx, setActivePipeIdx] = useState(0);
  const activePipeline = BUSINESS_PIPELINES[activePipeIdx] || BUSINESS_PIPELINES[0];

  return (
    <section id="workflows" className="scroll-mt-24 py-20 sm:py-28 bg-[#090A0F] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F59E0B] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            <span>Factory &amp; Enterprise Workflow Flow</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            From Lead Capture to Balanced Ledger
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            Every transaction emits domain events into our visual Automation Studio—eliminating manual re-entry across
            CRM, shop floor, warehouse, and GST accounting.
          </p>
        </div>

        {/* 6-Stage 3D Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-16">
          {FACTORY_TO_OFFICE_FLOW.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Tilt3DCard
                key={item.step}
                maxTilt={9}
                className="rounded-2xl border border-white/10 bg-[#11131A]/90 p-5 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accent}`}>
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">{item.step}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.subtitle}</p>
                </div>
                {idx < FACTORY_TO_OFFICE_FLOW.length - 1 && (
                  <div className="hidden lg:flex items-center justify-end mt-3 text-[#D4AF37]/70">
                    <ArrowRight size={14} />
                  </div>
                )}
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Detailed Order-to-Cash & Procure-to-Pay Switcher */}
        <div className="rounded-3xl border border-white/10 bg-[#11131A]/90 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{activePipeline.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{activePipeline.description}</p>
            </div>
            <div className="inline-flex p-1 rounded-xl bg-[#090A0F] border border-white/10 shrink-0">
              {BUSINESS_PIPELINES.map((pipe, idx) => (
                <button
                  key={pipe.id}
                  type="button"
                  onClick={() => setActivePipeIdx(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    idx === activePipeIdx
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {pipe.id === 'o2c' ? 'Order-to-Cash' : 'Procure-to-Pay'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {activePipeline.steps.map((step) => {
              const StepIcon = step.icon || Boxes;
              return (
                <div
                  key={step.code}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold">
                      {step.code}
                    </span>
                    <StepIcon size={15} className="text-[#F59E0B]" />
                  </div>
                  <div className="text-sm font-bold text-white">{step.name}</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
