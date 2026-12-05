import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import { scrollToSection } from './landingData';

const referenceImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_tyt3a9tyt3a9tyt3.png-FAXFttBgrlHk6s686GNqPLxBaJ2fkO.webp';

export default function LandingNavbar({ isAuthenticated, onOpenSignIn }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Platform', target: 'modules' },
    { label: 'Solutions', target: 'workflows' },
    { label: 'Resources', target: 'security' },
    { label: 'Pricing', target: 'pricing' },
  ];

  const handleLinkClick = (e, targetId) => {
    scrollToSection(e, targetId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#090a10]/95 px-3 pt-2.5 backdrop-blur-md sm:px-4">
      <div className={`mx-auto max-w-[1600px] rounded-2xl border border-white/10 bg-[#11121b]/95 transition-shadow ${scrolled ? 'shadow-[0_14px_45px_rgba(0,0,0,0.6)]' : ''}`}>
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-8 lg:px-12">
          <Link to="/" aria-label="Mark2 ERP home" className="block h-9 w-36 shrink-0 bg-no-repeat" style={{ backgroundImage: `url(${referenceImage})`, backgroundSize: '1056px 589px', backgroundPosition: '-62px -23px' }} />

          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-medium text-white lg:flex xl:gap-7 xl:text-base">
            {navLinks.map((item) => (
              <a key={item.target} href={`#${item.target}`} onClick={(e) => handleLinkClick(e, item.target)} className="transition-colors hover:text-[#d3ae76]">
                {item.label}
              </a>
            ))}
            <a href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20customer%20stories" className="transition-colors hover:text-[#d3ae76]">Customers</a>
            {isAuthenticated ? (
              <Link to="/companies" className="inline-flex items-center gap-1.5 hover:text-[#d3ae76]"><LayoutDashboard size={16} />Workspace</Link>
            ) : (
              <button type="button" onClick={onOpenSignIn} className="hover:text-[#d3ae76]">Login</button>
            )}
            <Link to="/try-free?plan=TRIAL" className="rounded-full border border-[#d3ae76] bg-gradient-to-b from-[#5b4b38] to-[#1c1a1d] px-5 py-2.5 font-semibold text-[#e5c691] shadow-[0_0_0_3px_#11121b,0_0_0_4px_#e5e3df,0_0_24px_rgba(211,174,118,0.22)] transition hover:brightness-125">
              Start 30-Day Free Trial
            </Link>
            <a href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20demo%20request" className="text-[#d3ae76] underline underline-offset-4 hover:text-[#e5c691]">Request Demo</a>
          </nav>

          <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-xl p-2 text-white hover:bg-white/10 lg:hidden" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} aria-controls="landing-mobile-menu">
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav id="landing-mobile-menu" aria-label="Mobile navigation" className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 lg:hidden">
            {navLinks.map((item) => (
              <a key={item.target} href={`#${item.target}`} onClick={(e) => handleLinkClick(e, item.target)} className="py-1 text-sm text-white hover:text-[#d3ae76]">{item.label}</a>
            ))}
            <a href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20customer%20stories" className="py-1 text-sm text-white">Customers</a>
            {isAuthenticated ? (
              <Link to="/companies" onClick={() => setMobileMenuOpen(false)} className="py-1 text-sm text-white">Workspace</Link>
            ) : (
              <button type="button" onClick={() => { setMobileMenuOpen(false); onOpenSignIn(); }} className="py-1 text-left text-sm text-white">Login</button>
            )}
            <Link to="/try-free?plan=TRIAL" onClick={() => setMobileMenuOpen(false)} className="rounded-full border border-[#d3ae76] px-4 py-2.5 text-center text-sm font-semibold text-[#e5c691]">Start 30-Day Free Trial</Link>
            <a href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20demo%20request" className="py-1 text-sm text-[#d3ae76] underline underline-offset-4">Request Demo</a>
          </nav>
        )}
      </div>
    </header>
  );
}
