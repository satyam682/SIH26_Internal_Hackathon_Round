export interface WorkflowStep {
  stepNumber: string;
  stage: string;
  title: string;
  actionSummary: string;
  technicalDetails: string;
  inputs: string[];
  outputs: string[];
  badge: string;
  badgeColor: string;
}

export const WORKFLOW_PIPELINE: WorkflowStep[] = [
  {
    stepNumber: '01',
    stage: 'Seizure & Ingestion',
    title: 'Bit-Stream Acquisition & Write-Blocker Ingestion',
    actionSummary: 'Seized DVR/NVR hard drive or forensic bit-stream image (.RAW, .DD, .E01) is loaded under strict read-only hardware/software lock.',
    technicalDetails: 'Computes dual cryptographic hashes (MD5 + SHA-256) simultaneously during block-level sector streaming. Writes zero bytes to physical media.',
    inputs: ['Physical SATA/NVMe HDD', 'Forensic RAW/DD/E01 Image', 'Case Metadata / FIR No.'],
    outputs: ['Dual SHA-256/MD5 Hash Log', 'Write-Block Verification Token', 'Device Sector Map'],
    badge: 'Hardware Read-Only',
    badgeColor: '#10B981'
  },
  {
    stepNumber: '02',
    stage: 'Identification',
    title: 'Automated OEM Signature & Superblock Parsing',
    actionSummary: 'Analyzes sector 0-2048 magic bytes to identify proprietary DVR file systems (DHFS, HIKFS, WFS, NVFS) and partition layouts.',
    technicalDetails: 'Parses B-Tree/Inode index tables, extracts channel allocations, recording timestamps, GOP markers, and resolves multi-camera stream multiplexing.',
    inputs: ['Raw Disk Sectors', 'Signature Pattern Library (8+ OEMs)'],
    outputs: ['Identified OEM Profile', 'Extracted Channel Tree (Cam 1-32)', 'Active Recording Catalog'],
    badge: 'Zero-Mount Parsing',
    badgeColor: '#06B6D4'
  },
  {
    stepNumber: '03',
    stage: 'Recovery & Carving',
    title: 'Deep Bit-Stream Carving & Fragment Re-Assembly',
    actionSummary: 'Scans unallocated clusters and formatted partitions to recover deleted, overwritten, or orphaned surveillance video frames.',
    technicalDetails: 'Deep NALU hunter locates SPS (0x67), PPS (0x68), and IDR (0x65) headers. Rebuilds fragmented video tracks with synthetic presentation timestamps.',
    inputs: ['Unallocated Disk Space', 'Corrupted / Formatted Sectors'],
    outputs: ['Recovered Video Clips (.mp4)', 'Carving Trajectory Map', 'Integrity Confidence Score'],
    badge: 'Deep NALU Carve',
    badgeColor: '#F59E0B'
  },
  {
    stepNumber: '04',
    stage: 'Timeline Alignment',
    title: 'Multi-Camera Clock Drift Calibration & 4x4 Grid Sync',
    actionSummary: 'Synchronizes multi-camera surveillance feeds into a unified 4x4 interactive matrix with automated RTC clock drift compensation.',
    technicalDetails: 'Calculates per-camera time delta (e.g. Cam 2 is +4m 32s faster) and applies timestamp normalization to produce a single synchronized master playback clock.',
    inputs: ['Multi-Channel Video Streams', 'Camera Metadata & RTC Logs'],
    outputs: ['Normalized Master Clock', 'Synchronized 4x4 Playback Stream', 'Cross-Camera Incident Map'],
    badge: 'Master Clock Sync',
    badgeColor: '#6366F1'
  },
  {
    stepNumber: '05',
    stage: 'AI Intelligence',
    title: 'AI Suspect Tracking & Deepfake Authenticity Scoring',
    actionSummary: 'Applies neural surveillance models to track suspects across cameras, filter vehicles/plates, and verify video authenticity.',
    technicalDetails: 'Executes YOLOv8 object extraction, 512-D face embedding cosine matching, and PRNU sensor noise frequency analysis for Deepfake / splice detection.',
    inputs: ['Synchronized Video Feeds', 'Suspect Image / Plate Query'],
    outputs: ['Suspect Trajectory Log', 'Deepfake Authenticity Score (0-100%)', 'Motion Anomaly Heatmaps'],
    badge: 'Neural Intelligence',
    badgeColor: '#EC4899'
  },
  {
    stepNumber: '06',
    stage: 'Court Delivery',
    title: 'BSA 2023 / Sec 65B Legal Certificate & Blockchain Log',
    actionSummary: 'Generates standardized, court-admissible forensic dossiers and tamper-evident certificates meeting Indian & international legal criteria.',
    technicalDetails: 'Compiles Section 65B (IEA) and BSA Section 63 certificates with cryptographic hash proofs, Merkle root verification, and examiner declaration.',
    inputs: ['Case Evidence Dossier', 'Examiner Findings & Stills', 'Merkle Audit Ledger'],
    outputs: ['Official Legal PDF Certificate', 'Printable Court Evidence Dossier', 'Cryptographic Proof JSON'],
    badge: 'Court Admissible',
    badgeColor: '#3B82F6'
  }
];
