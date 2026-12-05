import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Html } from '@react-three/drei';
import * as THREE from 'three';
import { ShieldCheck, Boxes, Factory, TrendingUp, Cpu } from 'lucide-react';

const NODES = [
  { id: 'sales', label: 'SALES', pos: [-0.95, 0.34, -0.58], color: '#D4AF37' },
  { id: 'inventory', label: 'INVENTORY', pos: [0.18, 0.34, -0.82], color: '#6366F1' },
  { id: 'mfg', label: 'MANUFACTURING', pos: [-0.18, 0.34, 0.78], color: '#D4AF37' },
  { id: 'accounting', label: 'ACCOUNTING', pos: [0.95, 0.34, 0.12], color: '#6366F1' },
  { id: 'crm', label: 'M2', pos: [0.02, 0.4, -0.04], color: '#D4AF37', core: true },
];

const EDGES = [
  [0, 1],
  [1, 3],
  [3, 2],
  [2, 0],
  [0, 4],
  [1, 4],
  [2, 4],
  [3, 4],
];

const FLOATING_KPIS = [
  { title: 'Total Revenue', value: '+18%', pos: [-2.45, 0.55, -0.35], tone: 'gold' },
  { title: 'Inventory Accuracy', value: '99.2%', pos: [-1.75, 0.92, -1.25], tone: 'indigo' },
  { title: 'Production Efficiency', value: '+7.5%', pos: [2.35, 0.72, -0.55], tone: 'gold' },
  { title: 'Order Fulfillment', value: '+11.4%', pos: [1.55, 0.18, 1.48], tone: 'gold' },
  { title: 'Cash Flow', value: '+14%', pos: [2.35, 0.28, 0.75], tone: 'indigo' },
];

function createArcCurve(startArr, endArr, arcHeight = 0.22) {
  const s = new THREE.Vector3(...startArr);
  const e = new THREE.Vector3(...endArr);
  const mid = new THREE.Vector3().addVectors(s, e).multiplyScalar(0.5);
  mid.y += arcHeight;
  return new THREE.QuadraticBezierCurve3(s, mid, e);
}

function CurvedEnergyArc({ start, end, color, speed = 0.45, offset = 0 }) {
  const pulseRef = useRef();
  const curve = useMemo(() => createArcCurve(start, end, 0.2), [start, end]);
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 24, 0.015, 8, false), [curve]);

  useEffect(() => () => tubeGeo.dispose(), [tubeGeo]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    curve.getPoint(t, pulseRef.current.position);
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} transparent opacity={0.78} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.048, 14, 14]} />
        <meshStandardMaterial color="#FFFFFF" emissive={color} emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ExtrudedModuleNode({ node }) {
  const [hovered, setHovered] = useState(false);
  const nodeGroupRef = useRef();
  const auraRef = useRef();
  const baseRadius = node.core ? 0.3 : 0.23;
  const baseHeight = node.core ? 0.2 : 0.15;

  useFrame(({ clock }, delta) => {
    if (!nodeGroupRef.current) return;
    const bob = Math.sin(clock.getElapsedTime() * 2 + node.pos[0]) * 0.018;
    const targetY = node.pos[1] + bob + (hovered ? 0.1 : 0);
    nodeGroupRef.current.position.y = THREE.MathUtils.lerp(nodeGroupRef.current.position.y, targetY, Math.min(1, delta * 9));
    if (auraRef.current) {
      const targetScale = hovered ? 1.28 : 1.04 + Math.sin(clock.getElapsedTime() * 2.4) * 0.05;
      auraRef.current.scale.setScalar(THREE.MathUtils.lerp(auraRef.current.scale.x, targetScale, Math.min(1, delta * 8)));
    }
  });

  return (
    <group
      ref={nodeGroupRef}
      position={[node.pos[0], node.pos[1], node.pos[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh ref={auraRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -baseHeight * 0.45, 0]}>
        <ringGeometry args={[baseRadius * 1.15, baseRadius * 1.6, 36]} />
        <meshBasicMaterial color={node.color} transparent opacity={hovered ? 0.78 : 0.38} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[baseRadius * 1.05, baseRadius * 1.18, baseHeight * 0.55, 36]} />
        <meshStandardMaterial color="#1B2030" metalness={0.9} roughness={0.22} />
      </mesh>

      <mesh position={[0, baseHeight * 0.25, 0]}>
        <cylinderGeometry args={[baseRadius * 0.88, baseRadius, baseHeight * 0.65, 36]} />
        <meshPhysicalMaterial
          color={node.color}
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={node.color}
          emissiveIntensity={hovered ? 1.2 : node.core ? 0.75 : 0.45}
        />
      </mesh>

      <Html position={[0, baseHeight + 0.18, 0]} center distanceFactor={7.2} zIndexRange={[10, 0]}>
        <div
          className={`px-2 py-0.5 rounded-md border backdrop-blur-md text-[10px] font-mono font-bold tracking-wider whitespace-nowrap shadow-lg pointer-events-none select-none transition-all ${
            hovered ? 'bg-[#090A0F] border-[#D4AF37] text-[#F59E0B] scale-110' : 'bg-[#090A0F]/90 border-white/25 text-white'
          }`}
        >
          {node.label}
        </div>
      </Html>
    </group>
  );
}

function FloatingKpiCard({ kpi }) {
  return (
    <Float speed={1.6} rotationIntensity={0.05} floatIntensity={0.18}>
      <group position={kpi.pos}>
        <RoundedBox args={[0.96, 0.06, 0.64]} radius={0.07} smoothness={3}>
          <meshPhysicalMaterial
            color={kpi.tone === 'gold' ? '#332814' : '#1E2244'}
            metalness={0.6}
            roughness={0.16}
            clearcoat={1}
            emissive={kpi.tone === 'gold' ? '#D4AF37' : '#6366F1'}
            emissiveIntensity={0.22}
            transparent
            opacity={0.92}
          />
        </RoundedBox>
        <Html position={[0, 0.06, 0]} center distanceFactor={7.2} zIndexRange={[10, 0]}>
          <div
            className={`px-2.5 py-1 rounded-lg border backdrop-blur-md text-center pointer-events-none select-none shadow-xl ${
              kpi.tone === 'gold'
                ? 'bg-[#17140D]/92 border-[#D4AF37]/50 text-[#F5D77F]'
                : 'bg-[#111428]/92 border-indigo-400/50 text-indigo-200'
            }`}
          >
            <div className="text-[8px] font-medium opacity-90 whitespace-nowrap">{kpi.title}</div>
            <div className="text-xs font-extrabold font-mono text-white leading-tight">{kpi.value}</div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

function ErpIsometricBoard() {
  const groupRef = useRef();

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    const targetRotY = -0.48 + pointer.x * 0.14;
    const targetRotX = 0.56 - pointer.y * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
  });

  return (
    <group ref={groupRef} rotation={[0.56, -0.48, 0]} position={[0, -0.15, 0]}>
      {/* Architectural 3D Depth Grid Underneath */}
      <gridHelper args={[12, 24, '#272A3F', '#141622']} position={[0, -0.58, 0]} />

      {/* Soft Drop Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.38, 0]}>
        <planeGeometry args={[5.0, 3.8]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.5} />
      </mesh>

      <Float speed={1.3} rotationIntensity={0.025} floatIntensity={0.12}>
        {/* Thin Metallic Silver-Gold Specular Rim */}
        <RoundedBox args={[4.12, 0.05, 3.02]} radius={0.16} smoothness={4} position={[0, -0.03, 0]}>
          <meshStandardMaterial color="#64748B" metalness={0.92} roughness={0.2} emissive="#D4AF37" emissiveIntensity={0.12} />
        </RoundedBox>

        {/* Translucent Frosted Glass Slab Core */}
        <RoundedBox args={[4.04, 0.14, 2.94]} radius={0.15} smoothness={4} position={[0, 0.05, 0]}>
          <meshPhysicalMaterial
            color="#202638"
            metalness={0.35}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
            transparent
            opacity={0.82}
          />
        </RoundedBox>

        {/* Glossy Top UI Glass Deck */}
        <RoundedBox args={[3.86, 0.04, 2.76]} radius={0.12} smoothness={4} position={[0, 0.14, 0]}>
          <meshPhysicalMaterial
            color="#283047"
            metalness={0.25}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.62}
          />
        </RoundedBox>

        {/* Decorative Mini UI Bar Charts & Donut on Glass Deck (Right Side) */}
        {[0.25, 0.45, 0.65, 0.38].map((h, i) => (
          <mesh key={i} position={[1.45 + i * 0.1, 0.19 + h * 0.15, -0.55]}>
            <boxGeometry args={[0.06, h * 0.3, 0.06]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#D4AF37' : '#818CF8'} emissive={i % 2 === 0 ? '#D4AF37' : '#6366F1'} emissiveIntensity={0.5} />
          </mesh>
        ))}

        {/* Curved Glowing Energy Arcs */}
        {EDGES.map(([aIdx, bIdx], idx) => (
          <CurvedEnergyArc
            key={idx}
            start={NODES[aIdx].pos}
            end={NODES[bIdx].pos}
            color={idx % 2 === 0 ? '#F59E0B' : '#6366F1'}
            speed={0.4 + (idx % 3) * 0.12}
            offset={idx * 0.17}
          />
        ))}

        {/* Extruded Module Nodes */}
        {NODES.map((node) => (
          <ExtrudedModuleNode key={node.id} node={node} />
        ))}
      </Float>

      {/* 5 Floating KPI Metric Cards Around the Slab (All inside camera frame) */}
      {FLOATING_KPIS.map((kpi) => (
        <FloatingKpiCard key={kpi.title} kpi={kpi} />
      ))}
    </group>
  );
}

function Mobile25DFallback() {
  const pills = [
    { label: 'Sales & CRM', icon: TrendingUp, color: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/10' },
    { label: 'Inventory Sync', icon: Boxes, color: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10' },
    { label: 'Manufacturing', icon: Factory, color: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
    { label: 'GST & Ledger', icon: ShieldCheck, color: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
  ];

  return (
    <div className="relative max-w-md mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#141722] via-[#0E1018] to-[#090A0F] p-5 shadow-2xl overflow-hidden">
      <div className="relative flex items-center justify-between mb-4">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">Mark2 Unified Mesh</span>
        <Cpu size={16} className="text-indigo-400" />
      </div>
      <div className="relative grid grid-cols-2 gap-2.5">
        {pills.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.label} className={`p-3 rounded-2xl border backdrop-blur-md flex items-center gap-2 ${p.color}`}>
              <Icon size={15} className="shrink-0" />
              <span className="text-xs font-semibold text-white">{p.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero3DCanvas() {
  const [useLightweight, setUseLightweight] = useState(false);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      const smallScreen = window.innerWidth < 768;
      setUseLightweight(Boolean(reduced || smallScreen));
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (useLightweight) {
    return <Mobile25DFallback />;
  }

  return (
    <div className="relative w-full max-w-6xl mx-auto h-[380px] sm:h-[440px] lg:h-[470px]">
      <Canvas camera={{ position: [0, 3.05, 6.75], fov: 36 }} dpr={[1, 1.75]}>
        <ambientLight intensity={1.0} />
        <directionalLight position={[5, 9, 5]} intensity={2.1} color="#FFFBEB" />
        <directionalLight position={[-5, 5, -4]} intensity={1.1} color="#C7D2FE" />
        <pointLight position={[-4, 3, -3]} intensity={2.2} color="#6366F1" />
        <pointLight position={[4, 2, 3]} intensity={2.1} color="#D4AF37" />
        <ErpIsometricBoard />
      </Canvas>
    </div>
  );
}
