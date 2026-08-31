import React from 'react';
import { OEMSpec } from '../data/oemData';
import { X, HardDrive, Binary, Film, AlertTriangle, CheckCircle, ArrowRight, Shield } from 'lucide-react';

interface OEMDetailModalProps {
  oem: OEMSpec | null;
  onClose: () => void;
  onSelectForWorkstation: (oemId: string) => void;
}

export const OEMDetailModal: React.FC<OEMDetailModalProps> = ({
  oem,
  onClose,
  onSelectForWorkstation,
}) => {
  if (!oem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-void-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-void-900 border border-cyan-500/30 shadow-2xl shadow-cyan-950/60 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-void-950 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold font-mono text-xl shadow-lg"
            style={{ backgroundColor: `${oem.color}20`, color: oem.color, border: `1px solid ${oem.color}50` }}
          >
            {oem.logoBadge}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                {oem.category}
              </span>
              <span className="text-xs font-mono text-cyan-400">
                {oem.marketShare}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
              {oem.name}
            </h3>
          </div>
        </div>

        {/* Technical Specs Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* File System */}
          <div className="p-4 rounded-2xl bg-void-950/70 border border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <HardDrive className="w-4 h-4 text-cyan-400" />
              <span>Proprietary File System</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold font-mono text-cyan-300">
              {oem.fileSystem}
            </p>
          </div>

          {/* Magic Bytes */}
          <div className="p-4 rounded-2xl bg-void-950/70 border border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Binary className="w-4 h-4 text-amber-400" />
              <span>Magic Bytes / Header Signature</span>
            </div>
            <p className="mt-1.5 text-xs font-mono font-semibold text-amber-300 break-all">
              {oem.magicBytes}
            </p>
          </div>

          {/* Containers */}
          <div className="p-4 rounded-2xl bg-void-950/70 border border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Film className="w-4 h-4 text-indigo-400" />
              <span>Containers & Extensions</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {oem.videoContainers.map((c, i) => (
                <span key={i} className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-500/30 text-indigo-300">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Codecs */}
          <div className="p-4 rounded-2xl bg-void-950/70 border border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Codec & Channels</span>
            </div>
            <p className="mt-1.5 text-xs font-mono text-emerald-300">
              Up to {oem.sampleChannels} Channels • {oem.codecSupport.join(', ')}
            </p>
          </div>
        </div>

        {/* Forensic Challenge & Solution */}
        <div className="mt-5 space-y-3">
          <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>The Forensic Bottleneck:</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {oem.forensicChallenge}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>AegisDVR Standardized Solution:</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {oem.ourSolution}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-void-950 text-slate-300 text-xs font-medium border border-white/10 hover:bg-void-800 transition-colors"
          >
            Close Inspector
          </button>
          <button
            onClick={() => {
              onSelectForWorkstation(oem.id);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
          >
            <span>Analyze {oem.name} In Workstation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
