import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SupportedOEMSection } from './components/SupportedOEMSection';
import { CoreModulesSection } from './components/CoreModulesSection';
import { ForensicWorkflowSection } from './components/ForensicWorkflowSection';
import { ComplianceSection } from './components/ComplianceSection';
import { EnterpriseFooter } from './components/EnterpriseFooter';
import { CaseManagementView } from './components/workstation/CaseManagementView';
import { StreamExplorerView } from './components/workstation/StreamExplorerView';
import { IngestionResult } from './services/api';

export function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'workstation'>('landing');
  const [workstationSubView, setWorkstationSubView] = useState<'ingestion' | 'explorer' | 'carving'>('ingestion');
  const [selectedOEM, setSelectedOEM] = useState<string | null>(null);
  const [activeIngestion, setActiveIngestion] = useState<IngestionResult | null>(null);

  const handleLaunchWorkstation = (moduleId?: string) => {
    setCurrentView('workstation');
    setWorkstationSubView('ingestion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOEM = (oemId: string) => {
    setSelectedOEM(oemId);
    setCurrentView('workstation');
    setWorkstationSubView('ingestion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProceedToExplorer = (result: IngestionResult) => {
    setActiveIngestion(result);
    setWorkstationSubView('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-void-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {currentView === 'landing' ? (
        <>
          {/* Top Defense Grade Floating Glassmorphic Navbar */}
          <Navbar onLaunchWorkstation={() => handleLaunchWorkstation()} />

          <main>
            {/* Hero Section */}
            <HeroSection onLaunchWorkstation={() => handleLaunchWorkstation()} />

            {/* 8+ Supported OEMs Multi-Vendor Ecosystem */}
            <SupportedOEMSection onSelectOEM={handleSelectOEM} />

            {/* 6 Core Forensic Pillars */}
            <CoreModulesSection onLaunchWorkstation={handleLaunchWorkstation} />

            {/* End-to-End Forensic Workflow Pipeline */}
            <ForensicWorkflowSection />

            {/* Legal & Compliance Standards (BSA 2023 / Section 65B) */}
            <ComplianceSection />
          </main>

          {/* Enterprise Defense Footer */}
          <EnterpriseFooter onLaunchWorkstation={() => handleLaunchWorkstation()} />
        </>
      ) : workstationSubView === 'explorer' && activeIngestion ? (
        /* Workstation Module 02: Multi-Vendor Stream Explorer & Decoded Video Player */
        <StreamExplorerView
          ingestionResult={activeIngestion}
          onBackToIngestion={() => setWorkstationSubView('ingestion')}
          onProceedToCarving={() => alert('Proceeding to Module 03: Deleted Video Carving Engine')}
        />
      ) : (
        /* Workstation Module 01: Case Vault & Evidence Ingestion */
        <CaseManagementView
          onBackToLanding={() => setCurrentView('landing')}
          onProceedToExplorer={handleProceedToExplorer}
          initialOEM={selectedOEM}
        />
      )}
    </div>
  );
}

export default App;

