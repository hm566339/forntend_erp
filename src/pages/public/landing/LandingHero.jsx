import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { scrollToSection } from './landingData';

const Hero3DCanvas = lazy(() => import('./Hero3DCanvas'));

export default function LandingHero({ onOpenSignIn }) {
  return (
    <section className="relative overflow-hidden bg-[#08090D] pt-4 pb-16 sm:pt-6 sm:pb-24 border-b border-white/10">
      {/* Subtle Radial Obsidian Spotlights */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-indigo-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[520px] h-[300px] rounded-full bg-[#D4AF37]/12 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Centered 3D Isometric Board + Floating KPI Cards */}
        <Suspense
          fallback={
            <div className="w-full max-w-5xl mx-auto h-[370px] sm:h-[430px] lg:h-[460px] flex items-center justify-center text-xs font-mono text-slate-400">
              Initializing 3D Mark2 ERP Workspace...
            </div>
          }
        >
          <Hero3DCanvas />
        </Suspense>

        {/* Centered Headline, Subtitle & Gold Pill CTA (Matching Reference Image) */}
        <div className="max-w-5xl mx-auto -mt-3 sm:-mt-5 space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-black tracking-tight text-white uppercase leading-[1.08]">
            INTELLIGENT ERP.
            <br />
            <span className="lg:whitespace-nowrap">
              <span className="bg-gradient-to-r from-[#F3D778] via-[#D4AF37] to-[#B8892B] bg-clip-text text-transparent">
                MARK2 CLOUD.
              </span>{' '}
              EFFORTLESS GROWTH.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Unify, automate, and scale your business with Mark2&apos;s next-gen Enterprise Resource Planning &amp; CRM platform.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/try-free?plan=TRIAL"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#E5C158] to-[#B8892B] text-[#090A0F] text-sm font-extrabold shadow-[0_0_35px_rgba(212,175,55,0.4)] hover:brightness-105 hover:-translate-y-0.5 transition-all group"
            >
              <span>Get Started Now</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <a
              href="#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-all"
            >
              Book Live Demo
            </a>
          </div>

          <div className="pt-2 text-[11px] text-slate-500">
            30-Day Free Trial • No credit card required •{' '}
            <button
              type="button"
              onClick={onOpenSignIn}
              className="text-slate-300 hover:text-[#F59E0B] underline underline-offset-4 cursor-pointer"
            >
              Sign in to existing organization
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
