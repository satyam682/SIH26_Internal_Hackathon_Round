export interface CoreModule {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  color: string;
  iconName: string;
  keyFeatures: string[];
  techStack: string[];
  forensicBenefit: string;
  courtImpact: string;
}

export const CORE_MODULES: CoreModule[] = [
  {
    id: 'parser',
    number: '01',
    title: 'Automated OEM & FS Ingestion Engine',
    tagline: 'Instant Zero-Mount File System Decryption & Multi-Channel Extraction',
    description: 'Bypasses standard OS mount limitations by reading physical disk sectors directly. Analyzes magic bytes across MBR/GPT and superblocks to identify DHFS, HIKFS, WFS, and NVFS without vendor-specific proprietary dongles.',
    color: '#06B6D4',
    iconName: 'Cpu',
    keyFeatures: [
      'Direct RAW sector and bit-stream image parsing (.RAW, .DD, .E01, .001)',
      'Automated Superblock & Inode allocation tree reconstruction',
      'Multi-channel separation (Extracts 4 to 64 camera streams individually)',
      'Live Hex & Sector Inspector with ASCII/Hex dual decoding'
    ],
    techStack: ['Python Binary Parser', 'C/Rust Native Bindings', 'mmap & Bitwise Logic'],
    forensicBenefit: 'Eliminates reliance on 8+ vendor tools and proprietary playback cards.',
    courtImpact: '100% Bit-Stream read-only guarantee with zero file system tampering.'
  },
  {
    id: 'carver',
    number: '02',
    title: 'Deep Bit-Stream Carving & NALU Stream Rebuilder',
    tagline: 'Frame-by-Frame Video Recovery from Unallocated & Formatted Space',
    description: 'Scans unallocated sectors and fragmented clusters to recover deleted, overwritten, or unindexed surveillance recordings using advanced H.264/H.265 NALU sequence matching and GOP boundary assembly.',
    color: '#F59E0B',
    iconName: 'FileSearch',
    keyFeatures: [
      'NALU Header Hunter: Detects 00 00 00 01 67 (SPS), 68 (PPS), 65 (IDR/I-Frames)',
      'De-multiplexes interleaved camera channel frames from fragmented clusters',
      'Automated video stream re-muxing with synthetic timestamps and audio sync',
      'Confidence scoring & damaged frame isolation mechanism'
    ],
    techStack: ['H.264/H.265 Parser', 'PyAV (FFmpeg C-API)', 'Stream Assembly Pipeline'],
    forensicBenefit: 'Recovers up to 95% of deleted surveillance footage even after full DVR format.',
    courtImpact: 'Provides forensic proof of deleted recording existence and recovery trajectory.'
  },
  {
    id: 'synctimeline',
    number: '03',
    title: 'Precision Multi-Camera 4x4 Timeline Sync Matrix',
    tagline: 'Unified Multi-Channel Playback with Automated Clock Drift Compensation',
    description: 'Aligns and synchronizes multi-camera surveillance grids (up to 16 simultaneous channels) by calculating RTC clock drift offsets and normalizing proprietary presentation timestamps (PTS) into a synchronized master timeline.',
    color: '#6366F1',
    iconName: 'Grid',
    keyFeatures: [
      '4x4 / 2x2 / 1x1 Dynamic Multi-Camera Grid Player with synced seek & scrub',
      'Per-camera clock offset calibration (compensates for skewed DVR RTC clocks)',
      'Visual timeline heatmaps showing recording gaps, motion spikes, and alarms',
      'Frame-accurate synchronized pause, step-forward, and slow-motion playback'
    ],
    techStack: ['HTML5 Canvas Rendering', 'Web Workers', 'FastAPI Range Streaming'],
    forensicBenefit: 'Enables investigators to track suspect movements across camera transitions in real-time.',
    courtImpact: 'Provides an undisputed chronological sequence of multi-angle crime events.'
  },
  {
    id: 'ai-intel',
    number: '04',
    title: 'AI Surveillance Intelligence & Deepfake Detector',
    tagline: 'Real-Time Suspect Search, ANPR, & Video Authenticity Verification',
    description: 'Integrates lightweight surveillance AI models for instant suspect face matching, vehicle license plate recognition (ANPR), motion anomaly heatmapping, and state-of-the-art Deepfake / synthetic video tampering detection.',
    color: '#EC4899',
    iconName: 'BrainCircuit',
    keyFeatures: [
      'Suspect Face Matcher: Searches 100+ hours of footage in seconds via 512-D embeddings',
      'Automatic Number Plate Recognition (ANPR) and vehicle color/type filtering',
      'Deepfake & Video Splice Detector: Calculates 0-100% video authenticity confidence',
      'Natural language forensic video search ("Find person in red jacket at 14:00")'
    ],
    techStack: ['OpenCV', 'YOLOv8 Surveillance Engine', 'FaceNet', 'Sensor Noise Analyzer'],
    forensicBenefit: 'Reduces manual surveillance review time by 90% across massive video archives.',
    courtImpact: 'Guarantees the authenticity score of footage against Deepfake defense claims.'
  },
  {
    id: 'blockchain',
    number: '05',
    title: 'Blockchain-Backed Immutable Chain of Custody',
    tagline: 'Cryptographic Audit Trail Preventing Evidence Spoofing & Tampering',
    description: 'Constructs an unalterable, cryptographically chained Merkle tree ledger that records every examiner action, file hash, extraction timestamp, and access log. Ensures tamper-evident proof from disk seizure to court presentation.',
    color: '#10B981',
    iconName: 'ShieldCheck',
    keyFeatures: [
      'Dual Cryptographic Hashing: Live MD5 and SHA-256 generation on raw ingestion',
      'Immutable Merkle Tree Block Ledger for all forensic actions and modifications',
      'Hardware Write-Blocker status logging and read-only sector enforcement',
      'Exportable cryptographic verification badge and JSON-LD digital proof'
    ],
    techStack: ['SHA-256 / MD5 Crypto', 'Merkle Tree Engine', 'SQLite Vault'],
    forensicBenefit: 'Eliminates allegations of evidence mishandling, tampering, or malicious deletion.',
    courtImpact: 'Meets strictest chain of custody criteria required by high courts and tribunals.'
  },
  {
    id: 'reporting',
    number: '06',
    title: 'BSA 2023 / Section 65B Standardized Report Studio',
    tagline: '1-Click Legally Defensible Forensic PDF & Certificate Generator',
    description: 'Generates comprehensive, court-admissible forensic reports adhering to Bharatiya Sakshya Adhiniyam (BSA 2023 - Section 63) and Indian Evidence Act (Section 65B), complete with hashes, extracted stills, examiner notes, and SOP logs.',
    color: '#3B82F6',
    iconName: 'FileCheck',
    keyFeatures: [
      'Automated Section 65B / BSA Section 63 Electronic Evidence Certificate generation',
      'Comprehensive Case Dossier: Evidence summary, OEM details, hash logs, and stills',
      'Forensic SOP compliance checklist and examiner declaration of integrity',
      'Print-ready high-resolution PDF export with digital signature placeholders'
    ],
    techStack: ['ReportLab Engine', 'HTML5 PDF Canvas', 'Legal Template Engine'],
    forensicBenefit: 'Transforms hours of tedious paperwork into a standardized 1-click legal deliverable.',
    courtImpact: 'Provides judges and prosecutors with an airtight, legally defensible evidentiary document.'
  }
];
