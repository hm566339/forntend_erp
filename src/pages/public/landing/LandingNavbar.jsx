import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import MarkLogo from '../../../components/common/MarkLogo';
import { scrollToSection } from './landingData';

export default function LandingNavbar({ isAuthenticated, onOpenSignIn }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Modules', target: 'modules' },
    { label: 'Automation Studio', target: 'workflows' },
    { label: 'Why Mark2', target: 'security' },
    { label: 'Pricing', target: 'pricing' },
  ];

  const handleLinkClick = (e, targetId) => {
    scrollToSection(e, targetId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#08090D]/90 backdrop-blur-md px-3 sm:px-6 pt-3 pb-2">
      <div
        className={`max-w-7xl mx-auto rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0D14]/92 backdrop-blur-xl border-white/15 shadow-[0_14px_45px_rgba(0,0,0,0.75)]'
            : 'bg-[#0B0D14]/75 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <MarkLogo variant="light" alt="Mark2 ERP" className="h-6 w-auto object-contain" />
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-sm tracking-tight text-white">MARK2</span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-400">ERP</span>
            </div>
          </Link>

          {/* Center/Right Nav */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-300">
            {navLinks.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => handleLinkClick(e, item.target)}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}

            {isAuthenticated ? (
              <Link
                to="/companies"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#F59E0B] transition-colors"
              >
                <LayoutDashboard size={13} className="text-[#D4AF37]" />
                <span>Workspace</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenSignIn}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Login
              </button>
            )}

            <Link
              to="/try-free?plan=TRIAL"
              className="px-4 py-1.5 rounded-full border border-[#D4AF37]/70 bg-gradient-to-b from-[#D4AF37]/20 to-[#090A0F] text-[#F3D778] font-semibold shadow-[0_0_22px_rgba(212,175,55,0.28)] hover:shadow-[0_0_28px_rgba(212,175,55,0.5)] hover:border-[#F59E0B] transition-all"
            >
              Start 30-Day Free Trial
            </Link>

            <a
              href="mailto:harshokallo@gmail.com?subject=Mark2%20ERP%20demo%20request"
              className="text-[#D4AF37] hover:text-[#F59E0B] font-semibold underline underline-offset-4 transition-colors"
            >
              Request Demo
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:bg-white/10"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 px-4 py-4 space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => handleLinkClick(e, item.target)}
                className="block py-1.5 text-sm font-medium text-slate-300 hover:text-[#F59E0B]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="w-full py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-white"
              >
                Login
              </button>
              <Link
                to="/try-free?plan=TRIAL"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-full border border-[#D4AF37]/70 bg-[#D4AF37]/20 text-[#F3D778] text-xs font-bold text-center"
              >
                Start 30-Day Free Trial
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
