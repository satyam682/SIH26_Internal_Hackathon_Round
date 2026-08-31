export interface OEMSpec {
  id: string;
  name: string;
  category: 'Enterprise' | 'Residential & Commercial' | 'Government & Critical';
  logoBadge: string;
  color: string;
  fileSystem: string;
  magicBytes: string;
  videoContainers: string[];
  codecSupport: string[];
  marketShare: string;
  forensicChallenge: string;
  ourSolution: string;
  sampleChannels: number;
}

export const OEM_DATABASE: OEMSpec[] = [
  {
    id: 'dahua',
    name: 'Dahua Technology',
    category: 'Enterprise',
    logoBadge: 'DH',
    color: '#EF4444',
    fileSystem: 'DHFS 4.0 / DHFS 4.1',
    magicBytes: '44 48 46 53 (DHFS) / 44 48 41 56 (DHAV)',
    videoContainers: ['.dav', '.dhav', '.mp4 (DH)'],
    codecSupport: ['H.264 (Smart Codec)', 'H.265 (H.265+)', 'MPEG4'],
    marketShare: '28% Global CCTV Market',
    forensicChallenge: 'Interleaves multi-camera audio/video chunks in 4MB superclusters with proprietary time offset indexing. OS cannot mount partition.',
    ourSolution: 'Native DHFS superblock decrypter, index track parser, and automated multi-channel de-interleaving with PTS alignment.',
    sampleChannels: 32
  },
  {
    id: 'cpplus',
    name: 'CP Plus (Aditya Infotech)',
    category: 'Residential & Commercial',
    logoBadge: 'CP',
    color: '#06B6D4',
    fileSystem: 'DHFS Variant / CP-RAW FS',
    magicBytes: '44 48 46 53 / 43 50 50 4C (CPPL)',
    videoContainers: ['.dav', '.264', '.stream'],
    codecSupport: ['H.264', 'H.265 (InstaStream)', 'MJPEG'],
    marketShare: '#1 Market Share in India (22%)',
    forensicChallenge: 'Non-standard audio G.711 stream interleaving with encrypted metadata headers, leading to video-only playback in VLC.',
    ourSolution: 'Automated audio-video re-muxing engine that synchronizes G.711 audio tracks with H.264/H.265 NALUs into standard MP4.',
    sampleChannels: 16
  },
  {
    id: 'hikvision',
    name: 'Hikvision (HIK / Ezviz)',
    category: 'Government & Critical',
    logoBadge: 'HK',
    color: '#F43F5E',
    fileSystem: 'HIKFS / HikFS v1.0 & v2.0',
    magicBytes: '48 49 4B 46 53 (HIKFS) / 48 42 (HB)',
    videoContainers: ['.264', '.mp4 (HIK)', '.dav'],
    codecSupport: ['H.264+', 'H.265+ (Smart Encoding)', 'SVAC'],
    marketShare: '35% Global Surveillance Base',
    forensicChallenge: 'Custom Inode and cluster allocation table stored at disk tail with dynamic index tables that corrupt upon abrupt power disconnection.',
    ourSolution: 'Cluster-level B-tree reconstructor that parses HikFS data blocks even when index tables at disk end are truncated or unreadable.',
    sampleChannels: 64
  },
  {
    id: 'honeywell',
    name: 'Honeywell Security',
    category: 'Government & Critical',
    logoBadge: 'HW',
    color: '#F59E0B',
    fileSystem: 'Honeywell HB / NVF Block FS',
    magicBytes: '4E 56 46 53 (NVFS) / 48 4E 57 4C',
    videoContainers: ['.nvf', '.hb', '.mp4'],
    codecSupport: ['H.264', 'H.265', 'MPEG-4 Part 2'],
    marketShare: 'High in Airports & Defense',
    forensicChallenge: 'High-security multi-tier encryption on partition tables and specialized block-level sector headers (NVF).',
    ourSolution: 'Block-by-block entropy analyzer and proprietary NVF container unpacker without requiring vendor proprietary dongles.',
    sampleChannels: 32
  },
  {
    id: 'uniview',
    name: 'Uniview (UNV)',
    category: 'Enterprise',
    logoBadge: 'UN',
    color: '#3B82F6',
    fileSystem: 'WFS 0.4 / UNV Custom FS',
    magicBytes: '57 46 53 30 2E 34 (WFS0.4) / 55 4E 56',
    videoContainers: ['.unv', '.mp4', '.ts'],
    codecSupport: ['Ultra 265 (Deep Compression)', 'H.264'],
    marketShare: 'Fastest growing enterprise CCTV OEM',
    forensicChallenge: 'Ultra 265 variable GOP (Group of Pictures) sizing with sparse keyframe tables causes standard carvers to fail.',
    ourSolution: 'GOP-aware NALU stream rebuilder that dynamically detects variable intra-frame intervals and stitches corrupt GOP sequences.',
    sampleChannels: 32
  },
  {
    id: 'tplink',
    name: 'TP-Link (Tapo / VIGI)',
    category: 'Residential & Commercial',
    logoBadge: 'TP',
    color: '#10B981',
    fileSystem: 'VIGI Raw Stream FS / Tapo SD FS',
    magicBytes: '56 49 47 49 (VIGI) / 54 50 4C 4B',
    videoContainers: ['.mp4 (Custom Moov)', '.stream'],
    codecSupport: ['SmartVid H.265+', 'H.264'],
    marketShare: 'Dominant in SME & Smart Homes',
    forensicChallenge: 'Stores moov atom at the end of recording sessions; power cut or immediate seizure leaves files unfinalized and unplayable.',
    ourSolution: 'Moov atom injector and track synthesizer that repairs unfinalized VIGI / Tapo MP4 recordings on the fly.',
    sampleChannels: 16
  },
  {
    id: 'godrej',
    name: 'Godrej Security Solutions',
    category: 'Residential & Commercial',
    logoBadge: 'GD',
    color: '#8B5CF6',
    fileSystem: 'Godrej G-Stream Sector FS',
    magicBytes: '47 44 52 4A (GDRJ) / 47 53 54 52',
    videoContainers: ['.gstr', '.264', '.avi'],
    codecSupport: ['H.264', 'H.265', 'MJPEG'],
    marketShare: 'High in Indian Banking & Retail',
    forensicChallenge: 'Non-standard sector offsets (Offset 512 + 64 bytes header) with proprietary timestamp encoding.',
    ourSolution: 'Automated 64-byte metadata stripper and epoch timestamp converter into standardized ISO 8601 forensic format.',
    sampleChannels: 16
  },
  {
    id: 'matrix',
    name: 'Matrix Comsec (SATATYA)',
    category: 'Enterprise',
    logoBadge: 'MX',
    color: '#EC4899',
    fileSystem: 'Matrix SATATYA Sector Storage',
    magicBytes: '53 41 54 41 54 59 41 (SATATYA)',
    videoContainers: ['.sec', '.mp4', '.raw'],
    codecSupport: ['H.265 (Adaptive)', 'H.264', 'H.263'],
    marketShare: 'High in Indian PSUs & Infrastructure',
    forensicChallenge: 'RAW cluster allocation with cyclical overwrite pointer masking, making it difficult to differentiate active vs deleted clusters.',
    ourSolution: 'Cluster bitmap reconstructor that traces overwrite generation markers to reliably isolate and extract deleted surveillance segments.',
    sampleChannels: 64
  }
];
