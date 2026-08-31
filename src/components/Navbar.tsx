import React, { useState, useEffect } from 'react';
import { Shield, Radio, Terminal, Cpu, Layers, Award, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onLaunchWorkstation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLaunchWorkstation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Supported OEMs', href: '#supported-oems', icon: Layers },
    { label: 'Core Modules', href: '#core-modules', icon: Cpu },
    { label: 'Workflow', href: '#workflow-pipeline', icon: Terminal },
    { label: 'BSA Compliance', href: '#compliance', icon: Award },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 transition-all duration-300 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Floating Glassmorphic Pill Container */}
        <div
          className={`transition-all duration-300 rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border ${
            scrolled
              ? 'bg-void-900/85 backdrop-blur-2xl border-cyan-500/30 shadow-2xl shadow-cyan-950/60'
              : 'bg-void-950/70 backdrop-blur-xl border-white/10 shadow-xl shadow-black/40 hover:border-cyan-500/25'
          }`}
        >
          {/* Left: Brand Logo & Sovereign Emblem */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-void-950 rounded-[14px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyber-cyan group-hover:rotate-6 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold font-sans text-base sm:text-lg tracking-tight text-white flex items-center gap-0.5">
                  Aegis<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">DVR</span>
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full shadow-sm">
                  NTRO PS-26150
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                SURVEILLANCE FORENSICS
              </span>
            </div>
          </a>

          {/* Center: Navigation Links in Glass Capsule */}
          <nav className="hidden lg:flex items-center gap-1 bg-void-950/60 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:bg-white/5 rounded-full transition-all"
                >
                  <Icon className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Live Status Badge & Launch CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Live Compliance Status Pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>FIPS 140-3 & BSA</span>
            </div>

            {/* Launch CTA Pill Button */}
            <button
              onClick={onLaunchWorkstation}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold rounded-full group bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-400 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-void-950 rounded-full group-hover:bg-opacity-0 flex items-center gap-2 text-white">
                <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Forensic Workstation</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-void-950 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown (Floating Glass Card) */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-4 rounded-3xl bg-void-900/95 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl shadow-black/80 animate-fadeIn">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-cyan-950/50 hover:text-cyan-300 rounded-2xl transition-colors flex items-center gap-2.5"
                >
                  <item.icon className="w-4 h-4 text-cyan-400" />
                  <span>{item.label}</span>
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>FIPS 140-3 & BSA COMPLIANT</span>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLaunchWorkstation();
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30"
                >
                  <span>Launch Forensic Workstation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
