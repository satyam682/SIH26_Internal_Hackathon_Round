import React, { useState } from 'react';
import { WORKFLOW_PIPELINE } from '../data/workflowData';
import { Terminal, Shield, ArrowRight, CheckCircle2, ChevronRight, CornerDownRight, Box } from 'lucide-react';

export const ForensicWorkflowSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep = WORKFLOW_PIPELINE[activeStepIndex];

  return (
    <section id="workflow-pipeline" className="relative py-20 lg:py-28 bg-void-900/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>NIST & ISO/IEC 27037 WORKFLOW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            End-to-End Forensic Workflow Pipeline
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            From physical DVR seizure in the field to final legally defensible court presentation — every millisecond is write-protected and cryptographically verified.
          </p>
        </div>

        {/* Workflow Steps Horizontal Bar (Clickable) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {WORKFLOW_PIPELINE.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-void-900 border-cyan-500/60 shadow-lg shadow-cyan-950/50 scale-[1.03]'
                    : 'bg-void-950/70 border-white/5 hover:border-white/20 hover:bg-void-900/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: step.badgeColor }}
                    >
                      STEP {step.stepNumber}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-2 line-clamp-1">
                    {step.stage}
                  </div>
                </div>
                <div className="mt-3 text-[10px] font-mono text-slate-400 truncate">
                  {step.badge}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed View */}
        <div className="p-6 sm:p-8 rounded-3xl bg-void-950/90 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="px-3 py-1 rounded-lg text-xs font-mono font-bold"
                  style={{
                    backgroundColor: `${activeStep.badgeColor}20`,
                    color: activeStep.badgeColor,
                    border: `1px solid ${activeStep.badgeColor}40`,
                  }}
                >
                  STAGE {activeStep.stepNumber}: {activeStep.stage.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Standard Operating Procedure
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                {activeStep.title}
              </h3>
            </div>

            {/* Step navigation controls */}
            <div className="flex items-center gap-2 self-end lg:self-auto">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl bg-void-900 border border-white/10 text-xs font-medium text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-void-800 transition-colors"
              >
                Previous Stage
              </button>
              <button
                disabled={activeStepIndex === WORKFLOW_PIPELINE.length - 1}
                onClick={() => setActiveStepIndex((prev) => Math.min(WORKFLOW_PIPELINE.length - 1, prev + 1))}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-xs font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.02] transition-transform flex items-center gap-1.5"
              >
                <span>Next Stage</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Core Content: Action Summary & Technical Execution */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl bg-void-900/80 border border-white/5">
                <div className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Forensic Action Summary</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeStep.actionSummary}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-void-900/80 border border-white/5">
                <div className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5" />
                  <span>Technical Execution & Cryptography</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed font-mono text-xs">
                  {activeStep.technicalDetails}
                </p>
              </div>
            </div>

            {/* Inputs vs Outputs Matrix */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Inputs */}
              <div className="p-5 rounded-2xl bg-void-900/80 border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider mb-3">
                    Stage Inputs
                  </div>
                  <ul className="space-y-2">
                    {activeStep.inputs.map((inp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CornerDownRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{inp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Outputs */}
              <div className="p-5 rounded-2xl bg-void-900/80 border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider mb-3">
                    Verified Outputs
                  </div>
                  <ul className="space-y-2">
                    {activeStep.outputs.map((out, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="font-medium">{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
