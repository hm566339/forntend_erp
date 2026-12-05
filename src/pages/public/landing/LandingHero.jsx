import React, { Suspense, lazy, useEffect, useState } from 'react';
import HeroFallback from './HeroFallback';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero3DCanvas = lazy(() => import('./Hero3DCanvas'));

export default function LandingHero({ onOpenSignIn }) {
  const [use3D, setUse3D] = useState(false);
  useEffect(() => {
    const update = () => setUse3D(window.innerWidth >= 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#08090D] pt-4 pb-16 sm:pt-6 sm:pb-24 border-b border-white/10">
      <div className="landing-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Centered 3D Isometric Board + Floating KPI Cards */}
        {use3D ? (
          <Suspense fallback={<HeroFallback />}><Hero3DCanvas /></Suspense>
        ) : <HeroFallback />}

        {/* Centered Headline, Subtitle & Gold Pill CTA (Matching Reference Image) */}
        <div className="max-w-6xl mx-auto mt-1 space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-[43px] font-black tracking-tight text-white uppercase leading-[1.08] text-balance">
            INTELLIGENT ERP.
            <br />
            <span>
              <span className="text-[#D4AF37]">CONNECTED BUSINESS.</span>{' '}
              EFFORTLESS GROWTH.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
Bring your factory, sales, inventory, and accounting together in one connected cloud platform—built for businesses ready to grow.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/try-free?plan=TRIAL"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#E5C158] to-[#B8892B] text-[#090A0F] text-sm font-extrabold shadow-[0_0_35px_rgba(212,175,55,0.4)] hover:brightness-105 hover:-translate-y-0.5 transition-all group"
            >
              <span>Start 30-Day Free Trial</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <a
              href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20demo%20request"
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
