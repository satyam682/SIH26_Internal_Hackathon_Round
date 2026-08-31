import React, { useState } from 'react';
import { EVIDENCE_PRESETS, EvidencePreset } from '../../data/sampleEvidenceData';
import { ForensicApiService, IngestionResult } from '../../services/api';
import { 
  Shield, Lock, HardDrive, Cpu, Terminal, CheckCircle2, 
  Upload, FileCode, AlertTriangle, ArrowRight, RefreshCw, Key, Scale
} from 'lucide-react';

interface CaseManagementViewProps {
  onBackToLanding: () => void;
  onProceedToExplorer: (ingestionResult: IngestionResult) => void;
  initialOEM?: string | null;
}

export const CaseManagementView: React.FC<CaseManagementViewProps> = ({
  onBackToLanding,
  onProceedToExplorer,
  initialOEM,
}) => {
  // Case Metadata State
  const [firNumber, setFirNumber] = useState('FIR-2026/CYBER/8821');
  const [caseTitle, setCaseTitle] = useState('State vs Commercial Complex CCTV Seizure');
  const [investigatorName, setInvestigatorName] = useState('Inspector R. K. Verma (Grade-I)');
  const [badgeId, setBadgeId] = useState('NTRO-DFIR-9942');
  const [agency, setAgency] = useState('National Technical Research Organisation (NTRO)');
  const [seizureDate, setSeizureDate] = useState('2026-08-29');

  // Ingestion State
  const [isProcessing, setIsProcessing] = useState(false);
  const [ingestionResult, setIngestionResult] = useState<IngestionResult | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(
    initialOEM === 'dahua' ? 'preset-dahua-dhfs' : 
    initialOEM === 'hikvision' ? 'preset-hik-hikfs' : 
    initialOEM === 'cpplus' ? 'preset-cpplus-dav' : 
    'preset-dahua-dhfs'
  );

  // Auto-trigger default preset if selected
  React.useEffect(() => {
    if (selectedPresetId && !ingestionResult) {
      const preset = EVIDENCE_PRESETS.find(p => p.id === selectedPresetId);
      if (preset) {
        handleLoadPreset(preset);
      }
    }
  }, []);

  const handleLoadPreset = async (preset: EvidencePreset) => {
    setSelectedPresetId(preset.id);
    setIsProcessing(true);
    try {
      const res = await ForensicApiService.ingestEvidence(preset);
      setIngestionResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setSelectedPresetId(null);
    setIsProcessing(true);
    try {
      const res = await ForensicApiService.ingestEvidence(file);
      setIngestionResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-void-950 text-slate-100 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      {/* Top Workstation Bar */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToLanding}
            className="px-3 py-2 rounded-xl bg-void-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors text-xs font-mono flex items-center gap-1.5"
          >
            <span>← Landing Page</span>
          </button>
          <div className="h-5 w-px bg-white/10 hidden sm:block"></div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
                Aegis<span className="text-cyan-400">DVR</span> Workstation
              </span>
              <span className="text-[10px] font-mono uppercase bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                MODULE 01 • CASE VAULT & INGESTION
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              FIPS 140-3 Cryptographic Ingestion & Write-Block Environment
            </p>
          </div>
        </div>

        {/* Live Safety Badges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 text-xs font-mono shadow-sm">
            <Lock className="w-3.5 h-3.5" />
            <span className="font-bold">WRITE-BLOCKER ACTIVE (READ-ONLY)</span>
          </div>
        </div>
      </header>

      {/* Main Grid: Left Case Form (4 cols) | Right Evidence Ingestion & Hash (8 cols) */}
      <main className="my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Case Information Dossier (5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-void-900/80 border border-cyan-500/30 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold uppercase">
                <Shield className="w-4 h-4" />
                <span>Forensic Case Dossier</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Sec 65B Registered
              </span>
            </div>

            <div className="space-y-4 text-xs font-mono">
              {/* FIR Number */}
              <div>
                <label className="block text-slate-400 mb-1">FIR / Crime Number *</label>
                <input
                  type="text"
                  value={firNumber}
                  onChange={(e) => setFirNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors"
                />
              </div>

              {/* Case Title */}
              <div>
                <label className="block text-slate-400 mb-1">Case Title / Incident Description *</label>
                <input
                  type="text"
                  value={caseTitle}
                  onChange={(e) => setCaseTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors"
                />
              </div>

              {/* Investigator Name & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Examiner / Officer</label>
                  <input
                    type="text"
                    value={investigatorName}
                    onChange={(e) => setInvestigatorName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Badge / Officer ID</label>
                  <input
                    type="text"
                    value={badgeId}
                    onChange={(e) => setBadgeId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Agency & Seizure Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Forensic Agency</label>
                  <input
                    type="text"
                    value={agency}
                    onChange={(e) => setAgency(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Seizure Date</label>
                  <input
                    type="date"
                    value={seizureDate}
                    onChange={(e) => setSeizureDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-void-950 border border-white/10 text-white font-sans text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-3.5 rounded-2xl bg-void-950 border border-white/5 text-[11px] text-slate-400 font-mono space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Scale className="w-3.5 h-3.5" />
              <span className="font-semibold">Legal Chain of Custody Notice:</span>
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              Case metadata is cryptographically chained into the Merkle ledger and will appear on the final Bharatiya Sakshya Adhiniyam (BSA 2023) Section 63 court certificate.
            </p>
          </div>
        </div>

        {/* Right Column: Evidence Dropzone & Live Hashing Terminal (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Preset Selector Banner */}
          <div className="p-5 rounded-3xl bg-void-900/80 border border-cyan-500/30 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-cyan-400 uppercase font-semibold flex items-center gap-1.5">
                <HardDrive className="w-4 h-4" />
                <span>Certified Forensic Evidence Presets (1-Click Demo)</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                8+ OEMs Loaded
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EVIDENCE_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleLoadPreset(preset)}
                    className={`p-3 rounded-2xl text-left transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'bg-void-950 border-cyan-400 shadow-md shadow-cyan-950/50 scale-[1.02]'
                        : 'bg-void-950/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="text-[11px] font-mono font-bold"
                          style={{ color: preset.badgeColor }}
                        >
                          {preset.oem}
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                        )}
                      </div>
                      <h4 className="text-xs font-semibold text-white mt-1 line-clamp-1">
                        {preset.name}
                      </h4>
                    </div>
                    <div className="mt-2 text-[10px] font-mono text-slate-400 truncate">
                      {preset.fileSystem} • {preset.channels} Channels
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Upload Dropzone */}
            <div className="mt-4 pt-4 border-t border-white/5">
              <label className="relative flex flex-col items-center justify-center p-4 border border-dashed border-cyan-500/40 hover:border-cyan-400 rounded-2xl bg-void-950/50 hover:bg-void-950 cursor-pointer transition-all">
                <Upload className="w-5 h-5 text-cyan-400 mb-1" />
                <span className="text-xs font-semibold text-slate-200">
                  Or Upload Custom Disk Image / Stream File
                </span>
                <span className="text-[10px] font-mono text-slate-400 mt-0.5">
                  Supports .RAW, .DD, .E01, .001, .DAV, .264, .MP4
                </span>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Live Cryptographic Hashing Terminal & OEM Badge */}
          {isProcessing ? (
            <div className="p-8 rounded-3xl bg-void-900 border border-cyan-500/30 flex flex-col items-center justify-center text-center">
              <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mb-3" />
              <h4 className="text-sm font-bold text-white">
                Streaming Bit-Stream Sectors & Computing Dual Cryptographic Hashes...
              </h4>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Calculating MD5 + SHA-256 in memory with Hardware Write-Block Lock
              </p>
            </div>
          ) : ingestionResult ? (
            <div className="p-6 rounded-3xl bg-void-900/90 border border-cyan-500/40 shadow-2xl backdrop-blur-2xl space-y-4 animate-fadeIn">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                    INGESTION VERIFIED • WRITE-BLOCKED
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1">
                    {ingestionResult.sourceName}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-cyan-300 font-semibold">
                    {ingestionResult.sizeFormatted}
                  </span>
                  <div className="text-[10px] font-mono text-slate-400">
                    {ingestionResult.totalSectors.toLocaleString()} Sectors (512B)
                  </div>
                </div>
              </div>

              {/* Detected OEM & Superblock Badge */}
              <div className="p-4 rounded-2xl bg-void-950 border border-cyan-500/30 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div>
                  <span className="text-slate-400 text-[10px]">Detected OEM:</span>
                  <div className="font-bold text-cyan-300 mt-0.5">{ingestionResult.oemDetected}</div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">File System Layout:</span>
                  <div className="font-bold text-slate-200 mt-0.5">{ingestionResult.fileSystem}</div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Magic Bytes / Offset:</span>
                  <div className="font-bold text-amber-300 mt-0.5">{ingestionResult.magicBytes}</div>
                </div>
              </div>

              {/* Cryptographic Hashes (MD5 & SHA-256) */}
              <div className="p-4 rounded-2xl bg-void-950 border border-white/5 space-y-2.5 font-mono text-xs">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-0.5">
                    <span className="text-cyan-400 font-semibold">SHA-256 Cryptographic Checksum:</span>
                    <span className="text-emerald-400 text-[10px]">✓ FIPS 140-3 VALIDATED</span>
                  </div>
                  <div className="p-2 rounded-xl bg-void-900 border border-white/5 text-emerald-300 text-[11px] break-all select-all">
                    {ingestionResult.sha256}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-0.5">
                    <span className="text-cyan-400 font-semibold">MD5 Verification Hash:</span>
                    <span className="text-slate-400 text-[10px]">{ingestionResult.auditBlockId}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-void-900 border border-white/5 text-slate-300 text-[11px] select-all">
                    {ingestionResult.md5}
                  </div>
                </div>
              </div>

              {/* Action Button: Proceed to Stream & File System Explorer */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{ingestionResult.channelsDetected} Camera Channels Ready for Parsing</span>
                </div>
                <button
                  onClick={() => onProceedToExplorer(ingestionResult)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-cyan-400 text-white font-semibold text-xs shadow-xl shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                >
                  <span>Proceed to File System & Stream Explorer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </main>

      {/* Footer */}
      <footer className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
        <div>
          National Technical Research Organisation (NTRO) • Problem Statement 26150
        </div>
        <div className="flex items-center gap-3 text-emerald-400">
          <span>● ISO/IEC 27037 Repeatability Ensured</span>
          <span>● Non-Destructive Ingestion</span>
        </div>
      </footer>
    </div>
  );
};
