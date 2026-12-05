import React from 'react';
import { Link } from 'react-router-dom';

const referenceImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_tyt3a9tyt3a9tyt3.png-FAXFttBgrlHk6s686GNqPLxBaJ2fkO.webp';

export default function LandingHero() {
  return (
    <section className="overflow-hidden bg-[#090a10] pb-16 sm:pb-20 text-center">
      <div
        className="mx-auto w-full max-w-[1600px] aspect-[3.3/1] bg-no-repeat"
        style={{ backgroundImage: `url(${referenceImage})`, backgroundSize: '100% auto', backgroundPosition: 'center 25%' }}
        role="img"
        aria-label="Illustration of connected sales, inventory, manufacturing, and accounting modules"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[43px]">
          <span className="block">Intelligent ERP.</span>
          <span className="block lg:whitespace-nowrap"><span className="text-[#d3ae76]">Connected business.</span>{' '}Effortless growth.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#a8a8ae] sm:text-xl">
          Unify, automate, and scale your business with Mark2&apos;s next-gen Enterprise Resource Planning platform.
        </p>
        <Link
          to="/try-free?plan=TRIAL"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-[#e8ca91] bg-gradient-to-b from-[#f5d994] to-[#b4874e] px-8 py-3 text-base font-bold text-[#121116] shadow-[0_0_30px_rgba(211,174,118,0.22)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d994]"
        >
          Get Started Now
        </Link>
      </div>
    </section>
  );
}
