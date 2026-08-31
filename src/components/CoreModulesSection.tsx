import React, { useState } from 'react';
import { CORE_MODULES } from '../data/modulesData';
import { 
  Cpu, FileSearch, Grid, BrainCircuit, ShieldCheck, FileCheck, 
  Check, ArrowRight, Layers, Sparkles, Terminal, Scale
} from 'lucide-react';

interface CoreModulesSectionProps {
  onLaunchWorkstation: (moduleId?: string) => void;
}

export const CoreModulesSection: React.FC<CoreModulesSectionProps> = ({ onLaunchWorkstation }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(CORE_MODULES[0].id);

  const activeModule = CORE_MODULES.find((m) => m.id === activeModuleId) || CORE_MODULES[0];

  const getIcon = (name: string, color: string) => {
    const props = { className: 'w-5 h-5', style: { color } };
    switch (name) {
      case 'Cpu': return <Cpu {...props} />;
      case 'FileSearch': return <FileSearch {...props} />;
      case 'Grid': return <Grid {...props} />;
      case 'BrainCircuit': return <BrainCircuit {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'FileCheck': return <FileCheck {...props} />;
      default: return <Cpu {...props} />;
    }
  };

  return (
    <section id="core-modules" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-950/50 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>ENTERPRISE FORENSIC ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The 6 Core Forensic Pillars
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Engineered from the ground up for Law Enforcement, NTRO, and Certified Forensic Laboratories to address every stage of the CCTV digital evidence lifecycle.
          </p>
        </div>

        {/* Interactive Layout: Left Tabs / Right Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Module Navigation Tabs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {CORE_MODULES.map((module) => {
              const isActive = module.id === activeModuleId;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModuleId(module.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 flex items-start gap-4 border ${
                    isActive
                      ? 'bg-void-900 border-cyan-500/50 shadow-xl shadow-cyan-950/40 translate-x-1.5'
                      : 'bg-void-950/60 border-white/5 hover:border-white/20 hover:bg-void-900/60'
                  }`}
                >
                  <div
                    className="p-3 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                    style={{
                      backgroundColor: `${module.color}15`,
                      border: `1px solid ${module.color}30`,
                    }}
                  >
                    {getIcon(module.iconName, module.color)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold" style={{ color: module.color }}>
                        MODULE {module.number}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                          Active Spec
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight mt-1 truncate">
                      {module.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                      {module.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Deep-Dive Specification Card (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-void-900/90 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl shadow-cyan-950/50 relative overflow-hidden">
              {/* Subtle accent glow top right */}
              <div
                className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: activeModule.color }}
              ></div>

              {/* Module Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold"
                      style={{ backgroundColor: `${activeModule.color}20`, color: activeModule.color, border: `1px solid ${activeModule.color}40` }}
                    >
                      MODULE {activeModule.number}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Standard Operating Spec
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                    {activeModule.title}
                  </h3>
                  <p className="text-sm font-medium text-cyan-300 mt-1">
                    {activeModule.tagline}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeModule.description}
              </p>

              {/* Key Features List */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Technical Capabilities:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModule.keyFeatures.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-void-950/70 border border-white/5 text-xs text-slate-200"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack & Legal Dual Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Tech Stack */}
                <div className="p-4 rounded-2xl bg-void-950/80 border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Underlying Engine:</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeModule.techStack.map((tech, i) => (
                      <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/50 border border-cyan-500/20 text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Court Impact */}
                <div className="p-4 rounded-2xl bg-void-950/80 border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Scale className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Legal / Court Admissibility:</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed font-normal">
                    {activeModule.courtImpact}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400 font-mono">
                  Benefit: <span className="text-slate-200">{activeModule.forensicBenefit}</span>
                </div>
                <button
                  onClick={() => onLaunchWorkstation(activeModule.id)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs shadow-lg shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                >
                  <span>Open {activeModule.title.split(' ')[0]} Module</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
