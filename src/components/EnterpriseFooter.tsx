import React from 'react';
import { Shield, Radio, Terminal, Award, FileText, Lock, ArrowUp } from 'lucide-react';

interface EnterpriseFooterProps {
  onLaunchWorkstation: () => void;
}

export const EnterpriseFooter: React.FC<EnterpriseFooterProps> = ({ onLaunchWorkstation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-void-950 border-t border-cyan-500/20 pt-16 pb-12 overflow-hidden">
      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Footer Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-void-900 via-cyan-950/40 to-void-900 border border-cyan-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 mb-16 shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
              <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>FORENSIC WORKSTATION V2.4 READY</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ready to Analyze Surveillance Evidence?
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Ingest raw DVR disk images, carve deleted footage, synchronize multi-camera matrix grids, and export court-admissible BSA Section 63 certificates.
            </p>
          </div>

          <button
            onClick={onLaunchWorkstation}
            className="shrink-0 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Terminal className="w-4 h-4" />
            <span>Launch Forensic Workstation ➔</span>
          </button>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/5 text-xs text-slate-400">
          {/* Col 1 & 2: Brand & Authority */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-void-950 rounded-[10px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-bold text-base text-white tracking-tight">
                Aegis<span className="text-cyan-400">DVR</span> Forensics
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Standardized Multi-Vendor DVR/NVR Forensic Analysis & AI Intelligence Suite engineered for National Technical Research Organisation (NTRO) under Smart India Hackathon Problem Statement 26150.
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>FIPS 140-3 & ISO/IEC 27037 Digital Forensics Standards</span>
            </div>
          </div>

          {/* Col 3: Supported OEMs */}
          <div>
            <h4 className="font-mono text-slate-200 font-semibold uppercase tracking-wider mb-3">
              Supported OEMs
            </h4>
            <ul className="space-y-2">
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">Dahua DHFS 4.1</a></li>
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">Hikvision HIKFS</a></li>
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">CP Plus DHFS-RAW</a></li>
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">Honeywell NVFS</a></li>
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">Uniview WFS 0.4</a></li>
              <li><a href="#supported-oems" className="hover:text-cyan-400 transition-colors">TP-Link & Matrix</a></li>
            </ul>
          </div>

          {/* Col 4: Forensic Engines */}
          <div>
            <h4 className="font-mono text-slate-200 font-semibold uppercase tracking-wider mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2">
              <li><a href="#core-modules" className="hover:text-cyan-400 transition-colors">Zero-Mount FS Parser</a></li>
              <li><a href="#core-modules" className="hover:text-cyan-400 transition-colors">Deep NALU Carving</a></li>
              <li><a href="#core-modules" className="hover:text-cyan-400 transition-colors">4x4 Synced Timeline Grid</a></li>
              <li><a href="#core-modules" className="hover:text-cyan-400 transition-colors">AI Deepfake Detector</a></li>
              <li><a href="#core-modules" className="hover:text-cyan-400 transition-colors">Blockchain Audit Chain</a></li>
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">BSA 2023 Sec 63 PDF</a></li>
            </ul>
          </div>

          {/* Col 5: Legal & Regulatory */}
          <div>
            <h4 className="font-mono text-slate-200 font-semibold uppercase tracking-wider mb-3">
              Legal Compliance
            </h4>
            <ul className="space-y-2">
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">BSA 2023 Section 63</a></li>
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">IEA Section 65B</a></li>
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">ISO/IEC 27037:2012</a></li>
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">NIST SP 800-86 Guide</a></li>
              <li><a href="#compliance" className="hover:text-cyan-400 transition-colors">Supreme Court Precedents</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Disclaimers */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono">
          <div>
            © 2026 AegisDVR Forensic Suite • Developed for NTRO (PS ID: 26150).
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">Strictly For Law Enforcement & Authorized Forensic Use</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-void-900 border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
