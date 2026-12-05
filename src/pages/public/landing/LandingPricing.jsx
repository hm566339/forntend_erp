import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle, ChevronDown, Check, X, CheckCircle2, Loader2 } from 'lucide-react';
import { FAQ_ITEMS, PRICING_PLANS } from './landingData';
import { submitEnterpriseInquiry } from '../../../api/billing/billingApi';
import Tilt3DCard from './Tilt3DCard';

export default function LandingPricing() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isAnnual, setIsAnnual] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    companiesCount: '10',
    usersCount: '50',
    notes: '',
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryError, setInquiryError] = useState('');

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryError('');
    setInquirySubmitting(true);
    try {
      await submitEnterpriseInquiry({
        fullName: inquiryForm.fullName,
        email: inquiryForm.email,
        phone: inquiryForm.phone,
        companyName: inquiryForm.companyName,
        companiesCount: Number(inquiryForm.companiesCount) || 10,
        usersCount: Number(inquiryForm.usersCount) || 50,
        notes: inquiryForm.notes,
      });
      setInquirySuccess(true);
    } catch (err) {
      setInquiryError(err?.response?.data?.message || err?.message || 'Failed to submit inquiry.');
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#090A0F] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F59E0B] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <span>Transparent Evaluation</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Start Free, Scale Without Surprises
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            Provision your dedicated organization tenant with full access to Mark2 ERP &amp; CRM.
            No credit card required for the 30-day evaluation.
          </p>

          {/* Billing Interval Switcher */}
          <div className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#11131A] border border-white/10">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isAnnual
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#090A0F]/20 text-current">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* 4 3D Elevated Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-24">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const isTrial = plan.id === 'trial';
            const isEnterprise = plan.id === 'business';

            return (
              <Tilt3DCard
                key={plan.id}
                maxTilt={6}
                glowColor={isTrial ? 'rgba(212, 175, 55, 0.32)' : 'rgba(99, 102, 241, 0.22)'}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative ${
                  isTrial
                    ? 'bg-gradient-to-b from-[#1A1812] via-[#13141C] to-[#0E1017] border-2 border-[#D4AF37] shadow-[0_25px_70px_rgba(212,175,55,0.18)] lg:-translate-y-3'
                    : isEnterprise
                    ? 'bg-gradient-to-b from-[#16192B] via-[#11131A] to-[#0B0D14] border border-indigo-400/40 shadow-[0_20px_60px_rgba(99,102,241,0.16)]'
                    : 'bg-[#11131A]/95 border border-white/10 shadow-xl'
                }`}
              >
                {isTrial && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md whitespace-nowrap">
                    Most Popular • 30 Days Free
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                        isEnterprise
                          ? 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30'
                          : isTrial
                          ? 'bg-[#D4AF37]/15 text-[#F59E0B] border-[#D4AF37]/30'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed min-h-[32px]">{plan.tagline}</p>

                  <div className="mb-6 pb-5 border-b border-white/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                        ₹{price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {isTrial ? 'for 30 days' : isEnterprise ? '/ yr' : '/ mo'}
                      </span>
                    </div>
                    <div className="text-[11px] mt-1 text-[#F59E0B]">
                      {isTrial ? 'No credit card required' : plan.limits.companies}
                    </div>
                  </div>

                  <div className="space-y-2 mb-5 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
                      <span className="text-slate-400">Companies:</span>
                      <span className="font-mono font-bold text-white">{plan.limits.companies}</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
                      <span className="text-slate-400">Team Users:</span>
                      <span className="font-mono font-bold text-white">{plan.limits.users}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Inclusions
                    </span>
                    {plan.features.slice(0, 6).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check size={14} className="shrink-0 mt-0.5 text-[#F59E0B]" />
                        <span className="leading-snug text-slate-300">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  {isEnterprise ? (
                    <button
                      type="button"
                      onClick={() => {
                        setInquirySuccess(false);
                        setInquiryError('');
                        setEnterpriseModalOpen(true);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-extrabold transition-all shadow-md group bg-indigo-500 hover:bg-indigo-400 text-white cursor-pointer"
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <Link
                      to={
                        isTrial
                          ? '/try-free?plan=TRIAL'
                          : `/try-free?plan=${encodeURIComponent(plan.code)}&billing=${isAnnual ? 'ANNUAL' : 'MONTHLY'}`
                      }
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-extrabold transition-all shadow-md group ${
                        isTrial
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] hover:brightness-105'
                          : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto pt-4">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider mb-2">
              <HelpCircle size={13} />
              <span>Questions &amp; Answers</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-white/10 bg-[#11131A]/90 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-white hover:bg-white/[0.03] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-[#F59E0B] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Enterprise Inquiry / Direct Checkout Modal */}
      {enterpriseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#11131A] border border-white/15 p-6 sm:p-7 shadow-2xl space-y-4 text-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-white">Enterprise Plan Inquiry</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Request custom multi-entity onboarding or proceed directly to ₹19,999/yr Enterprise checkout.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnterpriseModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-white/10"
              >
                <X size={16} />
              </button>
            </div>

            {inquirySuccess ? (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-center space-y-3">
                <CheckCircle2 size={32} className="mx-auto text-emerald-400" />
                <p className="text-sm font-bold text-white">Inquiry Received!</p>
                <p className="text-xs text-slate-300">
                  Our enterprise solutions team will reach out to {inquiryForm.email} shortly.
                </p>
                <Link
                  to="/try-free?plan=ENTERPRISE&billing=ANNUAL"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] text-xs font-extrabold"
                >
                  <span>Or Proceed to Direct Checkout (₹19,999/yr)</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                {inquiryError && (
                  <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-400/30 text-rose-300">
                    {inquiryError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Full Name *"
                    value={inquiryForm.fullName}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, fullName: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder:text-slate-500"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work Email *"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder:text-slate-500"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Company / Group Name *"
                    value={inquiryForm.companyName}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, companyName: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder:text-slate-500"
                  />
                  <input
                    placeholder="Phone Number"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder:text-slate-500"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Expected companies, users, or manufacturing requirements..."
                  value={inquiryForm.notes}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-white placeholder:text-slate-500"
                />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2">
                  <Link
                    to="/try-free?plan=ENTERPRISE&billing=ANNUAL"
                    className="text-[11px] font-semibold text-[#F59E0B] underline"
                  >
                    Skip inquiry → Direct Checkout (₹19,999/yr)
                  </Link>
                  <button
                    type="submit"
                    disabled={inquirySubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#090A0F] font-extrabold disabled:opacity-50"
                  >
                    {inquirySubmitting && <Loader2 size={14} className="animate-spin" />}
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
