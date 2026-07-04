"use client";

import React, { useState, useEffect } from "react";
import { Cpu, ShieldCheck, Activity, Terminal, ArrowUpRight } from "lucide-react";

type TabId = "specs" | "neural" | "sensors";

interface MetricBarProps {
  label: string;
  value: number;
  color: string;
}

function MetricBar({ label, value, color }: MetricBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Slight delay to trigger animation on mount/tab change
    const timer = setTimeout(() => setWidth(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11px] font-mono tracking-wider text-white/50">
        <span>{label}</span>
        <span className="text-white/80">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
        <div
          className={`h-full transition-all duration-1000 ease-out rounded-full ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function CompanyOverview() {
  const [activeTab, setActiveTab] = useState<TabId>("specs");
  const [prevTab, setPrevTab] = useState<TabId | null>(null);
  
  // Real-time telemetry fluctuations
  const [telemetry, setTelemetry] = useState({
    latency: 1.45,
    throughput: 14.8,
    certainty: 99.98,
    sweepAngle: 0,
    activeNodes: 42,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => ({
        latency: parseFloat((1.35 + Math.random() * 0.2).toFixed(2)),
        throughput: parseFloat((14.5 + Math.random() * 0.6).toFixed(1)),
        certainty: parseFloat((99.95 + Math.random() * 0.04).toFixed(2)),
        sweepAngle: (prev.sweepAngle + 4) % 360,
        activeNodes: Math.floor(40 + Math.random() * 6),
      }));
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (tab: TabId) => {
    if (tab !== activeTab) {
      setPrevTab(activeTab);
      setActiveTab(tab);
    }
  };

  // Determine card animation classes
  const getCardClasses = (cardId: TabId) => {
    const base = "absolute inset-0 w-full h-full rounded-2xl border bg-black/40 backdrop-blur-xl p-6 md:p-8 flex flex-col justify-between transition-all duration-500 ease-in-out shadow-2xl";
    
    // Stack structure:
    // Active card: Centered, scale-100, full opacity, glows.
    // Next/Background card: Scaled down, offset bottom-right, semi-transparent.
    // Exit/Prev card: Slid out to the left/fade out, or tucked behind.
    
    const tabs: TabId[] = ["specs", "neural", "sensors"];
    const activeIdx = tabs.indexOf(activeTab);
    const cardIdx = tabs.indexOf(cardId);
    
    if (activeTab === cardId) {
      return `${base} z-30 translate-x-0 translate-y-0 scale-100 opacity-100 border-lime-500/30 shadow-lime-950/20`;
    }

    // Determine if this is the "next" card in the stack
    const nextIdx = (activeIdx + 1) % 3;
    const isNext = cardIdx === nextIdx;

    if (isNext) {
      return `${base} z-20 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 scale-[0.96] opacity-40 border-white/10 hover:opacity-60 cursor-pointer pointer-events-auto`;
    }

    // Otherwise it is the background card
    return `${base} z-10 translate-x-8 translate-y-8 md:translate-x-12 md:translate-y-12 scale-[0.92] opacity-15 border-white/5 pointer-events-none`;
  };

  return (
    <section className="relative w-full bg-[#080808] py-24 md:py-36 overflow-hidden">
      {/* Background Architectural Grid Lines (Dribbble/Tech style) */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
        <div className="absolute left-2/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
        <div className="absolute left-0 right-0 top-1/3 h-[1px] bg-white/5" />
        <div className="absolute left-0 right-0 top-2/3 h-[1px] bg-white/5" />
      </div>

      {/* Decorative neon glow */}
      <div className="absolute -left-48 top-1/4 w-[600px] h-[600px] rounded-full bg-lime-500/5 blur-[160px] pointer-events-none" />
      <div className="absolute -right-48 bottom-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-[160px] pointer-events-none" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Narrative & Tech Pillars */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-lime-500/20 bg-lime-950/20">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-lime-400">
                  01 // COMPANY OVERVIEW
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                Engineering Autonomy <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-white/40">
                  for the Physical World.
                </span>
              </h2>
              
              <p className="text-base text-white/60 leading-relaxed max-w-xl">
                ONOMEX builds intelligent robotic platforms designed to handle complex industrial operational challenges. By pairing high-precision kinematics with deep neural learning, we bridge the gap between digital reasoning and robust physical action.
              </p>
            </div>

            {/* Tech Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pillar 1 */}
              <div className="group relative p-6 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-lime-500/20 hover:bg-white/[0.04]">
                <div className="w-10 h-10 rounded-lg bg-lime-950/30 border border-lime-500/20 flex items-center justify-center text-lime-400 mb-4 transition-transform group-hover:scale-110">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-2 flex items-center justify-between">
                  Neural Core
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity duration-200" />
                </h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  Real-time cognitive decisions executed directly at the machine edge, ensuring zero lag.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="group relative p-6 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-lime-500/20 hover:bg-white/[0.04]">
                <div className="w-10 h-10 rounded-lg bg-lime-950/30 border border-lime-500/20 flex items-center justify-center text-lime-400 mb-4 transition-transform group-hover:scale-110">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-2 flex items-center justify-between">
                  Precision Kinematics
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity duration-200" />
                </h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  Multi-axis mechanical limbs calibrated to sub-millimeter tolerances for continuous operation.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="group relative sm:col-span-2 p-6 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-lime-500/20 hover:bg-white/[0.04]">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-lime-950/30 border border-lime-500/20 flex-shrink-0 flex items-center justify-center text-lime-400 transition-transform group-hover:scale-110">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-2 flex items-center justify-between">
                      System Orchestration
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity duration-200" />
                    </h3>
                    <p className="text-xs text-white/50 leading-relaxed">
                      Unified fleet management software linking remote agents to local telemetry grids for coordinated manufacturing and logistical operations.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Diagnostic Terminal with Sliding Card Stack */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            
            {/* Custom Tab Selector */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-xl border border-white/5 bg-black/60 backdrop-blur-md self-start">
              <button
                onClick={() => handleTabChange("specs")}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded-lg transition-all duration-300 ${
                  activeTab === "specs"
                    ? "bg-lime-500/10 border border-lime-500/30 text-lime-400 shadow-sm"
                    : "border border-transparent text-white/40 hover:text-white/80"
                }`}
              >
                [01. DIAGNOSTICS]
              </button>
              <button
                onClick={() => handleTabChange("neural")}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded-lg transition-all duration-300 ${
                  activeTab === "neural"
                    ? "bg-lime-500/10 border border-lime-500/30 text-lime-400 shadow-sm"
                    : "border border-transparent text-white/40 hover:text-white/80"
                }`}
              >
                [02. NEURAL NET]
              </button>
              <button
                onClick={() => handleTabChange("sensors")}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded-lg transition-all duration-300 ${
                  activeTab === "sensors"
                    ? "bg-lime-500/10 border border-lime-500/30 text-lime-400 shadow-sm"
                    : "border border-transparent text-white/40 hover:text-white/80"
                }`}
              >
                [03. SENSOR SWEEP]
              </button>
            </div>

            {/* Sliding Card Deck Container */}
            <div className="relative w-full h-[400px] md:h-[430px]">
              
              {/* CARD 1: DIAGNOSTICS / SPECS */}
              <div 
                className={getCardClasses("specs")}
                onClick={() => activeTab !== "specs" && handleTabChange("specs")}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-wider text-lime-400">[SYSTEM CALIBRATION]</span>
                    <h4 className="text-xl font-bold text-white tracking-wide">Model OM-X1 Core</h4>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-lime-500/30 bg-lime-950/20 text-[9px] font-mono text-lime-400 uppercase tracking-widest animate-pulse">
                    <Terminal className="w-3 h-3" /> Ready
                  </div>
                </div>

                <div className="space-y-4 my-6">
                  <MetricBar label="Core Processor Temp" value={42} color="bg-lime-500" />
                  <MetricBar label="AI Pipeline Overhead" value={78} color="bg-lime-500" />
                  <MetricBar label="Hydraulic Kinematic Load" value={54} color="bg-lime-500" />
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono text-white/40">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-500" />
                    <span>SYS_OVERHEAD: OPTIMAL</span>
                  </div>
                  <span>CLOCK_CYCLE: 4.88 GHz</span>
                </div>
              </div>

              {/* CARD 2: NEURAL NET */}
              <div 
                className={getCardClasses("neural")}
                onClick={() => activeTab !== "neural" && handleTabChange("neural")}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-wider text-lime-400">[COGNITIVE SYNC]</span>
                    <h4 className="text-xl font-bold text-white tracking-wide">Active Neural Weights</h4>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-lime-500/30 bg-lime-950/20 text-[9px] font-mono text-lime-400 uppercase tracking-widest">
                    Nodes: {telemetry.activeNodes}
                  </div>
                </div>

                {/* Simulated Neural Net Graph */}
                <div className="relative w-full h-36 border border-white/5 rounded-xl bg-white/[0.01] my-4 overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 400 150">
                    <defs>
                      <linearGradient id="netGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(132,204,22,0.2)" />
                        <stop offset="100%" stopColor="rgba(132,204,22,0.8)" />
                      </linearGradient>
                    </defs>
                    
                    {/* Connections */}
                    <line x1="50" y1="75" x2="150" y2="40" stroke="url(#netGrad)" strokeWidth="1" strokeDasharray="5,3" />
                    <line x1="50" y1="75" x2="150" y2="110" stroke="url(#netGrad)" strokeWidth="1" />
                    <line x1="150" y1="40" x2="250" y2="40" stroke="url(#netGrad)" strokeWidth="1.5" />
                    <line x1="150" y1="110" x2="250" y2="110" stroke="url(#netGrad)" strokeWidth="1" />
                    <line x1="150" y1="40" x2="250" y2="110" stroke="url(#netGrad)" strokeWidth="0.8" />
                    <line x1="150" y1="110" x2="250" y2="40" stroke="url(#netGrad)" strokeWidth="0.8" />
                    <line x1="250" y1="40" x2="350" y2="75" stroke="url(#netGrad)" strokeWidth="1.5" />
                    <line x1="250" y1="110" x2="350" y2="75" stroke="url(#netGrad)" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Node points */}
                    <circle cx="50" cy="75" r="5" fill="#84cc16" className="animate-ping" style={{ transformOrigin: "50px 75px" }} />
                    <circle cx="50" cy="75" r="4" fill="#84cc16" />
                    
                    <circle cx="150" cy="40" r="5" fill="#fff" opacity="0.8" />
                    <circle cx="150" cy="110" r="5" fill="#84cc16" />
                    
                    <circle cx="250" cy="40" r="6" fill="#84cc16" />
                    <circle cx="250" cy="110" r="5" fill="#fff" opacity="0.6" />
                    
                    <circle cx="350" cy="75" r="6" fill="#84cc16" className="animate-pulse" style={{ transformOrigin: "350px 75px" }} />
                    <circle cx="350" cy="75" r="4" fill="#84cc16" />
                  </svg>
                  
                  {/* Subtle sweep line */}
                  <div className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-transparent via-lime-500/40 to-transparent left-0 animate-[shimmer_3s_infinite]" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-center my-1.5">
                  <div className="border border-white/5 rounded-lg p-2 bg-white/[0.01]">
                    <div className="text-[9px] font-mono text-white/40 uppercase">Latency</div>
                    <div className="text-xs font-mono font-bold text-white">{telemetry.latency}ms</div>
                  </div>
                  <div className="border border-white/5 rounded-lg p-2 bg-white/[0.01]">
                    <div className="text-[9px] font-mono text-white/40 uppercase">Throughput</div>
                    <div className="text-xs font-mono font-bold text-white">{telemetry.throughput} TFL</div>
                  </div>
                  <div className="border border-white/5 rounded-lg p-2 bg-white/[0.01]">
                    <div className="text-[9px] font-mono text-white/40 uppercase">Certainty</div>
                    <div className="text-xs font-mono font-bold text-lime-400">{telemetry.certainty}%</div>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono text-white/40">
                  <span>MODEL_WEIGHTS: SYNCD</span>
                  <span>SYNC_CYCLE: 15ms</span>
                </div>
              </div>

              {/* CARD 3: SENSOR SWEEP */}
              <div 
                className={getCardClasses("sensors")}
                onClick={() => activeTab !== "sensors" && handleTabChange("sensors")}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-wider text-lime-400">[SPATIAL GRID]</span>
                    <h4 className="text-xl font-bold text-white tracking-wide">LiDAR Scan Matrix</h4>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-lime-500/30 bg-lime-950/20 text-[9px] font-mono text-lime-400 uppercase tracking-widest">
                    GRID: 360° ACTIVE
                  </div>
                </div>

                {/* Radar visualization */}
                <div className="relative w-full h-36 border border-white/5 rounded-xl bg-white/[0.01] my-4 overflow-hidden flex items-center justify-center">
                  <div className="absolute w-28 h-28 border border-white/5 rounded-full" />
                  <div className="absolute w-18 h-18 border border-white/10 rounded-full" />
                  <div className="absolute w-8 h-8 border border-white/15 rounded-full" />
                  <div className="absolute w-[1px] h-32 bg-white/5" />
                  <div className="absolute h-[1px] w-32 bg-white/5" />
                  
                  {/* Sweep Line */}
                  <div 
                    className="absolute w-16 h-[1.5px] bg-gradient-to-r from-transparent to-lime-500 origin-left"
                    style={{ 
                      top: '50%',
                      left: '50%',
                      transform: `translateY(-50%) rotate(${telemetry.sweepAngle}deg)` 
                    }}
                  />
                  
                  {/* Blips */}
                  <div className="absolute top-12 left-16 w-1 h-1 rounded-full bg-lime-400 animate-ping" />
                  <div className="absolute bottom-16 right-20 w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
                  <div className="absolute top-20 right-14 w-1 h-1 rounded-full bg-white/60" />
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono text-white/40">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse" />
                    <span>LIDAR: STREAMING</span>
                  </div>
                  <span>POINTS_SENS: 2.4M/s</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
