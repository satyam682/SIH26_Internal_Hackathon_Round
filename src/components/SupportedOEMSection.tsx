import React, { useState } from 'react';
import { OEM_DATABASE, OEMSpec } from '../data/oemData';
import { OEMDetailModal } from './OEMDetailModal';
import { HardDrive, Binary, ExternalLink, ShieldCheck, Sparkles, Filter } from 'lucide-react';

interface SupportedOEMSectionProps {
  onSelectOEM: (oemId: string) => void;
}

export const SupportedOEMSection: React.FC<SupportedOEMSectionProps> = ({ onSelectOEM }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalOEM, setActiveModalOEM] = useState<OEMSpec | null>(null);

  const categories = ['All', 'Enterprise', 'Government & Critical', 'Residential & Commercial'];

  const filteredOEMs = selectedCategory === 'All'
    ? OEM_DATABASE
    : OEM_DATABASE.filter((oem) => oem.category === selectedCategory);

  return (
    <section id="supported-oems" className="relative py-20 lg:py-28 bg-void-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UNIFIED MULTI-VENDOR DECODER</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Supported DVR/NVR File Systems & OEMs
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl">
              Eliminate dependency on proprietary vendor players. AegisDVR natively parses proprietary superblocks, Inode cluster tables, and interleaved audio/video channels across 8+ major OEMs.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-void-950/80 p-1.5 rounded-2xl border border-white/10">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1 hidden sm:inline" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* OEM Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredOEMs.map((oem) => (
            <div
              key={oem.id}
              onClick={() => setActiveModalOEM(oem)}
              className="group relative p-6 rounded-3xl bg-void-950/70 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-950/40 cursor-pointer flex flex-col justify-between"
            >
              {/* Top Row: Badge & Category */}
              <div>
                <div className="flex items-start justify-between">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold font-mono text-base shadow-md transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: `${oem.color}15`,
                      color: oem.color,
                      border: `1px solid ${oem.color}40`,
                    }}
                  >
                    {oem.logoBadge}
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                    {oem.category.split(' ')[0]}
                  </span>
                </div>

                {/* Name & File System */}
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {oem.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs font-mono text-cyan-400">
                    <HardDrive className="w-3.5 h-3.5" />
                    <span>{oem.fileSystem}</span>
                  </div>
                </div>

                {/* Magic Bytes Snippet */}
                <div className="mt-4 p-2.5 rounded-xl bg-void-900/90 border border-white/5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <Binary className="w-3 h-3 text-amber-400" />
                    <span>Magic Byte Signature:</span>
                  </div>
                  <p className="text-[11px] font-mono font-semibold text-amber-300 truncate mt-0.5">
                    {oem.magicBytes}
                  </p>
                </div>

                {/* Supported Containers */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {oem.videoContainers.map((c, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-500/20 text-indigo-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-300 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{oem.sampleChannels} Channels</span>
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono">
                  <span>Inspect Spec</span>
                  <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <OEMDetailModal
        oem={activeModalOEM}
        onClose={() => setActiveModalOEM(null)}
        onSelectForWorkstation={onSelectOEM}
      />
    </section>
  );
};
