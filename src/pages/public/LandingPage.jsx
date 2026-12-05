import React, { useState, useEffect } from 'react';
import { useAppSelector } from '../../app/hooks';
import { selectIsAuthenticated } from '../../features/auth/authSlice';
import { applyAppearance, loadSavedAppearance } from '../../features/theme/themePresets';
import {
  LandingNavbar,
  LandingHero,
  LandingModules,
  LandingWorkflows,
  LandingSecurity,
  LandingPricing,
  LandingFooter,
  LandingSignInModal,
} from './landing';

/**
 * Enterprise Mark2 ERP Public 3D Landing Page
 * Deep Obsidian (#090A0F / #11131A) + Metallic Gold (#D4AF37 / #F59E0B) + Electric Indigo (#6366F1)
 */
export default function LandingPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [signInModalOpen, setSignInModalOpen] = useState(false);

  // Restore user's authenticated ERP theme when navigating away from the public landing page
  useEffect(() => {
    return () => {
      const savedSettings = loadSavedAppearance();
      applyAppearance(savedSettings);
    };
  }, []);

  // Set document title & meta tags for SEO
  useEffect(() => {
    document.title = 'Mark2 ERP — Complete Multi-Tenant CRM, Sales, Inventory, Manufacturing, Accounting & Automation Suite';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Mark2 ERP unifies Sales & CRM, Quotation-to-Invoice, Procurement, Multi-Warehouse Inventory, Manufacturing, Double-Entry Accounting & GST, Visual Workflow Automation, Team Chat, and Multi-Tenant SSO.'
      );
    }
  }, []);

  return (
    <div
      className="landing-page-root min-h-screen bg-[#090A0F] font-sans text-white selection:bg-[#D4AF37]/30 selection:text-white overflow-x-hidden"
      data-landing-page="true"
    >
      <LandingNavbar
        isAuthenticated={isAuthenticated}
        onOpenSignIn={() => setSignInModalOpen(true)}
      />

      <main>
        <LandingHero onOpenSignIn={() => setSignInModalOpen(true)} />
        <LandingModules />
        <LandingWorkflows />
        <LandingSecurity />
        <LandingPricing />
      </main>

      <LandingFooter onOpenSignIn={() => setSignInModalOpen(true)} />

      <LandingSignInModal
        isOpen={signInModalOpen}
        onClose={() => setSignInModalOpen(false)}
      />
    </div>
  );
}
