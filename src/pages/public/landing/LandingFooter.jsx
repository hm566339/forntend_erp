import React from 'react';
import { Link } from 'react-router-dom';
import MarkLogo from '../../../components/common/MarkLogo';
import { scrollToSection } from './landingData';

export default function LandingFooter({ onOpenSignIn }) {
  const handleNavClick = (e, targetId) => {
    scrollToSection(e, targetId);
  };

  return (
    <footer className="bg-[#07080C] pt-14 pb-12 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-3.5">
            <Link to="/" className="flex items-center gap-2.5">
              <MarkLogo variant="light" alt="Mark2 ERP Logo" className="h-7 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-bold text-sm text-white tracking-tight leading-none">
                  MARK2 <span className="text-[#D4AF37]">ERP</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium">Enterprise Cloud</span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Unified multi-tenant cloud ERP &amp; CRM built for growing businesses and mid-range factories—connecting
              Sales, CRM, Inventory, Manufacturing, Accounting, Automation, and Team Communication.
            </p>
            <div className="text-[11px] text-[#F59E0B] font-mono">
              Engineered in India • Multi-Tenant Cloud Architecture
            </div>
          </div>

          {/* Modules */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Platform</h4>
            <ul className="space-y-2">
              <li>
                <a href="#modules" onClick={(e) => handleNavClick(e, 'modules')} className="hover:text-[#F59E0B] transition-colors">
                  Sales &amp; CRM
                </a>
              </li>
              <li>
                <a href="#modules" onClick={(e) => handleNavClick(e, 'modules')} className="hover:text-[#F59E0B] transition-colors">
                  Inventory &amp; Manufacturing
                </a>
              </li>
              <li>
                <a href="#modules" onClick={(e) => handleNavClick(e, 'modules')} className="hover:text-[#F59E0B] transition-colors">
                  Accounting &amp; GST
                </a>
              </li>
              <li>
                <a href="#workflows" onClick={(e) => handleNavClick(e, 'workflows')} className="hover:text-[#F59E0B] transition-colors">
                  Automation Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Access & Pricing */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Workspace</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/try-free?plan=TRIAL" className="hover:text-[#F59E0B] transition-colors">
                  Start 30-Day Free Trial
                </Link>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="hover:text-[#F59E0B] transition-colors">
                  Pricing Plans
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenSignIn} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  Organization Login
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#F59E0B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-[#F59E0B] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/data-deletion" className="hover:text-[#F59E0B] transition-colors">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Mark2 ERP (operated by Mohit Kumar). All rights reserved.</p>
          <p>Patna, Bihar 800008, India • harshokallo@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
