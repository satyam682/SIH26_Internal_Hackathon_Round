import React from 'react';
import { ShieldCheck, HardDrive, Cpu, Film, Terminal, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

interface HeroSectionProps {
  onLaunchWorkstation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onLaunchWorkstation }) => {
  const metrics = [
    {
      value: '8+ OEMs',
      label: 'Multi-Vendor File Systems',
      subtext: 'DHFS, HIKFS, WFS, NVFS, VIGI',
      icon: HardDrive,
      color: 'text-cyan-400',
      border: 'border-cyan-500/20',
      bg: 'bg-cyan-950/20',
    },
    {
      value: '100% Bit-Stream',
      label: 'Write-Blocked Integrity',
      subtext: 'Contemporaneous MD5 & SHA-256',
      icon: Lock,
      color: 'text-emerald-400',
      border: 'border-emerald-500/20',
      bg: 'bg-emerald-950/20',
    },
    {
      value: 'Zero-Loss',
      label: 'Deep NALU Stream Carving',
      subtext: 'Reconstructs Deleted H.264/H.265',
      icon: Film,
      color: 'text-amber-400',
      border: 'border-amber-500/20',
      bg: 'bg-amber-950/20',
    },
    {
      value: 'BSA Sec 63 / 65B',
      label: 'Court Admissible PDF',
      subtext: 'Blockchain-Backed Audit Trail',
      icon: ShieldCheck,
      color: 'text-indigo-400',
      border: 'border-indigo-500/20',
      bg: 'bg-indigo-950/20',
    },
  ];

  const quickOEMs = [
    { name: 'Dahua', fs: 'DHFS 4.1' },
    { name: 'Hikvision', fs: 'HIKFS' },
    { name: 'CP Plus', fs: 'DHFS-RAW' },
    { name: 'Honeywell', fs: 'NVFS' },
    { name: 'Uniview', fs: 'WFS 0.4' },
    { name: 'TP-Link', fs: 'VIGI FS' },
    { name: 'Godrej', fs: 'G-Stream' },
    { name: 'Matrix', fs: 'SATATYA' },
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Background Glows & Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-cyan-600/15 via-indigo-600/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Sovereign & Compliance Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-void-900/80 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-950/40">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-[11px] font-mono tracking-wide text-cyan-300 uppercase font-semibold">
              National Technical Research Organisation (NTRO) • PS-26150
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Unified Multi-Vendor <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
              DVR/NVR Forensic Analysis
            </span>{' '}
            & AI Intelligence Suite
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            A standardized, defense-grade forensic workstation engineered to ingest proprietary CCTV file systems 
            <span className="text-cyan-300 font-mono"> (DHFS, HIKFS, WFS, NVFS)</span>, deep carve deleted H.264/H.265 video frames, 
            synchronize multi-camera timeline drift, and generate legally defensible 
            <span className="text-emerald-300 font-medium"> Bharatiya Sakshya Adhiniyam (BSA 2023 / Sec 65B)</span> court certificates.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onLaunchWorkstation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              <Terminal className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
              <span>Launch Forensic Workstation</span>
              <ChevronRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#supported-oems"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-void-900/80 hover:bg-void-800/90 text-slate-200 hover:text-white font-medium text-sm border border-white/10 hover:border-cyan-500/30 backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Cpu className="w-4 h-4 text-slate-400" />
              <span>Inspect 8+ OEM File Systems</span>
            </a>
          </div>

          {/* Quick OEM Ticker */}
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="text-xs text-slate-400 font-mono mr-2">Supported OEMs:</span>
            {quickOEMs.map((oem) => (
              <span
                key={oem.name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void-900/60 border border-white/5 text-[11px] font-mono text-slate-300 hover:border-cyan-500/30 hover:text-cyan-300 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                <strong className="font-semibold text-slate-200">{oem.name}</strong>
                <span className="text-slate-400">({oem.fs})</span>
              </span>
            ))}
          </div>
        </div>

        {/* 4 Core Value Metric Cards */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className={`relative p-5 rounded-2xl ${metric.bg} border ${metric.border} backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/30 group`}
              >
                <div className="flex items-start justify-between">
                  <div className="p-2.5 rounded-xl bg-void-950/80 border border-white/10 group-hover:border-cyan-500/30 transition-colors">
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                </div>
                <div className="mt-4">
                  <div className={`text-2xl font-bold tracking-tight font-sans ${metric.color}`}>
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-200 mt-1">
                    {metric.label}
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-1">
                    {metric.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
