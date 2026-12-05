import React from 'react';
import { Boxes, Factory, Landmark, Target, Workflow } from 'lucide-react';
import './hero-fallback.css';

const nodes = [
  { name: 'SALES', icon: Target, className: 'sales' },
  { name: 'INVENTORY', icon: Boxes, className: 'inventory' },
  { name: 'MANUFACTURING', icon: Factory, className: 'manufacturing' },
  { name: 'ACCOUNTING', icon: Landmark, className: 'accounting' },
  { name: 'CRM', icon: Workflow, className: 'crm' },
];

export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-label="A connected Mark2 ERP workspace linking sales, inventory, manufacturing, accounting and CRM">
      <div className="hero-fallback-grid" aria-hidden="true" />
      <div className="hero-badge hero-badge-one"><small>FINANCE</small><strong>GST Ready</strong></div>
      <div className="hero-badge hero-badge-two"><small>INVENTORY</small><strong>Stock Sync</strong></div>
      <div className="hero-badge hero-badge-three"><small>PLATFORM</small><strong>Cloud ERP</strong></div>
      <div className="hero-badge hero-badge-four"><small>WORKSPACE</small><strong>Multi-Tenant</strong></div>
      <div className="hero-board-wrap" aria-hidden="true">
        <div className="hero-board">
          <div className="hero-board-top"><span>◈ &nbsp; MARK2 ERP</span><span>CONNECTED WORKSPACE &nbsp; · &nbsp; LIVE</span></div>
          <div className="hero-board-line line-one" /><div className="hero-board-line line-two" /><div className="hero-board-line line-three" /><div className="hero-board-line line-four" />
          {nodes.map(({ name, icon: Icon, className }) => (
            <div className={`hero-node ${className}`} key={name}>
              <span className="hero-node-disc"><Icon size={19} /></span><span className="hero-node-label">{name}</span>
            </div>
          ))}
          <div className="hero-board-bottom"><span>UNIFIED OPERATIONS</span><span>FACTORY TO OFFICE</span></div>
        </div>
      </div>
    </div>
  );
}
