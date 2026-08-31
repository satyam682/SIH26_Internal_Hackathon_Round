import React, { useState } from 'react';
import { COMPLIANCE_STANDARDS } from '../data/complianceData';
import { Scale, Award, ShieldAlert, CheckCircle, FileText, ChevronRight, Hash, Lock } from 'lucide-react';

export const ComplianceSection: React.FC = () => {
  const [selectedStandardId, setSelectedStandardId] = useState<string>(COMPLIANCE_STANDARDS[0].id);
  const [showCertificatePreview, setShowCertificatePreview] = useState<boolean>(false);

  const selectedStandard = COMPLIANCE_STANDARDS.find((s) => s.id === selectedStandardId) || COMPLIANCE_STANDARDS[0];

  return (
    <section id="compliance" className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>LEGAL & STATUTORY DEFENSIBILITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Bharatiya Sakshya Adhiniyam & Indian Law Compliance
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Surveillance evidence is only as powerful as its legal admissibility. AegisDVR adheres strictly to BSA 2023, Section 65B (IEA), and ISO/IEC 27037 standards.
          </p>
        </div>

        {/* Standard Selector & Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {COMPLIANCE_STANDARDS.map((std) => {
              const isSelected = std.id === selectedStandardId;
              return (
                <div
                  key={std.id}
                  onClick={() => setSelectedStandardId(std.id)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-void-900 border-cyan-500/50 shadow-xl shadow-cyan-950/40 translate-x-1.5'
                      : 'bg-void-950/70 border-white/5 hover:border-white/20 hover:bg-void-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                      {std.badge}
                    </span>
                    {isSelected && <Award className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <h3 className="text-base font-bold text-white mt-2">
                    {std.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {std.scope}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Detailed Analysis (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-void-900/90 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl relative">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">
                    Statutory Framework
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {selectedStandard.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Authority: {selectedStandard.authority}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-cyan-950/60 border border-cyan-500/30">
                  <Scale className="w-6 h-6 text-cyan-400" />
                </div>
              </div>

              {/* Scope & Description */}
              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                {selectedStandard.description}
              </p>

              {/* Our Implementation Box */}
              <div className="mt-5 p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>AegisDVR Implementation:</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedStandard.ourImplementation}
                </p>
              </div>

              {/* Key Articles List */}
              <div className="mt-5">
                <div className="text-xs font-mono uppercase text-slate-400 font-semibold mb-2">
                  Statutory Focus Areas:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedStandard.keyArticles.map((art, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl bg-void-950 border border-white/10 text-xs text-slate-300 font-mono"
                    >
                      {art}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Preview Toggle */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Legally Defensible Cryptographic Hash Signatures</span>
                </div>
                <button
                  onClick={() => setShowCertificatePreview(!showCertificatePreview)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{showCertificatePreview ? 'Hide Sample Certificate' : 'Preview BSA Sec 63 Certificate'}</span>
                </button>
              </div>

              {/* Interactive Certificate Preview Box */}
              {showCertificatePreview && (
                <div className="mt-5 p-5 rounded-2xl bg-void-950 border border-cyan-500/40 font-mono text-[11px] text-slate-300 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-cyan-400 font-bold uppercase">
                      CERTIFICATE UNDER SECTION 63, BHARATIYA SAKSHYA ADHINIYAM (BSA 2023)
                    </span>
                    <span className="text-emerald-400">STATUS: VERIFIED</span>
                  </div>
                  <p className="text-slate-400">
                    Case FIR No: <span className="text-white">CR-2026/NTRO/8812</span> | Examiner: <span className="text-white">Forensic Scientist Grade-I</span>
                  </p>
                  <p className="text-slate-400">
                    Source Device: <span className="text-cyan-300">Dahua DHFS 4.1 HDD (SN: WDC-WD20PURX-88)</span>
                  </p>
                  <div className="p-2 rounded bg-void-900 border border-white/5 space-y-1">
                    <div>Acquisition SHA-256: <span className="text-emerald-300 break-all">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span></div>
                    <div>Extraction MD5: <span className="text-emerald-300">8b1a9953c4611296a827abf8c47804d7</span></div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">
                    "I hereby certify that the electronic record was produced by the forensic workstation operating properly during the relevant period, without any unauthorized alteration, software distortion, or tampering."
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
