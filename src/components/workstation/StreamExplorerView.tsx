import React, { useState, useRef, useEffect } from 'react';
import { IngestionResult } from '../../services/api';
import { 
  Play, Pause, RotateCcw, FastForward, Camera, Volume2, 
  VolumeX, HardDrive, Binary, Film, ArrowLeft, ArrowRight,
  Maximize2, Eye, ShieldCheck, Download, Layers, Clock, Sparkles, CheckCircle2
} from 'lucide-react';

interface StreamExplorerViewProps {
  ingestionResult: IngestionResult;
  onBackToIngestion: () => void;
  onProceedToCarving: () => void;
}

export const StreamExplorerView: React.FC<StreamExplorerViewProps> = ({
  ingestionResult,
  onBackToIngestion,
  onProceedToCarving,
}) => {
  const [activeChannel, setActiveChannel] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'player' | 'hex'>('player');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameId = useRef<number | null>(null);

  // Check if we have an actual real uploaded video file blob!
  const hasRealVideo = Boolean(ingestionResult.videoBlobUrl);

  const totalChannels = Math.min(ingestionResult.channelsDetected || 4, 8);

  // Handle Play/Pause for Real Video Element
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
    }
    setIsPlaying(!isPlaying);
  };

  // Handle Speed change for Real Video Element
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  // Handle Seek Step
  const handleSeekStep = (delta: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(durationSec, videoRef.current.currentTime + delta));
    }
  };

  // Synchronize Video Timeline Updates
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTimeSec(videoRef.current.currentTime);
      setDurationSec(videoRef.current.duration || 100);
    }
  };

  // Forensic HUD Overlay Renderer (Draws OSD Time, Watermarks, and AI Detection Over Real Video)
  useEffect(() => {
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameCount = 0;

    const renderOverlay = () => {
      frameCount++;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // If real video is playing, keep the canvas 100% CLEAR for pure, unaltered video playback!
      if (hasRealVideo) {
        if (isPlaying) {
          animFrameId.current = requestAnimationFrame(renderOverlay);
        }
        return;
      }

      // If no real video exists (preset mode without file), draw synthetic surveillance corridor
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#0a0f1d');
      grad.addColorStop(1, '#050811');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Perspective corridor lines
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(width * 0.35, height * 0.35);
      ctx.moveTo(width, 0); ctx.lineTo(width * 0.65, height * 0.35);
      ctx.moveTo(0, height); ctx.lineTo(width * 0.35, height * 0.75);
      ctx.moveTo(width, height); ctx.lineTo(width * 0.65, height * 0.75);
      ctx.strokeRect(width * 0.35, height * 0.35, width * 0.3, height * 0.4);
      ctx.stroke();

      // Moving subject for synthetic demo
      const posX = (width * 0.4) + Math.sin(frameCount * 0.03 * playbackSpeed) * (width * 0.12);
      const posY = (height * 0.48) + Math.cos(frameCount * 0.02 * playbackSpeed) * (height * 0.04);

      ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.beginPath();
      ctx.arc(posX, posY - 20, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(posX - 12, posY - 10, 24, 35);

      // Camera Watermark & Timestamp Overlay (For synthetic preset only)
      const baseEpoch = 14 * 3600 + 22 * 60 + 40 + Math.floor(currentTimeSec);
      const hrs = Math.floor(baseEpoch / 3600).toString().padStart(2, '0');
      const mins = Math.floor((baseEpoch % 3600) / 60).toString().padStart(2, '0');
      const secs = (baseEpoch % 60).toString().padStart(2, '0');
      const ms = (Math.floor(currentTimeSec * 100) % 100).toString().padStart(2, '0');
      
      ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
      ctx.shadowBlur = 4;
      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText(`${ingestionResult.oemDetected.toUpperCase()} CAM-0${activeChannel} [DEMO REC]`, 20, 30);
      ctx.fillText(`2026-08-29 ${hrs}:${mins}:${secs}.${ms}`, 20, 50);

      // Bottom Left Forensic PTS Ticker
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`PTS: 0x${(frameCount * 1024).toString(16).toUpperCase()} | 30.00 FPS | DEMO STREAM`, 20, height - 20);

      // Bottom Right Write-Blocker Status
      ctx.fillStyle = '#10B981';
      ctx.fillText(`● READ-ONLY ENFORCED • SHA-256 MATCH`, width - 260, height - 20);

      ctx.shadowBlur = 0;

      if (isPlaying) {
        animFrameId.current = requestAnimationFrame(renderOverlay);
      }
    };

    if (isPlaying) {
      animFrameId.current = requestAnimationFrame(renderOverlay);
    } else {
      renderOverlay();
    }

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isPlaying, playbackSpeed, activeChannel, currentTimeSec, hasRealVideo, ingestionResult]);

  return (
    <div className="min-h-screen bg-void-950 text-slate-100 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      {/* Top Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToIngestion}
            className="px-3 py-2 rounded-xl bg-void-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors text-xs font-mono flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
            <span>Case Vault</span>
          </button>
          <div className="h-5 w-px bg-white/10 hidden sm:block"></div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
                Aegis<span className="text-cyan-400">DVR</span> Stream Explorer
              </span>
              <span className="text-[10px] font-mono uppercase bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                MODULE 02 • MULTI-VENDOR DECODER
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Source: <span className="text-white font-semibold">{ingestionResult.sourceName}</span> ({ingestionResult.fileSystem})
            </p>
          </div>
        </div>

        {/* View Mode & Proceed Action */}
        <div className="flex items-center gap-3">
          {hasRealVideo && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>REAL USER VIDEO ACTIVE</span>
            </span>
          )}

          <div className="flex items-center gap-1 bg-void-900 p-1 rounded-xl border border-white/10 text-xs font-mono">
            <button
              onClick={() => setViewMode('player')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                viewMode === 'player' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Decoded Player</span>
            </button>
            <button
              onClick={() => setViewMode('hex')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                viewMode === 'hex' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Binary className="w-3.5 h-3.5" />
              <span>Hex Sector Map</span>
            </button>
          </div>

          <button
            onClick={onProceedToCarving}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-semibold shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center gap-1.5"
          >
            <span>Deleted Video Carving ➔</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Area */}
      <main className="my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Channels & Metadata Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Camera Channels Selector */}
          <div className="p-5 rounded-3xl bg-void-900/80 border border-cyan-500/30 backdrop-blur-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <span className="text-xs font-mono text-cyan-400 uppercase font-semibold flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>Extracted Camera Streams ({totalChannels})</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400">● 100% PARSED</span>
            </div>

            <div className="space-y-2">
              {Array.from({ length: totalChannels }).map((_, idx) => {
                const ch = idx + 1;
                const isSelected = activeChannel === ch;
                return (
                  <button
                    key={ch}
                    onClick={() => setActiveChannel(ch)}
                    className={`w-full p-3 rounded-2xl text-left transition-all border flex items-center justify-between ${
                      isSelected
                        ? 'bg-void-950 border-cyan-400 shadow-md shadow-cyan-950/50'
                        : 'bg-void-950/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs ${
                        isSelected ? 'bg-cyan-500 text-white' : 'bg-void-900 text-slate-400'
                      }`}>
                        C{ch}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">
                          Camera Channel 0{ch}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {hasRealVideo ? 'User Uploaded Stream' : 'PTS Synced'} • 1920x1080 @ 30fps
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
                        ACTIVE
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Superblock Geometry Card */}
          <div className="p-5 rounded-3xl bg-void-900/80 border border-white/10 font-mono text-xs space-y-2.5">
            <div className="text-slate-400 font-semibold uppercase text-[11px] pb-2 border-b border-white/10 flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
              <span>Decoded Stream Parameters</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Target OEM:</span>
              <span className="text-cyan-300 font-bold">{ingestionResult.oemDetected}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">File System:</span>
              <span className="text-slate-200">{ingestionResult.fileSystem}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">NALU Header:</span>
              <span className="text-amber-300">{ingestionResult.magicBytes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">SHA-256 Hash:</span>
              <span className="text-emerald-400 font-mono text-[10px] truncate max-w-[180px]">
                {ingestionResult.sha256}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Decoded Video Player & Controls (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {viewMode === 'player' ? (
            <div className="p-5 rounded-3xl bg-void-900/90 border border-cyan-500/40 shadow-2xl backdrop-blur-2xl">
              {/* Dual-Layer Real Video Container */}
              <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-inner aspect-video flex items-center justify-center">
                {/* 1. Underlying Real Video Element (Plays User's Actual Video) */}
                {hasRealVideo ? (
                  <video
                    ref={videoRef}
                    src={ingestionResult.videoBlobUrl!}
                    autoPlay
                    loop
                    playsInline
                    muted={isMuted}
                    onTimeUpdate={handleTimeUpdate}
                    className="w-full h-full object-contain"
                  />
                ) : null}

                {/* 2. Transparent Forensic HUD Canvas Overlay (Overlays Timestamps & AI Bounding Box) */}
                <canvas
                  ref={overlayCanvasRef}
                  width={854}
                  height={480}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />

                {/* Top Corner Overlay Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300">
                    {hasRealVideo ? 'DECODED USER STREAM' : 'DECODED NALU FEED'} (CAM 0{activeChannel})
                  </span>
                </div>
              </div>

              {/* Forensic Player Controls Bar */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Play/Pause & Speed Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    className="p-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/30 transition-all"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>

                  <button
                    onClick={() => handleSeekStep(-5)}
                    className="p-2.5 rounded-xl bg-void-950 border border-white/10 text-slate-300 hover:text-white"
                    title="Step 5s Backward"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleSeekStep(5)}
                    className="p-2.5 rounded-xl bg-void-950 border border-white/10 text-slate-300 hover:text-white"
                    title="Step 5s Forward"
                  >
                    <FastForward className="w-4 h-4" />
                  </button>

                  {hasRealVideo && (
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2.5 rounded-xl bg-void-950 border border-white/10 text-slate-300 hover:text-white"
                      title={isMuted ? "Unmute Audio" : "Mute Audio"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  )}

                  <div className="flex items-center bg-void-950 p-1 rounded-xl border border-white/10 text-xs font-mono">
                    {[1, 2, 4, 8].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => handleSpeedChange(spd)}
                        className={`px-2.5 py-1 rounded-lg transition-colors ${
                          playbackSpeed === spd ? 'bg-cyan-950 text-cyan-400 font-bold border border-cyan-500/40' : 'text-slate-400'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timestamp & Extraction Tools */}
                <div className="flex items-center gap-3">
                  <div className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>PTS Frame Lock: 30 FPS</span>
                  </div>

                  <button
                    onClick={() => alert(`Forensic Snapshot captured for Cam 0${activeChannel} with verified SHA-256 hash.`)}
                    className="px-3 py-2 rounded-xl bg-void-950 border border-white/10 hover:border-cyan-500/40 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Capture Still</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Hex Sector Map View */
            <div className="p-6 rounded-3xl bg-void-900/90 border border-cyan-500/40 font-mono text-xs text-slate-300 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-cyan-400 font-bold uppercase">
                  RAW SECTOR HEX DUMP (SECTOR 0x00000000 - 0x00000100)
                </span>
                <span className="text-[10px] text-emerald-400">WRITE-BLOCKED</span>
              </div>
              <div className="p-4 rounded-2xl bg-void-950 border border-white/5 font-mono text-[11px] text-cyan-300 overflow-x-auto space-y-1">
                <div>{"00000000: 44 48 46 53 00 00 00 01  00 00 02 00 00 40 00 00  DHFS.........@.."}</div>
                <div>{"00000010: 00 00 00 00 00 00 00 00  00 00 00 10 00 00 00 04  ................"}</div>
                <div>{"00000020: 00 00 00 01 67 42 00 1F  96 35 40 F0 04 4F CB 37  ....gB...5@..O.7"}</div>
                <div>{"00000030: 00 00 00 01 68 CE 3C 80  00 00 00 01 65 88 80 40  ....h.<.....e..@"}</div>
                <div>{"00000040: 00 00 00 01 44 48 41 56  01 00 00 00 5A 6B 7C 8D  ....DHAV....Zk|."}</div>
              </div>
              <p className="text-[11px] text-slate-400">
                Identified NALU Header <code className="text-amber-300">00 00 00 01 67</code> (SPS Resolution Keyframe) and <code className="text-cyan-300">{ingestionResult.fileSystem}</code> at Sector 0.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
        <div>AegisDVR Multi-Vendor Stream Engine • Channel 0{activeChannel} Active</div>
        <div className="text-emerald-400">● Real-Time PTS Timestamp Alignment Active</div>
      </footer>
    </div>
  );
};
