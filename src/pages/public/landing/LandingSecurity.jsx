import React from 'react';
import { ShieldCheck, Lock, Server, Users2, Activity, Layers } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

const SECURITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Strict Multi-Tenant Isolation',
    desc: 'Every query and domain event is scoped by companyId and organizationId across PostgreSQL schemas and microservices.',
    badge: 'Zero Cross-Tenant Leak',
  },
  {
    icon: Lock,
    title: 'RSA JWT Single Sign-On',
    desc: 'Gateway-verified asymmetric RSA tokens with dedicated organization portals (/erp/o/<org>/login) and session revocation.',
    badge: 'Gateway Verified',
  },
  {
    icon: Users2,
    title: 'Granular Feature RBAC',
    desc: 'Control Create, Read, Update, Delete, and Approval permissions per module, role template, and subsidiary company.',
    badge: 'Enterprise RBAC',
  },
  {
    icon: Server,
    title: '99.9% Cloud Uptime',
    desc: 'Spring Cloud microservice architecture with resilient RabbitMQ/outbox event delivery and automated health checks.',
    badge: 'High Availability',
  },
  {
    icon: Activity,
    title: 'Immutable Audit Trail',
    desc: 'Track user actions, approval decisions, price changes, and workflow executions with full timestamped history.',
    badge: 'SOC-Ready Logs',
  },
  {
    icon: Layers,
    title: 'Consolidated Holding Hierarchy',
    desc: 'Manage multiple legal entities, GSTINs, and plants under one parent holding organization with shared governance.',
    badge: 'Multi-Company',
  },
];

export default function LandingSecurity() {
  return (
    <section id="security" className="scroll-mt-24 py-20 sm:py-28 bg-[#0B0D14] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <ShieldCheck size={13} />
            <span>Why Mark2 ERP</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Enterprise Security &amp; Multi-Tenant Scale
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            Engineered for Indian mid-range factories and multi-company groups that demand strict data isolation,
            role-based governance, and zero downtime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Tilt3DCard
                key={item.title}
                maxTilt={6}
                glowColor="rgba(99, 102, 241, 0.22)"
                className="rounded-3xl border border-white/10 bg-[#11131A]/90 p-6 sm:p-7 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-[#F59E0B]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
