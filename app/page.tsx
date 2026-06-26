'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UnifiedPlatformView() {
  // Navigation & Interactive State Controllers
  const [viewMode, setViewMode] = useState<'landing' | 'console'>('landing');
  const [activeBrand, setActiveBrand] = useState('Maison Studio');
  const [customPackaging, setCustomPackaging] = useState(false);
  const [neckLabels, setNeckLabels] = useState(false);
  const [activeRunQuantity, setActiveRunQuantity] = useState(500);

  // Financial calculations computed relative to interactive user actions
  const baseUnitCost = 24.50; 
  const structuralPackagingModifier = customPackaging ? 1.50 : 0.00;
  const labelStitchModifier = neckLabels ? 0.75 : 0.00;
  const computedUnitCost = baseUnitCost + structuralPackagingModifier + labelStitchModifier;
  const computedTotalCost = activeRunQuantity * computedUnitCost;

  return (
    <div className="bg-[#0B0B0B] text-[#F9F9F9] font-sans selection:bg-[#C5A880] selection:text-black min-h-screen antialiased overflow-x-hidden">
      
      {/* GLOBAL SYSTEM BAR */}
      <div className="bg-[#141414] border-b border-white/5 px-6 py-2 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-widest text-[#8C8C8C] gap-2">
        <div>PLATFORM CONSOLE STATE: <span className="text-green-500 font-bold">ONLINE</span></div>
        <div className="flex gap-4">
          <button 
            onClick={() => setViewMode('landing')} 
            className={`transition-colors ${viewMode === 'landing' ? 'text-[#C5A880] font-bold' : 'hover:text-[#F9F9F9]'}`}
          >
            [ VIEW FRONT-END HOUSE ]
          </button>
          <button 
            onClick={() => setViewMode('console')} 
            className={`transition-colors ${viewMode === 'console' ? 'text-[#C5A880] font-bold' : 'hover:text-[#F9F9F9]'}`}
          >
            [ ENTER LABnow OS CONSOLE ]
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* 1. BRAND NAVIGATION HEADER */}
            <nav className="w-full border-b border-white/[0.06] bg-[#0B0B0B]/80 backdrop-blur-md px-6 lg:px-16 py-6 flex justify-between items-center sticky top-0 z-50">
              <span className="font-mono text-xs tracking-[0.25em] font-bold uppercase text-[#F9F9F9]">LABnow™</span>
              <div className="hidden md:flex gap-8 text-[11px] font-mono tracking-widest uppercase text-[#8C8C8C]">
                <a href="#system" className="hover:text-[#F9F9F9] transition-colors">The System</a>
                <a href="#capabilities" className="hover:text-[#F9F9F9] transition-colors">Capabilities</a>
                <a href="#pricing" className="hover:text-[#F9F9F9] transition-colors">Pricing</a>
              </div>
              <button 
                onClick={() => setViewMode('console')}
                className="border border-[#F9F9F9] px-5 py-2 text-[11px] font-mono tracking-widest uppercase hover:bg-[#F9F9F9] hover:text-black transition-all duration-300"
              >
                Launch Instance
              </button>
            </nav>

            {/* 2. HIGH EDITORIAL HERO BLOCK */}
            <section className="min-h-[85vh] flex flex-col justify-between px-6 lg:px-16 pt-20 pb-12 border-b border-white/[0.06]">
              <div className="max-w-6xl mt-6">
                <h1 className="text-5xl md:text-7xl lg:text-[100px] font-light leading-[0.95] tracking-[-0.03em] uppercase">
                  Build A Fashion Brand.<br />
                  <span className="text-[#8C8C8C] font-mono text-2xl md:text-4xl lg:text-5xl block mt-4 tracking-normal normal-case italic font-light">Not Just A Product.</span>
                </h1>
                
                <p className="mt-8 text-base md:text-lg text-[#8C8C8C] max-w-2xl font-light leading-relaxed">
                  Manufacturing, global fulfillment, packaging configurations, and custom logistics managed through one core platform layer. Absolute brand anonymity. Total creative authority.
                </p>

                <div className="mt-10 flex flex-wrap gap-4 font-mono text-[11px] tracking-widest uppercase">
                  <button 
                    onClick={() => setViewMode('console')}
                    className="bg-[#C5A880] text-black px-8 py-4 font-bold hover:bg-[#F9F9F9] transition-all duration-300"
                  >
                    Start Your Brand
                  </button>
                  <a href="#capabilities" className="border border-white/20 px-8 py-4 hover:border-[#F9F9F9] transition-all duration-300">
                    Explore Infrastructure
                  </a>
                </div>
              </div>

              {/* Architectural Layout Modules */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 border-t border-white/[0.06] pt-12">
                {[
                  { label: "01 / ARCHITECTURE", desc: "Premium Custom Cut & Sew" },
                  { label: "02 / HARDWARE", desc: "Bespoke Engraved Closures & Trims" },
                  { label: "03 / SIGNAGE", desc: "Internal Woven Brand Labeling" },
                  { label: "04 / NODE ROUTING", desc: "Direct Multi-Hub Freight Processing" }
                ].map((item, idx) => (
                  <div key={idx} className="border-l border-white/10 pl-4 py-1">
                    <div className="font-mono text-[9px] text-[#C5A880] uppercase tracking-widest">{item.label}</div>
                    <div className="text-xs font-light text-[#F9F9F9] mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. CASE STATEMENT STORYTELLING */}
            <section className="py-24 px-6 lg:px-16 bg-[#141414] border-b border-white/[0.06]">
              <div className="max-w-4xl">
                <span className="font-mono text-xs text-[#C5A880] tracking-[0.25em] uppercase block mb-6">The Infrastructure Deficit</span>
                <h2 className="text-2xl md:text-4xl font-light tracking-tight leading-snug text-[#E5E5E0]">
                  Modern creative labels don't close operations due to visual failures. They dissolve under uncalibrated supply lines, scattered factories, variable garment finishes, and siloed software endpoints.
                </h2>
                <p className="mt-6 text-[#8C8C8C] text-sm md:text-base font-light leading-relaxed max-w-2xl">
                  LABnow unifies this fragmentation. We exchange legacy intermediary agencies for a solid, automated global execution engine.
                </p>
              </div>
            </section>

            {/* 4. WORKFLOW PIPELINE CASCADE */}
            <section id="system" className="py-24 px-6 lg:px-16 bg-[#0B0B0B] border-b border-white/[0.06]">
              <div className="mb-12">
                <span className="font-mono text-xs text-[#C5A880] tracking-[0.25em] uppercase block">The Operating Architecture</span>
                <h2 className="text-3xl font-light tracking-tight uppercase mt-2">The Production Cascade</h2>
              </div>
              <div className="max-w-3xl mx-auto space-y-0">
                {[
                  { phase: "Concept", details: "Upload vector tech packs or configure core geometry modules directly inside your workstation." },
                  { phase: "Brand Workspace", details: "Establish cross-border brand identifiers, fiscal routes, and multi-tenant operational permissions." },
                  { phase: "Collection", details: "Group items into seasons. Sync release schedules with worldwide raw material access limits." },
                  { phase: "Sample", details: "Initiate physical sampling. Track dynamic tracking telemetry from patterns to test washes." },
                  { phase: "Production", details: "Trigger volume manufacturing across our carefully vetted elite global textile mill networks." },
                  { phase: "Packaging", details: "Apply brand-exclusive hardware inserts, custom box structures, and bespoke heavy-stock swing tags." },
                  { phase: "Launch & Scale", details: "Instant execution. Your products reside securely within local fulfillment loops while order traffic moves dynamically via automated shipping channels." }
                ].map((step, index) => (
                  <div key={index} className="border-t border-white/10 py-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-baseline hover:bg-white/[0.02] transition-colors px-4">
                    <span className="font-mono text-xs text-[#8C8C8C]">0{index + 1} // STAGE</span>
                    <h3 className="text-lg font-medium tracking-tight text-[#F9F9F9]">{step.phase}</h3>
                    <p className="text-xs text-[#8C8C8C] font-light leading-relaxed">{step.details}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. INDUSTRIAL PHYSICAL CAPABILITIES */}
            <section id="capabilities" className="py-24 px-6 lg:px-16 bg-[#141414] border-b border-white/[0.06]">
              <div className="mb-12">
                <span className="font-mono text-xs text-[#C5A880] tracking-[0.25em] uppercase block">Platform Parameters</span>
                <h2 className="text-3xl font-light tracking-tight uppercase mt-2">Available Execution Specs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Bespoke Cut & Sew Mill Runs", details: "French Terries, loopback cotton weaves, and high-density luxury custom blanks built to variable geometry specs from 240GSM to 500GSM." },
                  { title: "Industrial Finishes & Embellishment", details: "High-density puff ink, traditional custom water separations, multi-layered embroidery structures, and precision dye options." },
                  { title: "Bespoke Packaging Assets", details: "Frosted composite polybags with integrated custom dynamic slide tracks, structural heavyweight shipping mailers, and custom tissue wraps." }
                ].map((item, idx) => (
                  <div key={idx} className="border border-white/10 p-6 bg-[#0B0B0B] flex flex-col justify-between min-h-[200px]">
                    <h3 className="text-lg font-normal tracking-tight text-[#E5E5E0]">{item.title}</h3>
                    <p className="text-xs text-[#8C8C8C] font-light leading-relaxed mt-4">{item.details}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. PRICING MODALITIES */}
            <section id="pricing" className="py-24 px-6 lg:px-16 bg-[#0B0B0B] border-b border-white/[0.06]">
              <div className="text-center mb-16">
                <span className="font-mono text-xs text-[#C5A880] tracking-[0.25em] uppercase block">Infrastructure Pricing</span>
                <h2 className="text-3xl font-light tracking-tight uppercase mt-2">Scalable Operations</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10 max-w-7xl mx-auto">
                {[
                  { name: "Starter", price: "$29", desc: "Core tool access for emerging labels testing initial drops." },
                  { name: "Growth", price: "$99", desc: "Private label tag structures and material access allocations." },
                  { name: "Scale", price: "$299", desc: "Dedicated production technical manager assigned to operations." },
                  { name: "Enterprise", price: "Custom", desc: "High-tonnage wholesale manufacturing contract levels." }
                ].map((tier, idx) => (
                  <div key={idx} className="bg-[#0B0B0B] p-6 flex flex-col justify-between min-h-[250px]">
                    <div>
                      <span className="font-mono text-[10px] text-[#C5A880] tracking-widest uppercase block">{tier.name}</span>
                      <div className="text-3xl font-light tracking-tight text-white my-3">{tier.price}</div>
                      <p className="text-xs text-[#8C8C8C] font-light leading-relaxed">{tier.desc}</p>
                    </div>
                    <button 
                      onClick={() => setViewMode('console')}
                      className="w-full mt-6 border border-white/20 py-2.5 text-[10px] font-mono tracking-widest uppercase hover:border-[#F9F9F9] hover:bg-[#F9F9F9] hover:text-black transition-all duration-300"
                    >
                      Initialize
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. MINIMALIST PLATFORM FOOTER */}
            <footer className="py-12 px-6 lg:px-16 bg-[#0B0B0B] border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center text-[#8C8C8C] font-mono text-[10px] tracking-widest uppercase gap-4">
              <div>© 2026 LABnow Inc. All operational parameters secured via system architectures.</div>
              <div className="flex gap-6">
                <a href="#" className="hover:text-[#F9F9F9]">API Framework</a>
                <a href="#" className="hover:text-[#F9F9F9]">NDAs</a>
              </div>
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="console"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex flex-col lg:flex-row"
          >
            {/* WORKSPACE APP SIDEBAR */}
            <aside className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-white/[0.06] bg-[#0B0B0B] flex flex-col justify-between p-6 shrink-0">
              <div className="space-y-8">
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-[#8C8C8C] uppercase mb-2">Workspace Tenancy</div>
                  <div className="relative">
                    <select 
                      value={activeBrand} 
                      onChange={(e) => setActiveBrand(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 text-xs font-mono tracking-wider p-3 rounded-none uppercase appearance-none focus:outline-none focus:border-[#C5A880] text-[#F9F9F9] cursor-pointer"
                    >
                      <option value="Maison Studio">Maison Studio</option>
                      <option value="Atelier X">Atelier X Ltd.</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#8C8C8C] text-[10px]">▼</div>
                  </div>
                </div>

                <nav className="space-y-1">
                  <div className="text-[10px] font-mono tracking-widest text-[#8C8C8C] uppercase pb-2 mb-2 border-b border-white/5">Console Management</div>
                  {['Overview Engine', 'Collection Modules', 'Manufacturing Run Manifest', 'Fulfillment Logistics', 'Net Profit Architecture'].map((lbl, idx) => (
                    <div 
                      key={idx} 
                      className={`px-3 py-2.5 font-mono text-[11px] tracking-wider uppercase cursor-pointer ${idx === 0 ? 'bg-white/5 text-[#C5A880]' : 'text-[#8C8C8C] hover:text-[#F9F9F9] hover:bg-white/[0.02]'}`}
                    >
                      {lbl}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="border-t border-white/10 pt-4 mt-8 flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 flex items-center justify-center font-mono text-xs text-[#C5A880] font-bold">FD</div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#F9F9F9]">Founder Console</div>
                  <div className="text-[10px] font-mono text-[#8C8C8C]">Scale Instance</div>
                </div>
              </div>
            </aside>

            {/* WORKSPACE APP MAIN SCREEN */}
            <main className="flex-1 min-w-0 flex flex-col bg-[#0B0B0B]">
              <header className="h-16 border-b border-white/[0.06] px-6 lg:px-8 flex justify-between items-center shrink-0">
                <div className="font-mono text-xs tracking-wider text-[#8C8C8C]">
                  TENANT: <span className="text-[#F9F9F9] font-bold uppercase">{activeBrand}</span>
                </div>
                <button 
                  onClick={() => setViewMode('landing')}
                  className="text-[11px] font-mono text-[#8C8C8C] hover:text-[#F9F9F9] uppercase tracking-widest"
                >
                  ← Exit Dashboard
                </button>
              </header>

              <div className="p-6 lg:p-8 space-y-8 overflow-y-auto flex-1">
                
                {/* METRIC ROW ARCHITECTURE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
                  {[
                    { label: "Gross Volume Outflow", value: "$142,830.00" },
                    { label: "Active Pipeline Costs", value: `$${computedTotalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
                    { label: "Net Operational Margin", value: customPackaging || neckLabels ? "68.40%" : "72.10%" },
                    { label: "Dispatched Aggregations", value: "2,840 Units" }
                  ].map((m, i) => (
                    <div key={i} className="bg-[#141414] p-6">
                      <span className="font-mono text-[10px] tracking-widest text-[#8C8C8C] uppercase block">{m.label}</span>
                      <div className="text-2xl font-light tracking-tight text-[#F9F9F9] mt-2">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* THE INTERACTIVE CONFIGURATOR ENGINE */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Dynamic Controls Configurator Panel */}
                  <div className="border border-white/[0.06] bg-[#141414] p-6 lg:col-span-1 space-y-6">
                    <div className="border-b border-white/5 pb-3">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-[#F9F9F9]">Live Batch Calculator</h3>
                    </div>

                    {/* Quantity Adjustment Selector Slider */}
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#8C8C8C] flex justify-between">
                        <span>Target Production Volume</span>
                        <span className="text-[#F9F9F9] font-bold">{activeRunQuantity} Pcs</span>
                      </div>
                      <input 
                        type="range" 
                        min="100" 
                        max="2500" 
                        step="50"
                        value={activeRunQuantity} 
                        onChange={(e) => setActiveRunQuantity(Number(e.target.value))}
                        className="w-full accent-[#C5A880] bg-white/10 h-1 mt-3 rounded-none appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Structural Toggle Switches */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-xs font-mono uppercase text-[#F9F9F9] block">Bespoke Matte Polybags</span>
                          <span className="text-[10px] text-[#8C8C8C] font-mono">+ $1.50 per item unit</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={customPackaging}
                          onChange={(e) => setCustomPackaging(e.target.checked)}
                          className="w-4 h-4 accent-[#C5A880] cursor-pointer"
                        />
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div>
                          <span className="text-xs font-mono uppercase text-[#F9F9F9] block">Damask Neck Label Stitches</span>
                          <span className="text-[10px] text-[#8C8C8C] font-mono">+ $0.75 per item unit</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={neckLabels}
                          onChange={(e) => setNeckLabels(e.target.checked)}
                          className="w-4 h-4 accent-[#C5A880] cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Computed Unit Financial Output Display */}
                    <div className="pt-4 border-t border-white/10 font-mono text-xs space-y-2 text-[#8C8C8C]">
                      <div className="flex justify-between">
                        <span>Base Blueprint Unit Cost:</span>
                        <span className="text-[#F9F9F9]">${baseUnitCost.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-[#C5A880]">
                        <span>Computed Aggregate Cost/pc:</span>
                        <span className="font-bold">${computedUnitCost.toFixed(2)}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert(`Operational request logged for ${activeRunQuantity} items at $${computedTotalCost.toFixed(2)} Total Cost.`)}
                      className="w-full bg-[#C5A880] text-black py-3 font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#F9F9F9] transition-colors"
                    >
                      Authorize Pipeline Run
                    </button>
                  </div>

                  {/* Operational Data Feed Logger Display */}
                  <div className="border border-white/[0.06] bg-[#141414] p-6 lg:col-span-2">
                    <div className="border-b border-white/5 pb-3 mb-4 flex justify-between items-center">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-[#F9F9F9]">Active Stream Logistics Nodes</h3>
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { id: "MO-9022", spec: "FW26 Heavyweight Hoodie Loop Run", status: "In Bulk Fabrication", details: "75% execution threshold cleared across strategic milling checkpoints." },
                        { id: "MO-9041", spec: "SS26 Box Silhouette Combed Tee Prototype", status: "Customs Hub Clearing", details: "Secured customs clearance authorization parameters at major air entry hubs." }
                      ].map((item, idx) => (
                        <div key={idx} className="border border-white/5 p-4 bg-[#0B0B0B]/40 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                          <div>
                            <span className="font-mono text-xs text-[#C5A880] font-bold block">{item.id} // {item.spec}</span>
                            <p className="text-xs text-[#8C8C8C] mt-1 font-light">{item.details}</p>
                          </div>
                          <span className="font-mono text-[10px] bg-white/5 text-[#F9F9F9] px-2.5 py-1 uppercase tracking-wider self-start sm:self-center">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}