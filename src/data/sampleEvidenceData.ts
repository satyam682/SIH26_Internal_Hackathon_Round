export interface EvidencePreset {
  id: string;
  name: string;
  oem: string;
  fileSystem: string;
  magicBytes: string;
  channels: number;
  sampleSize: string;
  md5: string;
  sha256: string;
  status: string;
  badgeColor: string;
  sectorSize: number;
  totalSectors: number;
  description: string;
}

export const EVIDENCE_PRESETS: EvidencePreset[] = [
  {
    id: 'preset-dahua-dhfs',
    name: 'Dahua DHFS 4.1 Surveillance HDD (Seized 500GB)',
    oem: 'Dahua Technology',
    fileSystem: 'DHFS 4.1',
    magicBytes: '44 48 46 53 (DHFS)',
    channels: 16,
    sampleSize: '500 GB SATA HDD (Extracted Superblock)',
    md5: '7d2b489c6218e244b76a032d84719c8f',
    sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    status: 'Active 16-Channel Surveillance Interleaving',
    badgeColor: '#EF4444',
    sectorSize: 512,
    totalSectors: 976773168,
    description: 'Physical SATA disk seized from jewellery robbery scene. Contains 16 camera channels multiplexed with proprietary index chunks.'
  },
  {
    id: 'preset-hik-hikfs',
    name: 'Hikvision HIKFS v2.0 Formatted Hard Drive',
    oem: 'Hikvision (HIK)',
    fileSystem: 'HIKFS v2.0',
    magicBytes: '48 49 4B 46 53 (HIKFS)',
    channels: 32,
    sampleSize: '1 TB Surveillance Drive (B-Tree Map)',
    md5: '3f82b189cc948712a84b01e4792c81da',
    sha256: 'c89b78119c8821034f19bca40277881cda8b18204f7cba8103d1544a495991b7',
    status: '14 Deleted Video Segments Detected in Unallocated Space',
    badgeColor: '#F43F5E',
    sectorSize: 512,
    totalSectors: 1953525168,
    description: 'Perpetrators formatted the hard drive before fleeing. Inode tables wiped, but deep NALU carving can recover 14 full video recordings.'
  },
  {
    id: 'preset-cpplus-dav',
    name: 'CP Plus Interleaved Audio/Video Stream (.dav)',
    oem: 'CP Plus',
    fileSystem: 'DHFS-RAW Multi-Stream',
    magicBytes: '44 48 41 56 (DHAV)',
    channels: 8,
    sampleSize: '64 GB High-Bitrate Surveillance Stream',
    md5: '5e1a8849bca4018274d8129bbcf48011',
    sha256: '82f9104b2a8d18b45c39a0088b9415cba028120b08b5531fcacdabf8ae3b0c44',
    status: 'Interleaved G.711 Audio + H.264 Video Channels',
    badgeColor: '#06B6D4',
    sectorSize: 512,
    totalSectors: 125000000,
    description: 'High-density commercial CCTV stream with non-standard audio interleaving that standard media players fail to render.'
  },
  {
    id: 'preset-honeywell-nvf',
    name: 'Honeywell High-Security Airport Terminal DVR',
    oem: 'Honeywell Security',
    fileSystem: 'Honeywell NVFS Block Storage',
    magicBytes: '4E 56 46 53 (NVFS)',
    channels: 32,
    sampleSize: '2 TB Enterprise Matrix Array',
    md5: '1a4b99824f81028bb491a0c884b120c9',
    sha256: '91024bda8812cba0488b15091c78ba1200984fba88b5531fcacdabf8a18204f7',
    status: 'Encrypted Block Level Metadata Partition',
    badgeColor: '#F59E0B',
    sectorSize: 512,
    totalSectors: 3907029168,
    description: 'Critical infrastructure surveillance unit. Features proprietary block headers and multi-tier sector allocation tables.'
  }
];
